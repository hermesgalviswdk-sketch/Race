import type { Landmark, LandmarkComparison } from '../models/progress.model';

/** Compara una distancia contra referencias del mundo. Función pura. */
export function compareLandmarks(km: number, landmarks: readonly Landmark[]): LandmarkComparison {
  const ratios = landmarks
    .filter((l) => l.mode === 'ratio')
    .map((landmark) => ({ landmark, times: km / landmark.km }));

  const passed = landmarks.filter((l) => l.mode === 'threshold' && km >= l.km);

  const nextGoal =
    landmarks
      .filter((l) => l.mode === 'goal' && km < l.km)
      .sort((a, b) => a.km - b.km)[0] ?? null;

  return { ratios, passed, nextGoal };
}
