import { NextRequest, NextResponse } from 'next/server';
import type { YouTubeAPIResponse, YouTubeVideo } from '@/types';

// YouTube Data API v3 base URL
const YT_API_BASE = 'https://www.googleapis.com/youtube/v3';

interface YouTubeSearchItem {
  id: { videoId: string };
  snippet: {
    title: string;
    description: string;
    channelTitle: string;
    channelId: string;
    publishedAt: string;
    thumbnails: {
      high?: { url: string };
      medium?: { url: string };
      default?: { url: string };
    };
  };
}

interface YouTubeVideoItem {
  id: string;
  statistics: {
    viewCount?: string;
    likeCount?: string;
    commentCount?: string;
  };
  contentDetails?: {
    duration: string;
  };
  snippet?: {
    tags?: string[];
  };
}

export async function GET(request: NextRequest): Promise<NextResponse<YouTubeAPIResponse>> {
  try {
    const { searchParams } = new URL(request.url);
    const topic = searchParams.get('topic');
    const maxResults = Math.min(Number(searchParams.get('maxResults') ?? '12'), 25);

    // ── Validation ──────────────────────────────────────────
    if (!topic || topic.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: 'Topic is required.' },
        { status: 400 }
      );
    }

    if (!process.env.YOUTUBE_API_KEY) {
      return NextResponse.json(
        { success: false, error: 'YouTube API key not configured.' },
        { status: 500 }
      );
    }

    // ── Step 1: Search for videos ───────────────────────────
    const searchUrl = new URL(`${YT_API_BASE}/search`);
    searchUrl.searchParams.set('part', 'snippet');
    searchUrl.searchParams.set('q', topic.trim());
    searchUrl.searchParams.set('type', 'video');
    searchUrl.searchParams.set('maxResults', String(maxResults));
    searchUrl.searchParams.set('order', 'relevance');
    searchUrl.searchParams.set('videoDuration', 'medium'); // 4–20 min videos
    searchUrl.searchParams.set('regionCode', 'US');
    searchUrl.searchParams.set('relevanceLanguage', 'en');
    searchUrl.searchParams.set('key', process.env.YOUTUBE_API_KEY);

    const searchRes = await fetch(searchUrl.toString(), {
      next: { revalidate: 300 }, // Cache for 5 minutes
    });

    if (!searchRes.ok) {
      const errorData = await searchRes.json();
      console.error('[YouTube Search API Error]:', errorData);
      return NextResponse.json(
        { success: false, error: 'Failed to fetch YouTube videos.' },
        { status: searchRes.status }
      );
    }

    const searchData = await searchRes.json();
    const searchItems: YouTubeSearchItem[] = searchData.items ?? [];

    if (searchItems.length === 0) {
      return NextResponse.json({ success: true, data: [] });
    }

    // ── Step 2: Fetch video statistics ──────────────────────
    const videoIds = searchItems.map((item) => item.id.videoId).join(',');

    const statsUrl = new URL(`${YT_API_BASE}/videos`);
    statsUrl.searchParams.set('part', 'statistics,contentDetails,snippet');
    statsUrl.searchParams.set('id', videoIds);
    statsUrl.searchParams.set('key', process.env.YOUTUBE_API_KEY);

    const statsRes = await fetch(statsUrl.toString(), {
      next: { revalidate: 300 },
    });

    if (!statsRes.ok) {
      // Return data without stats if stats call fails
      console.error('[YouTube Stats API Error]:', await statsRes.text());
    }

    const statsData = await statsRes.json();
    const statsMap = new Map<string, YouTubeVideoItem>();
    (statsData.items ?? []).forEach((item: YouTubeVideoItem) => {
      statsMap.set(item.id, item);
    });

    // ── Step 3: Combine search + stats ──────────────────────
    const videos: YouTubeVideo[] = searchItems.map((item) => {
      const stats = statsMap.get(item.id.videoId);
      return {
        id: item.id.videoId,
        title: item.snippet.title,
        thumbnail:
          item.snippet.thumbnails.high?.url ??
          item.snippet.thumbnails.medium?.url ??
          item.snippet.thumbnails.default?.url ??
          '',
        channelName: item.snippet.channelTitle,
        channelId: item.snippet.channelId,
        publishedAt: item.snippet.publishedAt,
        description: item.snippet.description,
        viewCount: parseInt(stats?.statistics?.viewCount ?? '0', 10),
        likeCount: parseInt(stats?.statistics?.likeCount ?? '0', 10),
        commentCount: parseInt(stats?.statistics?.commentCount ?? '0', 10),
        duration: stats?.contentDetails?.duration,
        tags: stats?.snippet?.tags?.slice(0, 5),
      };
    });

    return NextResponse.json({
      success: true,
      data: videos,
      nextPageToken: searchData.nextPageToken,
    });
  } catch (error) {
    console.error('[/api/youtube] Error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error.' },
      { status: 500 }
    );
  }
}
