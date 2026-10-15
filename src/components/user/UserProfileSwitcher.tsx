import { useState } from 'react';
import { useRaceStore } from '@/state/store';
import { selectActiveProfile } from '@/state/selectors/raceSelectors';
import { Button } from '@/components/ui/Button';

const AVATAR_OPTIONS = ['🤠🐓', '👑🐓', '🚀🐓', '🥷🐓', '🏎️🐓', '🥊🐓', '⚡🐓', '😎🐓'];

export function UserProfileSwitcher() {
  const [isOpen, setIsOpen] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [newName, setNewName] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState('🏎️🐓');

  const profiles = useRaceStore((s) => s.profiles);
  const activeProfile = useRaceStore(selectActiveProfile);
  const switchProfile = useRaceStore((s) => s.switchProfile);
  const createProfile = useRaceStore((s) => s.createProfile);
  const deleteProfile = useRaceStore((s) => s.deleteProfile);

  const handleCreate = async () => {
    if (!newName.trim()) return;
    await createProfile(newName.trim(), selectedAvatar);
    setNewName('');
    setIsCreating(false);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      {/* Botón que muestra el perfil activo */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 rounded-theme border border-border bg-surface px-2.5 py-1.5 text-xs font-bold text-text-main transition-colors hover:bg-surface-high cursor-pointer"
      >
        <span className="text-base">{activeProfile?.avatarEmoji ?? '🐓'}</span>
        <span className="max-w-[100px] truncate">{activeProfile?.name ?? 'Jugador'}</span>
        <span className="text-[10px] text-text-muted">▼</span>
      </button>

      {/* Modal / Menú desplegable */}
      {isOpen && (
        <>
          <div className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 top-full z-50 mt-2 w-72 rounded-theme border border-border bg-surface p-3 shadow-2xl">
            <div className="mb-2 flex items-center justify-between border-b border-border/50 pb-2">
              <span className="text-xs font-bold text-text-muted uppercase">Perfiles de Entrenador</span>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-xs text-text-muted hover:text-text-main cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Lista de perfiles */}
            {!isCreating ? (
              <div className="flex flex-col gap-1.5 max-h-60 overflow-y-auto">
                {profiles.map((profile) => {
                  const isActive = profile.id === activeProfile?.id;
                  return (
                    <div
                      key={profile.id}
                      className={`flex items-center justify-between rounded-theme p-2 text-xs transition-colors ${
                        isActive ? 'bg-primary/15 border border-primary/40 font-bold' : 'hover:bg-surface-high cursor-pointer'
                      }`}
                      onClick={() => {
                        if (!isActive) switchProfile(profile.id);
                        setIsOpen(false);
                      }}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{profile.avatarEmoji}</span>
                        <div>
                          <div className={isActive ? 'text-primary' : 'text-text-main'}>{profile.name}</div>
                          <div className="text-[10px] text-text-muted">{profile.coins.toLocaleString()} monedas</div>
                        </div>
                      </div>

                      {isActive && <span className="text-xs text-primary font-bold">Activo</span>}

                      {!isActive && profiles.length > 1 && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteProfile(profile.id);
                          }}
                          className="text-[11px] text-text-muted hover:text-red-400 p-1 cursor-pointer"
                          title="Eliminar perfil"
                        >
                          🗑️
                        </button>
                      )}
                    </div>
                  );
                })}

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsCreating(true)}
                  className="mt-2 w-full justify-center"
                >
                  + Crear Nuevo Perfil
                </Button>
              </div>
            ) : (
              /* Formulario de creación de nuevo perfil */
              <div className="flex flex-col gap-2.5 pt-1">
                <div className="text-xs font-bold text-text-main">Nuevo Entrenador</div>

                <input
                  type="text"
                  placeholder="Nombre del gallero..."
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full rounded-theme border border-border bg-surface-high px-2.5 py-1.5 text-xs text-text-main outline-none focus:border-primary"
                  autoFocus
                />

                <div className="text-[11px] text-text-muted">Elige tu avatar:</div>
                <div className="grid grid-cols-4 gap-1.5">
                  {AVATAR_OPTIONS.map((av) => (
                    <button
                      key={av}
                      type="button"
                      onClick={() => setSelectedAvatar(av)}
                      className={`rounded-theme p-1.5 text-center text-lg transition-transform active:scale-90 ${
                        selectedAvatar === av ? 'bg-primary/20 border border-primary' : 'bg-surface-high hover:bg-surface'
                      }`}
                    >
                      {av}
                    </button>
                  ))}
                </div>

                <div className="mt-2 flex gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsCreating(false)}
                    className="flex-1"
                  >
                    Cancelar
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={handleCreate}
                    disabled={!newName.trim()}
                    className="flex-1"
                  >
                    Guardar
                  </Button>
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
