import { z } from 'zod';

/**
 * Esquemas de validación de los datos editables (config/data/*.json).
 * Si un dato está mal escrito, el error indica el archivo y el campo exacto.
 */
export const milestoneSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  km: z.number().nonnegative(),
});

export const tierSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  fromKm: z.number().nonnegative(),
});

export const landmarkSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  km: z.number().positive(),
  mode: z.enum(['threshold', 'ratio', 'goal']),
});

export const roosterSchema = z.object({
  id: z.enum(['shadow', 'goldie', 'blaze']),
  name: z.string().min(1),
  tag: z.string().min(1),
  description: z.string().min(1),
  avatarEmoji: z.string().min(1),
  color: z.string().min(1),
});

export const roostersSchema = z.array(roosterSchema).min(1);
export const milestonesSchema = z.array(milestoneSchema).min(1);
export const tiersSchema = z.array(tierSchema).min(1);
export const landmarksSchema = z.array(landmarkSchema).min(1);
