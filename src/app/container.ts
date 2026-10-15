import type { IUserRepository } from '@/ports/IUserRepository';
import type { IRankingProvider } from '@/ports/IRankingProvider';
import type { IShareService } from '@/ports/IShareService';
import type { IAdService } from '@/ports/IAdService';
import { LocalUserRepository } from '@/adapters/storage/LocalUserRepository';
import { SimulatedRankingProvider } from '@/adapters/ranking/SimulatedRankingProvider';
import { WebShareService } from '@/adapters/share/WebShareService';
import { MockAdService } from '@/adapters/ads/MockAdService';

/**
 * COMPOSITION ROOT (Raíz de Composición)
 * Es el único punto de la aplicación donde se instancian los adaptadores concretos
 * y se inyectan a los puertos de la arquitectura.
 */
export interface ServiceContainer {
  userRepository: IUserRepository;
  rankingProvider: IRankingProvider;
  shareService: IShareService;
  adService: IAdService;
}

export const container: ServiceContainer = {
  userRepository: new LocalUserRepository(),
  rankingProvider: new SimulatedRankingProvider(),
  shareService: new WebShareService(),
  adService: new MockAdService(),
};
