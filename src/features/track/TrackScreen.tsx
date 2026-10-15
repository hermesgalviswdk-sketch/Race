import { useState } from 'react';
import { useRaceStore } from '@/state/store';
import {
  selectDerivedStats,
  selectDistanceResult,
  selectExplainSteps,
  selectMilestones,
  selectRaceInput,
} from '@/state/selectors/raceSelectors';
import { contentEs } from '@/config/content/es';
import { useRaceAnimation } from './useRaceAnimation';
import mascotImg from '@/assets/images/mascot.png';

export interface TrackScreenProps {
  onBackToPaddock: () => void;
  onGoToWorld?: () => void;
}

export function TrackScreen({ onBackToPaddock, onGoToWorld }: TrackScreenProps) {
  const [showFormula, setShowFormula] = useState(true);

  const distance = useRaceStore(selectDistanceResult);
  const input = useRaceStore(selectRaceInput);
  const milestones = useRaceStore(selectMilestones);
  const stats = useRaceStore(selectDerivedStats);
  const explainSteps = useRaceStore(selectExplainSteps);

  // Hook de animación de odómetro y carrera (Fase 9)
  const {
    displayedKm,
    progressPct,
    isRacing,
    isFinished,
    startRace,
    skipRace,
  } = useRaceAnimation(distance.km, { durationMs: 2500, autoStart: true });

  // Posición del gallo en pista (porcentaje relativo)
  const runnerPositionPct = Math.min(78, Math.max(8, progressPct * 78));
  const unlockedCount = milestones.unlocked.filter((m) => m.km <= displayedKm).length;
  const totalMilestones = milestones.unlocked.length + milestones.locked.length;

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col gap-4 p-4 pb-24">
      {/* Botones superiores de navegación rápida */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBackToPaddock}
          className="flex items-center gap-1 text-xs font-bold text-text-muted hover:text-white cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          <span>Paddock</span>
        </button>

        <div className="flex items-center gap-2">
          {isRacing && (
            <button
              type="button"
              onClick={skipRace}
              className="px-2.5 py-1 rounded-full bg-accent/20 text-accent text-xs font-bold cursor-pointer"
            >
              Saltar ⏩
            </button>
          )}
          {isFinished && (
            <button
              type="button"
              onClick={startRace}
              className="px-2.5 py-1 rounded-full bg-surface-high text-primary text-xs font-bold cursor-pointer border border-border"
            >
              Repetir 🔄
            </button>
          )}
        </div>
      </div>

      {/* 1. BANNER CÓMICO CABECERA (Stitch Design) */}
      <div className="relative w-full bg-secondary rounded-2xl p-3 shadow-xl overflow-hidden -rotate-1 transform border border-border/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-primary-text">
            <span className="material-symbols-outlined text-[24px]">local_fire_department</span>
            <span className="font-display text-sm font-extrabold uppercase tracking-tight">
              {contentEs.track.tag}
            </span>
          </div>
          <span className="bg-primary text-primary-text font-display text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase">
            {contentEs.track.turboMode}
          </span>
        </div>
      </div>

      {/* 2. ODÓMETRO DIGITAL ARCADE (Stitch Design) */}
      <div className="w-full bg-surface-high rounded-2xl p-4 shadow-2xl flex flex-col items-center relative overflow-hidden border border-border/60">
        {/* Luces estroboscópicas decorativas */}
        <div className="flex items-center justify-between w-full mb-2">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-secondary animate-ping" />
            <span className="w-2.5 h-2.5 rounded-full bg-primary" />
            <span className="w-2.5 h-2.5 rounded-full bg-accent" />
          </div>
          <span className="text-[10px] font-black text-text-muted uppercase tracking-widest">
            {contentEs.track.odometerTitle}
          </span>
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-accent" />
            <span className="w-2.5 h-2.5 rounded-full bg-primary" />
            <span className="w-2.5 h-2.5 rounded-full bg-secondary animate-pulse" />
          </div>
        </div>

        {/* Display Central de Kilómetros */}
        <div className="w-full bg-background rounded-xl p-4 flex flex-col items-center justify-center shadow-inner relative border border-border/40">
          <div className="flex items-baseline justify-center gap-1.5">
            <span className="font-display text-6xl font-black text-primary tracking-tight tabular-nums select-none drop-shadow">
              {displayedKm.toFixed(1)}
            </span>
            <span className="font-display text-2xl font-black text-accent select-none">
              {contentEs.track.kmSuffix}
            </span>
          </div>
          <p className="text-[10px] font-black text-text-muted uppercase tracking-widest text-center mt-1">
            {contentEs.track.subtitleOdometer}
          </p>

          {/* Tacómetro gráfico SVG de Stitch */}
          <div className="w-full max-w-[260px] h-11 mt-1">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 260 40">
              <path
                d="M 15 35 A 115 115 0 0 1 245 35"
                fill="none"
                stroke="#2f3447"
                strokeLinecap="round"
                strokeWidth="7"
              />
              <path
                d="M 15 35 A 115 115 0 0 1 205 18"
                fill="none"
                stroke="var(--theme-primary)"
                strokeDasharray="3 6"
                strokeLinecap="round"
                strokeWidth="7"
              />
              <circle
                className="animate-pulse"
                cx="205"
                cy="18"
                fill="var(--theme-secondary)"
                r="6"
              />
            </svg>
          </div>
        </div>

        {/* Telemetría Secundaria (Velocidad y Combustible) */}
        <div className="grid grid-cols-2 w-full gap-2.5 mt-3">
          <div className="bg-surface rounded-xl p-2.5 flex items-center gap-2 border border-border/40">
            <span className="material-symbols-outlined text-secondary text-[22px]">speed</span>
            <div className="min-w-0">
              <p className="text-[10px] font-bold text-text-muted uppercase">{contentEs.track.topSpeedLabel}</p>
              <p className="font-display text-base font-extrabold text-white tabular-nums">
                {isRacing ? Math.round(stats.topSpeedKmh * progressPct) : stats.topSpeedKmh}{' '}
                <span className="text-[11px] text-text-muted font-normal">Km/h</span>
              </p>
            </div>
          </div>

          <div className="bg-surface rounded-xl p-2.5 flex items-center gap-2 border border-border/40">
            <span className="material-symbols-outlined text-accent text-[22px]">energy_savings_leaf</span>
            <div className="min-w-0">
              <p className="text-[10px] font-bold text-text-muted uppercase">{contentEs.track.fuelLabel}</p>
              <p className="font-display text-base font-extrabold text-accent truncate">
                {stats.fuelType}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 3. PISTA DE CARRERA ANIMADA CON EL GALLO (Stitch Design) */}
      <div className="w-full bg-surface rounded-2xl p-4 shadow-xl flex flex-col relative overflow-hidden border border-border/60">
        <div className="flex justify-between items-center mb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-primary text-[20px]">sports_score</span>
            <h2 className="font-display text-sm font-extrabold text-text-main">En Carrera Directa</h2>
          </div>
          <span className="bg-secondary text-primary-text text-[10px] font-black px-2.5 py-0.5 rounded-full flex items-center gap-1 animate-bounce">
            <span className="material-symbols-outlined text-[14px]">local_fire_department</span>
            QUEMANDO LLANTA
          </span>
        </div>

        {/* Asfalto de la Pista */}
        <div className="relative w-full h-40 bg-background rounded-xl overflow-hidden shadow-inner flex items-end border border-border/40">
          {/* Líneas de velocidad */}
          <div className="absolute inset-0 opacity-20 flex flex-col justify-around pointer-events-none">
            <div className="w-full h-0.5 bg-primary transform -skew-x-12 translate-x-2" />
            <div className="w-3/4 h-0.5 bg-secondary transform -skew-x-12 translate-x-12" />
            <div className="w-full h-0.5 bg-primary transform -skew-x-12" />
          </div>

          {/* Asfalto y línea divisoria discontinua */}
          <div className="absolute bottom-0 w-full h-14 bg-surface-high flex items-center">
            <div className="w-full border-t-2 border-dashed border-primary/40" />
          </div>

          {/* Efecto Humo / Fuego */}
          <div
            className="absolute bottom-6 flex items-center pointer-events-none transition-all duration-100"
            style={{ left: `calc(${runnerPositionPct}% - 28px)` }}
          >
            <span className="material-symbols-outlined text-secondary text-[30px] animate-ping">flare</span>
            <span className="material-symbols-outlined text-primary text-[24px] -ml-2.5 animate-pulse">local_fire_department</span>
          </div>

          {/* Gallo Corredor Oficial con imagen Stitch */}
          <div
            className="relative z-10 w-24 h-24 mb-1 transition-all duration-100 transform -rotate-3 select-none"
            style={{ left: `calc(${runnerPositionPct}% - 20px)` }}
          >
            <img
              src={mascotImg}
              alt="Mascota Gallo Corredor"
              className="w-full h-full object-contain drop-shadow-[0_8px_12px_rgba(0,0,0,0.8)]"
            />
          </div>

          {/* Bandera a Cuadros Meta */}
          <div className="absolute right-3 bottom-5 flex flex-col items-center">
            <span className="material-symbols-outlined text-primary text-[32px]">flag</span>
            <span className="text-[9px] font-black text-text-muted">META</span>
          </div>
        </div>
      </div>

      {/* 4. BARRA DE HITOS Y PROGRESO (Stitch Design) */}
      <div className="w-full bg-surface rounded-2xl p-4 shadow-xl flex flex-col gap-2.5 border border-border/60">
        <div className="flex justify-between items-center">
          <span className="font-display text-sm font-extrabold text-text-main">
            {contentEs.track.milestonesTitle}
          </span>
          <span className="text-[10px] font-extrabold text-accent bg-surface-high px-2.5 py-1 rounded-full border border-border/50">
            {unlockedCount}/{totalMilestones} COMPLETADOS
          </span>
        </div>

        {/* Barra de progreso */}
        <div className="relative w-full bg-background h-3 rounded-full overflow-hidden p-0.5 border border-border/40">
          <div
            className="h-full bg-gradient-to-r from-secondary via-primary to-accent rounded-full transition-all duration-300"
            style={{ width: `${Math.min(100, Math.max(5, (displayedKm / Math.max(100, distance.km)) * 100))}%` }}
          />
        </div>

        {/* Lista de Hitos estilo Stitch */}
        <div className="flex flex-col gap-2 mt-1">
          {milestones.unlocked.map((m) => {
            const isPassed = m.km <= displayedKm;
            return (
              <div
                key={m.id}
                className={`flex items-center justify-between p-2.5 rounded-xl border transition-all ${
                  isPassed
                    ? 'bg-surface-high border-accent/40 shadow-sm'
                    : 'bg-surface-high/50 border-border/40 opacity-60'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                      isPassed ? 'bg-accent text-primary-text' : 'bg-surface text-text-muted'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[16px]">check</span>
                  </div>
                  <div>
                    <p className="font-display text-xs font-bold text-white leading-tight">{m.name}</p>
                    <p className="text-[10px] font-bold text-accent">
                      {isPassed ? `${m.km.toFixed(1)} Km superados sin mirar atrás` : `Meta: ${m.km.toFixed(1)} Km`}
                    </p>
                  </div>
                </div>
                <span className={`text-[9px] font-black uppercase ${isPassed ? 'text-accent' : 'text-text-muted'}`}>
                  {isPassed ? 'DESBLOQUEADO' : 'POR ALCANZAR'}
                </span>
              </div>
            );
          })}

          {milestones.locked.map((m) => (
            <div
              key={m.id}
              className="flex items-center justify-between p-2.5 rounded-xl bg-surface-high/40 border border-border/30 opacity-60"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-surface flex items-center justify-center text-text-muted shrink-0">
                  <span className="material-symbols-outlined text-[16px]">lock</span>
                </div>
                <div>
                  <p className="font-display text-xs font-bold text-text-muted leading-tight">{m.name}</p>
                  <p className="text-[10px] text-text-muted">
                    Faltan {Math.max(0, m.km - displayedKm).toFixed(1)} Km para el despegue
                  </p>
                </div>
              </div>
              <span className="text-[9px] font-bold text-text-muted uppercase">BLOQUEADO</span>
            </div>
          ))}
        </div>
      </div>

      {/* 5. CÁLCULO HUMORÍSTICO CIENTÍFICO-GALLO (La Fórmula Balística de Stitch) */}
      <div className="w-full bg-surface-high rounded-2xl p-4 shadow-xl flex flex-col gap-2.5 border border-border/60">
        <div
          className="flex items-center justify-between cursor-pointer"
          onClick={() => setShowFormula(!showFormula)}
        >
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[22px]">functions</span>
            <h3 className="font-display text-sm font-extrabold text-white">
              {contentEs.track.formulaSectionTitle}
            </h3>
          </div>
          <span className="text-xs font-bold text-primary">{showFormula ? '▲' : '▼'}</span>
        </div>

        <p className="text-[11px] text-text-muted">
          {contentEs.track.formulaSectionSubtitle}
        </p>

        {showFormula && (
          <div className="flex flex-col gap-2 animate-fade-in">
            {/* Pizarra matemática estilo Stitch */}
            <div className="w-full bg-background rounded-lg p-2.5 text-center border border-border/40 shadow-inner">
              <span className="font-display text-xs font-bold text-accent tracking-wide">
                (CM × Veces × 1000) / 100,000 = Km recorridos
              </span>
            </div>

            {/* Pasos calculados */}
            {explainSteps.length > 0 && (
              <div className="flex flex-col gap-1.5 py-1">
                {explainSteps.map((step) => (
                  <div
                    key={step.label}
                    className="flex items-center justify-between text-[11px] bg-surface-high/60 px-2.5 py-1.5 rounded-lg border border-border/30"
                  >
                    <span className="text-text-muted">{step.label}:</span>
                    <span className="font-mono font-bold text-primary">{step.value}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Desglose de variables */}
            <div className="bg-surface rounded-xl p-3 flex flex-col gap-1.5 border border-border/40 text-xs">
              <span className="text-[9px] font-black text-text-muted uppercase tracking-wider">
                DESGLOSE DEL RÉCORD PERSONAL:
              </span>
              <div className="flex flex-wrap items-center justify-between gap-1 pt-1 border-t border-border/30">
                <span className="bg-surface-high px-2 py-0.5 rounded text-primary font-bold">
                  {input.spanCm} cm
                </span>
                <span>×</span>
                <span className="bg-surface-high px-2 py-0.5 rounded text-primary font-bold">
                  {input.frequency.times} veces/{input.frequency.mode === 'daily' ? 'día' : 'sem'}
                </span>
                <span>=</span>
                <span className="bg-surface-high px-2 py-0.5 rounded text-accent font-black">
                  {distance.km.toFixed(1)} Km
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Navegación a Comparativa Mundial */}
      {onGoToWorld && isFinished && (
        <button
          type="button"
          onClick={onGoToWorld}
          className="w-full py-3.5 px-4 rounded-xl bg-secondary text-primary-text font-display text-sm font-extrabold shadow-xl hover:brightness-105 active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider"
        >
          <span>Ver Comparación Mundial de Distancia 🌍</span>
          <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
        </button>
      )}
    </div>
  );
}
