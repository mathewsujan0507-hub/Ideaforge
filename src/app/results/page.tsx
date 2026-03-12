'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSearchStore } from '@/lib/store';
import { Navbar } from '@/components/layout/Navbar';
import { SearchInput } from '@/components/features/SearchInput';
import { AIContentPanel } from '@/components/features/AIContentPanel';
import { VideoGrid } from '@/components/features/VideoGrid';
import { SortBar } from '@/components/features/SortBar';
import { LoadingState } from '@/components/ui/LoadingState';
import { useContentSearch } from '@/hooks/useContentSearch';
import { useState } from 'react';

export default function ResultsPage() {
  const router = useRouter();
  const { search } = useContentSearch();
  const { topic, isLoading, aiContent, videos, hasSearched } = useSearchStore();
  const [inputValue, setInputValue] = useState(topic);

  // Redirect if no search has been performed
  useEffect(() => {
    if (!hasSearched && !isLoading) {
      router.replace('/');
    }
  }, [hasSearched, isLoading, router]);

  const handleSearch = async (newTopic: string) => {
    setInputValue(newTopic);
    await search(newTopic);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <LoadingState topic={topic} />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Sticky search bar */}
      <div className="sticky top-16 z-30 bg-surface/80 backdrop-blur-md border-b border-surface-border/30 px-4 py-3">
        <div className="max-w-7xl mx-auto">
          <SearchInput
            value={inputValue}
            onChange={setInputValue}
            onSearch={handleSearch}
            isLoading={isLoading}
            compact
            placeholder="Search another topic..."
          />
        </div>
      </div>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
        {/* Topic header */}
        <div className="mb-8">
          <p className="text-slate-500 text-sm font-medium uppercase tracking-widest mb-1">
            Results for
          </p>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-white">
            &ldquo;{topic}&rdquo;
          </h1>
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_380px] gap-8">
          {/* Left: Video grid */}
          <div>
            <SortBar />
            <VideoGrid videos={videos} topic={topic} />
          </div>

          {/* Right: AI Content panel */}
          <aside className="order-first xl:order-last">
            {aiContent && <AIContentPanel content={aiContent} topic={topic} />}
          </aside>
        </div>
      </main>
    </div>
  );
}
