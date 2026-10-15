import { featureFlags } from '@/config/featureFlags';

export interface AdSlotProps {
  placement: string;
  className?: string;
}

export function AdSlot({ placement, className = '' }: AdSlotProps) {
  if (!featureFlags.adsEnabled) {
    return null;
  }

  return (
    <div
      data-ad-placement={placement}
      className={`rounded-theme border border-dashed border-border/80 bg-surface/50 p-3 text-center transition-all ${className}`}
    >
      <div className="flex items-center justify-between text-[10px] font-bold text-text-muted uppercase tracking-wider">
        <span>Publicidad Patrocinada</span>
        <span className="rounded bg-surface-high px-1.5 py-0.5 text-[9px]">Anuncio</span>
      </div>
      <div className="my-2 text-xs font-semibold text-text-main">
        🌾 Maíz Turbo Gold: 100% Granos de Alto Octanaje para Gallos de Carreras
      </div>
    </div>
  );
}
