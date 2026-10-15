export interface LeaderboardEntry {
  rank: number;
  roosterName: string;
  trainerName: string;
  km: number;
  tierName: string;
  avatarEmoji: string;
  isUser?: boolean;
}

export interface RankingResult {
  percentile: number;
  totalCompetitors: number;
  userRank: number;
  leaderboard: LeaderboardEntry[];
}
