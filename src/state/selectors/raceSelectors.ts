import type { AppState } from '../store';
import type { UserProfile } from '@/core/models/user.model';
import type { DistanceResult, ExplainStep } from '@/core/models/formula.model';
import type { MilestoneProgress, LandmarkComparison, Tier } from '@/core/models/progress.model';
import type { RaceInput } from '@/core/models/race.model';
import { formulaConfig } from '@/config/formula.config';
import { landmarks, milestones, tiers } from '@/config/data';
import { getFormula } from '@/core/formulas/registry';
import { evaluateMilestones } from '@/core/engines/milestoneEngine';
import { compareLandmarks } from '@/core/engines/landmarkEngine';
import { resolveTier } from '@/core/engines/tierEngine';
import { computeDerivedStats, type DerivedStats } from '@/config/derivedStats';

const defaultFallbackInput: RaceInput = {
  roosterId: 'goldie',
  spanCm: 15,
  frequency: { mode: 'daily', times: 3 },
  period: 'sixMonths',
};

export function selectActiveProfile(state: AppState): UserProfile | null {
  return state.profiles.find((p) => p.id === state.activeProfileId) ?? state.profiles[0] ?? null;
}

export function selectRaceInput(state: AppState): RaceInput {
  const profile = selectActiveProfile(state);
  return profile ? profile.raceInput : defaultFallbackInput;
}

export function selectDistanceResult(state: AppState): DistanceResult {
  const input = selectRaceInput(state);
  const formula = getFormula(formulaConfig.activeFormula);
  return formula.compute(input, formulaConfig.params);
}

export function selectMilestones(state: AppState): MilestoneProgress {
  const { km } = selectDistanceResult(state);
  return evaluateMilestones(km, milestones);
}

export function selectLandmarks(state: AppState): LandmarkComparison {
  const { km } = selectDistanceResult(state);
  return compareLandmarks(km, landmarks);
}

export function selectCurrentTier(state: AppState): Tier {
  const { km } = selectDistanceResult(state);
  return resolveTier(km, tiers);
}

export function selectDerivedStats(state: AppState): DerivedStats {
  const input = selectRaceInput(state);
  const { km } = selectDistanceResult(state);
  return computeDerivedStats(input, km);
}

export function selectExplainSteps(state: AppState): ExplainStep[] {
  const input = selectRaceInput(state);
  const formula = getFormula(formulaConfig.activeFormula);
  return formula.explain(input, formulaConfig.params);
}
