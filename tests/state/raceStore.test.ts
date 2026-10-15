import { beforeEach, describe, expect, it } from 'vitest';
import { useRaceStore } from '@/state/store';
import { LocalUserRepository } from '@/adapters/storage/LocalUserRepository';
import {
  selectActiveProfile,
  selectCurrentTier,
  selectDerivedStats,
  selectDistanceResult,
  selectMilestones,
} from '@/state/selectors/raceSelectors';

describe('Fase 6: Store Zustand y Selectores Reactivos', () => {
  let repo: LocalUserRepository;

  beforeEach(() => {
    repo = new LocalUserRepository();
  });

  it('hidrata usuarios y establece el perfil activo', async () => {
    const store = useRaceStore.getState();
    await store.hydrateUsers(repo);

    const state = useRaceStore.getState();
    expect(state.isHydrated).toBe(true);
    expect(state.profiles.length).toBeGreaterThanOrEqual(1);

    const active = selectActiveProfile(state);
    expect(active).not.toBeNull();
  });

  it('permite crear y alternar perfiles de usuario independientes', async () => {
    const store = useRaceStore.getState();
    await store.hydrateUsers(repo);

    const newProfile = await store.createProfile('Don Pollo', '🐔🔥', repo);
    expect(newProfile.name).toBe('Don Pollo');

    let state = useRaceStore.getState();
    expect(state.activeProfileId).toBe(newProfile.id);

    // Cambiar de perfil
    const firstProfileId = state.profiles[0]!.id;
    await store.switchProfile(firstProfileId, repo);

    state = useRaceStore.getState();
    expect(state.activeProfileId).toBe(firstProfileId);
  });

  it('actualizar envergadura o frecuencia recalcula automáticamente la distancia en tiempo real', async () => {
    const store = useRaceStore.getState();
    await store.hydrateUsers(repo);

    // Establecer 15 cm, 3 veces al día, 6 meses (caso Stitch = 81.0 km)
    await store.setSpanCm(15, repo);
    await store.setFrequency({ mode: 'daily', times: 3 }, repo);
    await store.setPeriod('sixMonths', undefined, repo);

    let state = useRaceStore.getState();
    let distance = selectDistanceResult(state);
    expect(distance.km).toBeCloseTo(81.0, 4);

    // Modificar a 30 cm (debe duplicar la distancia a 162.0 km)
    await store.setSpanCm(30, repo);
    state = useRaceStore.getState();
    distance = selectDistanceResult(state);
    expect(distance.km).toBeCloseTo(162.0, 4);

    // Verificar que los hitos y tiers se actualizaron automáticamente
    const milestones = selectMilestones(state);
    expect(milestones.unlocked.map((m) => m.id)).toContain('country'); // 80 km superado

    const tier = selectCurrentTier(state);
    expect(tier.id).toBe('supersonic-alpha'); // 100+ km

    const stats = selectDerivedStats(state);
    expect(stats.fuelType).toBe('MAÍZ 98 NITRO');
  });

  it('permite desbloquear hitos y sumar monedas al perfil activo', async () => {
    const store = useRaceStore.getState();
    await store.hydrateUsers(repo);

    const initialCoins = selectActiveProfile(useRaceStore.getState())?.coins ?? 0;
    await store.addCoins(500, repo);

    const updatedProfile = selectActiveProfile(useRaceStore.getState());
    expect(updatedProfile?.coins).toBe(initialCoins + 500);

    await store.unlockMilestone('farm', repo);
    const profileWithMilestone = selectActiveProfile(useRaceStore.getState());
    expect(profileWithMilestone?.unlockedMilestoneIds).toContain('farm');
  });
});
