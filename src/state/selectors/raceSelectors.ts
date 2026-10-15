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

// --- SELECTORES MEMOIZADOS PARA EVITAR BUCLES INFINITOS EN ZUSTAND / REACT 19 ---

let lastDistanceInput: RaceInput | null = null;
let lastDistanceFormulaId: string | null = null;
let lastDistanceResult: DistanceResult | null = null;

export function selectDistanceResult(state: AppState): DistanceResult {
  const input = selectRaceInput(state);
  const formulaId = formulaConfig.activeFormula;

  if (lastDistanceInput === input && lastDistanceFormulaId === formulaId && lastDistanceResult) {
    return lastDistanceResult;
  }

  const formula = getFormula(formulaId);
  lastDistanceInput = input;
  lastDistanceFormulaId = formulaId;
  lastDistanceResult = formula.compute(input, formulaConfig.params);
  return lastDistanceResult;
}

let lastMilestonesKm: number | null = null;
let lastMilestonesResult: MilestoneProgress | null = null;

export function selectMilestones(state: AppState): MilestoneProgress {
  const { km } = selectDistanceResult(state);
  if (lastMilestonesKm === km && lastMilestonesResult) {
    return lastMilestonesResult;
  }
  lastMilestonesKm = km;
  lastMilestonesResult = evaluateMilestones(km, milestones);
  return lastMilestonesResult;
}

let lastLandmarksKm: number | null = null;
let lastLandmarksResult: LandmarkComparison | null = null;

export function selectLandmarks(state: AppState): LandmarkComparison {
  const { km } = selectDistanceResult(state);
  if (lastLandmarksKm === km && lastLandmarksResult) {
    return lastLandmarksResult;
  }
  lastLandmarksKm = km;
  lastLandmarksResult = compareLandmarks(km, landmarks);
  return lastLandmarksResult;
}

let lastTierKm: number | null = null;
let lastTierResult: Tier | null = null;

export function selectCurrentTier(state: AppState): Tier {
  const { km } = selectDistanceResult(state);
  if (lastTierKm === km && lastTierResult) {
    return lastTierResult;
  }
  lastTierKm = km;
  lastTierResult = resolveTier(km, tiers);
  return lastTierResult;
}

let lastStatsInput: RaceInput | null = null;
let lastStatsKm: number | null = null;
let lastStatsResult: DerivedStats | null = null;

export function selectDerivedStats(state: AppState): DerivedStats {
  const input = selectRaceInput(state);
  const { km } = selectDistanceResult(state);
  if (lastStatsInput === input && lastStatsKm === km && lastStatsResult) {
    return lastStatsResult;
  }
  lastStatsInput = input;
  lastStatsKm = km;
  lastStatsResult = computeDerivedStats(input, km);
  return lastStatsResult;
}

let lastExplainInput: RaceInput | null = null;
let lastExplainFormulaId: string | null = null;
let lastExplainResult: ExplainStep[] | null = null;

export function selectExplainSteps(state: AppState): ExplainStep[] {
  const input = selectRaceInput(state);
  const formulaId = formulaConfig.activeFormula;
  if (lastExplainInput === input && lastExplainFormulaId === formulaId && lastExplainResult) {
    return lastExplainResult;
  }
  const formula = getFormula(formulaId);
  lastExplainInput = input;
  lastExplainFormulaId = formulaId;
  lastExplainResult = formula.explain(input, formulaConfig.params);
  return lastExplainResult;
}
