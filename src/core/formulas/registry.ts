import type { DistanceFormula } from './DistanceFormula';
import { ballisticV1 } from './ballisticV1';

/** Registro de fórmulas disponibles. Agregar aquí cualquier fórmula nueva. */
const formulas: Record<string, DistanceFormula> = {
  [ballisticV1.id]: ballisticV1,
};

export function getFormula(id: string): DistanceFormula {
  const formula = formulas[id];
  if (!formula) {
    throw new Error(`Fórmula desconocida: "${id}". Disponibles: ${Object.keys(formulas).join(', ')}`);
  }
  return formula;
}
