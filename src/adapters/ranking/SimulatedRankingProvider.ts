import type { IRankingProvider, LeaderboardEntry, RankingResult } from '@/ports/IRankingProvider';

export class SimulatedRankingProvider implements IRankingProvider {
  private readonly totalRacers = 18450;

  async getRanking(
    userKm: number,
    trainerName = 'Tú',
    roosterName = 'Campeón'
  ): Promise<RankingResult> {
    // Curva logarítmica para calcular percentil realista
    // 0 km -> Percentil 99 (abajo)
    // 10 km -> Percentil 60
    // 81 km -> Percentil 12 (Top 12%)
    // 200 km -> Percentil 2 (Top 2%)
    const clampedKm = Math.max(0.1, userKm);
    const scoreFactor = Math.min(0.99, Math.max(0.01, 1 - Math.log10(clampedKm * 1.5 + 1) / 2.45));
    const percentile = Math.max(1, Math.round(scoreFactor * 100));
    const userRank = Math.max(1, Math.round((percentile / 100) * this.totalRacers));

    const mockCompetitors: Omit<LeaderboardEntry, 'rank' | 'isUser'>[] = [
      { roosterName: 'Relámpago Azteca', trainerName: 'Don Aurelio', km: 245.5, tierName: 'Deidad Balística', avatarEmoji: '⚡🐓' },
      { roosterName: 'Turbo Espolón', trainerName: 'Capitán Pluma', km: 182.0, tierName: 'Deidad Balística', avatarEmoji: '🔥🐓' },
      { roosterName: 'Don Furia Prime', trainerName: 'Master Kiko', km: 115.4, tierName: 'Cohete Plumífero', avatarEmoji: '👑🐓' },
      { roosterName: 'Blaze Sónico', trainerName: 'Doña Meche', km: 92.1, tierName: 'Cohete Plumífero', avatarEmoji: '🚀🐓' },
      { roosterName: 'Pico de Oro', trainerName: 'El Ingeniero', km: 64.8, tierName: 'Campeón Regional', avatarEmoji: '🥇🐓' },
      { roosterName: 'Centella Criolla', trainerName: 'Sargento Maíz', km: 45.2, tierName: 'Campeón Regional', avatarEmoji: '🌽🐓' },
      { roosterName: 'Correcaminos Jr', trainerName: 'Vecino Carlos', km: 18.0, tierName: 'Corredor Callejero', avatarEmoji: '👟🐓' },
    ];

    // Construir la tabla clasificatoria intercalando al usuario según su kilometraje
    const all = [
      ...mockCompetitors.map((c) => ({ ...c, isUser: false })),
      {
        roosterName,
        trainerName,
        km: Number(userKm.toFixed(1)),
        tierName: userKm >= 75 ? 'Cohete Plumífero' : userKm >= 25 ? 'Campeón Regional' : 'Corredor Callejero',
        avatarEmoji: '🐓',
        isUser: true,
      },
    ].sort((a, b) => b.km - a.km);

    const leaderboard: LeaderboardEntry[] = all.map((entry, index) => ({
      ...entry,
      rank: index + 1,
    }));

    return {
      percentile,
      totalCompetitors: this.totalRacers,
      userRank,
      leaderboard,
    };
  }
}
