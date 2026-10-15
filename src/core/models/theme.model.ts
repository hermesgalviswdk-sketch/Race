export interface ThemeColors {
  /** Color de fondo principal de la aplicación. */
  background: string;
  /** Color de superficie de tarjetas, paneles y contenedores. */
  surface: string;
  /** Color de superficie elevada o activa para estados hover / focos. */
  surfaceHigh: string;
  /** Color de bordes y delimitadores sutiles. */
  border: string;
  /** Color acento primario (ej. Amarillo Paddock #fde400). */
  primary: string;
  /** Color del texto cuando se ubica sobre el fondo primario. */
  primaryText: string;
  /** Color acento secundario (ej. Naranja Fuego #ff5625). */
  secondary: string;
  /** Color complementario para nitro/turbo/éxito (ej. Verde #52ffac). */
  accent: string;
  /** Color de texto principal de alto contraste (ej. Blanco #dde1fa). */
  textMain: string;
  /** Color de texto secundario/atenuado (ej. #8b93b0). */
  textMuted: string;
}

export interface ThemeTokens {
  /** Identificador único del tema. */
  id: string;
  /** Nombre amigable legible por el usuario. */
  name: string;
  /** Paleta completa de colores semánticos. */
  colors: ThemeColors;
  /** Radio de curvatura base para botones y tarjetas (ej. '12px', '16px'). */
  borderRadius: string;
}
