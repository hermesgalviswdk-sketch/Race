import { useRaceStore } from '@/state/store';
import {
  selectDistanceResult,
  selectLandmarks,
} from '@/state/selectors/raceSelectors';
import { contentEs } from '@/config/content/es';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

export interface WorldComparisonScreenProps {
  onBackToTrack: () => void;
  onGoToLab?: () => void;
}

export function WorldComparisonScreen({
  onBackToTrack,
  onGoToLab,
}: WorldComparisonScreenProps) {
  const { km } = useRaceStore(selectDistanceResult);
  const landmarks = useRaceStore(selectLandmarks);

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col gap-5 p-4 pb-20">
      {/* Encabezado de la Pantalla */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Badge variant="accent" size="sm">
            {contentEs.world.tag}
          </Badge>
          <Badge variant="primary" size="sm">
            {contentEs.world.percentileBadge}
          </Badge>
        </div>
        <Button variant="ghost" size="sm" onClick={onBackToTrack}>
          ← Pista
        </Button>
      </div>

      {/* Hero Card: Kilometraje Total */}
      <Card variant="surfaceHigh" className="p-6 border-primary/30 text-center shadow-xl">
        <div className="text-xs font-bold text-text-muted uppercase">
          {contentEs.world.headline}
        </div>
        <div className="my-2 flex items-baseline justify-center gap-1.5">
          <span className="text-5xl font-black text-primary font-mono tabular-nums">
            {km.toFixed(1)}
          </span>
          <span className="text-xl font-black text-text-muted">
            {contentEs.world.kmSuffix}
          </span>
        </div>
        <p className="text-xs text-text-muted">
          Equivalencias balísticas calculadas frente a maravillas geográficas del planeta.
        </p>
      </Card>

      {/* Comparaciones de Ratio (Everest, Canal de la Mancha, Maratón) */}
      <div className="flex flex-col gap-3">
        <h2 className="text-xs font-black uppercase text-text-muted tracking-wider">
          Comparaciones Físicas
        </h2>

        <div className="grid grid-cols-1 gap-2.5">
          {landmarks.ratios.map(({ landmark, times }) => {
            const comparisonKey = landmark.id as keyof typeof contentEs.world.comparisons;
            const textDef = contentEs.world.comparisons[comparisonKey];

            return (
              <Card
                key={landmark.id}
                className="p-4 flex items-center justify-between border-border/80 bg-surface hover:border-primary/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">
                    {landmark.id === 'everest' ? '🏔️' : landmark.id === 'channel' ? '🏊' : '🏃'}
                  </span>
                  <div>
                    <div className="text-xs font-black text-text-main">
                      {textDef ? textDef.title : landmark.name}
                    </div>
                    <div className="text-xs text-primary font-bold">
                      {textDef ? textDef.action(times) : `${times.toFixed(1)} veces`}
                    </div>
                  </div>
                </div>

                <Badge variant={times >= 1 ? 'accent' : 'outline'} size="sm">
                  {textDef ? textDef.badge : `${times.toFixed(1)}x`}
                </Badge>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Odisea Cósmica: Hitos de Umbral (Muralla China, Fosa, Luna) */}
      <Card className="p-5 flex flex-col gap-3 border-secondary/30 bg-surfaceHigh/60">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-black text-secondary uppercase">
              {contentEs.world.cosmicOdysseyTitle}
            </h3>
            <p className="text-[11px] text-text-muted">
              {contentEs.world.cosmicOdysseySubtitle}
            </p>
          </div>
          <span className="text-2xl">🚀</span>
        </div>

        <p className="text-xs text-text-muted leading-relaxed">
          {contentEs.world.cosmicDesc}
        </p>

        {/* Marcas superadas */}
        <div className="flex flex-col gap-2 pt-2 border-t border-border/50">
          <div className="text-[11px] font-bold uppercase text-text-muted">
            Monumentos Superados:
          </div>
          <div className="flex flex-wrap gap-2">
            {landmarks.passed.map((p) => (
              <span
                key={p.id}
                className="inline-flex items-center gap-1 rounded-theme border border-accent/40 bg-accent/10 px-2.5 py-1 text-xs font-bold text-accent"
              >
                ✓ {p.name} ({p.km} km)
              </span>
            ))}
            {landmarks.passed.length === 0 && (
              <span className="text-xs text-text-muted italic">
                Aún no has superado monumentos terrestres.
              </span>
            )}
          </div>
        </div>

        {/* Siguiente Meta Cósmica */}
        {landmarks.nextGoal && (
          <div className="mt-2 rounded-theme border border-border bg-surface p-3 flex items-center justify-between">
            <div>
              <div className="text-[10px] font-bold text-text-muted uppercase">
                {contentEs.world.nextGoalTitle}
              </div>
              <div className="text-xs font-black text-text-main">
                {landmarks.nextGoal.name} ({landmarks.nextGoal.km.toLocaleString()} km)
              </div>
            </div>
            <div className="text-right">
              <span className="text-xs font-bold text-secondary">
                Faltan {(landmarks.nextGoal.km - km).toLocaleString(undefined, { maximumFractionDigits: 1 })} km
              </span>
            </div>
          </div>
        )}
      </Card>

      {/* CTA hacia el Laboratorio Biomecánico */}
      {onGoToLab && (
        <Button
          variant="secondary"
          size="md"
          onClick={onGoToLab}
          className="w-full justify-center shadow-lg"
        >
          Ir al Laboratorio Biomecánico 🔬 →
        </Button>
      )}
    </div>
  );
}
