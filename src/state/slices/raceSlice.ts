import type { StateCreator } from 'zustand';
import type { Frequency, LifetimeRange, PeriodKind, RaceInput, RoosterId } from '@/core/models/race.model';
import type { IUserRepository } from '@/ports/IUserRepository';
import type { UserSlice } from './userSlice';

export interface RaceSlice {
  setRoosterId: (roosterId: RoosterId, repo: IUserRepository) => Promise<void>;
  setSpanCm: (spanCm: number, repo: IUserRepository) => Promise<void>;
  setFrequency: (frequency: Frequency, repo: IUserRepository) => Promise<void>;
  setPeriod: (period: PeriodKind, lifetimeRange: LifetimeRange | undefined, repo: IUserRepository) => Promise<void>;
  updateRaceInput: (updater: (prev: RaceInput) => RaceInput, repo: IUserRepository) => Promise<void>;
  unlockMilestone: (milestoneId: string, repo: IUserRepository) => Promise<void>;
  addCoins: (amount: number, repo: IUserRepository) => Promise<void>;
}

export const createRaceSlice: StateCreator<UserSlice & RaceSlice, [], [], RaceSlice> = (_set, get) => ({
  updateRaceInput: async (updater, repo) => {
    await get().updateCurrentProfile(
      (current) => ({
        ...current,
        raceInput: updater(current.raceInput),
      }),
      repo,
    );
  },

  setRoosterId: async (roosterId, repo) => {
    await get().updateRaceInput((prev) => ({ ...prev, roosterId }), repo);
  },

  setSpanCm: async (spanCm, repo) => {
    await get().updateRaceInput((prev) => ({ ...prev, spanCm }), repo);
  },

  setFrequency: async (frequency, repo) => {
    await get().updateRaceInput((prev) => ({ ...prev, frequency }), repo);
  },

  setPeriod: async (period, lifetimeRange, repo) => {
    await get().updateRaceInput((prev) => ({ ...prev, period, lifetimeRange }), repo);
  },

  unlockMilestone: async (milestoneId, repo) => {
    await get().updateCurrentProfile((current) => {
      if (current.unlockedMilestoneIds.includes(milestoneId)) return current;
      return {
        ...current,
        unlockedMilestoneIds: [...current.unlockedMilestoneIds, milestoneId],
      };
    }, repo);
  },

  addCoins: async (amount, repo) => {
    await get().updateCurrentProfile(
      (current) => ({
        ...current,
        coins: Math.max(0, current.coins + amount),
      }),
      repo,
    );
  },
});
