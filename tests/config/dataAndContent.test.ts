import { describe, expect, it } from 'vitest';
import { landmarks, milestones, roosters, tiers } from '@/config/data';
import { contentEs } from '@/config/content/es';
import { computeDerivedStats } from '@/config/derivedStats';
import { roosterSchema } from '@/config/schemas';
import type { RaceInput } from '@/core/models/race.model';

describe('Fase 3: Configuración y Contenido', () => {
  it('el catálogo de gallos contiene los 3 campeones oficiales', () => {
    expect(roosters).toHaveLength(3);
    const ids = roosters.map((r) => r.id);
    expect(ids).toEqual(['shadow', 'goldie', 'blaze']);
  });

  it('el validador zod rechaza gallos con datos inválidos', () => {
    expect(() =>
      roosterSchema.parse({
        id: 'pollito-invalido',
        name: 'Invalido',
        tag: 'TAG',
        description: 'desc',
        avatarEmoji: '🐔',
        color: '#000',
      }),
    ).toThrow();
  });

  it('los datos de hitos, tiers y landmarks siguen presentes e íntegros', () => {
    expect(milestones.length).toBeGreaterThanOrEqual(4);
    expect(tiers.length).toBeGreaterThanOrEqual(5);
    expect(landmarks.length).toBeGreaterThanOrEqual(7);
  });

  it('el diccionario de contenidos en español contiene todas las pantallas', () => {
    expect(contentEs.app.title).toBe('THE COCK RACE');
    expect(contentEs.welcome.headline).toBeDefined();
    expect(contentEs.paddock.headline).toBe('ELIGE TU BESTIA CORREDORA');
    expect(contentEs.track.odometerTitle).toBe('ODÓMETRO TOTAL GALLÍSTICO');
    expect(contentEs.world.headline).toBe('Tu gallo estrella ha picoteado:');
    expect(contentEs.lab.headline).toBe('¿Y si mi gallo...?');
    expect(contentEs.share.title).toBeDefined();
    expect(contentEs.settings.title).toBeDefined();
  });

  it('computeDerivedStats calcula velocidad y combustible acordes al progreso', () => {
    const input: RaceInput = {
      roosterId: 'blaze',
      spanCm: 15,
      frequency: { mode: 'daily', times: 3 },
      period: 'sixMonths',
    };

    const statsLow = computeDerivedStats(input, 4.0);
    expect(statsLow.topSpeedKmh).toBeGreaterThan(100);
    expect(statsLow.fuelType).toBe('MAÍZ 95');

    const statsHigh = computeDerivedStats(input, 85.0);
    expect(statsHigh.fuelType).toBe('MAÍZ 98 NITRO');
  });
});
