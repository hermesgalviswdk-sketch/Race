import { useRaceStore } from '@/state/store';
import { selectActiveProfile } from '@/state/selectors/raceSelectors';
import { contentEs } from '@/config/content/es';
import { Badge } from '@/components/ui/Badge';
import { UserProfileSwitcher } from '@/components/user/UserProfileSwitcher';

export interface HeaderProps {
  onOpenSettings?: () => void;
}

export function Header({ onOpenSettings }: HeaderProps = {}) {
  const activeProfile = useRaceStore(selectActiveProfile);

  return (
    <header className="sticky top-0 z-30 flex w-full items-center justify-between border-b border-border/80 bg-background/95 px-4 py-2.5 backdrop-blur-md">
      {/* Lado izquierdo: Título y Badge */}
      <div className="flex items-center gap-2">
        <span className="text-xl">🐓</span>
        <div>
          <div className="flex items-center gap-1.5">
            <span className="text-sm font-black tracking-wider text-primary">{contentEs.app.title}</span>
            <Badge variant="accent" size="sm" className="hidden sm:inline-flex">
              {contentEs.app.turboReady}
            </Badge>
          </div>
          <div className="text-[10px] font-semibold text-text-muted">{contentEs.app.seasonTag}</div>
        </div>
      </div>

      {/* Lado derecho: Monedas, Selector de Usuario y Ajustes */}
      <div className="flex items-center gap-2.5">
        {/* Monedas */}
        <div className="flex items-center gap-1 rounded-theme border border-border bg-surface px-2.5 py-1 text-xs font-bold text-primary">
          <span>🪙</span>
          <span>{(activeProfile?.coins ?? 4250).toLocaleString()}</span>
        </div>

        {/* Selector de Perfil */}
        <UserProfileSwitcher />

        {/* Botón de Ajustes */}
        {onOpenSettings && (
          <button
            type="button"
            onClick={onOpenSettings}
            className="flex h-7 w-7 items-center justify-center rounded-theme border border-border bg-surface text-xs hover:border-primary/50 cursor-pointer transition-colors"
            title="Ajustes"
          >
            ⚙️
          </button>
        )}
      </div>
    </header>
  );
}
