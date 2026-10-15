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
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { useRaceAnimation } from './useRaceAnimation';

export interface TrackScreenProps {
  onBackToPaddock: () => void;
  onGoToWorld?: () => void;
}

export function TrackScreen({ onBackToPaddock, onGoToWorld }: TrackScreenProps) {
  const [showFormula, setShowFormula] = useState(false);

  const distance = useRaceStore(selectDistanceResult);
  const input = useRaceStore(selectRaceInput);
  const milestones = useRaceStore(selectMilestones);
  const stats = useRaceStore(selectDerivedStats);
  const explainSteps = useRaceStore(selectExplainSteps);

  // Hook de animación del odómetro y carrera (Fase 9)
  const {
    displayedKm,
    progressPct,
    isRacing,
    isFinished,
    startRace,
    skipRace,
  } = useRaceAnimation(distance.km, { durationMs: 2500, autoStart: true });

  // Progreso porcentual hacia el hito final relativo a 100 km (o al target si supera 100km)
  const trackScaleKm = Math.max(100, distance.km);
  const runnerPositionPct = Math.min(96, Math.max(2, (displayedKm / trackScaleKm) * 100));

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col gap-5 p-4 pb-20">
      {/* Encabezado de Pista */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Badge variant="accent" size="sm">
            {isRacing ? '🔥 EN CARRERA' : contentEs.track.tag}
          </Badge>
          <Badge variant="secondary" size="sm">
            {contentEs.track.turboMode}
          </Badge>
        </div>

        <div className="flex items-center gap-1.5">
          {isRacing && (
            <Button variant="ghost" size="sm" onClick={skipRace} className="text-accent">
              Saltar ⏩
            </Button>
          )}
          {isFinished && (
            <Button variant="ghost" size="sm" onClick={startRace}>
              Repetir 🔄
            </Button>
          )}
          <Button variant="ghost" size="sm" onClick={onBackToPaddock}>
            ← Calibrar
          </Button>
        </div>
      </div>

      {/* Tarjeta Central: Odómetro Gallístico con Animación de Aceleración */}
      <Card
        variant="surfaceHigh"
        className={`relative overflow-hidden p-6 text-center transition-all duration-300 shadow-2xl ${
          isRacing ? 'border-primary ring-2 ring-primary/30 shadow-primary/20' : 'border-primary/30'
        }`}
      >
        <div className="text-xs font-black tracking-widest text-text-muted uppercase flex items-center justify-center gap-2">
          {isRacing && <span className="animate-pulse">⚡</span>}
          <span>{contentEs.track.odometerTitle}</span>
          {isRacing && <span className="animate-pulse">⚡</span>}
        </div>

        {/* Cifra dinámica con odómetro animado */}
        <div className="my-3 flex items-baseline justify-center gap-2">
          <span className="font-mono text-5xl md:text-6xl font-black text-primary tracking-tight tabular-nums select-none">
            {displayedKm.toFixed(1)}
          </span>
          <span className="text-xl md:text-2xl font-black text-text-muted select-none">
            {contentEs.track.kmSuffix}
          </span>
        </div>

        <div className="text-xs font-bold text-secondary uppercase tracking-wider">
          {isRacing ? '¡Acelerando a máxima envergadura!' : contentEs.track.subtitleOdometer}
        </div>

        {/* Pista Dinámica con Gallo Corredor Animado */}
        <div className="mt-6 mb-2">
          <div className="relative h-6 w-full rounded-full bg-surface border border-border overflow-visible flex items-center px-1">
            {/* Barra de progreso */}
            <div
              className="absolute left-0 top-0 h-full rounded-full bg-gradient-to-r from-secondary via-primary to-accent transition-all duration-100"
              style={{ width: `${Math.max(4, runnerPositionPct)}%` }}
            />
            {/* Gallo corredor posicionado */}
            <div
              className="absolute transition-all duration-100 flex items-center -top-2 select-none pointer-events-none"
              style={{ left: `calc(${runnerPositionPct}% - 14px)` }}
            >
              <span className={`text-2xl ${isRacing ? 'animate-bounce' : ''}`}>
                {isRacing ? '🐓💨' : '🐓🏁'}
              </span>
            </div>
          </div>

          <div className="mt-2.5 flex justify-between text-[10px] font-bold text-text-muted">
            <span>Granja (0 Km)</span>
            <span className="text-primary font-black">
              {displayedKm.toFixed(1)} Km
            </span>
            <span>Órbita ({trackScaleKm.toFixed(0)} Km)</span>
          </div>
        </div>

        {/* Métricas dinámicas: Velocidad punta y Combustible */}
        <div className="mt-5 grid grid-cols-2 gap-3 border-t border-border/60 pt-4">
          <div className="rounded-theme bg-surface p-2.5 text-center">
            <div className="text-[10px] font-bold text-text-muted uppercase">
              {contentEs.track.topSpeedLabel}
            </div>
            <div className="mt-0.5 text-lg font-black text-text-main tabular-nums">
              {isRacing ? Math.round(stats.topSpeedKmh * progressPct) : stats.topSpeedKmh} Km/h
            </div>
          </div>
          <div className="rounded-theme bg-surface p-2.5 text-center">
            <div className="text-[10px] font-bold text-text-muted uppercase">
              {contentEs.track.fuelLabel}
            </div>
            <div className="mt-0.5 text-lg font-black text-accent">
              {stats.fuelType}
            </div>
          </div>
        </div>
      </Card>

      {/* Lista de Hitos del Recorrido (se van desbloqueando conforme avanza el odómetro) */}
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-black uppercase text-text-main">
            {contentEs.track.milestonesTitle}
          </h2>
          <Badge variant="primary" size="sm">
            {contentEs.track.milestonesSummary(
              milestones.unlocked.filter((m) => m.km <= displayedKm).length,
              milestones.unlocked.length + milestones.locked.length
            )}
          </Badge>
        </div>

        <div className="flex flex-col gap-2">
          {/* Hitos Desbloqueados en tiempo real */}
          {milestones.unlocked.map((m) => {
            const isCurrentlyPassed = m.km <= displayedKm;
            return (
              <Card
                key={m.id}
                className={`p-3 flex items-center justify-between transition-all duration-300 ${
                  isCurrentlyPassed
                    ? 'border-accent/40 bg-accent/5 ring-1 ring-accent/20'
                    : 'border-border/50 bg-surface/60 opacity-60'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-black transition-colors ${
                      isCurrentlyPassed
                        ? 'bg-accent/20 text-accent'
                        : 'bg-surface-high text-text-muted'
                    }`}
                  >
                    {isCurrentlyPassed ? '✓' : '…'}
                  </span>
                  <div>
                    <div className="text-xs font-bold text-text-main">{m.name}</div>
                    <div className="text-[10px] text-accent font-semibold">
                      {isCurrentlyPassed ? `${m.km.toFixed(1)} Km superados` : `Meta: ${m.km.toFixed(1)} Km`}
                    </div>
                  </div>
                </div>
                <Badge variant={isCurrentlyPassed ? 'accent' : 'outline'} size="sm">
                  {isCurrentlyPassed ? contentEs.track.unlockedBadge : 'Por alcanzar'}
                </Badge>
              </Card>
            );
          })}

          {/* Hitos Bloqueados */}
          {milestones.locked.map((m) => (
            <Card
              key={m.id}
              className="p-3 border-border/50 bg-surface/60 opacity-75 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-surface-high text-text-muted font-bold text-xs">
                  🔒
                </span>
                <div>
                  <div className="text-xs font-bold text-text-muted">{m.name}</div>
                  <div className="text-[10px] text-text-muted">Objetivo: {m.km.toFixed(1)} Km</div>
                </div>
              </div>
              <span className="text-[10px] font-bold text-secondary">
                Faltan {Math.max(0, m.km - displayedKm).toFixed(1)} Km
              </span>
            </Card>
          ))}
        </div>
      </div>

      {/* Sección Desplegable: La Fórmula Balística */}
      <Card className="p-4 flex flex-col gap-2.5">
        <button
          type="button"
          onClick={() => setShowFormula(!showFormula)}
          className="flex w-full items-center justify-between text-left cursor-pointer"
        >
          <div>
            <div className="text-xs font-bold text-text-main uppercase">
              {contentEs.track.formulaSectionTitle}
            </div>
            <div className="text-[10px] text-text-muted">
              {contentEs.track.formulaSectionSubtitle}
            </div>
          </div>
          <span className="text-sm font-bold text-primary">
            {showFormula ? '▲ Ocultar' : '▼ Ver'}
          </span>
        </button>

        {showFormula && (
          <div className="mt-2 flex flex-col gap-2 border-t border-border/50 pt-3 text-xs">
            {explainSteps.map((step, idx) => (
              <div key={idx} className="flex items-center justify-between py-1 border-b border-border/20">
                <span className="text-text-muted font-medium">{step.label}:</span>
                <span className="font-bold text-text-main font-mono text-[11px]">{step.value}</span>
              </div>
            ))}
            <div className="mt-1 text-[10px] text-text-muted italic">
              * Cálculo puro ejecutado por formula-v1 con datos del gallo {input.roosterId.toUpperCase()}.
            </div>
          </div>
        )}
      </Card>

      {/* Navegación a Comparativa Mundial */}
      {onGoToWorld && isFinished && (
        <Button
          variant="secondary"
          size="md"
          onClick={onGoToWorld}
          className="w-full justify-center shadow-lg animate-fade-in"
        >
          Ver Comparación Mundial de Distancia 🌍 →
        </Button>
      )}
    </div>
  );
}

