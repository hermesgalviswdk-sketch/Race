import { formulaConfig } from '@/config/formula.config';
import { getFormula } from '@/core/formulas/registry';
import type { RaceInput } from '@/core/models/race.model';

/** Placeholder de Fase 1: prueba que dominio, config y UI están conectados. Se reemplaza en la Fase 8. */
const demoInput: RaceInput = {
  roosterId: 'goldie',
  spanCm: 15,
  frequency: { mode: 'daily', times: 3 },
  period: 'sixMonths',
};

export function App() {
  const { km } = getFormula(formulaConfig.activeFormula).compute(demoInput, formulaConfig.params);
  return (
    <main className="flex h-full flex-col items-center justify-center gap-2 bg-slate-900 text-white">
      <h1 className="text-3xl font-bold">THE COCK RACE</h1>
      <p>Andamiaje listo. Distancia de prueba: {km.toFixed(1)} km</p>
    </main>
  );
}
