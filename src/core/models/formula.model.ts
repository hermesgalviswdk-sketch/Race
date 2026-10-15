import type { PeriodKind, RoosterId } from './race.model';

/** Parámetros ajustables de la fórmula. Su valor real vive en src/config/formula.config.ts. */
export interface FormulaParams {
  stridesPerSession: number;
  cmPerKm: number;
  daysPerYear: number;
  periodDays: Record<Exclude<PeriodKind, 'lifetime'>, number>;
  roosterModifier: Record<RoosterId, number>;
}

/** Un paso legible del cálculo. La UI de "La Fórmula Balística" renderiza estos pasos. */
export interface ExplainStep {
  label: string;
  expression: string;
  value: string;
}

export interface DistanceResult {
  km: number;
  days: number;
  sessions: number;
}
