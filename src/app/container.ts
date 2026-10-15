import type { IUserRepository } from '@/ports/IUserRepository';
import { LocalUserRepository } from '@/adapters/storage/LocalUserRepository';

/**
 * COMPOSITION ROOT (Raíz de Composición)
 * Es el único punto de la aplicación donde se instancian los adaptadores concretos
 * y se inyectan a los puertos de la arquitectura.
 *
 * Para migrar de localStorage a un backend (Supabase, Firebase, REST API):
 * 1. Crear el nuevo adaptador que implemente IUserRepository.
 * 2. Reemplazar `new LocalUserRepository()` por el nuevo adaptador aquí abajo.
 */
export interface ServiceContainer {
  userRepository: IUserRepository;
}

export const container: ServiceContainer = {
  userRepository: new LocalUserRepository(),
};
