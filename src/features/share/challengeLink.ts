export interface ChallengeData {
  km: number;
  roosterName: string;
  trainerName: string;
}

export function buildChallengeUrl(km: number, roosterName: string, trainerName: string): string {
  const baseUrl = typeof window !== 'undefined' ? window.location.origin + window.location.pathname : '';
  const params = new URLSearchParams({
    reto: '1',
    km: km.toFixed(1),
    gallo: roosterName,
    retador: trainerName,
  });
  return `${baseUrl}?${params.toString()}`;
}

export function parseChallengeFromUrl(search: string): ChallengeData | null {
  try {
    const params = new URLSearchParams(search);
    if (!params.get('reto')) return null;

    const km = parseFloat(params.get('km') || '0');
    const roosterName = params.get('gallo') || 'Campeón Rival';
    const trainerName = params.get('retador') || 'Entrenador Rival';

    if (km <= 0) return null;

    return { km, roosterName, trainerName };
  } catch {
    return null;
  }
}
