import milestonesRaw from './milestones.json';
import tiersRaw from './tiers.json';
import landmarksRaw from './landmarks.json';
import roostersRaw from './roosters.json';
import { landmarksSchema, milestonesSchema, roostersSchema, tiersSchema } from '../schemas';

/** Datos del juego ya validados. Si un JSON es inválido, falla al arrancar con un mensaje claro. */
export const milestones = milestonesSchema.parse(milestonesRaw);
export const tiers = tiersSchema.parse(tiersRaw);
export const landmarks = landmarksSchema.parse(landmarksRaw);
export const roosters = roostersSchema.parse(roostersRaw);
