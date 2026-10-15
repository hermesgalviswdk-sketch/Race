import { useRaceStore } from '@/state/store';
import { selectDistanceResult, selectRaceInput } from '@/state/selectors/raceSelectors';
import { contentEs } from '@/config/content/es';
import { roosters } from '@/config/data';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Slider } from '@/components/ui/Slider';
import { Stepper } from '@/components/ui/Stepper';
import { Button } from '@/components/ui/Button';
import type { PeriodKind, RoosterId } from '@/core/models/race.model';

export interface PaddockScreenProps {
  onStartRace: () => void;
}

export function PaddockScreen({ onStartRace }: PaddockScreenProps) {
  const input = useRaceStore(selectRaceInput);
  const distance = useRaceStore(selectDistanceResult);

  const setRoosterId = useRaceStore((s) => s.setRoosterId);
  const setSpanCm = useRaceStore((s) => s.setSpanCm);
  const setFrequency = useRaceStore((s) => s.setFrequency);
  const setPeriod = useRaceStore((s) => s.setPeriod);

  const spanMarks = [
    { value: 5, label: '5 cm' },
    { value: 15, label: '15 cm' },
    { value: 30, label: '30 cm' },
  ];

  const handlePeriodChange = (period: PeriodKind) => {
    if (period === 'lifetime') {
      const range = input.lifetimeRange ?? { fromAge: 16, toAge: 23 };
      setPeriod('lifetime', range);
    } else {
      setPeriod(period, undefined);
    }
  };

  const handleAgeChange = (field: 'fromAge' | 'toAge', val: number) => {
    const current = input.lifetimeRange ?? { fromAge: 16, toAge: 23 };
    const updated = { ...current, [field]: val };
    setPeriod('lifetime', updated);
  };

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col gap-5 p-4 pb-20">
      {/* Encabezado de Paddock */}
      <div>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" size="sm">
            {contentEs.paddock.tag}
          </Badge>
          <span className="text-xs font-semibold text-text-muted">{contentEs.paddock.ballisticCalculationTip}</span>
        </div>
        <h1 className="mt-1 text-2xl font-black tracking-tight text-primary">{contentEs.paddock.headline}</h1>
        <p className="mt-0.5 text-xs text-text-muted leading-relaxed">{contentEs.paddock.subheadline}</p>
      </div>

      {/* PASO 1: Selecciona tu Campeón */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase text-text-main">{contentEs.paddock.stepRooster}</span>
          <Badge variant="muted" size="sm">3 Opciones</Badge>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {roosters.map((rooster) => {
            const isSelected = input.roosterId === rooster.id;
            return (
              <Card
                key={rooster.id}
                variant={isSelected ? 'surfaceHigh' : 'surface'}
                clickable
                onClick={() => setRoosterId(rooster.id as RoosterId)}
                className={`p-3 relative flex flex-col justify-between ${
                  isSelected ? 'border-primary ring-1 ring-primary/40 shadow-primary/20' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-2xl">{rooster.avatarEmoji}</span>
                    <Badge variant={isSelected ? 'primary' : 'muted'} size="sm">
                      {rooster.tag}
                    </Badge>
                  </div>
                  <div className="text-sm font-black text-text-main">{rooster.name}</div>
                  <p className="mt-1 text-[11px] text-text-muted leading-tight">{rooster.description}</p>
                </div>

                {isSelected && (
                  <div className="mt-2 text-right text-xs font-black text-primary">✓ Seleccionado</div>
                )}
              </Card>
            );
          })}
        </div>
      </div>

      {/* PASO 2: Envergadura en CM */}
      <Card className="p-4 flex flex-col gap-3">
        <div>
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase text-text-main">{contentEs.paddock.stepSpan}</span>
            <Badge variant="accent" size="sm">
              {input.spanCm >= 25 ? contentEs.paddock.spanTitaniumTip : 'Calibrado'}
            </Badge>
          </div>
          <p className="text-[11px] text-text-muted mt-0.5">{contentEs.paddock.spanSubtitle}</p>
        </div>

        <Slider
          value={input.spanCm}
          min={3}
          max={40}
          step={1}
          onChange={(val) => setSpanCm(val)}
          marks={spanMarks}
          unitSuffix="cm"
        />
      </Card>

      {/* PASO 3: Frecuencia de Carrera */}
      <Card className="p-4 flex flex-col gap-3">
        <div>
          <span className="text-xs font-bold uppercase text-text-main">{contentEs.paddock.stepFrequency}</span>
          <p className="text-[11px] text-text-muted mt-0.5">{contentEs.paddock.frequencySubtitle}</p>
        </div>

        {/* Toggle Diario / Semanal */}
        <div className="grid grid-cols-2 gap-2 rounded-theme bg-surface-high p-1">
          <button
            type="button"
            onClick={() => setFrequency({ mode: 'daily', times: Math.max(1, input.frequency.times) })}
            className={`rounded-theme py-1.5 text-xs font-bold transition-all cursor-pointer ${
              input.frequency.mode === 'daily'
                ? 'bg-primary text-primary-text shadow-sm'
                : 'text-text-muted hover:text-text-main'
            }`}
          >
            {contentEs.paddock.frequencyModes.daily}
          </button>
          <button
            type="button"
            onClick={() => setFrequency({ mode: 'weekly', times: Math.max(1, input.frequency.times * 3) })}
            className={`rounded-theme py-1.5 text-xs font-bold transition-all cursor-pointer ${
              input.frequency.mode === 'weekly'
                ? 'bg-primary text-primary-text shadow-sm'
                : 'text-text-muted hover:text-text-main'
            }`}
          >
            {contentEs.paddock.frequencyModes.weekly}
          </button>
        </div>

        <Stepper
          value={input.frequency.times}
          min={1}
          max={input.frequency.mode === 'daily' ? 15 : 50}
          onChange={(val) => setFrequency({ ...input.frequency, times: val })}
          label={
            input.frequency.mode === 'daily'
              ? contentEs.paddock.frequencyTimesLabel.daily
              : contentEs.paddock.frequencyTimesLabel.weekly
          }
        />
      </Card>

      {/* PASO 4: Periodo Acumulado */}
      <Card className="p-4 flex flex-col gap-3">
        <div>
          <span className="text-xs font-bold uppercase text-text-main">{contentEs.paddock.stepPeriod}</span>
          <p className="text-[11px] text-text-muted mt-0.5">{contentEs.paddock.periodSubtitle}</p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {(['month', 'sixMonths', 'year', 'lifetime'] as PeriodKind[]).map((p) => {
            const isSelected = input.period === p;
            const info = contentEs.paddock.periods[p];
            return (
              <button
                key={p}
                type="button"
                onClick={() => handlePeriodChange(p)}
                className={`flex flex-col items-start p-2.5 rounded-theme border text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border bg-surface-high/60 text-text-muted hover:border-border/80 hover:text-text-main'
                }`}
              >
                <span className="text-xs font-extrabold">{info.label}</span>
                <span className="text-[10px] text-text-muted mt-0.5">{info.desc}</span>
              </button>
            );
          })}
        </div>

        {/* Rango de edad (solo en modo lifetime) */}
        {input.period === 'lifetime' && (
          <div className="mt-1 rounded-theme border border-primary/30 bg-primary/5 p-3 flex flex-col gap-2">
            <span className="text-xs font-bold text-primary">{contentEs.paddock.lifetimeRange.label}</span>
            <div className="flex items-center gap-3">
              <div className="flex-1">
                <span className="text-[10px] text-text-muted">{contentEs.paddock.lifetimeRange.from}:</span>
                <input
                  type="number"
                  min={0}
                  max={input.lifetimeRange?.toAge ?? 99}
                  value={input.lifetimeRange?.fromAge ?? 16}
                  onChange={(e) => handleAgeChange('fromAge', Number(e.target.value))}
                  className="w-full mt-1 rounded-theme border border-border bg-surface px-2 py-1 text-xs text-text-main font-bold"
                />
              </div>
              <div className="flex-1">
                <span className="text-[10px] text-text-muted">{contentEs.paddock.lifetimeRange.to}:</span>
                <input
                  type="number"
                  min={input.lifetimeRange?.fromAge ?? 0}
                  max={120}
                  value={input.lifetimeRange?.toAge ?? 23}
                  onChange={(e) => handleAgeChange('toAge', Number(e.target.value))}
                  className="w-full mt-1 rounded-theme border border-border bg-surface px-2 py-1 text-xs text-text-main font-bold"
                />
              </div>
            </div>
            <div className="text-[11px] text-text-muted text-right font-medium">
              Carrera activa: {Math.max(0, (input.lifetimeRange?.toAge ?? 23) - (input.lifetimeRange?.fromAge ?? 16))} años
            </div>
          </div>
        )}
      </Card>

      {/* Proyección Instantánea y Botón Principal */}
      <Card variant="surfaceHigh" className="p-4 border-primary/40 shadow-xl flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-text-muted uppercase">{contentEs.paddock.instantProjection}</span>
          <Badge variant="accent" size="sm">En Vivo</Badge>
        </div>

        <div className="flex items-baseline justify-between border-y border-border/50 py-3">
          <span className="text-sm font-semibold text-text-main">{contentEs.paddock.estimatedDistance}</span>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-black text-primary">{distance.km.toFixed(1)}</span>
            <span className="text-sm font-bold text-text-muted">{contentEs.track.kmSuffix}</span>
          </div>
        </div>

        <Button
          variant="primary"
          size="lg"
          onClick={onStartRace}
          className="w-full py-4 text-base font-black uppercase tracking-wider"
        >
          {contentEs.paddock.ctaCalculate} →
        </Button>
      </Card>
    </div>
  );
}
