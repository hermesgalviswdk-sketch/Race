import { describe, expect, it } from 'vitest';
import { themeToCssVariables } from '@/core/engines/themeEngine';
import { availableThemes, defaultTheme, getThemeById } from '@/config/themes';

describe('Fase 4: Motor de Temas (Theming Engine)', () => {
  it('todos los temas disponibles tienen configuradas sus propiedades esenciales', () => {
    expect(availableThemes.length).toBeGreaterThanOrEqual(3);

    for (const theme of availableThemes) {
      expect(theme.id).toBeTruthy();
      expect(theme.name).toBeTruthy();
      expect(theme.borderRadius).toBeTruthy();
      expect(theme.colors.background).toMatch(/^#[0-9a-fA-F]{6}$/);
      expect(theme.colors.primary).toMatch(/^#[0-9a-fA-F]{6}$/);
      expect(theme.colors.secondary).toMatch(/^#[0-9a-fA-F]{6}$/);
      expect(theme.colors.accent).toMatch(/^#[0-9a-fA-F]{6}$/);
      expect(theme.colors.surface).toMatch(/^#[0-9a-fA-F]{6}$/);
      expect(theme.colors.surfaceHigh).toMatch(/^#[0-9a-fA-F]{6}$/);
      expect(theme.colors.border).toMatch(/^#[0-9a-fA-F]{6}$/);
      expect(theme.colors.textMain).toMatch(/^#[0-9a-fA-F]{6}$/);
      expect(theme.colors.textMuted).toMatch(/^#[0-9a-fA-F]{6}$/);
    }
  });

  it('themeToCssVariables genera el mapa exacto de variables CSS', () => {
    const vars = themeToCssVariables(defaultTheme);

    expect(vars['--theme-bg']).toBe(defaultTheme.colors.background);
    expect(vars['--theme-primary']).toBe(defaultTheme.colors.primary);
    expect(vars['--theme-accent']).toBe(defaultTheme.colors.accent);
    expect(vars['--theme-radius']).toBe(defaultTheme.borderRadius);
  });

  it('getThemeById devuelve el tema solicitado o el fallback por defecto', () => {
    const cyber = getThemeById('cyber-rooster');
    expect(cyber.id).toBe('cyber-rooster');

    const fallback = getThemeById('tema-fantasma-inexistente');
    expect(fallback.id).toBe(defaultTheme.id);
  });
});
