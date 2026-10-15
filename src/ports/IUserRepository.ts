import type { UserProfile } from '@/core/models/user.model';

/**
 * Puerto de acceso al almacenamiento de perfiles de usuario.
 * Sigue el patrón Repository para desacoplar el origen de datos
 * (localStorage hoy, backend/Supabase mañana).
 */
export interface IUserRepository {
  /** Obtiene todos los perfiles de usuario almacenados. */
  getAllProfiles(): Promise<UserProfile[]>;
  /** Obtiene un perfil específico por su ID. */
  getProfileById(id: string): Promise<UserProfile | null>;
  /** Guarda o actualiza un perfil de usuario. */
  saveProfile(profile: UserProfile): Promise<void>;
  /** Elimina un perfil y sus datos asociados. */
  deleteProfile(id: string): Promise<void>;
  /** Obtiene el ID del perfil activo actual. */
  getActiveProfileId(): Promise<string | null>;
  /** Define qué perfil es el activo en la sesión. */
  setActiveProfileId(id: string): Promise<void>;
}
