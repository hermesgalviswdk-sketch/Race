import type { UserProfile } from '@/core/models/user.model';
import { createDefaultProfile } from '@/core/models/user.model';

export const CURRENT_SCHEMA_VERSION = 1;

export interface StoredUserDataV1 {
  schemaVersion: 1;
  profiles: UserProfile[];
  activeProfileId: string | null;
}

/**
 * Valida y migra los datos crudos extraídos de almacenamiento hacia el esquema actual.
 * Si los datos están corruptos o vacíos, inicializa de forma segura un perfil por defecto.
 */
export function migrateUserData(raw: unknown): StoredUserDataV1 {
  const defaultProfile = createDefaultProfile();
  const fallback: StoredUserDataV1 = {
    schemaVersion: 1,
    profiles: [defaultProfile],
    activeProfileId: defaultProfile.id,
  };

  if (!raw || typeof raw !== 'object') {
    return fallback;
  }

  const candidate = raw as Partial<StoredUserDataV1> & { schemaVersion?: number };

  // Migración futura: if (candidate.schemaVersion === 2) { ... }
  if (Array.isArray(candidate.profiles) && candidate.profiles.length > 0) {
    const validProfiles = candidate.profiles.filter((p): p is UserProfile => Boolean(p && typeof p.id === 'string' && p.raceInput));
    if (validProfiles.length > 0) {
      const activeId =
        typeof candidate.activeProfileId === 'string' && validProfiles.some((p) => p.id === candidate.activeProfileId)
          ? candidate.activeProfileId
          : validProfiles[0]!.id;

      return {
        schemaVersion: 1,
        profiles: validProfiles,
        activeProfileId: activeId,
      };
    }
  }

  return fallback;
}
