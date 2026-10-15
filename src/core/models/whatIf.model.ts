export interface WhatIfModifiers {
  /** Modificación de envergadura en cm (ej. +2 cm por espolón). */
  deltaSpanCm: number;
  /** Modificación de frecuencia (ej. +2 sesiones/días adicionales). */
  deltaFrequencyTimes: number;
  /** Años de horizonte proyectado (1, 2, 5, 10 años). */
  horizonYears: number;
}

export interface WhatIfProjection {
  /** Distancia proyectada en el horizonte con los valores base (sin mutaciones). */
  baselineKm: number;
  /** Distancia proyectada con las mutaciones aplicadas. */
  projectedKm: number;
  /** Ganancia neta de distancia (km adicionales). */
  deltaKm: number;
  /** Porcentaje relativo de mejora. */
  deltaPercent: number;
  /** Horizonte temporal evaluado (en años). */
  horizonYears: number;
}
