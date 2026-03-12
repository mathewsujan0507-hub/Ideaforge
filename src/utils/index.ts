import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { formatDistanceToNow } from 'date-fns';
import type { YouTubeVideo, SortOption } from '@/types';

// ============================================================
// Tailwind class merging utility
// ============================================================
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ============================================================
// Number formatters
// ============================================================

/** Format large numbers: 1200000 → "1.2M" */
export function formatCount(count: number): string {
  if (count >= 1_000_000_000) return `${(count / 1_000_000_000).toFixed(1)}B`;
  if (count >= 1_000_000) return `${(count / 1_000_000).toFixed(1)}M`;
  if (count >= 1_000) return `${(count / 1_000).toFixed(1)}K`;
  return count.toString();
}

/** Format ISO date to relative time: "3 days ago" */
export function formatRelativeDate(isoDate: string): string {
  try {
    return formatDistanceToNow(new Date(isoDate), { addSuffix: true });
  } catch {
    return 'Unknown date';
  }
}

// ============================================================
// Engagement score calculator
// ============================================================

/**
 * Compute engagement rate: (likes + comments) / views
 * Returns a value 0–100 representing engagement percentage
 */
export function calcEngagementScore(video: YouTubeVideo): number {
  if (!video.viewCount) return 0;
  const interactions = video.likeCount + video.commentCount;
  return (interactions / video.viewCount) * 100;
}

// ============================================================
// Video sorting
// ============================================================

export function sortVideos(videos: YouTubeVideo[], sortBy: SortOption): YouTubeVideo[] {
  const sorted = [...videos];
  switch (sortBy) {
    case 'views':
      return sorted.sort((a, b) => b.viewCount - a.viewCount);
    case 'recency':
      return sorted.sort(
        (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
      );
    case 'engagement':
      return sorted.sort((a, b) => calcEngagementScore(b) - calcEngagementScore(a));
    case 'likes':
      return sorted.sort((a, b) => b.likeCount - a.likeCount);
    default:
      return sorted;
  }
}

// ============================================================
// Local storage helpers (with SSR safety)
// ============================================================

export function getFromStorage<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const item = window.localStorage.getItem(key);
    return item ? (JSON.parse(item) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function setToStorage<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    console.error('Failed to write to localStorage');
  }
}

// ============================================================
// Unique ID generator
// ============================================================
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}
