import type { DistanceResult, ExplainStep, FormulaParams } from '../models/formula.model';
import type { RaceInput } from '../models/race.model';

/**
 * Contrato de una fórmula de distancia. Para cambiar el cálculo del juego:
 * crear una nueva implementación, registrarla en registry.ts y apuntar
 * `activeFormula` en src/config/formula.config.ts.
 */
export interface DistanceFormula {
  readonly id: string;
  readonly version: number;
  compute(input: RaceInput, params: FormulaParams): DistanceResult;
  /** Pasos legibles; la pantalla de Pista y el Laboratorio los muestran tal cual. */
  explain(input: RaceInput, params: FormulaParams): ExplainStep[];
}
