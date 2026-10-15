import type { StateCreator } from 'zustand';
import type { UserProfile } from '@/core/models/user.model';
import { createDefaultProfile } from '@/core/models/user.model';
import type { IUserRepository } from '@/ports/IUserRepository';

export interface UserSlice {
  profiles: UserProfile[];
  activeProfileId: string | null;
  isHydrated: boolean;
  repo: IUserRepository | null;

  hydrateUsers: (repo: IUserRepository) => Promise<void>;
  switchProfile: (id: string, repo?: IUserRepository) => Promise<void>;
  createProfile: (name: string, avatarEmoji: string, repo?: IUserRepository) => Promise<UserProfile>;
  deleteProfile: (id: string, repo?: IUserRepository) => Promise<void>;
  updateCurrentProfile: (updater: (prev: UserProfile) => UserProfile, repo?: IUserRepository) => Promise<void>;
}

export const createUserSlice: StateCreator<UserSlice, [], [], UserSlice> = (set, get) => ({
  profiles: [],
  activeProfileId: null,
  isHydrated: false,
  repo: null,

  hydrateUsers: async (repo: IUserRepository) => {
    const profiles = await repo.getAllProfiles();
    let activeId = await repo.getActiveProfileId();

    if (profiles.length === 0) {
      const defaultProf = createDefaultProfile();
      await repo.saveProfile(defaultProf);
      await repo.setActiveProfileId(defaultProf.id);
      set({ profiles: [defaultProf], activeProfileId: defaultProf.id, isHydrated: true, repo });
      return;
    }

    if (!activeId || !profiles.some((p) => p.id === activeId)) {
      activeId = profiles[0]!.id;
      await repo.setActiveProfileId(activeId);
    }

    set({ profiles, activeProfileId: activeId, isHydrated: true, repo });
  },

  switchProfile: async (id: string, repo?: IUserRepository) => {
    const activeRepo = repo ?? get().repo;
    const { profiles } = get();
    if (profiles.some((p) => p.id === id)) {
      if (activeRepo) await activeRepo.setActiveProfileId(id);
      set({ activeProfileId: id });
    }
  },

  createProfile: async (name: string, avatarEmoji: string, repo?: IUserRepository) => {
    const activeRepo = repo ?? get().repo;
    const id = `user-${Date.now()}`;
    const newProfile: UserProfile = {
      ...createDefaultProfile(id, name),
      avatarEmoji,
    };

    if (activeRepo) {
      await activeRepo.saveProfile(newProfile);
      await activeRepo.setActiveProfileId(newProfile.id);
    }

    set((state) => ({
      profiles: [...state.profiles, newProfile],
      activeProfileId: newProfile.id,
    }));

    return newProfile;
  },

  deleteProfile: async (id: string, repo?: IUserRepository) => {
    const activeRepo = repo ?? get().repo;
    const { profiles, activeProfileId } = get();
    if (profiles.length <= 1) {
      return;
    }

    if (activeRepo) {
      await activeRepo.deleteProfile(id);
    }

    const remaining = profiles.filter((p) => p.id !== id);
    const nextActive = activeProfileId === id ? remaining[0]!.id : activeProfileId;

    if (nextActive && activeRepo) {
      await activeRepo.setActiveProfileId(nextActive);
    }

    set({ profiles: remaining, activeProfileId: nextActive });
  },

  updateCurrentProfile: async (updater, repo) => {
    const activeRepo = repo ?? get().repo;
    const { profiles, activeProfileId } = get();
    const current = profiles.find((p) => p.id === activeProfileId);
    if (!current) return;

    const updated = updater(current);
    if (activeRepo) {
      await activeRepo.saveProfile(updated);
    }

    set({
      profiles: profiles.map((p) => (p.id === updated.id ? updated : p)),
    });
  },
});
