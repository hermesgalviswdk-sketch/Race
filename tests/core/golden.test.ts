import { describe, expect, it } from 'vitest';
import golden from '../../docs/golden-cases.json';
import { formulaConfig } from '@/config/formula.config';
import { landmarks, milestones, tiers } from '@/config/data';
import { getFormula } from '@/core/formulas/registry';
import { evaluateMilestones } from '@/core/engines/milestoneEngine';
import { compareLandmarks } from '@/core/engines/landmarkEngine';
import { resolveTier } from '@/core/engines/tierEngine';
import type { RaceInput } from '@/core/models/race.model';

const formula = getFormula(formulaConfig.activeFormula);

describe('Fórmula de distancia (casos dorados)', () => {
  it.each(golden.distance)('$name', ({ input, expectedKm }) => {
    const { km } = formula.compute(input as RaceInput, formulaConfig.params);
    expect(km).toBeCloseTo(expectedKm, 6);
  });

  it('un rango de edades invertido no produce distancia negativa', () => {
    const input: RaceInput = {
      roosterId: 'goldie',
      spanCm: 15,
      frequency: { mode: 'daily', times: 1 },
      period: 'lifetime',
      lifetimeRange: { fromAge: 23, toAge: 16 },
    };
    expect(formula.compute(input, formulaConfig.params).km).toBe(0);
  });

  it('lifetime sin rango de edades da cero', () => {
    const input: RaceInput = {
      roosterId: 'goldie',
      spanCm: 15,
      frequency: { mode: 'daily', times: 1 },
      period: 'lifetime',
    };
    expect(formula.compute(input, formulaConfig.params).km).toBe(0);
  });

  it('explain() termina con la distancia calculada', () => {
    const input = golden.distance[0]!.input as RaceInput;
    const steps = formula.explain(input, formulaConfig.params);
    expect(steps[steps.length - 1]!.value).toBe('81.00 km');
  });
});

describe('Hitos (casos dorados)', () => {
  it.each(golden.milestones)('con $km km', ({ km, unlocked, locked, missingForNext }) => {
    const result = evaluateMilestones(km, milestones);
    expect(result.unlocked.map((m) => m.id)).toEqual(unlocked);
    expect(result.locked.map((m) => m.id)).toEqual(locked);
    if (missingForNext === null) expect(result.next).toBeNull();
    else expect(result.next!.missingKm).toBeCloseTo(missingForNext, 6);
  });
});

describe('Comparaciones mundiales (caso dorado)', () => {
  const [g] = golden.landmarks;
  const result = compareLandmarks(g!.km, landmarks);
  const times = (id: string) => result.ratios.find((r) => r.landmark.id === id)!.times;

  it('calcula cuántas veces cabe en cada referencia', () => {
    expect(times('everest')).toBeCloseTo(g!.everestTimes, 1);
    expect(times('channel')).toBeCloseTo(g!.channelTimes, 1);
    expect(times('marathon')).toBeCloseTo(g!.marathonTimes, 2);
  });

  it('lista las referencias superadas y la siguiente meta', () => {
    expect(result.passed.map((l) => l.id)).toEqual(g!.passed);
    expect(result.nextGoal?.id).toBe(g!.nextGoal);
  });

  it('con 0 km no supera nada y la siguiente meta es la más cercana', () => {
    const zero = compareLandmarks(0, landmarks);
    expect(zero.passed).toEqual([]);
    expect(zero.nextGoal?.id).toBe('mariana');
  });
});

describe('Rangos', () => {
  it.each([
    [0, 'sleepy-chick'],
    [4.99, 'sleepy-chick'],
    [5, 'barnyard-rooster'],
    [83.2, 'iron-spur'],
    [100, 'supersonic-alpha'],
    [99999, 'supersonic-alpha'],
  ])('%s km -> %s', (km, id) => {
    expect(resolveTier(km, tiers).id).toBe(id);
  });
});
