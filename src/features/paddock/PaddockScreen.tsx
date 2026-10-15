import { useRaceStore } from '@/state/store';
import { selectDistanceResult, selectRaceInput } from '@/state/selectors/raceSelectors';
import { contentEs } from '@/config/content/es';
import { roosters } from '@/config/data';
import type { PeriodKind, RoosterId } from '@/core/models/race.model';
import trioImg from '@/assets/images/trio.png';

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

  const cmSubtext =
    input.spanCm <= 8
      ? '¡Zancada Ligera!'
      : input.spanCm <= 18
      ? '¡Tamaño Titanio!'
      : '¡Zancada Titánica!';

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col gap-4 p-4 pb-24">
      {/* 1. Visual Header Hero Banner (Stitch Design) */}
      <div className="relative overflow-hidden rounded-2xl bg-surface-high p-4 shadow-xl border border-border/50">
        <div className="relative z-10 flex flex-col gap-2">
          <div className="inline-flex items-center gap-1.5 self-start px-2.5 py-0.5 rounded-full bg-secondary text-primary-text font-bold text-[11px] tracking-wider uppercase">
            <span className="material-symbols-outlined text-[14px]">local_fire_department</span>
            Fase de Paddock & Telemetría
          </div>
          <h1 className="font-display text-2xl font-extrabold text-white tracking-tight leading-tight">
            ELIGE TU BESTIA CORREDORA
          </h1>
          <p className="text-xs text-text-muted leading-relaxed">
            Configura tu gallo, mide su potencial de zancada y calcularemos cuántos kilómetros de pura gloria ha recorrido.
          </p>
        </div>

        {/* Illustrated Showcase Image from Stitch */}
        <div className="relative mt-3.5 w-full aspect-[16/10] max-h-52 rounded-xl overflow-hidden bg-background shadow-md border border-border/40">
          <img
            src={trioImg}
            alt="Trio of cartoon rooster race champions"
            className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute bottom-2.5 right-2.5 bg-background/90 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1.5 border border-border/60">
            <span className="material-symbols-outlined text-primary text-[15px]">verified</span>
            <span className="text-[10px] font-black text-primary uppercase tracking-wider">
              Trío Callejero
            </span>
          </div>
        </div>
      </div>

      {/* 2. SELECCIÓN DE CAMPEÓN */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-primary text-[20px]">cruelty_free</span>
            <h2 className="font-display text-sm font-black text-text-main">1. Selecciona tu Campeón</h2>
          </div>
          <span className="text-[10px] font-bold text-text-muted uppercase">3 Opciones</span>
        </div>

        <div className="grid grid-cols-1 gap-2">
          {roosters.map((rooster) => {
            const isSelected = input.roosterId === rooster.id;
            const iconName =
              rooster.id === 'shadow'
                ? 'flare'
                : rooster.id === 'goldie'
                ? 'military_tech'
                : 'speed';
            const iconColor =
              rooster.id === 'shadow'
                ? 'text-secondary'
                : rooster.id === 'goldie'
                ? 'text-primary'
                : 'text-accent';

            return (
              <div
                key={rooster.id}
                onClick={() => setRoosterId(rooster.id as RoosterId)}
                className={`cursor-pointer rounded-xl p-3 transition-all duration-150 flex items-center justify-between shadow-md active:scale-[0.99] border ${
                  isSelected
                    ? 'border-primary bg-surface-high ring-1 ring-primary/40'
                    : 'border-border/60 bg-surface hover:border-border'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="relative w-12 h-12 rounded-lg bg-background flex items-center justify-center overflow-hidden border border-border/40 shrink-0">
                    <span className={`material-symbols-outlined text-[28px] ${iconColor}`}>
                      {iconName}
                    </span>
                  </div>
                  <div className="flex flex-col min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-display text-sm font-bold text-text-main truncate">
                        {rooster.name}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                          isSelected
                            ? 'bg-primary text-primary-text'
                            : 'bg-surface-high text-text-muted'
                        }`}
                      >
                        {rooster.tag}
                      </span>
                    </div>
                    <p className="text-[11px] text-text-muted truncate mt-0.5">
                      {rooster.description}
                    </p>
                  </div>
                </div>

                <div
                  className={`ml-2 w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                    isSelected ? 'bg-primary text-primary-text' : 'bg-surface-high text-transparent border border-border'
                  }`}
                >
                  <span className="material-symbols-outlined text-[16px]">check</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. ENVERGADURA EN CM */}
      <div className="flex flex-col gap-2 rounded-xl bg-surface p-4 shadow-md border border-border/60">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-secondary text-[20px]">straighten</span>
            <h2 className="font-display text-sm font-black text-text-main">2. Envergadura en CM</h2>
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-secondary text-primary-text text-[10px] uppercase font-bold tracking-wider">
            RÉCORD DE CORRAL
          </span>
        </div>
        <p className="text-[11px] text-text-muted">A mayor tamaño, mayor zancada aerodinámica en pista.</p>

        {/* Stepper numérico */}
        <div className="flex items-center justify-between bg-surface-high p-3 rounded-lg my-1 border border-border/40">
          <button
            type="button"
            aria-label="Disminuir centímetro"
            onClick={() => setSpanCm(Math.max(3, input.spanCm - 1))}
            className="w-11 h-11 rounded-lg bg-surface hover:bg-surface-high text-text-main flex items-center justify-center shadow active:scale-95 transition-transform cursor-pointer border border-border"
          >
            <span className="material-symbols-outlined text-[22px]">remove</span>
          </button>

          <div className="flex flex-col items-center">
            <div className="flex items-baseline gap-1">
              <span className="font-display text-4xl font-extrabold text-primary tabular-nums">
                {input.spanCm}
              </span>
              <span className="font-display text-lg text-text-muted">cm</span>
            </div>
            <span className="text-[10px] font-black text-accent uppercase tracking-wider">
              {cmSubtext}
            </span>
          </div>

          <button
            type="button"
            aria-label="Aumentar centímetro"
            onClick={() => setSpanCm(Math.min(40, input.spanCm + 1))}
            className="w-11 h-11 rounded-lg bg-surface hover:bg-surface-high text-text-main flex items-center justify-center shadow active:scale-95 transition-transform cursor-pointer border border-border"
          >
            <span className="material-symbols-outlined text-[22px]">add</span>
          </button>
        </div>

        {/* Range Slider */}
        <div className="flex flex-col gap-1 px-1">
          <input
            type="range"
            min={3}
            max={40}
            value={input.spanCm}
            onChange={(e) => setSpanCm(Number(e.target.value))}
            className="w-full accent-primary h-2 bg-surface-high rounded-full cursor-pointer"
          />
          <div className="flex justify-between text-[10px] font-bold text-text-muted">
            <span>3 cm (Polluelo)</span>
            <span>15 cm (Estándar)</span>
            <span>40 cm (Monstruo)</span>
          </div>
        </div>
      </div>

      {/* 4. FRECUENCIA DE CARRERA */}
      <div className="flex flex-col gap-2 rounded-xl bg-surface p-4 shadow-md border border-border/60">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-accent text-[20px]">pace</span>
            <h2 className="font-display text-sm font-black text-text-main">3. Frecuencia de Carrera</h2>
          </div>
          <span className="text-[10px] font-bold text-text-muted uppercase">Ritmo Vital</span>
        </div>
        <p className="text-[11px] text-text-muted">¿Con qué frecuencia sale el gallo a calentar espuelas?</p>

        {/* Frequency Mode Tabs */}
        <div className="grid grid-cols-2 gap-1 bg-background p-1 rounded-lg border border-border/40">
          <button
            type="button"
            onClick={() => setFrequency({ mode: 'daily', times: input.frequency.times })}
            className={`py-2 rounded text-xs font-bold transition-all cursor-pointer ${
              input.frequency.mode === 'daily'
                ? 'bg-primary text-primary-text shadow'
                : 'text-text-muted hover:text-white'
            }`}
          >
            Diario
          </button>
          <button
            type="button"
            onClick={() => setFrequency({ mode: 'weekly', times: input.frequency.times })}
            className={`py-2 rounded text-xs font-bold transition-all cursor-pointer ${
              input.frequency.mode === 'weekly'
                ? 'bg-primary text-primary-text shadow'
                : 'text-text-muted hover:text-white'
            }`}
          >
            Semanal
          </button>
        </div>

        {/* Frequency Count Dial */}
        <div className="flex items-center justify-between bg-surface-high p-3 rounded-lg border border-border/40">
          <div className="flex flex-col">
            <span className="text-xs font-bold text-text-main">Veces ejercitado</span>
            <span className="text-[10px] text-text-muted">
              {input.frequency.mode === 'daily' ? 'Por día activo' : 'Por semana activa'}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setFrequency({ ...input.frequency, times: Math.max(1, input.frequency.times - 1) })}
              className="w-9 h-9 rounded bg-surface text-text-main flex items-center justify-center shadow active:scale-95 border border-border cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">remove</span>
            </button>
            <span className="font-display text-xl font-black text-primary w-8 text-center tabular-nums">
              {input.frequency.times}
            </span>
            <button
              type="button"
              onClick={() => setFrequency({ ...input.frequency, times: Math.min(20, input.frequency.times + 1) })}
              className="w-9 h-9 rounded bg-surface text-text-main flex items-center justify-center shadow active:scale-95 border border-border cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">add</span>
            </button>
          </div>
        </div>
      </div>

      {/* 5. PERIODO ACUMULADO */}
      <div className="flex flex-col gap-2 rounded-xl bg-surface p-4 shadow-md border border-border/60">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-primary text-[20px]">history_toggle_off</span>
            <h2 className="font-display text-sm font-black text-text-main">4. Periodo Acumulado</h2>
          </div>
          <span className="text-[10px] font-bold text-text-muted uppercase">Tiempo</span>
        </div>
        <p className="text-[11px] text-text-muted">Ventana temporal para el cómputo total de zancadas.</p>

        <div className="grid grid-cols-2 gap-2">
          {(
            [
              { id: 'month', label: 'Último mes', desc: '30 días de rastro' },
              { id: 'sixMonths', label: '6 meses', desc: 'Medio año en pista' },
              { id: 'year', label: '1 año', desc: 'Temporada completa' },
              { id: 'lifetime', label: 'Toda la vida', desc: 'Carrera de leyenda' },
            ] as const
          ).map((item) => {
            const isSelected = input.period === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handlePeriodChange(item.id)}
                className={`flex flex-col p-3 rounded-xl text-left transition-all cursor-pointer border ${
                  isSelected
                    ? 'border-primary bg-surface-high shadow-md ring-1 ring-primary/40'
                    : 'border-border/60 bg-surface-high/60 hover:border-border'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className={`font-display text-xs font-black ${isSelected ? 'text-primary' : 'text-text-main'}`}>
                    {item.label}
                  </span>
                  {isSelected && (
                    <span className="material-symbols-outlined text-primary text-[16px]">check_circle</span>
                  )}
                </div>
                <span className="text-[10px] text-text-muted mt-0.5">{item.desc}</span>
              </button>
            );
          })}
        </div>

        {/* Rango de edad para Toda la Vida */}
        {input.period === 'lifetime' && (
          <div className="mt-2 flex flex-col gap-2 rounded-lg bg-surface-high p-3 border border-border/60 animate-fade-in">
            <span className="text-xs font-bold text-text-main">
              {contentEs.paddock.lifetimeRange.label}
            </span>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="flex items-center justify-between rounded bg-surface p-2 border border-border/50">
                <span className="text-text-muted">{contentEs.paddock.lifetimeRange.from}</span>
                <input
                  type="number"
                  min={1}
                  max={input.lifetimeRange?.toAge ?? 99}
                  value={input.lifetimeRange?.fromAge ?? 16}
                  onChange={(e) => handleAgeChange('fromAge', Number(e.target.value))}
                  className="w-12 bg-transparent text-right font-black text-primary font-display"
                />
              </div>
              <div className="flex items-center justify-between rounded bg-surface p-2 border border-border/50">
                <span className="text-text-muted">{contentEs.paddock.lifetimeRange.to}</span>
                <input
                  type="number"
                  min={input.lifetimeRange?.fromAge ?? 1}
                  max={120}
                  value={input.lifetimeRange?.toAge ?? 23}
                  onChange={(e) => handleAgeChange('toAge', Number(e.target.value))}
                  className="w-12 bg-transparent text-right font-black text-primary font-display"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 6. ESTIMACIÓN EN VIVO (Stitch Style) */}
      <div className="flex items-center justify-between rounded-xl bg-surface-high p-3.5 border border-border/60 shadow-lg">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-accent text-[22px]">route</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-text-muted uppercase tracking-wider">
              Proyección Instantánea
            </span>
            <span className="text-xs font-bold text-text-main">Distancia estimada</span>
          </div>
        </div>

        <div className="flex items-baseline gap-1">
          <span className="font-display text-3xl font-black text-accent tabular-nums">
            {distance.km.toFixed(1)}
          </span>
          <span className="font-display text-sm font-bold text-accent">KM</span>
        </div>
      </div>

      {/* 7. BOTÓN PRINCIPAL / ACTION PLINTH */}
      <div className="w-full pt-1">
        <button
          type="button"
          onClick={onStartRace}
          className="w-full py-4 px-4 rounded-xl bg-primary text-primary-text font-display text-base font-black tracking-wide shadow-xl active:translate-y-0.5 hover:brightness-105 transition-all flex items-center justify-center gap-2 uppercase cursor-pointer"
        >
          <span className="material-symbols-outlined text-[24px]">sports_score</span>
          <span>¡MOSTRAR CARRERA DEL GALLO!</span>
          <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
        </button>
        <div className="flex items-center justify-center gap-1 mt-2">
          <span className="material-symbols-outlined text-[13px] text-text-muted">bolt</span>
          <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider">
            Cálculo balístico de zancadas en tiempo real
          </span>
        </div>
      </div>
    </div>
  );
}
