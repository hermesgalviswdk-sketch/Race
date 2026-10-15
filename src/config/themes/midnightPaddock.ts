import type { ThemeTokens } from '@/core/models/theme.model';

/**
 * Tema oficial extraído directamente de los diseños de Stitch.
 * Paleta nocturna con acentos en amarillo paddock, naranja fuego y menta nitro.
 */
export const midnightPaddock: ThemeTokens = {
  id: 'midnight-paddock',
  name: 'Midnight Paddock (Original)',
  colors: {
    background: '#0e1324',
    surface: '#1a1f30',
    surfaceHigh: '#24293b',
    border: '#2e354b',
    primary: '#fde400',
    primaryText: '#000000',
    secondary: '#ff5625',
    accent: '#52ffac',
    textMain: '#dde1fa',
    textMuted: '#8b93b0',
  },
  borderRadius: '16px',
};
