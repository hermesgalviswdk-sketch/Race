import { useEffect, useState } from 'react';
import { useRaceStore } from '@/state/store';
import { container } from '@/app/container';
import { getThemeById } from '@/config/themes';
import { applyThemeToDom } from './themeManager';
import { Header } from '@/components/layout/Header';
import { BottomNavigation, type TabId } from '@/components/layout/BottomNavigation';
import { PaddockScreen } from '@/features/paddock/PaddockScreen';
import { TrackScreen } from '@/features/track/TrackScreen';
import { WorldComparisonScreen } from '@/features/world/WorldComparisonScreen';
import { BiomechanicsLabScreen } from '@/features/lab/BiomechanicsLabScreen';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export function App() {
  const isHydrated = useRaceStore((s) => s.isHydrated);
  const hydrateUsers = useRaceStore((s) => s.hydrateUsers);
  const themeId = useRaceStore((s) => s.themeId);
  const [activeTab, setActiveTab] = useState<TabId>('paddock');

  // 1. Hidratación inicial desde el repositorio desacoplado
  useEffect(() => {
    hydrateUsers(container.userRepository);
  }, [hydrateUsers]);

  // 2. Aplicar el tema activo al DOM cuando cambie
  useEffect(() => {
    const theme = getThemeById(themeId);
    applyThemeToDom(theme);
  }, [themeId]);

  // Pantalla de carga mientras se hidrata el almacenamiento
  if (!isHydrated) {
    return (
      <main className="flex h-full w-full flex-col items-center justify-center gap-3 bg-background text-text-main">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        <p className="text-sm font-semibold tracking-wide text-text-muted">Cargando telemetría del gallinero...</p>
      </main>
    );
  }

  return (
    <div className="flex min-h-screen w-full flex-col bg-background text-text-main">
      {/* Header superior persistente */}
      <Header />

      {/* Contenido principal según la pestaña activa */}
      <main className="flex-1">
        {activeTab === 'paddock' && (
          <PaddockScreen onStartRace={() => setActiveTab('track')} />
        )}

        {activeTab === 'track' && (
          <TrackScreen
            onBackToPaddock={() => setActiveTab('paddock')}
            onGoToWorld={() => setActiveTab('world')}
          />
        )}

        {activeTab === 'world' && (
          <WorldComparisonScreen
            onBackToTrack={() => setActiveTab('track')}
            onGoToLab={() => setActiveTab('lab')}
          />
        )}

        {activeTab === 'lab' && (
          <BiomechanicsLabScreen
            onBackToTrack={() => setActiveTab('track')}
            onApplyMutation={() => setActiveTab('track')}
          />
        )}

        {activeTab === 'share' && (
          <div className="mx-auto flex w-full max-w-lg flex-col gap-4 p-4 text-center">
            <Card className="p-8">
              <span className="text-4xl">🏆</span>
              <h2 className="mt-2 text-xl font-black text-accent">Tarjeta Oficial y Retos</h2>
              <p className="mt-1 text-xs text-text-muted">
                Módulo para compartir tarjeta de carrera y enlaces de reto (?reto=...) en la Fase 12.
              </p>
              <Button
                variant="primary"
                size="sm"
                onClick={() => setActiveTab('paddock')}
                className="mt-4"
              >
                ← Ir a Paddock
              </Button>
            </Card>
          </div>
        )}
      </main>

      {/* Navegación inferior persistente */}
      <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
