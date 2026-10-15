import { describe, expect, it } from 'vitest';
import { useRaceStore } from '@/state/store';
import { container } from '@/app/container';
import {
  selectActiveProfile,
  selectCurrentTier,
  selectDerivedStats,
  selectDistanceResult,
  selectExplainSteps,
  selectLandmarks,
  selectMilestones,
} from '@/state/selectors/raceSelectors';
import { computeWhatIf } from '@/core/engines/whatIf';
import { getFormula } from '@/core/formulas/registry';
import { formulaConfig } from '@/config/formula.config';
import { availableThemes, getThemeById } from '@/config/themes';
import { buildChallengeUrl, parseChallengeFromUrl } from '@/features/share/challengeLink';

describe('The Cock Race Game - Full Game Loop (End-to-End Core Verification)', () => {
  it('completes the entire user journey seamlessly', async () => {
    // 1. Hidratación del usuario inicial
    await useRaceStore.getState().hydrateUsers(container.userRepository);
    const initialProfile = selectActiveProfile(useRaceStore.getState());
    expect(initialProfile).not.toBeNull();
    expect(initialProfile?.coins).toBe(4250);

    // 2. Configuración en Paddock (Golden Case: Blaze, 15cm, 3x diario, 6 meses)
    await useRaceStore.getState().setRoosterId('blaze', container.userRepository);
    await useRaceStore.getState().setSpanCm(15, container.userRepository);
    await useRaceStore.getState().setFrequency({ mode: 'daily', times: 3 }, container.userRepository);
    await useRaceStore.getState().setPeriod('sixMonths', undefined, container.userRepository);

    // 3. Telemetría de Pista y Odómetro
    const distance = selectDistanceResult(useRaceStore.getState());
    expect(distance.km).toBe(81.0); // Exact Golden Case match!

    const stats = selectDerivedStats(useRaceStore.getState());
    expect(stats.topSpeedKmh).toBeGreaterThan(0);
    expect(stats.fuelType).toBeTruthy();

    const milestones = selectMilestones(useRaceStore.getState());
    expect(milestones.unlocked.length).toBe(3);
    expect(milestones.unlocked.some((m) => m.name === 'Cruzó el País Entero')).toBe(true);
    expect(milestones.locked.some((m) => m.name === 'Órbita Lunar Plumífera')).toBe(true);

    const steps = selectExplainSteps(useRaceStore.getState());
    expect(steps.length).toBeGreaterThan(2);

    // 4. Comparador Mundial
    const landmarks = selectLandmarks(useRaceStore.getState());
    const everest = landmarks.ratios.find((r) => r.landmark.id === 'everest');
    expect(everest).toBeDefined();
    expect(Number(everest?.times.toFixed(1))).toBe(9.2); // 81.0 / 8.848 = 9.154 -> 9.2

    const wall = landmarks.passed.find((p) => p.id === 'great-wall');
    expect(wall).toBeDefined(); // 21.1 km is passed by 81.0 km

    // 5. Tier de Competencia
    const tier = selectCurrentTier(useRaceStore.getState());
    expect(tier.name).toBe('Espolón de Hierro');

    // 6. Laboratorio Biomecánico (What-If)
    const formula = getFormula(formulaConfig.activeFormula);
    const whatIfProjection = computeWhatIf(
      useRaceStore.getState().profiles[0]!.raceInput,
      { deltaSpanCm: 5, deltaFrequencyTimes: 1, horizonYears: 2 },
      formulaConfig.params,
      formula
    );
    expect(whatIfProjection.projectedKm).toBeGreaterThan(whatIfProjection.baselineKm);
    expect(whatIfProjection.deltaPercent).toBeGreaterThan(0);

    // 7. Desafío Viral y Comunidad
    const challengeUrl = buildChallengeUrl(distance.km, 'BLAZE', 'Hermes');
    const searchPart = challengeUrl.substring(challengeUrl.indexOf('?'));
    const parsedChallenge = parseChallengeFromUrl(searchPart);
    expect(parsedChallenge).toEqual({
      km: 81.0,
      roosterName: 'BLAZE',
      trainerName: 'Hermes',
    });

    const ranking = await container.rankingProvider.getRanking(81.0, 'Hermes', 'BLAZE');
    expect(ranking.percentile).toBeLessThanOrEqual(20); // Top 20%
    expect(ranking.leaderboard.length).toBeGreaterThanOrEqual(5);

    // 8. Temas Dinámicos
    expect(availableThemes.length).toBe(3);
    const cyberTheme = getThemeById('cyber-rooster');
    expect(cyberTheme.colors.primary).toBe('#00f0ff');
  });
});
