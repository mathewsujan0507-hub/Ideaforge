'use client';

import { Eye, Clock, Flame, ThumbsUp } from 'lucide-react';
import { cn } from '@/utils';
import { useSearchStore } from '@/lib/store';
import type { SortOption } from '@/types';

const SORT_OPTIONS: { value: SortOption; label: string; icon: React.ElementType }[] = [
  { value: 'views', label: 'Most Viewed', icon: Eye },
  { value: 'recency', label: 'Most Recent', icon: Clock },
  { value: 'engagement', label: 'Engagement', icon: Flame },
  { value: 'likes', label: 'Most Liked', icon: ThumbsUp },
];

export function SortBar() {
  const { sortBy, setSortBy } = useSearchStore();

  return (
    <div className="flex items-center gap-2 mb-5 flex-wrap">
      <span className="text-xs text-slate-500 font-medium mr-1">Sort by:</span>
      {SORT_OPTIONS.map(({ value, label, icon: Icon }) => (
        <button
          key={value}
          onClick={() => setSortBy(value)}
          className={cn(
            'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200',
            sortBy === value
              ? 'bg-brand-500/20 text-brand-400 border border-brand-500/30'
              : 'bg-surface-card text-slate-400 border border-surface-border/40 hover:text-slate-200 hover:border-surface-border'
          )}
        >
          <Icon size={12} />
          {label}
        </button>
      ))}
    </div>
  );
}
