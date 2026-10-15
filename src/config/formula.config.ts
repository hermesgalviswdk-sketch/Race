import type { FormulaParams } from '@/core/models/formula.model';

/**
 * Todo lo ajustable de la fórmula. Ver docs/spec.md sección 3.
 * Para usar otra fórmula: registrarla en core/formulas/registry.ts y cambiar `activeFormula`.
 */
export const formulaConfig: { activeFormula: string; params: FormulaParams } = {
  activeFormula: 'ballistic-v1',
  params: {
    stridesPerSession: 1000,
    cmPerKm: 100_000,
    daysPerYear: 365,
    periodDays: { month: 30, sixMonths: 180, year: 365 },
    roosterModifier: { shadow: 1, goldie: 1, blaze: 1 },
  },
};
