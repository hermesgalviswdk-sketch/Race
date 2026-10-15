import { create } from 'zustand';
import { createUserSlice, type UserSlice } from './slices/userSlice';
import { createRaceSlice, type RaceSlice } from './slices/raceSlice';
import { createThemeSlice, type ThemeSlice } from './slices/themeSlice';

export type AppState = UserSlice & RaceSlice & ThemeSlice;

export const useRaceStore = create<AppState>()((...args) => ({
  ...createUserSlice(...args),
  ...createRaceSlice(...args),
  ...createThemeSlice(...args),
}));
