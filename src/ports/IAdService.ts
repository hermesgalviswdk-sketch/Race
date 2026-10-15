import type { AdPlacement, RewardResult } from '@/core/models/ad.model';

export type { AdPlacement, RewardResult } from '@/core/models/ad.model';

export interface IAdService {
  canShow(placement: AdPlacement): boolean;
  showInterstitial(placement: AdPlacement): Promise<boolean>;
  showRewarded(placement: AdPlacement): Promise<RewardResult>;
}
