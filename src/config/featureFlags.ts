export interface FeatureFlags {
  /** Activa o apaga la capa de anuncios (útil para desarrollo y pruebas). */
  adsEnabled: boolean;
  /** Activa o silencia efectos de sonido. */
  soundEnabled: boolean;
  /** Permite generar y abrir enlaces de desafío viral (?reto=...). */
  challengeEnabled: boolean;
}

export const featureFlags: FeatureFlags = {
  adsEnabled: false,
  soundEnabled: true,
  challengeEnabled: true,
};
