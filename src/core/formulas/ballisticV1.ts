import type { DistanceFormula } from './DistanceFormula';
import type { DistanceResult, ExplainStep, FormulaParams } from '../models/formula.model';
import type { RaceInput } from '../models/race.model';

/** Días del periodo. Con 'lifetime' se deriva del rango de edades escrito por el usuario. */
function resolveDays(input: RaceInput, params: FormulaParams): number {
  if (input.period !== 'lifetime') return params.periodDays[input.period];
  const range = input.lifetimeRange;
  if (!range) return 0;
  const years = Math.max(0, range.toAge - range.fromAge);
  return years * params.daysPerYear;
}

/** Sesiones totales: 'daily' = veces por día × días; 'weekly' = veces por semana × (días / 7). */
function resolveSessions(input: RaceInput, days: number): number {
  const times = Math.max(0, input.frequency.times);
  return input.frequency.mode === 'daily' ? times * days : times * (days / 7);
}

function compute(input: RaceInput, params: FormulaParams): DistanceResult {
  const days = resolveDays(input, params);
  const sessions = resolveSessions(input, days);
  const modifier = params.roosterModifier[input.roosterId];
  const span = Math.max(0, input.spanCm);
  const km = (span * params.stridesPerSession * sessions * modifier) / params.cmPerKm;
  return { km, days, sessions };
}

function explain(input: RaceInput, params: FormulaParams): ExplainStep[] {
  const { km, days, sessions } = compute(input, params);
  const modifier = params.roosterModifier[input.roosterId];
  const perUnit = input.frequency.mode === 'daily' ? 'por día' : 'por semana';
  return [
    { label: 'Días del periodo', expression: `${days} días`, value: String(days) },
    {
      label: 'Sesiones totales',
      expression: `${input.frequency.times} ${perUnit} → ${sessions.toFixed(1)} sesiones`,
      value: sessions.toFixed(1),
    },
    {
      label: 'Zancadas por sesión',
      expression: `${params.stridesPerSession} zancadas`,
      value: String(params.stridesPerSession),
    },
    { label: 'Envergadura', expression: `${input.spanCm} cm`, value: String(input.spanCm) },
    { label: 'Modificador del gallo', expression: `× ${modifier}`, value: String(modifier) },
    {
      label: 'Distancia',
      expression: `(${input.spanCm} × ${params.stridesPerSession} × ${sessions.toFixed(1)} × ${modifier}) ÷ ${params.cmPerKm}`,
      value: `${km.toFixed(2)} km`,
    },
  ];
}

export const ballisticV1: DistanceFormula = { id: 'ballistic-v1', version: 1, compute, explain };
