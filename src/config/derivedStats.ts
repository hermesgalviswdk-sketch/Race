import type { RaceInput } from '@/core/models/race.model';

export interface DerivedStats {
  /** Velocidad punta decorativa en km/h calculada a partir de envergadura y gallo. */
  topSpeedKmh: number;
  /** Tipo de combustible satírico (ej. "MAÍZ 98", "MAÍZ PREMIUM", "GRANOS NITRO"). */
  fuelType: string;
}

/**
 * Genera estadísticas decorativas para el velocímetro y odómetro de pista.
 * No alteran la distancia balística ni la lógica de juego.
 */
export function computeDerivedStats(input: RaceInput, km: number): DerivedStats {
  const baseSpeed = 80;
  const spanBonus = Math.round(input.spanCm * 3.5);
  const roosterBonus = input.roosterId === 'blaze' ? 25 : input.roosterId === 'shadow' ? 15 : 10;
  const topSpeedKmh = baseSpeed + spanBonus + roosterBonus;

  let fuelType = 'MAÍZ 95';
  if (km >= 80) fuelType = 'MAÍZ 98 NITRO';
  else if (km >= 35) fuelType = 'MAÍZ 98';
  else if (km >= 5) fuelType = 'MAÍZ PLUS';

  return { topSpeedKmh, fuelType };
}
