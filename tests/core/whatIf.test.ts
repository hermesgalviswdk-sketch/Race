import { describe, expect, it } from 'vitest';
import { computeWhatIf } from '@/core/engines/whatIf';
import { ballisticV1 } from '@/core/formulas/ballisticV1';
import { formulaConfig } from '@/config/formula.config';
import type { RaceInput } from '@/core/models/race.model';
import type { WhatIfModifiers } from '@/core/models/whatIf.model';

const baseInput: RaceInput = {
  roosterId: 'goldie',
  spanCm: 15,
  frequency: { mode: 'daily', times: 1 },
  period: 'sixMonths',
};

describe('Laboratorio What-If (computeWhatIf)', () => {
  it('calcula proyección base a 1 año sin modificadores', () => {
    const modifiers: WhatIfModifiers = {
      deltaSpanCm: 0,
      deltaFrequencyTimes: 0,
      horizonYears: 1,
    };

    const projection = computeWhatIf(baseInput, modifiers, formulaConfig.params, ballisticV1);

    // 15 cm * 1000 * 1 vez/día * 365 días / 100_000 = 54.75 km
    expect(projection.baselineKm).toBeCloseTo(54.75, 4);
    expect(projection.projectedKm).toBeCloseTo(54.75, 4);
    expect(projection.deltaKm).toBe(0);
    expect(projection.deltaPercent).toBe(0);
    expect(projection.horizonYears).toBe(1);
  });

  it('calcula ganancia con inyector de envergadura (+2 cm)', () => {
    const modifiers: WhatIfModifiers = {
      deltaSpanCm: 2,
      deltaFrequencyTimes: 0,
      horizonYears: 1,
    };

    const projection = computeWhatIf(baseInput, modifiers, formulaConfig.params, ballisticV1);

    // Base: 54.75 km. Mutado (17 cm): 62.05 km. Delta: 7.30 km (+13.33%)
    expect(projection.baselineKm).toBeCloseTo(54.75, 4);
    expect(projection.projectedKm).toBeCloseTo(62.05, 4);
    expect(projection.deltaKm).toBeCloseTo(7.30, 4);
    expect(projection.deltaPercent).toBeCloseTo(13.333, 2);
  });

  it('calcula proyección a 5 años con aumento de frecuencia y envergadura', () => {
    const modifiers: WhatIfModifiers = {
      deltaSpanCm: 5,
      deltaFrequencyTimes: 1,
      horizonYears: 5,
    };

    const projection = computeWhatIf(baseInput, modifiers, formulaConfig.params, ballisticV1);

    // Base 5 años: 15 * 1000 * 1 * (5*365) / 100_000 = 273.75 km
    // Mutado (20 cm, 2 veces/día): 20 * 1000 * 2 * (5*365) / 100_000 = 730.0 km
    expect(projection.baselineKm).toBeCloseTo(273.75, 4);
    expect(projection.projectedKm).toBeCloseTo(730.0, 4);
    expect(projection.deltaKm).toBeCloseTo(456.25, 4);
    expect(projection.deltaPercent).toBeCloseTo((456.25 / 273.75) * 100, 4);
  });

  it('horizonte 0 produce 0 km sin errores de división por cero', () => {
    const modifiers: WhatIfModifiers = {
      deltaSpanCm: 2,
      deltaFrequencyTimes: 1,
      horizonYears: 0,
    };

    const projection = computeWhatIf(baseInput, modifiers, formulaConfig.params, ballisticV1);

    expect(projection.baselineKm).toBe(0);
    expect(projection.projectedKm).toBe(0);
    expect(projection.deltaKm).toBe(0);
    expect(projection.deltaPercent).toBe(0);
  });
});
