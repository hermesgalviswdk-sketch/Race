import { useState } from 'react';
import { useRaceStore } from '@/state/store';
import {
  selectActiveProfile,
  selectCurrentTier,
  selectDistanceResult,
  selectRaceInput,
} from '@/state/selectors/raceSelectors';
import { buildChallengeUrl } from './challengeLink';
import type { RankingResult } from '@/core/models/ranking.model';
import { contentEs } from '@/config/content/es';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

export interface ShareChallengeScreenProps {
  onBackToPaddock: () => void;
  rankingData: RankingResult | null;
  onShare: (payload: { title: string; text: string; url: string }) => Promise<boolean>;
  onCopyLink: (text: string) => Promise<boolean>;
}

export function ShareChallengeScreen({
  onBackToPaddock,
  rankingData,
  onShare,
  onCopyLink,
}: ShareChallengeScreenProps) {
  const profile = useRaceStore(selectActiveProfile);
  const input = useRaceStore(selectRaceInput);
  const { km } = useRaceStore(selectDistanceResult);
  const tier = useRaceStore(selectCurrentTier);

  const [copied, setCopied] = useState(false);

  const trainerName = profile?.name ?? 'Entrenador';
  const roosterName = input.roosterId.toUpperCase();
  const challengeUrl = buildChallengeUrl(km, roosterName, trainerName);

  const handleCopyLink = async () => {
    const ok = await onCopyLink(challengeUrl);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleShare = async () => {
    await onShare({
      title: `¡Desafío de The Cock Race! 🐓🏁`,
      text: `Mi gallo ${roosterName} ha recorrido ${km.toFixed(1)} Km y es ${tier.name}. ¿Crees que tu gallo puede superarlo?`,
      url: challengeUrl,
    });
  };

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col gap-5 p-4 pb-20">
      {/* Encabezado */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-base font-black uppercase text-text-main">
            {contentEs.share.title}
          </h1>
          <p className="text-xs text-text-muted">{contentEs.share.subtitle}</p>
        </div>
        <Button variant="ghost" size="sm" onClick={onBackToPaddock}>
          ← Paddock
        </Button>
      </div>

      {/* Tarjeta Oficial de Conductor Gallístico */}
      <Card
        variant="surfaceHigh"
        className="relative overflow-hidden p-6 border-accent/50 shadow-2xl bg-gradient-to-br from-surfaceHigh via-surface to-surfaceHigh"
      >
        {/* Sello de agua decorativo */}
        <div className="pointer-events-none absolute -right-6 -bottom-6 text-8xl opacity-10 select-none">
          🐓
        </div>

        <div className="flex items-center justify-between border-b border-border/60 pb-3">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{profile?.avatarEmoji ?? '🐓'}</span>
            <div>
              <div className="text-[10px] font-black uppercase tracking-widest text-text-muted">
                {contentEs.share.cardHeading}
              </div>
              <div className="text-sm font-black text-text-main">{trainerName}</div>
            </div>
          </div>
          <Badge variant="accent" size="sm">
            {tier.name}
          </Badge>
        </div>

        {/* Cifra de Odómetro Oficial */}
        <div className="my-5 text-center">
          <div className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
            Kilometraje Balístico Registrado
          </div>
          <div className="my-1 flex items-baseline justify-center gap-1.5 font-mono">
            <span className="text-6xl font-black text-primary tabular-nums">
              {km.toFixed(1)}
            </span>
            <span className="text-2xl font-black text-text-muted">KM</span>
          </div>
          <div className="text-xs font-bold text-secondary uppercase">
            Rango Oficial: {tier.name}
          </div>
        </div>

        {/* Metadatos de la Tarjeta */}
        <div className="grid grid-cols-2 gap-2 border-t border-border/60 pt-3 text-[11px]">
          <div className="rounded-theme bg-surface/70 p-2">
            <div className="text-[9px] font-bold text-text-muted uppercase">Gallo Activo</div>
            <div className="font-extrabold text-text-main">{roosterName}</div>
          </div>
          <div className="rounded-theme bg-surface/70 p-2">
            <div className="text-[9px] font-bold text-text-muted uppercase">Percentil Global</div>
            <div className="font-extrabold text-accent">
              Top {rankingData?.percentile ?? 15}% Mundial
            </div>
          </div>
        </div>
      </Card>

      {/* Botones de Acción: Copiar y Compartir */}
      <div className="flex flex-col gap-2">
        <Button
          variant="primary"
          size="md"
          onClick={handleCopyLink}
          className="w-full justify-center shadow-md py-3 text-sm font-black uppercase tracking-wider"
        >
          {copied ? `✓ ${contentEs.share.linkCopied}` : `📋 ${contentEs.share.copyLinkButton}`}
        </Button>

        <Button
          variant="secondary"
          size="md"
          onClick={handleShare}
          className="w-full justify-center"
        >
          📤 {contentEs.share.shareButton}
        </Button>
      </div>

      {/* Clasificación Comunitaria Simulada (Fase 12) */}
      <div className="flex flex-col gap-2.5 pt-2">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-black uppercase text-text-muted tracking-wider">
            Clasificación del Gran Derby ({rankingData?.totalCompetitors.toLocaleString() ?? '18,450'} Gallos)
          </h2>
          <Badge variant="outline" size="sm">
            Tu puesto: #{rankingData?.userRank.toLocaleString() ?? '…'}
          </Badge>
        </div>

        <div className="flex flex-col gap-1.5">
          {rankingData?.leaderboard.map((entry) => (
            <Card
              key={`${entry.rank}-${entry.roosterName}`}
              className={`p-2.5 flex items-center justify-between text-xs transition-all ${
                entry.isUser
                  ? 'border-primary bg-primary/10 ring-1 ring-primary/40 font-bold'
                  : 'border-border/60 bg-surface/80'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span className="w-5 text-center font-mono font-black text-text-muted">
                  #{entry.rank}
                </span>
                <span className="text-lg">{entry.avatarEmoji}</span>
                <div>
                  <div className="font-black text-text-main">
                    {entry.roosterName} {entry.isUser && '★ (TÚ)'}
                  </div>
                  <div className="text-[10px] text-text-muted">
                    {entry.trainerName} • {entry.tierName}
                  </div>
                </div>
              </div>
              <div className="font-mono font-black text-primary">
                {entry.km.toFixed(1)} Km
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
