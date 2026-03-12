import { useCallback } from 'react';
import toast from 'react-hot-toast';
import { useSavedStore } from '@/lib/store';
import type { SavedIdea } from '@/types';

// ============================================================
// useSavedIdeas — wrapper around persisted saved ideas store
// ============================================================
export function useSavedIdeas() {
  const { savedIdeas, saveIdea, removeIdea, updateNotes, clearAll } = useSavedStore();

  const save = useCallback(
    (idea: Omit<SavedIdea, 'id' | 'savedAt'>) => {
      // Prevent duplicates
      const isDuplicate = savedIdeas.some(
        (s) => s.content === idea.content && s.type === idea.type
      );
      if (isDuplicate) {
        toast('Already saved!', { icon: '📌' });
        return;
      }
      saveIdea(idea);
      toast.success('Saved to your ideas!');
    },
    [savedIdeas, saveIdea]
  );

  const remove = useCallback(
    (id: string) => {
      removeIdea(id);
      toast('Removed from saved.', { icon: '🗑️' });
    },
    [removeIdea]
  );

  const isSaved = useCallback(
    (content: string, type: SavedIdea['type']) =>
      savedIdeas.some((s) => s.content === content && s.type === type),
    [savedIdeas]
  );

  return { savedIdeas, save, remove, updateNotes, clearAll, isSaved };
}
