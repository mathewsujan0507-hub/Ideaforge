import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AIContent, YouTubeVideo, SortOption, SavedIdea, SearchState } from '@/types';
import { generateId } from '@/utils';

// ============================================================
// Search / Results Store
// ============================================================

interface SearchStore extends SearchState {
  setTopic: (topic: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setAIContent: (content: AIContent) => void;
  setVideos: (videos: YouTubeVideo[]) => void;
  setSortBy: (sort: SortOption) => void;
  reset: () => void;
}

const initialSearchState: SearchState = {
  topic: '',
  isLoading: false,
  error: null,
  aiContent: null,
  videos: [],
  sortBy: 'views',
  hasSearched: false,
};

export const useSearchStore = create<SearchStore>((set) => ({
  ...initialSearchState,
  setTopic: (topic) => set({ topic }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  setAIContent: (aiContent) => set({ aiContent, hasSearched: true }),
  setVideos: (videos) => set({ videos }),
  setSortBy: (sortBy) => set({ sortBy }),
  reset: () => set(initialSearchState),
}));

// ============================================================
// Saved Ideas Store (persisted to localStorage)
// ============================================================

interface SavedStore {
  savedIdeas: SavedIdea[];
  saveIdea: (idea: Omit<SavedIdea, 'id' | 'savedAt'>) => void;
  removeIdea: (id: string) => void;
  updateNotes: (id: string, notes: string) => void;
  clearAll: () => void;
}

export const useSavedStore = create<SavedStore>()(
  persist(
    (set) => ({
      savedIdeas: [],

      saveIdea: (idea) =>
        set((state) => ({
          savedIdeas: [
            {
              ...idea,
              id: generateId(),
              savedAt: new Date().toISOString(),
            },
            ...state.savedIdeas,
          ],
        })),

      removeIdea: (id) =>
        set((state) => ({
          savedIdeas: state.savedIdeas.filter((i) => i.id !== id),
        })),

      updateNotes: (id, notes) =>
        set((state) => ({
          savedIdeas: state.savedIdeas.map((i) =>
            i.id === id ? { ...i, notes } : i
          ),
        })),

      clearAll: () => set({ savedIdeas: [] }),
    }),
    {
      name: 'saved-ideas-storage', // localStorage key
    }
  )
);
