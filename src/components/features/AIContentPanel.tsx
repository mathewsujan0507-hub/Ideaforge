'use client';

import { useState } from 'react';
import { Sparkles, Zap, FileText, ChevronDown, Bookmark, Check, Pencil } from 'lucide-react';
import { cn } from '@/utils';
import { useSavedIdeas } from '@/hooks/useSavedIdeas';
import type { AIContent, VideoOutline } from '@/types';

interface AIContentPanelProps {
  content: AIContent;
  topic: string;
}

// ── Collapsible Section ──────────────────────────────────────
function Section({
  title,
  icon: Icon,
  count,
  accentColor,
  children,
  defaultOpen = true,
}: {
  title: string;
  icon: React.ElementType;
  count: number;
  accentColor: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="glass-card overflow-hidden">
      <button
        onClick={() => setIsOpen((v) => !v)}
        className="w-full flex items-center justify-between px-5 py-4 hover:bg-surface-elevated/30 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center', accentColor)}>
            <Icon size={16} className="text-white" />
          </div>
          <span className="font-display font-semibold text-slate-200">{title}</span>
          <span className="text-xs text-slate-500 bg-surface-elevated px-2 py-0.5 rounded-full">
            {count}
          </span>
        </div>
        <ChevronDown
          size={16}
          className={cn('text-slate-500 transition-transform duration-300', isOpen && 'rotate-180')}
        />
      </button>

      {isOpen && (
        <div className="px-5 pb-5 border-t border-surface-border/30 pt-4 animate-slide-up">
          {children}
        </div>
      )}
    </div>
  );
}

// ── Editable Title Item ──────────────────────────────────────
function TitleItem({
  title,
  topic,
  index,
}: {
  title: string;
  topic: string;
  index: number;
}) {
  const { save, isSaved } = useSavedIdeas();
  const [value, setValue] = useState(title);
  const [isEditing, setIsEditing] = useState(false);
  const saved = isSaved(value, 'title');

  return (
    <div className="group flex items-start gap-3 py-3 border-b border-surface-border/20 last:border-0">
      <span className="text-xs font-mono text-slate-600 mt-1 min-w-[20px]">
        {String(index + 1).padStart(2, '0')}
      </span>

      {isEditing ? (
        <input
          className="flex-1 bg-surface border border-brand-500/50 rounded-lg px-3 py-1.5 text-sm text-slate-200 outline-none focus:ring-1 focus:ring-brand-500"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onBlur={() => setIsEditing(false)}
          onKeyDown={(e) => e.key === 'Enter' && setIsEditing(false)}
          autoFocus
        />
      ) : (
        <p
          className="flex-1 text-sm text-slate-300 leading-snug cursor-text hover:text-slate-200 transition-colors"
          onClick={() => setIsEditing(true)}
        >
          {value}
        </p>
      )}

      <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
        <button
          onClick={() => setIsEditing((v) => !v)}
          className="text-slate-500 hover:text-slate-300 transition-colors"
          aria-label="Edit title"
        >
          <Pencil size={13} />
        </button>
        <button
          onClick={() => save({ type: 'title', content: value, topic })}
          className={cn(
            'transition-colors',
            saved ? 'text-brand-400' : 'text-slate-500 hover:text-brand-400'
          )}
          aria-label={saved ? 'Already saved' : 'Save title'}
        >
          {saved ? <Check size={13} /> : <Bookmark size={13} />}
        </button>
      </div>
    </div>
  );
}

// ── Hook Item ────────────────────────────────────────────────
function HookItem({ hook, topic }: { hook: string; topic: string }) {
  const { save, isSaved } = useSavedIdeas();
  const saved = isSaved(hook, 'hook');

  return (
    <div className="group relative py-3 border-b border-surface-border/20 last:border-0">
      <p className="text-sm text-slate-300 leading-relaxed pr-8">{hook}</p>
      <button
        onClick={() => save({ type: 'hook', content: hook, topic })}
        className={cn(
          'absolute right-0 top-3 transition-all opacity-0 group-hover:opacity-100',
          saved ? 'text-yellow-400' : 'text-slate-500 hover:text-yellow-400'
        )}
        aria-label={saved ? 'Saved' : 'Save hook'}
      >
        {saved ? <Check size={13} /> : <Bookmark size={13} />}
      </button>
    </div>
  );
}

// ── Outline Card ─────────────────────────────────────────────
function OutlineCard({ outline, topic }: { outline: VideoOutline; topic: string }) {
  const { save, isSaved } = useSavedIdeas();
  const content = `${outline.title}\n${outline.sections.join('\n')}`;
  const saved = isSaved(content, 'outline');

  return (
    <div className="rounded-xl border border-surface-border/40 bg-surface/50 p-4 mb-3 last:mb-0">
      <div className="flex items-start justify-between gap-2 mb-3">
        <h4 className="text-sm font-display font-semibold text-slate-200">{outline.title}</h4>
        <button
          onClick={() => save({ type: 'outline', content, topic })}
          className={cn(
            'shrink-0 transition-colors',
            saved ? 'text-emerald-400' : 'text-slate-500 hover:text-emerald-400'
          )}
          aria-label="Save outline"
        >
          {saved ? <Check size={13} /> : <Bookmark size={13} />}
        </button>
      </div>
      <ul className="space-y-1.5">
        {outline.sections.map((section, i) => (
          <li key={i} className="flex items-center gap-2 text-xs text-slate-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/60 shrink-0" />
            {section}
          </li>
        ))}
      </ul>
    </div>
  );
}

// ── Main Component ───────────────────────────────────────────
export function AIContentPanel({ content, topic }: AIContentPanelProps) {
  return (
    <div className="space-y-4 animate-slide-up">
      <div className="flex items-center gap-2 mb-2">
        <Sparkles size={16} className="text-brand-400" />
        <h2 className="font-display font-bold text-slate-200">AI-Generated Content</h2>
      </div>

      {/* Titles */}
      <Section
        title="Viral Titles"
        icon={Sparkles}
        count={content.titles.length}
        accentColor="bg-brand-600"
        defaultOpen
      >
        <p className="text-xs text-slate-500 mb-3">Click any title to edit it inline</p>
        {content.titles.map((title, i) => (
          <TitleItem key={i} title={title} topic={topic} index={i} />
        ))}
      </Section>

      {/* Hooks */}
      <Section
        title="Content Hooks"
        icon={Zap}
        count={content.hooks.length}
        accentColor="bg-yellow-600"
        defaultOpen
      >
        <p className="text-xs text-slate-500 mb-3">Opening lines that stop the scroll</p>
        {content.hooks.map((hook, i) => (
          <HookItem key={i} hook={hook} topic={topic} />
        ))}
      </Section>

      {/* Outlines */}
      <Section
        title="Video Outlines"
        icon={FileText}
        count={content.outlines.length}
        accentColor="bg-emerald-700"
        defaultOpen={false}
      >
        {content.outlines.map((outline, i) => (
          <OutlineCard key={i} outline={outline} topic={topic} />
        ))}
      </Section>
    </div>
  );
}
