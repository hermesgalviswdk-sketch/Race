/** Identificadores de gallo. Cosméticos: no alteran el cálculo salvo que el config diga lo contrario. */
export type RoosterId = 'shadow' | 'goldie' | 'blaze';

/** Ventana de tiempo del cálculo. */
export type PeriodKind = 'month' | 'sixMonths' | 'year' | 'lifetime';

/** Interruptor Diario / Semanal. `times` es por día (daily) o por semana (weekly). */
export type FrequencyMode = 'daily' | 'weekly';

export interface Frequency {
  mode: FrequencyMode;
  times: number;
}

/** Rango de edades (en años) entre las que el gallo ha corrido. Solo se usa con period = 'lifetime'. */
export interface LifetimeRange {
  fromAge: number;
  toAge: number;
}

/** Entradas del usuario. Es lo único que se guarda del cálculo: el resultado se deriva. */
export interface RaceInput {
  roosterId: RoosterId;
  spanCm: number;
  frequency: Frequency;
  period: PeriodKind;
  lifetimeRange?: LifetimeRange;
}
