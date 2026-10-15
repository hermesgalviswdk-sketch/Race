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
import mascotImg from '@/assets/images/mascot.png';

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

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const trainerName = profile?.name ?? 'Entrenador';
  const roosterName = input.roosterId === 'blaze' ? 'Blaze Sónico' : input.roosterId === 'shadow' ? 'Shadow Sombra' : 'Goldie Rey';
  const challengeUrl = buildChallengeUrl(km, roosterName, trainerName);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const handleCopyLink = async () => {
    const ok = await onCopyLink(challengeUrl);
    if (ok) {
      triggerToast('¡Enlace de reto copiado al portapapeles!');
    }
  };

  const handleWhatsApp = () => {
    const text = `¡Mi gallo '${roosterName}' corrió ${km.toFixed(1)} Km en The Cock Race! 🐔🔥 ¿Crees que el tuyo puede superarlo? Rétame aquí: ${challengeUrl}`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
    triggerToast('¡Abriendo WhatsApp para desafiar!');
  };

  const handleShareStories = async () => {
    const text = `¡Mi gallo '${roosterName}' corrió ${km.toFixed(1)} Km en The Cock Race! 🐔🔥 Rango: ${tier.name}`;
    await onCopyLink(text);
    triggerToast('¡Cromo y texto listos en portapapeles para Stories!');
  };

  const handleDirectShare = async () => {
    await onShare({
      title: `¡Desafío de The Cock Race! 🐓🏁`,
      text: `Mi gallo ${roosterName} ha recorrido ${km.toFixed(1)} Km y es ${tier.name}. ¿Crees que tu gallo puede superarlo?`,
      url: challengeUrl,
    });
  };

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col gap-4 p-4 pb-24">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-primary text-primary-text px-4 py-2 rounded-full shadow-2xl flex items-center gap-2 animate-bounce">
          <span className="material-symbols-outlined text-[18px]">check_circle</span>
          <span className="text-xs font-black uppercase tracking-wider">{toastMessage}</span>
        </div>
      )}

      {/* Botón superior de retroceso */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBackToPaddock}
          className="flex items-center gap-1 text-xs font-bold text-text-muted hover:text-white cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          <span>Paddock</span>
        </button>
        <span className="text-[10px] font-extrabold uppercase tracking-wider text-text-muted">
          Zona Viral
        </span>
      </div>

      {/* Header Intro Teaser (Stitch Design) */}
      <div className="flex flex-col items-center text-center mt-1 mb-2">
        <div className="inline-flex items-center gap-1 bg-surface-high px-3 py-1 rounded-full mb-1 border border-border/40">
          <span className="material-symbols-outlined text-primary text-[15px]">workspace_premium</span>
          <span className="text-[10px] font-black text-primary uppercase tracking-wider">
            Cromo Campeón Desbloqueado
          </span>
        </div>
        <h1 className="font-display text-xl font-black text-white leading-tight">
          ¡HAZTE VIRAL EN EL CORRAL!
        </h1>
        <p className="text-xs text-text-muted max-w-[320px]">
          Tu gallo ha destrozado los registros mundiales. Exporta tu certificado y presume ante la manada.
        </p>
      </div>

      {/* Collectible Trading Card (Neo-Brutalist Arcade Card from Stitch) */}
      <div className="relative w-full rounded-2xl bg-surface p-3.5 shadow-2xl overflow-hidden border border-border/60">
        <div className="absolute -right-16 -top-16 w-56 h-56 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-16 -bottom-16 w-56 h-56 bg-secondary/15 rounded-full blur-3xl pointer-events-none" />

        {/* Inner Card Plinth */}
        <div className="relative w-full rounded-xl bg-surface-high p-3.5 overflow-hidden flex flex-col gap-3 border border-border/40 shadow-inner">
          {/* Top Card Header Stamp */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-primary text-primary-text flex items-center justify-center shadow">
                <span className="material-symbols-outlined text-[18px]">military_tech</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display text-xs font-black leading-none text-white">
                  THE COCK RACE
                </span>
                <span className="text-[9px] font-extrabold uppercase tracking-widest text-primary">
                  Certificado Oficial
                </span>
              </div>
            </div>
            <div className="bg-secondary text-primary-text px-2 py-0.5 rounded font-display text-[10px] font-black uppercase tracking-wider flex items-center gap-1 shadow-sm">
              <span className="material-symbols-outlined text-[13px]">bolt</span>
              <span>N° #{Math.round(km)}</span>
            </div>
          </div>

          {/* Mascot Portrait Deck & Gold Medal Ribbon */}
          <div className="relative w-full h-52 rounded-xl bg-background overflow-hidden flex items-center justify-center border border-border/40">
            {/* Sunburst energy rays background */}
            <svg
              className="absolute inset-0 w-full h-full opacity-15 pointer-events-none animate-spin"
              fill="none"
              style={{ animationDuration: '30s' }}
              viewBox="0 0 100 100"
            >
              <path className="text-primary" d="M50 50L45 0H55L50 50Z" fill="currentColor" />
              <path className="text-primary" d="M50 50L85 15L92 22L50 50Z" fill="currentColor" />
              <path className="text-primary" d="M50 50L100 45V55L50 50Z" fill="currentColor" />
              <path className="text-primary" d="M50 50L85 85L78 92L50 50Z" fill="currentColor" />
              <path className="text-primary" d="M50 50L55 100H45L50 50Z" fill="currentColor" />
              <path className="text-primary" d="M50 50L15 85L8 78L50 50Z" fill="currentColor" />
              <path className="text-primary" d="M50 50L0 55V45L50 50Z" fill="currentColor" />
              <path className="text-primary" d="M50 50L15 15L22 8L50 50Z" fill="currentColor" />
            </svg>

            {/* Racer Rooster Mascot Image */}
            <img
              src={mascotImg}
              alt="The Cock Race Mascot"
              className="relative z-10 w-40 h-40 object-contain drop-shadow-[0_12px_16px_rgba(0,0,0,0.7)]"
            />

            {/* Gold Medal Ribbon */}
            <div className="absolute top-2.5 right-2.5 z-20 flex flex-col items-center bg-primary text-primary-text px-2 py-1 rounded-lg shadow-md -rotate-6">
              <span className="material-symbols-outlined text-[20px]">emoji_events</span>
              <span className="text-[9px] font-black uppercase tracking-tight">ORO PURO</span>
            </div>

            {/* Cock Name Tag Strip */}
            <div className="absolute bottom-2 left-2 z-20 bg-surface/90 backdrop-blur-md px-2.5 py-1 rounded-md flex items-center gap-1.5 shadow border border-border/50">
              <span className="w-2 h-2 rounded-full bg-accent animate-ping" />
              <span className="font-display text-xs font-bold text-white">{roosterName}</span>
            </div>
          </div>

          {/* Comic Satirical Stats Bento Grid (Stitch Design) */}
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-surface p-2 rounded-xl flex flex-col items-center text-center border border-border/40">
              <span className="text-[10px] font-bold uppercase text-text-muted leading-none mb-1">
                Distancia
              </span>
              <span className="font-display text-lg font-black text-primary leading-none">
                {km.toFixed(1)}
              </span>
              <span className="text-[9px] text-text-muted font-bold uppercase tracking-wider mt-0.5">
                Km Clavados
              </span>
            </div>

            <div className="bg-surface p-2 rounded-xl flex flex-col items-center text-center border border-border/40">
              <span className="text-[10px] font-bold uppercase text-text-muted leading-none mb-1">
                Frecuencia
              </span>
              <span className="text-[11px] font-bold text-accent leading-tight mt-0.5">Nivel</span>
              <span className="font-display text-xs text-accent font-black uppercase">
                Titán ⚡
              </span>
            </div>

            <div className="bg-surface p-2 rounded-xl flex flex-col items-center text-center border border-border/40">
              <span className="text-[10px] font-bold uppercase text-text-muted leading-none mb-1">
                Rango
              </span>
              <span className="text-[11px] font-bold text-secondary leading-tight mt-0.5">Oficial</span>
              <span className="font-display text-xs text-secondary font-black truncate w-full">
                {tier.name}
              </span>
            </div>
          </div>

          {/* QR Code & Viral Hook Footer Block (Stitch Design) */}
          <div className="bg-background rounded-xl p-2.5 flex items-center justify-between gap-2.5 border border-border/40">
            <div className="flex items-center gap-2">
              <div className="w-11 h-11 rounded bg-white p-1 shrink-0 flex items-center justify-center">
                <svg className="w-full h-full text-black" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M2 2h8v8H2V2zm2 2v4h4V4H4zm8-2h8v8h-8V2zm2 2v4h4V4h-4zM2 14h8v8H2v-8zm2 2v4h4v-4H4zm10-2h2v2h-2v-2zm4 0h2v4h-2v-4zm-4 4h2v4h-2v-4zm4 2h2v2h-2v-2zm-2-4h2v2h-2v-2zM5 5h2v2H5V5zm10 0h2v2h-2V5zm-10 12h2v2H5v-2z" />
                </svg>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-display text-xs font-bold text-white truncate">
                  ¿Mides más que {roosterName}?
                </span>
                <span className="text-[10px] text-text-muted leading-tight truncate">
                  Top {rankingData?.percentile ?? 15}% Mundial
                </span>
              </div>
            </div>

            <div className="bg-primary text-primary-text px-2 py-1 rounded font-display text-[9px] uppercase tracking-wider font-black flex items-center gap-0.5 shrink-0">
              <span>RÉCORD</span>
              <span className="material-symbols-outlined text-[13px]">verified</span>
            </div>
          </div>
        </div>
      </div>

      {/* Social Action Buttons (Stitch 1-Tap Fast Actions) */}
      <div className="flex flex-col gap-2 mt-1">
        {/* WhatsApp Direct Share */}
        <button
          type="button"
          onClick={handleWhatsApp}
          className="w-full h-12 rounded-xl bg-accent text-primary-text flex items-center justify-center gap-2 font-display text-xs font-black uppercase tracking-wider shadow-lg active:scale-[0.98] transition-transform cursor-pointer hover:brightness-105"
        >
          <span className="material-symbols-outlined text-[20px]">send</span>
          <span>Compartir en WhatsApp</span>
        </button>

        {/* Stories Copy CTA */}
        <button
          type="button"
          onClick={handleShareStories}
          className="w-full h-12 rounded-xl bg-surface-high text-white flex items-center justify-center gap-2 font-display text-xs font-black uppercase tracking-wider shadow border border-border/50 active:scale-[0.98] transition-transform cursor-pointer hover:bg-surface"
        >
          <span className="material-symbols-outlined text-secondary text-[20px]">photo_camera</span>
          <span>Copiar Cromo para Stories</span>
        </button>

        {/* Dual Action: Desafiar Amigo & Copiar Enlace */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={handleDirectShare}
            className="h-11 rounded-xl bg-secondary text-primary-text flex items-center justify-center gap-1.5 font-display text-xs font-black uppercase tracking-wider shadow active:scale-[0.98] transition-transform cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">sports_kabaddi</span>
            <span>Desafiar Amigo</span>
          </button>

          <button
            type="button"
            onClick={handleCopyLink}
            className="h-11 rounded-xl bg-surface text-white flex items-center justify-center gap-1.5 font-display text-xs font-bold uppercase tracking-wider shadow border border-border/50 active:scale-[0.98] transition-transform cursor-pointer hover:border-primary"
          >
            <span className="material-symbols-outlined text-primary text-[18px]">link</span>
            <span>Copiar Enlace</span>
          </button>
        </div>
      </div>
    </div>
  );
}
