import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface ProgressState {
  completedTopics: string[];
  bookmarks: string[];
  lastViewed: string[];
  initialized: boolean;
  toggleTopicComplete: (topicId: string) => void;
  toggleBookmark: (itemId: string) => void;
  addLastViewed: (itemId: string) => void;
  setInitialized: (val: boolean) => void;
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set) => ({
      completedTopics: [],
      bookmarks: [],
      lastViewed: [],
      initialized: false,
      setInitialized: (val: boolean) => set({ initialized: val }),
      toggleTopicComplete: (topicId) =>
        set((state) => {
          const isCompleted = state.completedTopics.includes(topicId);
          if (isCompleted) {
            return { completedTopics: state.completedTopics.filter((id) => id !== topicId) };
          } else {
            return { completedTopics: [...state.completedTopics, topicId] };
          }
        }),
      toggleBookmark: (itemId) =>
        set((state) => {
          const isBookmarked = state.bookmarks.includes(itemId);
          if (isBookmarked) {
            return { bookmarks: state.bookmarks.filter((id) => id !== itemId) };
          } else {
            return { bookmarks: [itemId, ...state.bookmarks] };
          }
        }),
      addLastViewed: (itemId) =>
        set((state) => {
          const newLastViewed = [itemId, ...state.lastViewed.filter((id) => id !== itemId)];
          return { lastViewed: newLastViewed.slice(0, 10) }; // Keep only last 10
        }),
    }),
    {
      name: 'ict-note-progress',
      storage: createJSONStorage(() => localStorage),
      onRehydrateStorage: () => (state) => {
        if (state) state.setInitialized(true);
      },
    }
  )
);
