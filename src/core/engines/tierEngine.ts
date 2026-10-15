import type { Tier } from '../models/progress.model';

/** Devuelve el rango más alto cuyo umbral `fromKm` ya fue alcanzado. Función pura. */
export function resolveTier(km: number, tiers: readonly Tier[]): Tier {
  const sorted = [...tiers].sort((a, b) => a.fromKm - b.fromKm);
  const reached = sorted.filter((t) => km >= t.fromKm);
  const tier = reached[reached.length - 1] ?? sorted[0];
  if (!tier) throw new Error('No hay rangos configurados.');
  return tier;
}
