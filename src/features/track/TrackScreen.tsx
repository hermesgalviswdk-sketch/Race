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

  // Progreso porcentual hacia el hito final de pista (100 km)
  const trackProgressPct = Math.min(100, Math.max(2, (distance.km / 100) * 100));

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col gap-5 p-4 pb-20">
      {/* Encabezado de Pista */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Badge variant="accent" size="sm">{contentEs.track.tag}</Badge>
          <Badge variant="secondary" size="sm">{contentEs.track.turboMode}</Badge>
        </div>
        <Button variant="ghost" size="sm" onClick={onBackToPaddock}>
          ← Calibrar
        </Button>
      </div>

      {/* Tarjeta Central: Odómetro Gallístico */}
      <Card variant="surfaceHigh" className="p-6 border-primary/30 shadow-2xl relative overflow-hidden text-center">
        <div className="text-xs font-black tracking-widest text-text-muted uppercase">
          {contentEs.track.odometerTitle}
        </div>

        <div className="my-3 flex items-baseline justify-center gap-2">
          <span className="text-5xl md:text-6xl font-black text-primary tracking-tight">
            {distance.km.toFixed(1)}
          </span>
          <span className="text-xl md:text-2xl font-black text-text-muted">
            {contentEs.track.kmSuffix}
          </span>
        </div>

        <div className="text-xs font-bold text-secondary uppercase tracking-wider">
          {contentEs.track.subtitleOdometer}
        </div>

        {/* Barra Visual de Pista con Gallo Corredor */}
        <div className="mt-6 mb-2">
          <div className="relative h-4 w-full rounded-full bg-surface border border-border overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-secondary via-primary to-accent transition-all duration-700"
              style={{ width: `${trackProgressPct}%` }}
            />
          </div>
          <div className="mt-1 flex justify-between text-[10px] font-bold text-text-muted">
            <span>Granja (0 Km)</span>
            <span className="text-primary font-black">Tu Gallo ({distance.km.toFixed(1)} Km)</span>
            <span>Órbita (100 Km)</span>
          </div>
        </div>

        {/* Métricas: Velocidad punta y Combustible */}
        <div className="mt-5 grid grid-cols-2 gap-3 border-t border-border/60 pt-4">
          <div className="rounded-theme bg-surface p-2.5 text-center">
            <div className="text-[10px] font-bold text-text-muted uppercase">{contentEs.track.topSpeedLabel}</div>
            <div className="mt-0.5 text-lg font-black text-text-main">{stats.topSpeedKmh} Km/h</div>
          </div>
          <div className="rounded-theme bg-surface p-2.5 text-center">
            <div className="text-[10px] font-bold text-text-muted uppercase">{contentEs.track.fuelLabel}</div>
            <div className="mt-0.5 text-lg font-black text-accent">{stats.fuelType}</div>
          </div>
        </div>
      </Card>

      {/* Lista de Hitos del Recorrido */}
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-black uppercase text-text-main">{contentEs.track.milestonesTitle}</h2>
          <Badge variant="primary" size="sm">
            {contentEs.track.milestonesSummary(milestones.unlocked.length, milestones.unlocked.length + milestones.locked.length)}
          </Badge>
        </div>

        <div className="flex flex-col gap-2">
          {/* Hitos Desbloqueados */}
          {milestones.unlocked.map((m) => (
            <Card key={m.id} className="p-3 border-accent/40 bg-accent/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent/20 text-accent font-black text-xs">
                  ✓
                </span>
                <div>
                  <div className="text-xs font-bold text-text-main">{m.name}</div>
                  <div className="text-[10px] text-accent font-semibold">{m.km.toFixed(1)} Km superados</div>
                </div>
              </div>
              <Badge variant="accent" size="sm">{contentEs.track.unlockedBadge}</Badge>
            </Card>
          ))}

          {/* Hitos Bloqueados */}
          {milestones.locked.map((m) => (
            <Card key={m.id} className="p-3 border-border/50 bg-surface/60 opacity-75 flex items-center justify-between">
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
                Faltan {m.missingKm.toFixed(1)} Km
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
            <div className="text-xs font-bold text-text-main uppercase">{contentEs.track.formulaSectionTitle}</div>
            <div className="text-[10px] text-text-muted">{contentEs.track.formulaSectionSubtitle}</div>
          </div>
          <span className="text-sm font-bold text-primary">{showFormula ? '▲ Ocultar' : '▼ Ver'}</span>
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
      {onGoToWorld && (
        <Button variant="secondary" size="md" onClick={onGoToWorld} className="w-full justify-center">
          Ver Comparación Mundial de Distancia 🌍 →
        </Button>
      )}
    </div>
  );
}
