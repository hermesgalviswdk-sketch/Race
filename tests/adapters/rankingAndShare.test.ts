import { describe, expect, it } from 'vitest';
import { SimulatedRankingProvider } from '@/adapters/ranking/SimulatedRankingProvider';
import { buildChallengeUrl, parseChallengeFromUrl } from '@/features/share/challengeLink';
import { WebShareService } from '@/adapters/share/WebShareService';

describe('SimulatedRankingProvider', () => {
  it('calculates realistic percentiles and rank', async () => {
    const provider = new SimulatedRankingProvider();
    const resultLow = await provider.getRanking(2.0);
    const resultMid = await provider.getRanking(81.0);
    const resultHigh = await provider.getRanking(300.0);

    expect(resultLow.percentile).toBeGreaterThan(resultMid.percentile);
    expect(resultMid.percentile).toBeGreaterThan(resultHigh.percentile);
    expect(resultMid.leaderboard.length).toBeGreaterThan(5);
    expect(resultMid.leaderboard.some((e) => e.isUser)).toBe(true);
  });
});

describe('challengeLink', () => {
  it('builds and parses challenge url correctly', () => {
    const url = buildChallengeUrl(81.0, 'BLAZE', 'Hermes');
    expect(url).toContain('reto=1');
    expect(url).toContain('km=81.0');
    expect(url).toContain('gallo=BLAZE');
    expect(url).toContain('retador=Hermes');

    const search = url.includes('?') ? url.substring(url.indexOf('?')) : '';
    const parsed = parseChallengeFromUrl(search);
    expect(parsed).not.toBeNull();
    expect(parsed?.km).toBe(81.0);
    expect(parsed?.roosterName).toBe('BLAZE');
    expect(parsed?.trainerName).toBe('Hermes');
  });

  it('returns null for non-challenge urls', () => {
    expect(parseChallengeFromUrl('')).toBeNull();
    expect(parseChallengeFromUrl('?other=123')).toBeNull();
    expect(parseChallengeFromUrl('?reto=1&km=0')).toBeNull();
  });
});

describe('WebShareService', () => {
  it('instantiates and checks share capability safely', () => {
    const service = new WebShareService();
    expect(typeof service.canShare()).toBe('boolean');
  });
});
