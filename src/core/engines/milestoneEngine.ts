import type { Milestone, MilestoneProgress } from '../models/progress.model';

/** Evalúa qué hitos están desbloqueados para una distancia dada. Función pura. */
export function evaluateMilestones(km: number, milestones: readonly Milestone[]): MilestoneProgress {
  const sorted = [...milestones].sort((a, b) => a.km - b.km);
  const unlocked = sorted.filter((m) => km >= m.km);
  const locked = sorted
    .filter((m) => km < m.km)
    .map((m) => ({ ...m, missingKm: m.km - km }));
  return { unlocked, locked, next: locked[0] ?? null };
}
