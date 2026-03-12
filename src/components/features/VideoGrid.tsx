'use client';

import Image from 'next/image';
import { Eye, ThumbsUp, MessageSquare, Calendar, ExternalLink, TrendingUp } from 'lucide-react';
import { formatCount, formatRelativeDate, calcEngagementScore, sortVideos } from '@/utils';
import { useSearchStore } from '@/lib/store';
import type { YouTubeVideo } from '@/types';
import { cn } from '@/utils';

// ── Engagement badge ─────────────────────────────────────────
function EngagementBadge({ score }: { score: number }) {
  let label: string;
  let color: string;

  if (score >= 5) {
    label = '🔥 Viral';
    color = 'text-red-400 bg-red-500/10 border-red-500/20';
  } else if (score >= 2) {
    label = '📈 High';
    color = 'text-orange-400 bg-orange-500/10 border-orange-500/20';
  } else if (score >= 0.5) {
    label = '✓ Good';
    color = 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
  } else {
    return null;
  }

  return (
    <span className={cn('text-xs font-medium px-2 py-0.5 rounded-full border', color)}>
      {label}
    </span>
  );
}

// ── Single Video Card ────────────────────────────────────────
function VideoCard({ video, rank }: { video: YouTubeVideo; rank: number }) {
  const engagementScore = calcEngagementScore(video);
  const ytUrl = `https://www.youtube.com/watch?v=${video.id}`;

  return (
    <a
      href={ytUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="glass-card group flex flex-col overflow-hidden hover:border-surface-border hover:shadow-card transition-all duration-300 hover:-translate-y-0.5 animate-slide-up"
      aria-label={`Watch: ${video.title}`}
    >
      {/* Thumbnail */}
      <div className="relative aspect-video bg-surface-elevated overflow-hidden">
        {video.thumbnail ? (
          <Image
            src={video.thumbnail}
            alt={video.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-600">
            No thumbnail
          </div>
        )}

        {/* Rank badge */}
        <div className="absolute top-2 left-2 w-7 h-7 rounded-lg bg-black/70 backdrop-blur-sm flex items-center justify-center text-xs font-display font-bold text-slate-300">
          #{rank}
        </div>

        {/* External link icon on hover */}
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="w-7 h-7 rounded-lg bg-black/70 backdrop-blur-sm flex items-center justify-center">
            <ExternalLink size={12} className="text-white" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col gap-3 flex-1">
        {/* Title */}
        <h3 className="text-sm font-medium text-slate-200 line-clamp-2 leading-snug group-hover:text-white transition-colors">
          {video.title}
        </h3>

        {/* Channel + badges */}
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs text-slate-500 truncate">{video.channelName}</span>
          <EngagementBadge score={engagementScore} />
        </div>

        {/* Stats row */}
        <div className="flex items-center gap-3 text-xs text-slate-500 mt-auto">
          <span className="flex items-center gap-1">
            <Eye size={11} />
            {formatCount(video.viewCount)}
          </span>
          <span className="flex items-center gap-1">
            <ThumbsUp size={11} />
            {formatCount(video.likeCount)}
          </span>
          <span className="flex items-center gap-1">
            <MessageSquare size={11} />
            {formatCount(video.commentCount)}
          </span>
          <span className="flex items-center gap-1 ml-auto">
            <Calendar size={11} />
            {formatRelativeDate(video.publishedAt)}
          </span>
        </div>

        {/* Engagement bar */}
        {engagementScore > 0 && (
          <div className="h-1 rounded-full bg-surface-elevated overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-brand-500 to-accent transition-all duration-700"
              style={{ width: `${Math.min(engagementScore * 10, 100)}%` }}
            />
          </div>
        )}
      </div>
    </a>
  );
}

// ── Empty State ──────────────────────────────────────────────
function EmptyVideos({ topic }: { topic: string }) {
  return (
    <div className="col-span-full flex flex-col items-center justify-center py-16 text-center">
      <TrendingUp size={40} className="text-slate-600 mb-4" />
      <h3 className="font-display text-lg font-semibold text-slate-400 mb-2">No videos found</h3>
      <p className="text-slate-600 text-sm max-w-xs">
        YouTube returned no results for &ldquo;{topic}&rdquo;. Try a different topic or check your
        API key.
      </p>
    </div>
  );
}

// ── Main Component ───────────────────────────────────────────
export function VideoGrid({ videos, topic }: { videos: YouTubeVideo[]; topic: string }) {
  const { sortBy } = useSearchStore();
  const sorted = sortVideos(videos, sortBy);

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display font-semibold text-slate-300">
          YouTube Videos
          {sorted.length > 0 && (
            <span className="ml-2 text-sm font-normal text-slate-500">({sorted.length} results)</span>
          )}
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {sorted.length === 0 ? (
          <EmptyVideos topic={topic} />
        ) : (
          sorted.map((video, i) => (
            <VideoCard key={video.id} video={video} rank={i + 1} />
          ))
        )}
      </div>
    </div>
  );
}
