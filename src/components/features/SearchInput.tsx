'use client';

import { useRef, KeyboardEvent } from 'react';
import { Search, Loader2, ArrowRight } from 'lucide-react';
import { cn } from '@/utils';

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  onSearch: (topic: string) => void;
  isLoading?: boolean;
  placeholder?: string;
  compact?: boolean;
}

export function SearchInput({
  value,
  onChange,
  onSearch,
  isLoading = false,
  placeholder = 'Enter a topic...',
  compact = false,
}: SearchInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !isLoading && value.trim()) {
      onSearch(value.trim());
    }
  };

  const handleSubmit = () => {
    if (!isLoading && value.trim()) {
      onSearch(value.trim());
    }
  };

  return (
    <div
      className={cn(
        'relative flex items-center gap-2 w-full',
        'rounded-2xl border border-surface-border/60 bg-surface-card/60 backdrop-blur-sm',
        'focus-within:border-brand-500/60 focus-within:shadow-glow transition-all duration-300',
        compact ? 'px-3 py-2' : 'px-4 py-4'
      )}
    >
      {/* Search icon */}
      <Search
        className={cn('text-slate-500 shrink-0', compact ? 'size-4' : 'size-5')}
      />

      {/* Input */}
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        disabled={isLoading}
        className={cn(
          'flex-1 bg-transparent border-none outline-none text-slate-200 placeholder:text-slate-500',
          compact ? 'text-sm' : 'text-base',
          'disabled:opacity-60 disabled:cursor-not-allowed'
        )}
        autoFocus={!compact}
        maxLength={200}
      />

      {/* Submit button */}
      <button
        onClick={handleSubmit}
        disabled={isLoading || !value.trim()}
        aria-label="Search"
        className={cn(
          'shrink-0 rounded-xl font-semibold transition-all duration-200 flex items-center gap-1.5',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          compact
            ? 'px-3 py-1.5 text-xs bg-brand-500/20 text-brand-400 hover:bg-brand-500/30'
            : 'px-5 py-2.5 text-sm bg-gradient-to-r from-brand-500 to-brand-600 text-white hover:from-brand-400 hover:to-brand-500 shadow-glow hover:shadow-glow'
        )}
      >
        {isLoading ? (
          <>
            <Loader2 size={compact ? 12 : 14} className="animate-spin" />
            {!compact && <span>Analyzing...</span>}
          </>
        ) : (
          <>
            {compact ? <ArrowRight size={12} /> : <><Sparkles size={14} /><span>Generate</span></>}
          </>
        )}
      </button>
    </div>
  );
}

// Named import for Sparkles inline usage
function Sparkles({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
    </svg>
  );
}
