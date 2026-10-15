import type { RankingResult } from '@/core/models/ranking.model';

export type { LeaderboardEntry, RankingResult } from '@/core/models/ranking.model';

export interface IRankingProvider {
  getRanking(km: number, trainerName?: string, roosterName?: string): Promise<RankingResult>;
}
