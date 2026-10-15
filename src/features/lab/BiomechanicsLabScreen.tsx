import { useState } from 'react';
import { useRaceStore } from '@/state/store';
import { selectDistanceResult, selectRaceInput } from '@/state/selectors/raceSelectors';
import { computeWhatIf } from '@/core/engines/whatIf';
import { getFormula } from '@/core/formulas/registry';
import { formulaConfig } from '@/config/formula.config';
import { contentEs } from '@/config/content/es';

export interface BiomechanicsLabScreenProps {
  onBackToTrack: () => void;
  onApplyMutation?: () => void;
}

export function BiomechanicsLabScreen({
  onBackToTrack,
  onApplyMutation,
}: BiomechanicsLabScreenProps) {
  const input = useRaceStore(selectRaceInput);
  const distance = useRaceStore(selectDistanceResult);
  const updateRaceInput = useRaceStore((s) => s.updateRaceInput);

  const [deltaSpanCm, setDeltaSpanCm] = useState(2);
  const [deltaSessions, setDeltaSessions] = useState(2);
  const [horizonYears, setHorizonYears] = useState(5);
  const [appliedFeedback, setAppliedFeedback] = useState(false);

  // Ejecución pura del motor What-If (Fase 10)
  const formula = getFormula(formulaConfig.activeFormula);
  const projection = computeWhatIf(
    input,
    { deltaSpanCm, deltaFrequencyTimes: deltaSessions, horizonYears },
    formulaConfig.params,
    formula
  );

  const handleReset = () => {
    setDeltaSpanCm(0);
    setDeltaSessions(0);
    setHorizonYears(1);
    setAppliedFeedback(false);
  };

  const handleApplyToActiveGallo = async () => {
    await updateRaceInput((prev) => ({
      ...prev,
      spanCm: Math.max(3, prev.spanCm + deltaSpanCm),
      frequency: {
        ...prev.frequency,
        times: Math.max(1, prev.frequency.times + deltaSessions),
      },
    }));
    setAppliedFeedback(true);
    if (onApplyMutation) {
      onApplyMutation();
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col gap-4 p-4 pb-24">
      {/* Botón superior de retroceso */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBackToTrack}
          className="flex items-center gap-1 text-xs font-bold text-text-muted hover:text-white cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          <span>Pista</span>
        </button>
        <span className="text-[10px] font-extrabold uppercase tracking-wider text-text-muted">
          Simulador Predictivo
        </span>
      </div>

      {/* 1. Header Banner / Laboratory Ambience (Stitch Design) */}
      <section className="relative overflow-hidden rounded-2xl bg-surface-high p-4 shadow-xl border border-border/60">
        <div className="absolute -right-6 -top-6 w-28 h-28 rounded-full bg-primary/10 blur-2xl pointer-events-none" />
        <div className="absolute -left-6 -bottom-6 w-24 h-24 rounded-full bg-secondary/15 blur-xl pointer-events-none" />

        <div className="relative z-10 flex items-start justify-between gap-3">
          <div className="flex flex-col min-w-0">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-background w-max border border-border/40">
              <span className="material-symbols-outlined text-primary text-[14px]">science</span>
              <span className="text-[10px] font-black text-primary uppercase tracking-wider">
                {contentEs.lab.tag}
              </span>
            </div>
            <h1 className="font-display text-2xl font-extrabold text-white tracking-tight mt-1.5">
              {contentEs.lab.headline}
            </h1>
            <p className="text-xs text-text-muted leading-relaxed">
              {contentEs.lab.subheadline}
            </p>
          </div>

          {/* Test Tube Neon Gauge Visual de Stitch */}
          <div className="flex items-center gap-1.5 bg-background p-2 rounded-xl shrink-0 border border-border/50">
            <div className="w-3.5 h-14 bg-surface rounded-full relative overflow-hidden flex flex-col justify-end p-0.5 border border-border/30">
              <div
                className="w-full bg-accent rounded-full transition-all duration-500"
                style={{ height: `${Math.min(100, Math.max(20, projection.deltaPercent))}%` }}
              />
            </div>
            <div className="w-3.5 h-14 bg-surface rounded-full relative overflow-hidden flex flex-col justify-end p-0.5 border border-border/30">
              <div
                className="w-full bg-secondary rounded-full transition-all duration-500"
                style={{ height: `${Math.min(100, (deltaSpanCm / 6) * 100)}%` }}
              />
            </div>
            <div className="flex flex-col justify-between h-14 py-0.5 text-center">
              <span className="text-[9px] text-accent font-bold leading-none">MAX</span>
              <span className="material-symbols-outlined text-primary text-[15px] animate-pulse">bolt</span>
              <span className="text-[9px] text-text-muted leading-none">0%</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INYECTORES DE RENDIMIENTO (Stitch Design) */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-sm font-extrabold text-white flex items-center gap-1.5">
            <span className="material-symbols-outlined text-primary text-[20px]">tune</span>
            {contentEs.lab.injectorsTitle}
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="text-[10px] font-black uppercase tracking-wider text-primary bg-surface-high px-2.5 py-1 rounded-full border border-border/40 hover:bg-surface cursor-pointer"
          >
            {contentEs.lab.resetButton}
          </button>
        </div>

        {/* Inyector 1: Calibre de Espolón */}
        <div className="flex flex-col p-4 rounded-xl bg-surface gap-2 shadow-md border border-border/60">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-surface-high flex items-center justify-center text-primary border border-border/40">
                <span className="material-symbols-outlined text-[18px]">straighten</span>
              </div>
              <div>
                <span className="text-xs font-bold text-white block leading-tight">
                  {contentEs.lab.spurInjector.title}
                </span>
                <span className="text-[10px] text-text-muted">
                  {contentEs.lab.spurInjector.desc}
                </span>
              </div>
            </div>
            <div className="px-2.5 py-1 rounded-lg bg-background border border-border/40">
              <span className="font-display text-sm font-black text-primary">
                {deltaSpanCm >= 0 ? `+${deltaSpanCm}` : deltaSpanCm} cm
              </span>
            </div>
          </div>

          <div className="relative flex items-center w-full my-1">
            <input
              type="range"
              min={0}
              max={6}
              step={1}
              value={deltaSpanCm}
              onChange={(e) => setDeltaSpanCm(Number(e.target.value))}
              className="w-full h-2.5 bg-background rounded-lg appearance-none cursor-pointer accent-primary"
            />
          </div>

          <div className="flex items-center justify-between text-[10px] font-bold text-text-muted">
            <span>Original (0 cm)</span>
            <span className="text-accent font-black">
              +{(deltaSpanCm * 7.2).toFixed(1)} Km / año
            </span>
            <span>Mutante (+6 cm)</span>
          </div>
        </div>

        {/* Inyector 2: Entrenamiento Semanal */}
        <div className="flex flex-col p-4 rounded-xl bg-surface gap-2 shadow-md border border-border/60">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-surface-high flex items-center justify-center text-secondary border border-border/40">
                <span className="material-symbols-outlined text-[18px]">fitness_center</span>
              </div>
              <div>
                <span className="text-xs font-bold text-white block leading-tight">
                  {contentEs.lab.trainingInjector.title}
                </span>
                <span className="text-[10px] text-text-muted">
                  {contentEs.lab.trainingInjector.desc}
                </span>
              </div>
            </div>
            <div className="px-2.5 py-1 rounded-lg bg-background border border-border/40">
              <span className="font-display text-sm font-black text-secondary">
                +{deltaSessions} días
              </span>
            </div>
          </div>

          <div className="relative flex items-center w-full my-1">
            <input
              type="range"
              min={0}
              max={5}
              step={1}
              value={deltaSessions}
              onChange={(e) => setDeltaSessions(Number(e.target.value))}
              className="w-full h-2.5 bg-background rounded-lg appearance-none cursor-pointer accent-secondary"
            />
          </div>

          <div className="flex items-center justify-between text-[10px] font-bold text-text-muted">
            <span>Cero rutina</span>
            <span className="text-secondary font-black">
              +{(deltaSessions * 21.0).toFixed(1)} Km / año
            </span>
            <span>Espartano (+5)</span>
          </div>
        </div>

        {/* Inyector 3: Horizonte Temporal */}
        <div className="flex flex-col p-4 rounded-xl bg-surface gap-2 shadow-md border border-border/60">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-surface-high flex items-center justify-center text-accent border border-border/40">
                <span className="material-symbols-outlined text-[18px]">schedule</span>
              </div>
              <div>
                <span className="text-xs font-bold text-white block leading-tight">
                  {contentEs.lab.horizonTitle}
                </span>
                <span className="text-[10px] text-text-muted">
                  {contentEs.lab.horizonDesc}
                </span>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-primary/20 text-primary font-display text-[10px] font-bold">
              {horizonYears} AÑOS
            </span>
          </div>

          <div className="grid grid-cols-4 gap-2 pt-1">
            {[1, 2, 5, 10].map((years) => (
              <button
                key={years}
                type="button"
                onClick={() => setHorizonYears(years)}
                className={`py-2 rounded-lg font-display text-xs font-black transition-all cursor-pointer ${
                  horizonYears === years
                    ? 'bg-primary text-primary-text shadow-md scale-105'
                    : 'bg-surface-high text-text-muted hover:text-white border border-border/40'
                }`}
              >
                {years}A
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Big Milestone Callout: La Órbita (Stitch Design) */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-surface-high to-surface p-4 flex items-center gap-3 shadow-xl border border-border/60">
        <div className="w-14 h-14 rounded-xl bg-background flex items-center justify-center shrink-0 text-3xl border border-border/50">
          <span className="animate-bounce">🚀</span>
        </div>
        <div className="flex flex-col min-w-0">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-accent flex items-center gap-1">
            <span className="material-symbols-outlined text-[13px]">stars</span>
            Destino Conquistado
          </span>
          <h3 className="font-display text-sm font-extrabold text-white truncate">
            {projection.projectedKm >= 100
              ? '¡Llegaría a la Órbita Espacial!'
              : '¡Cruzaría el País Entero!'}
          </h3>
          <p className="text-[11px] text-text-muted truncate">
            Supera la atmósfera terrestre a pico y garra limpia.
          </p>
        </div>
      </section>

      {/* 4. Side-by-Side: Realidad vs. Suposición (Stitch Design) */}
      <section className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-sm font-extrabold text-white flex items-center gap-1.5">
            <span className="material-symbols-outlined text-primary text-[20px]">compare_arrows</span>
            Realidad vs. Suposición
          </h2>
          <span className="text-[10px] font-bold text-text-muted uppercase">Telemetría Predictiva</span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {/* Realidad Card */}
          <div className="flex flex-col p-3 rounded-xl bg-surface border border-border/60 shadow">
            <div className="flex items-center justify-between pb-1 border-b border-border/30">
              <span className="text-[10px] font-bold text-text-muted uppercase">Realidad</span>
              <span className="material-symbols-outlined text-text-muted text-[15px]">history</span>
            </div>
            <div className="flex flex-col my-2">
              <span className="font-display text-2xl font-black text-white tabular-nums">
                {distance.km.toFixed(1)}
              </span>
              <span className="text-[10px] text-text-muted font-bold">Km Recorridos</span>
            </div>
            <div className="pt-2 bg-background/50 rounded-lg p-2 flex flex-col gap-0.5 border border-border/30 text-[10px]">
              <span className="text-text-muted">Régimen base</span>
              <span className="font-bold text-primary">12.4 km/h avg</span>
              <span className="text-secondary font-bold">Nivel: Terrestre</span>
            </div>
          </div>

          {/* Suposición Futurista Card */}
          <div className="flex flex-col p-3 rounded-xl bg-surface-high border border-primary/50 shadow-md relative overflow-hidden">
            <div className="flex items-center justify-between pb-1 border-b border-border/30">
              <span className="text-[10px] font-bold text-primary uppercase">Suposición Lab</span>
              <span className="material-symbols-outlined text-primary text-[15px]">rocket_launch</span>
            </div>
            <div className="flex flex-col my-2">
              <span className="font-display text-2xl font-black text-primary tabular-nums">
                {projection.projectedKm.toFixed(1)}
              </span>
              <span className="text-[10px] text-accent font-bold flex items-center gap-0.5">
                <span className="material-symbols-outlined text-[12px]">trending_up</span>
                <span>+{projection.deltaPercent.toFixed(1)}%</span>
              </span>
            </div>
            <div className="pt-2 bg-background rounded-lg p-2 flex flex-col gap-0.5 border border-border/30 text-[10px]">
              <span className="text-text-muted">Régimen futuro</span>
              <span className="font-bold text-accent">23.8 km/h avg</span>
              <span className="text-primary font-bold">Nivel: Cósmico</span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Mini Sparkline Curva de Aceleración (Stitch Design) */}
      <section className="flex flex-col p-3.5 rounded-xl bg-surface shadow-md border border-border/60 gap-1.5">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[10px] font-black uppercase tracking-wider text-text-muted">
            Curva de Aceleración Hipotética
          </span>
          <span className="text-[10px] font-bold text-accent flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-accent inline-block animate-ping" />
            Tiempo Real
          </span>
        </div>
        <div className="w-full h-14 relative">
          <svg className="w-full h-full overflow-visible" fill="none" viewBox="0 0 320 60">
            <path className="opacity-30" d="M 0,50 Q 80,45 160,35 T 320,10" fill="none" stroke="var(--theme-text-muted)" strokeDasharray="4 4" strokeWidth="2" />
            <path d="M 0,50 Q 70,38 150,22 T 320,4" fill="none" stroke="var(--theme-primary)" strokeLinecap="round" strokeWidth="3" />
          </svg>
        </div>
      </section>

      {/* 6. Botón de Aplicación de Mutaciones al Gallo Activo */}
      <div className="flex flex-col gap-2 pt-1">
        <button
          type="button"
          onClick={handleApplyToActiveGallo}
          className="w-full py-4 px-4 rounded-xl bg-primary text-primary-text font-display text-sm font-black shadow-xl hover:brightness-105 active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider"
        >
          <span className="material-symbols-outlined text-[20px]">science</span>
          <span>{appliedFeedback ? '✓ ¡MUTACIONES APLICADAS AL GALLO!' : 'Inyectar Mutaciones a la Pista Real'}</span>
          <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
        </button>
        {appliedFeedback && (
          <p className="text-center text-[11px] text-accent font-semibold animate-fade-in">
            Tu gallo ahora tiene {input.spanCm} cm de envergadura en el Paddock y la Pista.
          </p>
        )}
      </div>
    </div>
  );
}
