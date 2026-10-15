import { useRaceStore } from '@/state/store';
import {
  selectDistanceResult,
  selectLandmarks,
} from '@/state/selectors/raceSelectors';
import { contentEs } from '@/config/content/es';
import mascotImg from '@/assets/images/mascot.png';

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

  const marianasPercent = Math.min(100, Math.round((km / 110) * 100));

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
          Telemetría Comparativa
        </span>
      </div>

      {/* 1. Status & Milestone Hero Card (Stitch Design) */}
      <div className="relative overflow-hidden rounded-2xl bg-surface-high p-4 shadow-2xl border border-border/60">
        {/* Glow & Ambient Badge */}
        <div className="absolute -top-10 -right-10 w-36 h-36 bg-primary/10 rounded-full blur-2xl pointer-events-none" />

        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary text-primary-text text-[10px] font-black uppercase tracking-wider">
            <span className="material-symbols-outlined text-[14px]">sync</span>
            {contentEs.world.tag}
          </span>
          <span className="text-[10px] font-black uppercase tracking-wider text-accent bg-background px-2.5 py-1 rounded-lg border border-border/40">
            {contentEs.world.percentileBadge}
          </span>
        </div>

        <div className="flex items-end justify-between gap-3 mb-4">
          <div className="flex flex-col">
            <p className="text-xs text-text-muted">{contentEs.world.headline}</p>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-5xl font-black text-primary tracking-tight tabular-nums">
                {km.toFixed(1)}
              </span>
              <span className="font-display text-base font-extrabold text-white">
                {contentEs.world.kmSuffix}
              </span>
            </div>
          </div>

          <div className="w-14 h-14 rounded-full bg-surface flex items-center justify-center shadow-lg relative border border-border/60 p-1 shrink-0">
            <img
              src={mascotImg}
              alt="Gallo Campeón"
              className="w-full h-full object-contain"
            />
            <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-accent text-primary-text flex items-center justify-center text-[10px] font-bold">
              🔥
            </div>
          </div>
        </div>

        {/* Equivalence Bento Grid (Stitch Design) */}
        <div className="grid grid-cols-1 gap-2">
          {landmarks.ratios.map(({ landmark, times }) => {
            const comparisonKey = landmark.id as keyof typeof contentEs.world.comparisons;
            const textDef = contentEs.world.comparisons[comparisonKey];
            const iconEmoji =
              landmark.id === 'everest' ? '🏔️' : landmark.id === 'channel' ? '🏊‍♂️' : '🏃';

            return (
              <div
                key={landmark.id}
                className="flex items-center justify-between p-3 rounded-xl bg-surface hover:bg-surface-high transition-colors border border-border/40 shadow-sm"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-surface-high flex items-center justify-center shrink-0 text-xl border border-border/40">
                    {iconEmoji}
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="font-display text-xs font-bold text-white truncate">
                      {textDef ? textDef.title : landmark.name}
                    </span>
                    <span className="text-[11px] text-text-muted">
                      {textDef ? textDef.action(times) : `${times.toFixed(1)} veces`}
                    </span>
                  </div>
                </div>
                <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-background text-accent border border-accent/20 shrink-0">
                  {textDef ? textDef.badge : `${times.toFixed(1)}x`}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Comic Global Scale Tracker (Interactive Visual Map from Stitch) */}
      <div className="rounded-2xl bg-surface p-4 shadow-xl flex flex-col gap-3 border border-border/60">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[22px]">rocket_launch</span>
            <span className="font-display text-sm font-extrabold text-white">
              {contentEs.world.cosmicOdysseyTitle}
            </span>
          </div>
          <span className="text-[10px] font-bold text-text-muted bg-surface-high px-2.5 py-1 rounded-full border border-border/40">
            {contentEs.world.cosmicOdysseySubtitle}
          </span>
        </div>

        <p className="text-xs text-text-muted leading-relaxed">
          {contentEs.world.cosmicDesc}
        </p>

        {/* Visual Graphic Runway */}
        <div className="relative w-full rounded-xl bg-background p-4 overflow-hidden border border-border/40">
          {/* SVG Map Lines */}
          <svg className="absolute inset-0 w-full h-full opacity-35" fill="none" preserveAspectRatio="none" viewBox="0 0 360 160">
            <path d="M 10 130 C 80 125, 140 85, 230 75 S 310 35, 350 20" stroke="var(--theme-primary)" strokeDasharray="6 6" strokeWidth="3" />
            <circle cx="40" cy="128" fill="var(--theme-primary)" r="4" />
            <circle cx="120" cy="100" fill="var(--theme-primary)" r="4" />
            <circle cx="210" cy="78" fill="var(--theme-accent)" r="4" />
            <circle cx="340" cy="22" fill="var(--theme-secondary)" r="6" />
          </svg>

          <div className="relative z-10 flex flex-col gap-4">
            {/* Milestones Visual Line */}
            <div className="grid grid-cols-4 gap-1 text-center pt-2">
              {/* Torre Eiffel */}
              <div className="flex flex-col items-center">
                <div className="w-9 h-9 rounded-full bg-surface-high flex items-center justify-center text-lg mb-1 shadow-md border border-border/50">
                  🗼
                </div>
                <span className="text-[10px] font-extrabold text-white truncate w-full">Torre Eiffel</span>
                <span className="text-[9px] font-bold text-accent">0.3 Km (✓)</span>
              </div>

              {/* Muralla China */}
              <div className="flex flex-col items-center">
                <div className="w-9 h-9 rounded-full bg-surface-high flex items-center justify-center text-lg mb-1 shadow-md border border-border/50">
                  🧱
                </div>
                <span className="text-[10px] font-extrabold text-white truncate w-full">Muralla China</span>
                <span className="text-[9px] font-bold text-accent">21.1 Km (✓)</span>
              </div>

              {/* Tu Posicion Actual */}
              <div className="flex flex-col items-center scale-105">
                <div className="w-10 h-10 rounded-full bg-primary text-primary-text flex items-center justify-center text-lg mb-1 shadow-lg ring-2 ring-primary animate-bounce">
                  🐔
                </div>
                <span className="text-[10px] font-black text-primary truncate w-full">¡TÚ AQUÍ!</span>
                <span className="text-[9px] font-black text-primary">{km.toFixed(1)} Km</span>
              </div>

              {/* La Luna */}
              <div className="flex flex-col items-center opacity-80">
                <div className="w-9 h-9 rounded-full bg-surface-high flex items-center justify-center text-lg mb-1 shadow-md border border-border/50">
                  🌕
                </div>
                <span className="text-[10px] font-bold text-text-muted truncate w-full">La Luna</span>
                <span className="text-[9px] font-bold text-secondary">384,400 Km</span>
              </div>
            </div>

            {/* Progress to next crazy milestone */}
            <div className="bg-surface-high p-3 rounded-xl flex items-center justify-between gap-3 border border-border/40">
              <div className="flex items-center gap-2 min-w-0">
                <span className="material-symbols-outlined text-secondary text-[20px]">explore</span>
                <div className="flex flex-col min-w-0">
                  <span className="text-xs font-bold text-white truncate">Siguiente meta cósmica:</span>
                  <span className="text-[10px] font-bold text-secondary truncate">
                    Cruzar la Fosa de las Marianas (110 Km)
                  </span>
                </div>
              </div>
              <div className="w-20 bg-background rounded-full h-2 overflow-hidden shrink-0 border border-border/40">
                <div className="bg-primary h-full rounded-full transition-all duration-500" style={{ width: `${marianasPercent}%` }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. CTA al Laboratorio Biomecánico */}
      {onGoToLab && (
        <button
          type="button"
          onClick={onGoToLab}
          className="w-full py-4 px-4 rounded-xl bg-primary text-primary-text font-display text-sm font-black shadow-xl hover:brightness-105 active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider"
        >
          <span className="material-symbols-outlined text-[20px]">biotech</span>
          <span>Ir al Laboratorio Biomecánico</span>
          <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
        </button>
      )}
    </div>
  );
}
