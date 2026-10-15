/** Hito de pista: se desbloquea al alcanzar `km`. */
export interface Milestone {
  id: string;
  name: string;
  km: number;
}

export interface MilestoneProgress {
  unlocked: Milestone[];
  locked: Array<Milestone & { missingKm: number }>;
  next: (Milestone & { missingKm: number }) | null;
}

/** Rango del jugador según su kilometraje. */
export interface Tier {
  id: string;
  name: string;
  fromKm: number;
}

/**
 * Referencia del mundo para comparar distancias.
 * - threshold: se muestra como "superada" o no.
 * - ratio:     se muestra cuántas veces cabe la distancia del jugador.
 * - goal:      meta futura; la más cercana no alcanzada es la "siguiente meta".
 */
export type LandmarkMode = 'threshold' | 'ratio' | 'goal';

export interface Landmark {
  id: string;
  name: string;
  km: number;
  mode: LandmarkMode;
}

export interface LandmarkComparison {
  ratios: Array<{ landmark: Landmark; times: number }>;
  passed: Landmark[];
  nextGoal: Landmark | null;
}
