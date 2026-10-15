import { useRaceStore } from '@/state/store';
import { selectActiveProfile } from '@/state/selectors/raceSelectors';
import { contentEs } from '@/config/content/es';
import { UserProfileSwitcher } from '@/components/user/UserProfileSwitcher';
import mascotImg from '@/assets/images/mascot.png';

export interface HeaderProps {
  onOpenSettings?: () => void;
}

export function Header({ onOpenSettings }: HeaderProps = {}) {
  const activeProfile = useRaceStore(selectActiveProfile);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-surface/85 px-3 py-2 backdrop-blur-xl shadow-sm">
      <div className="mx-auto flex max-w-lg items-center justify-between">
        {/* Lado izquierdo: Mascota y Título con fuente Bricolage */}
        <div className="flex items-center gap-2.5">
          <img
            src={mascotImg}
            alt="The Cock Race Mascot Logo"
            className="h-9 w-auto object-contain drop-shadow"
          />
          <div className="flex flex-col">
            <span className="font-display text-base font-extrabold tracking-tight text-white leading-tight">
              {contentEs.app.title}
            </span>
            <span className="text-[10px] font-bold tracking-wider text-text-muted uppercase">
              Configuración y Paddock
            </span>
          </div>
        </div>

        {/* Lado derecho: Monedas de oro, Perfil y Ajustes */}
        <div className="flex items-center gap-2">
          {/* Contador de monedas estilo Stitch */}
          <div className="flex items-center gap-1 rounded-full bg-surface-high px-2.5 py-1 border border-border/40 shadow-inner">
            <span className="material-symbols-outlined text-[17px] text-primary">monetization_on</span>
            <span className="font-display text-xs font-black text-primary tabular-nums">
              {(activeProfile?.coins ?? 4250).toLocaleString()}
            </span>
          </div>

          {/* Selector de Perfil */}
          <UserProfileSwitcher />

          {/* Botón de Ajustes */}
          {onOpenSettings && (
            <button
              type="button"
              onClick={onOpenSettings}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-high text-text-muted hover:text-white transition-colors cursor-pointer active:scale-95"
              title="Ajustes"
            >
              <span className="material-symbols-outlined text-[18px]">settings</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
