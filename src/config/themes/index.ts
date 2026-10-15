import type { ThemeTokens } from '@/core/models/theme.model';
import { midnightPaddock } from './midnightPaddock';
import { cyberRooster } from './cyberRooster';
import { goldenDerby } from './goldenDerby';

export const availableThemes: ThemeTokens[] = [
  midnightPaddock,
  cyberRooster,
  goldenDerby,
];

export const defaultTheme: ThemeTokens = midnightPaddock;

export function getThemeById(id: string): ThemeTokens {
  const found = availableThemes.find((t) => t.id === id);
  return found ?? defaultTheme;
}
