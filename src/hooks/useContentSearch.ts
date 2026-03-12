import { useCallback } from 'react';
import toast from 'react-hot-toast';
import { useSearchStore } from '@/lib/store';
import type { AIContent, YouTubeVideo, GenerateAPIResponse, YouTubeAPIResponse } from '@/types';

// ============================================================
// useContentSearch — orchestrates AI + YouTube fetches
// ============================================================
export function useContentSearch() {
  const { setLoading, setError, setAIContent, setVideos, setTopic } = useSearchStore();

  const search = useCallback(
    async (topic: string) => {
      if (!topic.trim()) {
        toast.error('Please enter a topic to search.');
        return;
      }

      setTopic(topic.trim());
      setLoading(true);
      setError(null);

      // Run AI generation and YouTube fetch in parallel
      const [aiResult, ytResult] = await Promise.allSettled([
        fetchAIContent(topic),
        fetchYouTubeVideos(topic),
      ]);

      // Handle AI content result
      if (aiResult.status === 'fulfilled' && aiResult.value) {
        setAIContent(aiResult.value);
      } else {
        const msg =
          aiResult.status === 'rejected'
            ? aiResult.reason?.message ?? 'AI generation failed'
            : 'AI generation returned no data';
        setError(msg);
        toast.error(msg);
      }

      // Handle YouTube result (non-blocking — partial success is fine)
      if (ytResult.status === 'fulfilled' && ytResult.value) {
        setVideos(ytResult.value);
      } else {
        console.warn('[YouTube fetch failed]', ytResult);
        toast('YouTube data unavailable — showing AI results only.', {
          icon: '⚠️',
        });
        setVideos([]);
      }

      setLoading(false);
    },
    [setLoading, setError, setAIContent, setVideos, setTopic]
  );

  return { search };
}

// ============================================================
// Internal fetchers
// ============================================================

async function fetchAIContent(topic: string): Promise<AIContent | null> {
  const res = await fetch('/api/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ topic }),
  });

  const data: GenerateAPIResponse = await res.json();

  if (!data.success || !data.data) {
    throw new Error(data.error ?? 'Failed to generate AI content');
  }

  return data.data;
}

async function fetchYouTubeVideos(topic: string): Promise<YouTubeVideo[]> {
  const params = new URLSearchParams({ topic, maxResults: '12' });
  const res = await fetch(`/api/youtube?${params.toString()}`);
  const data: YouTubeAPIResponse = await res.json();

  if (!data.success) {
    throw new Error(data.error ?? 'Failed to fetch YouTube videos');
  }

  return data.data ?? [];
}
