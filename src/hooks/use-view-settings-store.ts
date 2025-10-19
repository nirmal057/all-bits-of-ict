

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface ViewSettingsState {
  backgroundColor: string;
  textColor: string;
  fontSize: number;
  pageWidth: number;
  setBackgroundColor: (color: string) => void;
  setTextColor: (color: string) => void;
  setFontSize: (size: number) => void;
  setPageWidth: (width: number) => void;
  resetViewSettings: () => void;
}

const defaultState = {
  backgroundColor: 'hsl(var(--card))',
  textColor: 'hsl(var(--card-foreground))',
  fontSize: 16,
  pageWidth: 100,
};

export const useViewSettingsStore = create<ViewSettingsState>()(
  persist(
    (set) => ({
      ...defaultState,
      setBackgroundColor: (color) => set({ backgroundColor: color }),
      setTextColor: (color) => set({ textColor: color }),
      setFontSize: (size) => set({ fontSize: size }),
      setPageWidth: (width) => set({ pageWidth: width }),
      resetViewSettings: () => set(defaultState),
    }),
    {
      name: 'ict-note-view-settings',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
