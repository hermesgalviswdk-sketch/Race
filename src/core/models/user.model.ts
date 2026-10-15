import type { RaceInput } from './race.model';

export interface UserProfile {
  /** Identificador único del perfil (UUID o timestamp string). */
  id: string;
  /** Nombre del entrenador/jugador. */
  name: string;
  /** Emoji o icono de avatar. */
  avatarEmoji: string;
  /** Fecha ISO de creación del perfil. */
  createdAt: string;
  /** Fecha ISO de última modificación. */
  updatedAt: string;
  /** Entradas de carrera configuradas para este perfil (gallo, envergadura, frecuencia, periodo). */
  raceInput: RaceInput;
  /** Monedas virtuales ganadas por hitos y actividad. */
  coins: number;
  /** IDs de hitos que el usuario ya ha desbloqueado. */
  unlockedMilestoneIds: string[];
  /** Días consecutivos de racha de actividad. */
  streakDays: number;
  /** ID del tema visual preferido por este perfil (opcional). */
  preferredThemeId?: string;
}

/** Perfil predeterminado para nuevos jugadores o usuarios invitados. */
export function createDefaultProfile(id: string = 'default-user', name: string = 'Entrenador Novato'): UserProfile {
  const now = new Date().toISOString();
  return {
    id,
    name,
    avatarEmoji: '🤠🐓',
    createdAt: now,
    updatedAt: now,
    raceInput: {
      roosterId: 'goldie',
      spanCm: 15,
      frequency: { mode: 'daily', times: 3 },
      period: 'sixMonths',
    },
    coins: 4250,
    unlockedMilestoneIds: [],
    streakDays: 1,
    preferredThemeId: 'midnight-paddock',
  };
}
