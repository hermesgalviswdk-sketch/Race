import { useEffect, useState } from 'react';
import { formulaConfig } from '@/config/formula.config';
import { getFormula } from '@/core/formulas/registry';
import { contentEs } from '@/config/content/es';
import { availableThemes, defaultTheme } from '@/config/themes';
import { applyThemeToDom } from './themeManager';
import type { RaceInput } from '@/core/models/race.model';
import type { ThemeTokens } from '@/core/models/theme.model';

const demoInput: RaceInput = {
  roosterId: 'goldie',
  spanCm: 15,
  frequency: { mode: 'daily', times: 3 },
  period: 'sixMonths',
};

export function App() {
  const [currentTheme, setCurrentTheme] = useState<ThemeTokens>(defaultTheme);
  const { km } = getFormula(formulaConfig.activeFormula).compute(demoInput, formulaConfig.params);

  useEffect(() => {
    applyThemeToDom(currentTheme);
  }, [currentTheme]);

  const cycleTheme = () => {
    const currentIndex = availableThemes.findIndex((t) => t.id === currentTheme.id);
    const nextTheme = availableThemes[(currentIndex + 1) % availableThemes.length]!;
    setCurrentTheme(nextTheme);
  };

  return (
    <main className="flex h-full flex-col items-center justify-center gap-4 bg-background p-6 text-text-main">
      <div className="w-full max-w-md rounded-theme border border-border bg-surface p-6 shadow-xl">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-bold tracking-wider text-accent uppercase">{contentEs.app.seasonTag}</span>
          <span className="rounded-full bg-surface-high px-2 py-0.5 text-xs text-text-muted">{contentEs.app.derbyTag}</span>
        </div>

        <h1 className="text-2xl font-extrabold text-primary">{contentEs.app.title}</h1>
        <p className="mt-1 text-sm text-text-muted">{contentEs.paddock.subheadline}</p>

        <div className="my-6 rounded-theme bg-surface-high p-4 text-center">
          <div className="text-xs text-text-muted uppercase">{contentEs.track.odometerTitle}</div>
          <div className="text-4xl font-black text-primary">{km.toFixed(1)} <span className="text-lg">{contentEs.track.kmSuffix}</span></div>
          <div className="mt-1 text-xs text-secondary font-medium">{contentEs.track.burningTireTag}</div>
        </div>

        <button
          onClick={cycleTheme}
          className="w-full rounded-theme bg-primary px-4 py-3 text-sm font-bold text-primary-text transition-transform active:scale-95"
        >
          Alternar Tema ({currentTheme.name})
        </button>
      </div>
    </main>
  );
}
