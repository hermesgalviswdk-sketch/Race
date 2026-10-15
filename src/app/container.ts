import type { IUserRepository } from '@/ports/IUserRepository';
import type { IRankingProvider } from '@/ports/IRankingProvider';
import type { IShareService } from '@/ports/IShareService';
import { LocalUserRepository } from '@/adapters/storage/LocalUserRepository';
import { SimulatedRankingProvider } from '@/adapters/ranking/SimulatedRankingProvider';
import { WebShareService } from '@/adapters/share/WebShareService';

/**
 * COMPOSITION ROOT (Raíz de Composición)
 * Es el único punto de la aplicación donde se instancian los adaptadores concretos
 * y se inyectan a los puertos de la arquitectura.
 */
export interface ServiceContainer {
  userRepository: IUserRepository;
  rankingProvider: IRankingProvider;
  shareService: IShareService;
}

export const container: ServiceContainer = {
  userRepository: new LocalUserRepository(),
  rankingProvider: new SimulatedRankingProvider(),
  shareService: new WebShareService(),
};
