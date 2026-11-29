import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { Server } from 'http';
import { app } from '../../server';
import { UnknownCityError, toPublicError } from '../../server/errors';

let server: Server;
let baseUrl = '';

beforeAll(async () => {
  await new Promise<void>((resolve) => {
    server = app.listen(0, () => {
      const addr = server.address();
      if (addr && typeof addr === 'object') {
        baseUrl = `http://localhost:${addr.port}`;
      }
      resolve();
    });
  });
});

afterAll(async () => {
  await new Promise<void>((resolve) => {
    server.close(() => resolve());
  });
});

describe('OpenAir Assistant Backend Security & API Contracts', () => {
  it('returns health status and Helmet security headers', async () => {
    const res = await fetch(`${baseUrl}/api/health`);
    expect(res.status).toBe(200);
    expect(res.headers.get('x-content-type-options')).toBe('nosniff');
    expect(res.headers.get('referrer-policy')).toBe('strict-origin-when-cross-origin');
    const json = (await res.json()) as { status: string };
    expect(json.status).toBe('ok');
  });

  it('returns 48 supported cities from /api/cities', async () => {
    const res = await fetch(`${baseUrl}/api/cities`);
    expect(res.status).toBe(200);
    const json = (await res.json()) as { ok: boolean; cities: Array<{ name: string }> };
    expect(json.ok).toBe(true);
    expect(json.cities).toHaveLength(48);
  });

  it('rejects unknown city with 400 and no-store caching', async () => {
    const res = await fetch(`${baseUrl}/api/aqi?city=UnknownCity`);
    expect(res.status).toBe(400);
    expect(res.headers.get('cache-control')).toBe('no-store');
  });

  it('validates /api/routine-insights inputs and rejects out-of-range payloads', async () => {
    const badRes = await fetch(`${baseUrl}/api/routine-insights`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ persona: { id: '' }, zone: { aqi: 99999 } }),
    });
    expect(badRes.status).toBe(400);

    const goodRes = await fetch(`${baseUrl}/api/routine-insights`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        persona: {
          id: 'respiratory-care',
          name: 'Respiratory Care',
          subCategory: 'respiratory',
          sensitivityLevel: 'high',
          preferredStartHour: 12,
          preferredEndHour: 16,
        },
        zone: {
          zoneId: 'central-core',
          zoneName: 'Central Civic Core',
          aqi: 168,
          pm25: 82.4,
          pm10: 148,
          no2: 54.2,
          temperatureC: 19,
          windSpeedKmh: 7.4,
          inversionRisk: true,
        },
        language: 'en',
      }),
    });
    expect(goodRes.status).toBe(200);
    const plan = (await goodRes.json()) as { hourlySchedule: unknown[]; optimalOutdoorWindow: { startHour: number } };
    expect(plan.hourlySchedule.length).toBeGreaterThan(0);
    expect(plan.optimalOutdoorWindow.startHour).toBe(13);
  });

  it('sanitizes internal errors without leaking file paths (CWE-209)', () => {
    const unknown = toPublicError(new UnknownCityError());
    expect(unknown.status).toBe(400);
    expect(unknown.body.code).toBe('UNKNOWN_CITY');

    const internal = toPublicError(new Error('ENOENT: /var/private/secrets.db'));
    expect(internal.status).toBe(500);
    expect(internal.body.error).toBe('Internal Server Error');
    expect(internal.body.error).not.toContain('/var/private');
  });
});
