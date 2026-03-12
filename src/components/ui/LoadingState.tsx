'use client';

import { Sparkles, Youtube, Brain, BarChart3 } from 'lucide-react';

const LOADING_STEPS = [
  { icon: Brain, label: 'Analyzing your topic with AI...', color: 'text-brand-400' },
  { icon: Sparkles, label: 'Generating viral titles & hooks...', color: 'text-yellow-400' },
  { icon: Youtube, label: 'Fetching YouTube analytics...', color: 'text-red-400' },
  { icon: BarChart3, label: 'Ranking by engagement...', color: 'text-emerald-400' },
];

interface LoadingStateProps {
  topic: string;
}

export function LoadingState({ topic }: LoadingStateProps) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-4 py-20">
      {/* Animated rings */}
      <div className="relative w-24 h-24 mb-10">
        <div className="absolute inset-0 rounded-full border-2 border-brand-500/20 animate-ping" />
        <div className="absolute inset-2 rounded-full border-2 border-brand-500/40 animate-ping [animation-delay:0.2s]" />
        <div className="absolute inset-4 rounded-full border-2 border-brand-500/60 animate-ping [animation-delay:0.4s]" />
        <div className="absolute inset-0 flex items-center justify-center">
          <Sparkles className="text-brand-400 animate-pulse-slow" size={28} />
        </div>
      </div>

      <h2 className="font-display text-2xl font-bold text-white mb-2">
        Brainstorming for{' '}
        <span className="gradient-text">&ldquo;{topic}&rdquo;</span>
      </h2>
      <p className="text-slate-500 text-sm mb-10">
        This usually takes 5–10 seconds
      </p>

      {/* Steps */}
      <div className="space-y-3 w-full max-w-xs">
        {LOADING_STEPS.map(({ icon: Icon, label, color }, i) => (
          <div
            key={i}
            className="flex items-center gap-3 animate-slide-up"
            style={{ animationDelay: `${i * 0.15}s` }}
          >
            <div className="w-8 h-8 rounded-lg bg-surface-card border border-surface-border/50 flex items-center justify-center">
              <Icon size={15} className={color} />
            </div>
            <div className="flex-1">
              <div className="text-sm text-slate-400">{label}</div>
              <div className="h-1 mt-1.5 rounded-full bg-surface-elevated overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-brand-500/60 to-brand-400 animate-shimmer"
                  style={{ width: '60%', backgroundSize: '200% 100%' }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
