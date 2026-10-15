import { useState } from 'react';
import { useRaceStore } from '@/state/store';
import { availableThemes, defaultTheme } from '@/config/themes';
import { contentEs } from '@/config/content/es';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

export interface SettingsScreenProps {
  onClose: () => void;
}

export function SettingsScreen({ onClose }: SettingsScreenProps) {
  const currentThemeId = useRaceStore((s) => s.themeId);
  const setThemeId = useRaceStore((s) => s.setThemeId);
  const profiles = useRaceStore((s) => s.profiles);
  const activeProfileId = useRaceStore((s) => s.activeProfileId);
  const createProfile = useRaceStore((s) => s.createProfile);
  const deleteProfile = useRaceStore((s) => s.deleteProfile);
  const switchProfile = useRaceStore((s) => s.switchProfile);

  const [newUserName, setNewUserName] = useState('');
  const [selectedEmoji, setSelectedEmoji] = useState('🐓');
  const [showCreateForm, setShowCreateForm] = useState(false);

  const handleCreateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserName.trim()) return;
    await createProfile(newUserName.trim(), selectedEmoji);
    setNewUserName('');
    setShowCreateForm(false);
  };

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col gap-5 p-4 pb-20">
      {/* Encabezado */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-base font-black uppercase text-text-main">
            {contentEs.settings.title}
          </h1>
          <p className="text-xs text-text-muted">Personalización, perfiles y reglas de pista</p>
        </div>
        <Button variant="ghost" size="sm" onClick={onClose}>
          ✕ Cerrar
        </Button>
      </div>

      {/* 1. Selector de Temas Visuales (Fase 4 & 14) */}
      <Card className="p-4 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase text-text-main">
            {contentEs.settings.themeSection}
          </span>
          <Badge variant="accent" size="sm">
            En Vivo
          </Badge>
        </div>
        <p className="text-[11px] text-text-muted">
          {contentEs.settings.themeDescription}
        </p>

        <div className="grid grid-cols-1 gap-2 pt-1">
          {availableThemes.map((theme) => {
            const isSelected = currentThemeId === theme.id;
            return (
              <button
                key={theme.id}
                type="button"
                onClick={() => setThemeId(theme.id)}
                className={`flex items-center justify-between p-3 rounded-theme border text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'border-primary bg-primary/10 shadow-md ring-1 ring-primary/40'
                    : 'border-border/60 bg-surface hover:border-border/90'
                }`}
              >
                <div>
                  <div className="text-xs font-black text-text-main flex items-center gap-2">
                    <span>{theme.name}</span>
                    {theme.id === defaultTheme.id && (
                      <span className="text-[10px] text-text-muted font-normal">(Default)</span>
                    )}
                  </div>
                </div>
                {/* Paleta de colores muestra */}
                <div className="flex items-center gap-1.5">
                  <span
                    className="h-4 w-4 rounded-full border border-black/20"
                    style={{ backgroundColor: theme.colors.primary }}
                    title="Primary"
                  />
                  <span
                    className="h-4 w-4 rounded-full border border-black/20"
                    style={{ backgroundColor: theme.colors.secondary }}
                    title="Secondary"
                  />
                  <span
                    className="h-4 w-4 rounded-full border border-black/20"
                    style={{ backgroundColor: theme.colors.accent }}
                    title="Accent"
                  />
                  {isSelected && (
                    <span className="ml-2 text-xs font-black text-primary">✓</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </Card>

      {/* 2. Gestión de Perfiles de Usuario (Fase 5 & 14) */}
      <Card className="p-4 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase text-text-main">
            {contentEs.settings.userSection}
          </span>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowCreateForm(!showCreateForm)}
          >
            {showCreateForm ? 'Cancelar' : '+ Nuevo'}
          </Button>
        </div>
        <p className="text-[11px] text-text-muted">
          {contentEs.settings.userDescription}
        </p>

        {showCreateForm && (
          <form
            onSubmit={handleCreateProfile}
            className="flex flex-col gap-2 rounded-theme border border-primary/30 bg-surface-high p-3 animate-fade-in"
          >
            <div className="text-xs font-bold text-text-main">Crear Entrenador:</div>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Nombre de entrenador..."
                value={newUserName}
                onChange={(e) => setNewUserName(e.target.value)}
                className="flex-1 rounded-theme border border-border bg-surface px-2.5 py-1.5 text-xs text-text-main focus:outline-none focus:border-primary"
              />
              <select
                value={selectedEmoji}
                onChange={(e) => setSelectedEmoji(e.target.value)}
                className="rounded-theme border border-border bg-surface px-2 py-1.5 text-xs text-text-main"
              >
                <option value="🐓">🐓 Gallo</option>
                <option value="⚡">⚡ Turbo</option>
                <option value="👑">👑 Rey</option>
                <option value="🤠">🤠 Granjero</option>
                <option value="🚀">🚀 Piloto</option>
              </select>
            </div>
            <Button variant="primary" size="sm" type="submit" className="w-full justify-center">
              Guardar Perfil
            </Button>
          </form>
        )}

        <div className="flex flex-col gap-1.5">
          {profiles.map((p) => {
            const isActive = p.id === activeProfileId;
            return (
              <div
                key={p.id}
                className={`flex items-center justify-between p-2.5 rounded-theme border transition-all ${
                  isActive
                    ? 'border-primary/60 bg-primary/5 font-bold'
                    : 'border-border/50 bg-surface'
                }`}
              >
                <div
                  className="flex items-center gap-2 cursor-pointer flex-1"
                  onClick={() => switchProfile(p.id)}
                >
                  <span className="text-lg">{p.avatarEmoji}</span>
                  <div>
                    <div className="text-xs text-text-main">
                      {p.name} {isActive && '★ (Activo)'}
                    </div>
                    <div className="text-[10px] text-text-muted">
                      🪙 {p.coins.toLocaleString()} monedas • {p.raceInput.spanCm} cm
                    </div>
                  </div>
                </div>

                {profiles.length > 1 && (
                  <button
                    type="button"
                    onClick={() => deleteProfile(p.id)}
                    className="text-xs text-text-muted hover:text-red-400 p-1 cursor-pointer"
                    title="Eliminar perfil"
                  >
                    🗑️
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </Card>

      {/* 3. Reglas y Ciencia del Gallinero */}
      <Card className="p-4 flex flex-col gap-2.5 border-border/70">
        <div className="text-xs font-bold uppercase text-text-main flex items-center gap-2">
          <span>📜</span>
          <span>Reglamento y Física del Gallinero</span>
        </div>
        <p className="text-[11px] text-text-muted leading-relaxed">
          <strong>100% Juego Limpio:</strong> En The Cock Race los gallos son cosméticos (modificador = 1.0). El kilometraje responde a tu física real: cada zancada equivale a tu envergadura en centímetros dividida entre 100,000 para obtener kilómetros balísticos exactos.
        </p>
        <div className="mt-1 rounded-theme bg-surface-high p-2 text-center text-[10px] font-mono text-text-muted">
          km = (envergadura_cm / 100,000) × zancadas_día × días_activos
        </div>
        <div className="text-[10px] text-text-muted text-center pt-2">
          The Cock Race Game v1.0.0 • Arquitectura Hexagonal y Dominio Puro
        </div>
      </Card>
    </div>
  );
}
