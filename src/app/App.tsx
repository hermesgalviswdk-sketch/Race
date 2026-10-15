import { useEffect, useState } from 'react';
import { useRaceStore } from '@/state/store';
import { selectActiveProfile, selectDistanceResult, selectRaceInput } from '@/state/selectors/raceSelectors';
import { container } from '@/app/container';
import { getThemeById } from '@/config/themes';
import { applyThemeToDom } from './themeManager';
import { Header } from '@/components/layout/Header';
import { BottomNavigation, type TabId } from '@/components/layout/BottomNavigation';
import { PaddockScreen } from '@/features/paddock/PaddockScreen';
import { TrackScreen } from '@/features/track/TrackScreen';
import { WorldComparisonScreen } from '@/features/world/WorldComparisonScreen';
import { BiomechanicsLabScreen } from '@/features/lab/BiomechanicsLabScreen';
import { ShareChallengeScreen } from '@/features/share/ShareChallengeScreen';
import { SettingsScreen } from '@/features/settings/SettingsScreen';
import { parseChallengeFromUrl, type ChallengeData } from '@/features/share/challengeLink';
import type { RankingResult } from '@/core/models/ranking.model';

export function App() {
  const isHydrated = useRaceStore((s) => s.isHydrated);
  const hydrateUsers = useRaceStore((s) => s.hydrateUsers);
  const themeId = useRaceStore((s) => s.themeId);
  const profile = useRaceStore(selectActiveProfile);
  const input = useRaceStore(selectRaceInput);
  const distance = useRaceStore(selectDistanceResult);

  const [activeTab, setActiveTab] = useState<TabId>('paddock');
  const [rankingData, setRankingData] = useState<RankingResult | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Inicialización perezosa sin setState sincrónico en efecto
  const [incomingChallenge, setIncomingChallenge] = useState<ChallengeData | null>(() => {
    if (typeof window !== 'undefined') {
      return parseChallengeFromUrl(window.location.search);
    }
    return null;
  });

  // 1. Hidratación inicial desde el repositorio desacoplado
  useEffect(() => {
    hydrateUsers(container.userRepository);
  }, [hydrateUsers]);

  // 2. Cargar ranking comunitario simulado reactivamente
  useEffect(() => {
    container.rankingProvider
      .getRanking(distance.km, profile?.name, input.roosterId.toUpperCase())
      .then(setRankingData);
  }, [distance.km, profile?.name, input.roosterId]);

  // 3. Aplicar el tema activo al DOM cuando cambie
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
      {/* Banner de Desafío Entrante si existe en la URL */}
      {incomingChallenge && (
        <div className="bg-primary px-4 py-2 text-center text-xs font-black text-primary-text flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span>⚔️</span>
            <span>
              ¡DESAFÍO ENTRANTE! {incomingChallenge.trainerName} te desafía a superar a {incomingChallenge.roosterName} ({incomingChallenge.km} Km)
            </span>
          </div>
          <button
            type="button"
            onClick={() => setIncomingChallenge(null)}
            className="rounded bg-black/20 px-2 py-0.5 hover:bg-black/30 cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      {/* Header superior persistente */}
      <Header onOpenSettings={() => setIsSettingsOpen(true)} />

      {/* Contenido principal: Ajustes si está abierto, o la pestaña activa */}
      <main className="flex-1">
        {isSettingsOpen ? (
          <SettingsScreen onClose={() => setIsSettingsOpen(false)} />
        ) : (
          <>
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
              <ShareChallengeScreen
                onBackToPaddock={() => setActiveTab('paddock')}
                rankingData={rankingData}
                onShare={(payload) => container.shareService.share(payload)}
                onCopyLink={(text) => container.shareService.copyToClipboard(text)}
              />
            )}
          </>
        )}
      </main>

      {/* Navegación inferior persistente */}
      <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
