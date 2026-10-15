import type { DistanceFormula } from '../formulas/DistanceFormula';
import type { FormulaParams } from '../models/formula.model';
import type { RaceInput } from '../models/race.model';
import type { WhatIfModifiers, WhatIfProjection } from '../models/whatIf.model';

/**
 * Simula proyecciones a futuro modificando variables genéticas (envergadura, frecuencia)
 * en un horizonte de tiempo determinado. Función pura de dominio.
 */
export function computeWhatIf(
  input: RaceInput,
  modifiers: WhatIfModifiers,
  params: FormulaParams,
  formula: DistanceFormula,
): WhatIfProjection {
  const horizonYears = Math.max(0, modifiers.horizonYears);

  // 1. Escenario base proyectado al horizonte temporal solicitado
  const baselineInput: RaceInput = {
    ...input,
    period: 'lifetime',
    lifetimeRange: { fromAge: 0, toAge: horizonYears },
  };

  // 2. Escenario mutado con inyectores aplicados
  const mutatedInput: RaceInput = {
    ...input,
    spanCm: Math.max(0, input.spanCm + modifiers.deltaSpanCm),
    frequency: {
      ...input.frequency,
      times: Math.max(0, input.frequency.times + modifiers.deltaFrequencyTimes),
    },
    period: 'lifetime',
    lifetimeRange: { fromAge: 0, toAge: horizonYears },
  };

  const baselineResult = formula.compute(baselineInput, params);
  const projectedResult = formula.compute(mutatedInput, params);

  const baselineKm = baselineResult.km;
  const projectedKm = projectedResult.km;
  const deltaKm = projectedKm - baselineKm;
  const deltaPercent = baselineKm > 0 ? (deltaKm / baselineKm) * 100 : 0;

  return {
    baselineKm,
    projectedKm,
    deltaKm,
    deltaPercent,
    horizonYears,
  };
}
