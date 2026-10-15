import type { IUserRepository } from '@/ports/IUserRepository';
import type { UserProfile } from '@/core/models/user.model';
import { CURRENT_SCHEMA_VERSION, migrateUserData, type StoredUserDataV1 } from './migrations';

const STORAGE_KEY = 'the_cock_race_user_data_v1';

export class LocalUserRepository implements IUserRepository {
  private inMemoryFallback: StoredUserDataV1 | null = null;

  private isLocalStorageAvailable(): boolean {
    return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
  }

  private readStorage(): StoredUserDataV1 {
    if (!this.isLocalStorageAvailable()) {
      if (!this.inMemoryFallback) {
        this.inMemoryFallback = migrateUserData(null);
      }
      return this.inMemoryFallback;
    }

    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      return migrateUserData(parsed);
    } catch {
      return migrateUserData(null);
    }
  }

  private writeStorage(data: StoredUserDataV1): void {
    if (!this.isLocalStorageAvailable()) {
      this.inMemoryFallback = data;
      return;
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      this.inMemoryFallback = data;
    }
  }

  async getAllProfiles(): Promise<UserProfile[]> {
    const data = this.readStorage();
    return data.profiles;
  }

  async getProfileById(id: string): Promise<UserProfile | null> {
    const data = this.readStorage();
    return data.profiles.find((p) => p.id === id) ?? null;
  }

  async saveProfile(profile: UserProfile): Promise<void> {
    const data = this.readStorage();
    const index = data.profiles.findIndex((p) => p.id === profile.id);

    const updatedProfile: UserProfile = {
      ...profile,
      updatedAt: new Date().toISOString(),
    };

    let updatedProfiles: UserProfile[];
    if (index >= 0) {
      updatedProfiles = [...data.profiles];
      updatedProfiles[index] = updatedProfile;
    } else {
      updatedProfiles = [...data.profiles, updatedProfile];
    }

    this.writeStorage({
      schemaVersion: CURRENT_SCHEMA_VERSION,
      profiles: updatedProfiles,
      activeProfileId: data.activeProfileId ?? updatedProfile.id,
    });
  }

  async deleteProfile(id: string): Promise<void> {
    const data = this.readStorage();
    const remaining = data.profiles.filter((p) => p.id !== id);

    let nextActiveId = data.activeProfileId;
    if (data.activeProfileId === id) {
      nextActiveId = remaining[0]?.id ?? null;
    }

    this.writeStorage({
      schemaVersion: CURRENT_SCHEMA_VERSION,
      profiles: remaining,
      activeProfileId: nextActiveId,
    });
  }

  async getActiveProfileId(): Promise<string | null> {
    const data = this.readStorage();
    return data.activeProfileId;
  }

  async setActiveProfileId(id: string): Promise<void> {
    const data = this.readStorage();
    if (data.profiles.some((p) => p.id === id)) {
      this.writeStorage({
        ...data,
        activeProfileId: id,
      });
    }
  }
}
