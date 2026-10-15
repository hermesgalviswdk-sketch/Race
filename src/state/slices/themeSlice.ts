import type { StateCreator } from 'zustand';
import { defaultTheme } from '@/config/themes';

export interface ThemeSlice {
  themeId: string;
  setThemeId: (id: string) => void;
}

export const createThemeSlice: StateCreator<ThemeSlice, [], [], ThemeSlice> = (set) => ({
  themeId: defaultTheme.id,
  setThemeId: (themeId: string) => set({ themeId }),
});
