'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sparkles, TrendingUp, Zap, BarChart3, BookMarked, ArrowRight } from 'lucide-react';
import { useContentSearch } from '@/hooks/useContentSearch';
import { useSearchStore } from '@/lib/store';
import { Navbar } from '@/components/layout/Navbar';
import { SearchInput } from '@/components/features/SearchInput';

// Feature highlights shown on the home page
const FEATURES = [
  {
    icon: Sparkles,
    label: 'AI Title Generator',
    desc: '10 viral titles per search',
    color: 'text-brand-400',
    bg: 'bg-brand-500/10',
  },
  {
    icon: Zap,
    label: 'Hook Writer',
    desc: '5 scroll-stopping openers',
    color: 'text-yellow-400',
    bg: 'bg-yellow-500/10',
  },
  {
    icon: BarChart3,
    label: 'YouTube Analytics',
    desc: 'Real views, likes & trends',
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
  },
  {
    icon: BookMarked,
    label: 'Save & Edit',
    desc: 'Workspace for your ideas',
    color: 'text-accent',
    bg: 'bg-orange-500/10',
  },
];

const EXAMPLE_TOPICS = [
  'React hooks tutorial',
  'Morning routines of billionaires',
  'Budget travel Europe',
  'AI tools for productivity',
  'Home gym setup under $500',
];

export default function HomePage() {
  const router = useRouter();
  const { search } = useContentSearch();
  const { isLoading } = useSearchStore();
  const [inputValue, setInputValue] = useState('');

  const handleSearch = async (topic: string) => {
    await search(topic);
    router.push('/results');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 flex flex-col items-center justify-center px-4 py-16">
        {/* Hero badge */}
        <div className="flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border border-brand-500/30 bg-brand-500/10 text-brand-400 text-sm font-medium animate-fade-in">
          <TrendingUp size={14} />
          <span>Powered by GPT-4o & YouTube Data API</span>
        </div>

        {/* Headline */}
        <h1 className="font-display text-5xl md:text-7xl font-bold text-center mb-4 animate-slide-up leading-tight">
          Build{' '}
          <span className="gradient-text">Viral Content</span>
          <br />
          in Seconds
        </h1>

        <p className="text-slate-400 text-lg md:text-xl text-center max-w-xl mb-10 animate-slide-up">
          Enter any topic and instantly get AI-generated titles, hooks, outlines,
          and real YouTube analytics to dominate your niche.
        </p>

        {/* Search Input */}
        <div className="w-full max-w-2xl mb-6 animate-slide-up">
          <SearchInput
            value={inputValue}
            onChange={setInputValue}
            onSearch={handleSearch}
            isLoading={isLoading}
            placeholder="Enter a topic (e.g. 'Morning routines of millionaires')"
          />
        </div>

        {/* Example topics */}
        <div className="flex flex-wrap justify-center gap-2 mb-16 animate-fade-in">
          <span className="text-slate-500 text-sm mr-1">Try:</span>
          {EXAMPLE_TOPICS.map((topic) => (
            <button
              key={topic}
              onClick={() => {
                setInputValue(topic);
                handleSearch(topic);
              }}
              className="text-sm px-3 py-1 rounded-full border border-surface-border/60 text-slate-400 hover:text-slate-200 hover:border-brand-500/50 hover:bg-brand-500/10 transition-all duration-200"
            >
              {topic}
            </button>
          ))}
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl animate-fade-in">
          {FEATURES.map(({ icon: Icon, label, desc, color, bg }) => (
            <div
              key={label}
              className="glass-card p-5 flex flex-col gap-3 hover:border-surface-border transition-all duration-300 group cursor-default"
            >
              <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center`}>
                <Icon size={20} className={color} />
              </div>
              <div>
                <p className="font-display font-semibold text-sm text-slate-200">{label}</p>
                <p className="text-xs text-slate-500 mt-0.5">{desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA arrow hint */}
        <div className="mt-12 flex items-center gap-2 text-slate-500 text-sm animate-fade-in">
          <span>Enter a topic above to get started</span>
          <ArrowRight size={14} />
        </div>
      </main>
    </div>
  );
}
