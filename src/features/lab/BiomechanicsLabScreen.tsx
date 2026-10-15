import { useState } from 'react';
import { useRaceStore } from '@/state/store';
import { selectRaceInput } from '@/state/selectors/raceSelectors';
import { computeWhatIf } from '@/core/engines/whatIf';
import { getFormula } from '@/core/formulas/registry';
import { formulaConfig } from '@/config/formula.config';
import { contentEs } from '@/config/content/es';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Slider } from '@/components/ui/Slider';
import { Stepper } from '@/components/ui/Stepper';

export interface BiomechanicsLabScreenProps {
  onBackToTrack: () => void;
  onApplyMutation?: () => void;
}

export function BiomechanicsLabScreen({
  onBackToTrack,
  onApplyMutation,
}: BiomechanicsLabScreenProps) {
  const input = useRaceStore(selectRaceInput);
  const updateRaceInput = useRaceStore((s) => s.updateRaceInput);

  const [deltaSpanCm, setDeltaSpanCm] = useState(5);
  const [deltaFrequencyTimes, setDeltaFrequencyTimes] = useState(1);
  const [horizonYears, setHorizonYears] = useState(2);
  const [appliedFeedback, setAppliedFeedback] = useState(false);

  // Ejecución pura del motor What-If (Fase 10)
  const formula = getFormula(formulaConfig.activeFormula);
  const projection = computeWhatIf(
    input,
    { deltaSpanCm, deltaFrequencyTimes, horizonYears },
    formulaConfig.params,
    formula
  );

  const handleReset = () => {
    setDeltaSpanCm(0);
    setDeltaFrequencyTimes(0);
    setHorizonYears(1);
    setAppliedFeedback(false);
  };

  const handleApplyToActiveGallo = async () => {
    await updateRaceInput((prev) => ({
      ...prev,
      spanCm: Math.max(3, prev.spanCm + deltaSpanCm),
      frequency: {
        ...prev.frequency,
        times: Math.max(1, prev.frequency.times + deltaFrequencyTimes),
      },
    }));
    setAppliedFeedback(true);
    if (onApplyMutation) {
      onApplyMutation();
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col gap-5 p-4 pb-20">
      {/* Encabezado del Laboratorio */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Badge variant="secondary" size="sm">
            {contentEs.lab.tag}
          </Badge>
          <Badge variant="accent" size="sm">
            GEN-TURBO
          </Badge>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={handleReset}>
            {contentEs.lab.resetButton}
          </Button>
          <Button variant="ghost" size="sm" onClick={onBackToTrack}>
            ← Pista
          </Button>
        </div>
      </div>

      {/* Hero del Laboratorio: Tarjeta de Proyección What-If */}
      <Card
        variant="surfaceHigh"
        className="p-6 border-secondary/40 text-center shadow-xl relative overflow-hidden"
      >
        <div className="text-xs font-black uppercase tracking-wider text-secondary">
          {contentEs.lab.headline}
        </div>
        <p className="mt-1 text-xs text-text-muted">
          {contentEs.lab.subheadline}
        </p>

        {/* Cifra de Kilometraje Proyectado vs Base */}
        <div className="my-4 flex flex-col items-center justify-center">
          <div className="flex items-baseline gap-1 font-mono">
            <span className="text-5xl font-black text-secondary tabular-nums">
              {projection.projectedKm.toFixed(1)}
            </span>
            <span className="text-xl font-bold text-text-muted">KM</span>
          </div>

          {/* Ganancia diferencial */}
          <div className="mt-2 flex items-center gap-2">
            <Badge variant="accent" size="sm">
              {contentEs.lab.projectedGain(projection.deltaKm)}
            </Badge>
            <Badge variant="primary" size="sm">
              {contentEs.lab.percentGain(projection.deltaPercent)}
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 border-t border-border/50 pt-3 text-[11px] text-text-muted">
          <div>
            Base ({horizonYears}A):{' '}
            <strong className="text-text-main font-mono">
              {projection.baselineKm.toFixed(1)} km
            </strong>
          </div>
          <div>
            Mutado ({horizonYears}A):{' '}
            <strong className="text-secondary font-mono">
              {projection.projectedKm.toFixed(1)} km
            </strong>
          </div>
        </div>
      </Card>

      {/* Selector de Horizonte Temporal (1A, 2A, 5A, 10A) */}
      <Card className="p-4 flex flex-col gap-3">
        <div>
          <span className="text-xs font-bold uppercase text-text-main">
            {contentEs.lab.horizonTitle}
          </span>
          <p className="text-[11px] text-text-muted mt-0.5">
            {contentEs.lab.horizonDesc}
          </p>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {[1, 2, 5, 10].map((years) => {
            const isSelected = horizonYears === years;
            return (
              <button
                key={years}
                type="button"
                onClick={() => setHorizonYears(years)}
                className={`py-2 rounded-theme text-xs font-black transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-secondary text-primary-text shadow-md scale-105'
                    : 'bg-surface-high border border-border text-text-muted hover:text-text-main'
                }`}
              >
                {contentEs.lab.yearsButton(years)}
              </button>
            );
          })}
        </div>
      </Card>

      {/* Inyectores de Rendimiento (Fase 10) */}
      <div className="flex flex-col gap-3">
        <h2 className="text-xs font-black uppercase text-text-muted tracking-wider">
          {contentEs.lab.injectorsTitle}
        </h2>

        {/* 1. Calibre de Espolón / Envergadura extra */}
        <Card className="p-4 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-text-main">
              {contentEs.lab.spurInjector.title}
            </span>
            <Badge variant="accent" size="sm">
              {contentEs.lab.spurInjector.unit(deltaSpanCm)}
            </Badge>
          </div>
          <p className="text-[11px] text-text-muted">
            {contentEs.lab.spurInjector.desc} (Original: {input.spanCm} cm → Mutado:{' '}
            {input.spanCm + deltaSpanCm} cm)
          </p>

          <Slider
            min={-5}
            max={20}
            step={1}
            value={deltaSpanCm}
            onChange={setDeltaSpanCm}
            unitSuffix="cm"
          />
        </Card>

        {/* 2. Entrenamiento Semanal / Sesiones extras */}
        <Card className="p-4 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-text-main">
              {contentEs.lab.trainingInjector.title}
            </span>
            <Badge variant="primary" size="sm">
              {contentEs.lab.trainingInjector.unit(deltaFrequencyTimes)}
            </Badge>
          </div>
          <p className="text-[11px] text-text-muted">
            {contentEs.lab.trainingInjector.desc} (Original: {input.frequency.times} → Mutado:{' '}
            {Math.max(1, input.frequency.times + deltaFrequencyTimes)})
          </p>

          <div className="flex items-center justify-between pt-1">
            <span className="text-xs font-semibold text-text-muted">
              Delta de Sesiones
            </span>
            <Stepper
              min={-5}
              max={10}
              value={deltaFrequencyTimes}
              onChange={setDeltaFrequencyTimes}
            />
          </div>
        </Card>
      </div>

      {/* Botón de Aplicación de Mutaciones al Gallo Activo */}
      <div className="flex flex-col gap-2">
        <Button
          variant="primary"
          size="md"
          onClick={handleApplyToActiveGallo}
          className="w-full justify-center shadow-lg py-3 text-sm font-black uppercase tracking-wider"
        >
          {appliedFeedback ? '✓ ¡MUTACIONES APLICADAS AL GALLO!' : 'Inyectar Mutaciones a la Pista Real →'}
        </Button>
        {appliedFeedback && (
          <p className="text-center text-[11px] text-accent font-semibold animate-fade-in">
            Tu gallo ahora tiene {input.spanCm} cm de envergadura en el Paddock y la Pista.
          </p>
        )}
      </div>
    </div>
  );
}
