// ============================================================
// server/openMeteo.ts
// Single-fetch Open-Meteo Air Quality client with 10-min per-city cache
// ============================================================

import { SERVER_CONFIG } from './config';
import { deriveAqiFromPm } from './aqiMath';
import type { CityRecord } from './cities';

export interface HourlyPoint {
  readonly time: string;
  readonly aqi: number | null;
  readonly pm25: number | null;
  readonly pm10: number | null;
  readonly no2: number | null;
  readonly ozone: number | null;
}

export interface DailyOutlook {
  readonly date: string;
  readonly minAqi: number;
  readonly avgAqi: number;
  readonly maxAqi: number;
}

export interface CityAirQualityPayload {
  readonly ok: true;
  readonly city: string;
  readonly state: string;
  readonly source: string;
  readonly fetchedAt: string;
  readonly current: {
    readonly time: string;
    readonly aqi: number;
    readonly pm25: number | null;
    readonly pm10: number | null;
    readonly no2: number | null;
    readonly ozone: number | null;
  };
  readonly hourly: readonly HourlyPoint[];
  readonly outlook: readonly DailyOutlook[];
}

interface CachedCityEntry {
  readonly payload: CityAirQualityPayload;
  readonly expiresAt: number;
}

const cityCache = new Map<string, CachedCityEntry>();

/** Clears the in-memory per-city Open-Meteo cache (primarily for testing). */
export function clearCityCache(): void {
  cityCache.clear();
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function asFiniteOrNull(arr: unknown, idx: number): number | null {
  if (!Array.isArray(arr)) return null;
  const v = arr[idx];
  return typeof v === 'number' && Number.isFinite(v) ? v : null;
}

/** Builds a deterministic Open-Meteo URL using server-side coordinates only. */
export function buildOpenMeteoUrl(lat: number, lon: number): string {
  const url = new URL(SERVER_CONFIG.openMeteoBaseUrl);
  url.searchParams.set('latitude', String(lat));
  url.searchParams.set('longitude', String(lon));
  url.searchParams.set('hourly', SERVER_CONFIG.variables.join(','));
  url.searchParams.set('timezone', SERVER_CONFIG.timezone);
  url.searchParams.set('forecast_days', String(SERVER_CONFIG.forecastDays));
  return url.toString();
}

function currentIstHourPrefix(now: Date): string {
  const ist = new Date(now.getTime() + 5.5 * 60 * 60 * 1000);
  return ist.toISOString().slice(0, 13);
}

/** Parses raw Open-Meteo hourly arrays into normalized `HourlyPoint` entries. */
function parseHourlyPoints(hourlyBlock: Record<string, unknown>): HourlyPoint[] {
  const times = Array.isArray(hourlyBlock.time) ? hourlyBlock.time : [];
  const points: HourlyPoint[] = [];

  for (let i = 0; i < times.length; i += 1) {
    const t = times[i];
    if (typeof t !== 'string') continue;
    const pm25 = asFiniteOrNull(hourlyBlock.pm2_5, i);
    const pm10 = asFiniteOrNull(hourlyBlock.pm10, i);
    const feedAqi = asFiniteOrNull(hourlyBlock.us_aqi, i);
    const aqi = feedAqi !== null ? Math.round(feedAqi) : deriveAqiFromPm(pm25, pm10);
    points.push({
      time: t,
      aqi,
      pm25,
      pm10,
      no2: asFiniteOrNull(hourlyBlock.nitrogen_dioxide, i),
      ozone: asFiniteOrNull(hourlyBlock.ozone, i),
    });
  }
  return points;
}

/** Selects the current IST hour reading or falls back to the latest valid prior hour. */
function selectCurrentPoint(
  points: readonly HourlyPoint[],
  hourPrefix: string,
): { readonly point: HourlyPoint; readonly aqi: number } {
  const match =
    points.find((p) => p.time.startsWith(hourPrefix) && p.aqi !== null) ??
    [...points].reverse().find((p) => p.time <= `${hourPrefix}:59` && p.aqi !== null) ??
    points.find((p) => p.aqi !== null);

  if (!match || match.aqi === null) {
    throw new Error('No usable AQI reading available');
  }
  return { point: match, aqi: match.aqi };
}

/** Aggregates up to 3 days of daily min/avg/max AQI from the hourly series. */
function buildDailyOutlook(points: readonly HourlyPoint[], todayPrefix: string): DailyOutlook[] {
  const byDate = new Map<string, number[]>();
  for (const p of points) {
    if (p.aqi === null) continue;
    const dateKey = p.time.slice(0, 10);
    if (dateKey < todayPrefix) continue;
    const bucket = byDate.get(dateKey) ?? [];
    bucket.push(p.aqi);
    byDate.set(dateKey, bucket);
  }

  return [...byDate.entries()].slice(0, 3).map(([date, vals]) => ({
    date,
    minAqi: Math.min(...vals),
    avgAqi: Math.round(vals.reduce((a, b) => a + b, 0) / vals.length),
    maxAqi: Math.max(...vals),
  }));
}

/**
 * Fetches or serves cached hourly air quality data for a supported Indian city.
 * Enforces a 20-second abort timeout and 10-minute per-city memory cache.
 */
export async function getCityAirQuality(
  city: CityRecord,
  fetcher: typeof fetch = fetch,
  now: () => Date = () => new Date(),
): Promise<CityAirQualityPayload> {
  const cacheKey = city.name.toLowerCase();
  const cached = cityCache.get(cacheKey);
  const currentTime = now();
  if (cached && cached.expiresAt > currentTime.getTime()) {
    return cached.payload;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), SERVER_CONFIG.timeoutMs);

  try {
    const res = await fetcher(buildOpenMeteoUrl(city.lat, city.lon), {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });

    if (!res.ok) {
      throw new Error(`Upstream HTTP ${res.status}`);
    }

    const raw: unknown = await res.json();
    if (!isRecord(raw) || !isRecord(raw.hourly)) {
      throw new Error('Malformed upstream response');
    }

    const points = parseHourlyPoints(raw.hourly);
    const hourPrefix = currentIstHourPrefix(currentTime);
    const todayPrefix = hourPrefix.slice(0, 10);
    const { point: currentPoint, aqi: currentAqi } = selectCurrentPoint(points, hourPrefix);
    const todayPoints = points.filter((p) => p.time.startsWith(todayPrefix));

    const payload: CityAirQualityPayload = {
      ok: true,
      city: city.name,
      state: city.state,
      source: SERVER_CONFIG.sourceName,
      fetchedAt: currentTime.toISOString(),
      current: {
        time: currentPoint.time,
        aqi: currentAqi,
        pm25: currentPoint.pm25,
        pm10: currentPoint.pm10,
        no2: currentPoint.no2,
        ozone: currentPoint.ozone,
      },
      hourly: todayPoints.length > 0 ? todayPoints : points.slice(0, 24),
      outlook: buildDailyOutlook(points, todayPrefix),
    };

    cityCache.set(cacheKey, {
      payload,
      expiresAt: currentTime.getTime() + SERVER_CONFIG.cacheTtlMs,
    });

    return payload;
  } finally {
    clearTimeout(timer);
  }
}
