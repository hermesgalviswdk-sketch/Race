export type AdPlacement = 'banner_world' | 'banner_lab' | 'interstitial_race' | 'rewarded_nitro';

export interface RewardResult {
  rewarded: boolean;
  rewardType?: 'coins' | 'nitro';
  amount?: number;
}
