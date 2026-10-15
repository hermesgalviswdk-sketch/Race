import type { ThemeTokens } from '@/core/models/theme.model';
import { themeToCssVariables } from '@/core/engines/themeEngine';

/**
 * Inyecta las variables CSS del tema activo en el elemento raíz del DOM (:root).
 */
export function applyThemeToDom(theme: ThemeTokens): void {
  if (typeof document === 'undefined') return;

  const root = document.documentElement;
  const variables = themeToCssVariables(theme);

  for (const [key, value] of Object.entries(variables)) {
    root.style.setProperty(key, value);
  }
}
