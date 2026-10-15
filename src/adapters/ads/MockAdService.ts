import type { AdPlacement, IAdService, RewardResult } from '@/ports/IAdService';
import { adsConfig } from '@/config/ads.config';
import { featureFlags } from '@/config/featureFlags';

export class MockAdService implements IAdService {
  private lastShownTimestamps: Partial<Record<AdPlacement, number>> = {};

  canShow(placement: AdPlacement): boolean {
    if (!featureFlags.adsEnabled) return false;
    const config = adsConfig.placements[placement];
    if (!config || !config.enabled) return false;

    if (config.frequencyMinutes > 0) {
      const lastShown = this.lastShownTimestamps[placement];
      if (lastShown) {
        const elapsedMinutes = (Date.now() - lastShown) / (1000 * 60);
        if (elapsedMinutes < config.frequencyMinutes) {
          return false;
        }
      }
    }

    return true;
  }

  async showInterstitial(placement: AdPlacement): Promise<boolean> {
    if (!this.canShow(placement)) return false;
    this.lastShownTimestamps[placement] = Date.now();
    return true;
  }

  async showRewarded(placement: AdPlacement): Promise<RewardResult> {
    if (!featureFlags.adsEnabled) {
      return { rewarded: false };
    }
    this.lastShownTimestamps[placement] = Date.now();
    return {
      rewarded: true,
      rewardType: 'coins',
      amount: adsConfig.rewardCoins,
    };
  }
}
