'use client';

import { useState } from 'react';
import { BookMarked, Trash2, Pencil, Check, X, Tag, Clock, AlertCircle } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { useSavedIdeas } from '@/hooks/useSavedIdeas';
import { formatRelativeDate } from '@/utils';
import { cn } from '@/utils';
import type { SavedIdea } from '@/types';

const TYPE_STYLES: Record<SavedIdea['type'], { label: string; color: string; bg: string }> = {
  title: { label: 'Title', color: 'text-brand-400', bg: 'bg-brand-500/10' },
  hook: { label: 'Hook', color: 'text-yellow-400', bg: 'bg-yellow-500/10' },
  outline: { label: 'Outline', color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
};

function SavedCard({ idea, onRemove, onUpdateNotes }: {
  idea: SavedIdea;
  onRemove: (id: string) => void;
  onUpdateNotes: (id: string, notes: string) => void;
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [notes, setNotes] = useState(idea.notes ?? '');
  const style = TYPE_STYLES[idea.type];

  const handleSaveNotes = () => {
    onUpdateNotes(idea.id, notes);
    setIsEditing(false);
  };

  return (
    <div className="glass-card p-5 group hover:border-surface-border transition-all duration-200 animate-slide-up">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          <span className={cn('text-xs font-semibold px-2 py-0.5 rounded-full', style.color, style.bg)}>
            {style.label}
          </span>
          <span className="flex items-center gap-1 text-xs text-slate-500">
            <Tag size={11} />
            {idea.topic}
          </span>
        </div>
        <button
          onClick={() => onRemove(idea.id)}
          className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-500 hover:text-red-400"
          aria-label="Remove saved idea"
        >
          <Trash2 size={15} />
        </button>
      </div>

      <p className="text-slate-200 font-medium leading-snug mb-3">{idea.content}</p>

      {/* Notes section */}
      {isEditing ? (
        <div className="mt-3">
          <textarea
            className="w-full bg-surface border border-surface-border rounded-lg px-3 py-2 text-sm text-slate-300 resize-none focus:outline-none focus:ring-1 focus:ring-brand-500"
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Add notes..."
            autoFocus
          />
          <div className="flex gap-2 mt-2">
            <button
              onClick={handleSaveNotes}
              className="flex items-center gap-1 text-xs text-emerald-400 hover:text-emerald-300"
            >
              <Check size={12} /> Save
            </button>
            <button
              onClick={() => { setNotes(idea.notes ?? ''); setIsEditing(false); }}
              className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-300"
            >
              <X size={12} /> Cancel
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsEditing(true)}
          className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-300 transition-colors"
        >
          <Pencil size={11} />
          {idea.notes ? <span className="text-slate-400 italic">{idea.notes}</span> : 'Add note...'}
        </button>
      )}

      <div className="mt-3 flex items-center gap-1 text-xs text-slate-600">
        <Clock size={11} />
        {formatRelativeDate(idea.savedAt)}
      </div>
    </div>
  );
}

export default function SavedPage() {
  const { savedIdeas, remove, updateNotes, clearAll } = useSavedIdeas();
  const [filterType, setFilterType] = useState<'all' | SavedIdea['type']>('all');

  const filtered = savedIdeas.filter(
    (idea) => filterType === 'all' || idea.type === filterType
  );

  const tabs = [
    { key: 'all', label: `All (${savedIdeas.length})` },
    { key: 'title', label: `Titles (${savedIdeas.filter((i) => i.type === 'title').length})` },
    { key: 'hook', label: `Hooks (${savedIdeas.filter((i) => i.type === 'hook').length})` },
    { key: 'outline', label: `Outlines (${savedIdeas.filter((i) => i.type === 'outline').length})` },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <BookMarked className="text-brand-400" size={22} />
              <h1 className="font-display text-3xl font-bold">Saved Ideas</h1>
            </div>
            <p className="text-slate-400 text-sm">
              Your personal content workspace — {savedIdeas.length} ideas saved
            </p>
          </div>

          {savedIdeas.length > 0 && (
            <button
              onClick={() => {
                if (confirm('Clear all saved ideas? This cannot be undone.')) clearAll();
              }}
              className="flex items-center gap-2 text-sm text-slate-500 hover:text-red-400 border border-surface-border hover:border-red-400/30 px-4 py-2 rounded-lg transition-all"
            >
              <Trash2 size={14} />
              Clear All
            </button>
          )}
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 mb-6 border-b border-surface-border/40 pb-4">
          {tabs.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setFilterType(key as typeof filterType)}
              className={cn(
                'px-4 py-1.5 rounded-lg text-sm font-medium transition-all',
                filterType === key
                  ? 'bg-brand-500/20 text-brand-400 border border-brand-500/30'
                  : 'text-slate-500 hover:text-slate-300'
              )}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Empty state */}
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-16 h-16 rounded-2xl bg-surface-card border border-surface-border flex items-center justify-center mb-4">
              <AlertCircle className="text-slate-500" size={28} />
            </div>
            <h2 className="font-display text-xl font-semibold text-slate-300 mb-2">
              {filterType === 'all' ? 'No saved ideas yet' : `No ${filterType}s saved`}
            </h2>
            <p className="text-slate-500 max-w-sm">
              Search for a topic and use the bookmark icon to save titles, hooks, and outlines here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map((idea) => (
              <SavedCard
                key={idea.id}
                idea={idea}
                onRemove={remove}
                onUpdateNotes={updateNotes}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
