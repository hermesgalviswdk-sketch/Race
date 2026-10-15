import type { AdPlacement } from '@/core/models/ad.model';

export interface AdPlacementConfig {
  enabled: boolean;
  frequencyMinutes: number;
}

export const adsConfig: {
  placements: Record<AdPlacement, AdPlacementConfig>;
  rewardCoins: number;
} = {
  placements: {
    banner_world: { enabled: true, frequencyMinutes: 0 },
    banner_lab: { enabled: true, frequencyMinutes: 0 },
    interstitial_race: { enabled: true, frequencyMinutes: 5 },
    rewarded_nitro: { enabled: true, frequencyMinutes: 0 },
  },
  rewardCoins: 250,
};
