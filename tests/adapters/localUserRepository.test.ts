import { describe, expect, it } from 'vitest';
import { LocalUserRepository } from '@/adapters/storage/LocalUserRepository';
import { migrateUserData } from '@/adapters/storage/migrations';
import { createDefaultProfile } from '@/core/models/user.model';

describe('Fase 5: Adaptador LocalUserRepository y Migraciones', () => {
  it('migrateUserData genera un perfil por defecto si los datos son nulos o inválidos', () => {
    const migrated = migrateUserData(null);
    expect(migrated.schemaVersion).toBe(1);
    expect(migrated.profiles.length).toBe(1);
    expect(migrated.activeProfileId).toBe(migrated.profiles[0]!.id);
  });

  it('LocalUserRepository inicializa con perfil por defecto y permite guardar nuevos perfiles', async () => {
    const repo = new LocalUserRepository();

    const profiles = await repo.getAllProfiles();
    expect(profiles.length).toBeGreaterThanOrEqual(1);

    const newProfile = createDefaultProfile('user-2', 'Gallo Master');
    newProfile.coins = 9999;
    await repo.saveProfile(newProfile);

    const saved = await repo.getProfileById('user-2');
    expect(saved).not.toBeNull();
    expect(saved?.name).toBe('Gallo Master');
    expect(saved?.coins).toBe(9999);
  });

  it('permite cambiar el perfil activo y eliminar perfiles', async () => {
    const repo = new LocalUserRepository();
    const p1 = createDefaultProfile('u1', 'Corredor 1');
    const p2 = createDefaultProfile('u2', 'Corredor 2');
    await repo.saveProfile(p1);
    await repo.saveProfile(p2);

    await repo.setActiveProfileId('u2');
    expect(await repo.getActiveProfileId()).toBe('u2');

    await repo.deleteProfile('u1');
    expect(await repo.getProfileById('u1')).toBeNull();
    expect(await repo.getProfileById('u2')).not.toBeNull();
  });
});
