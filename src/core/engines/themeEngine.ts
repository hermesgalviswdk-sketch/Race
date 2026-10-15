import type { ThemeTokens } from '../models/theme.model';

/**
 * Convierte un tema en un mapa de variables CSS Custom Properties.
 * Función pura de dominio (sin acceso a window ni document).
 */
export function themeToCssVariables(theme: ThemeTokens): Record<string, string> {
  return {
    '--theme-bg': theme.colors.background,
    '--theme-surface': theme.colors.surface,
    '--theme-surface-high': theme.colors.surfaceHigh,
    '--theme-border': theme.colors.border,
    '--theme-primary': theme.colors.primary,
    '--theme-primary-text': theme.colors.primaryText,
    '--theme-secondary': theme.colors.secondary,
    '--theme-accent': theme.colors.accent,
    '--theme-text-main': theme.colors.textMain,
    '--theme-text-muted': theme.colors.textMuted,
    '--theme-radius': theme.borderRadius,
  };
}
