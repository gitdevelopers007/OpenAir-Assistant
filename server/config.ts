// ============================================================
// server/config.ts
// Frozen server configuration for OpenAir Assistant live feeds
// ============================================================

export const SERVER_CONFIG = Object.freeze({
  sourceName: 'Open-Meteo Air Quality API (CAMS)',
  openMeteoBaseUrl: 'https://air-quality-api.open-meteo.com/v1/air-quality',
  timeoutMs: 20_000,
  timezone: 'Asia/Kolkata',
  forecastDays: 3,
  cacheTtlMs: 10 * 60 * 1000,
  variables: Object.freeze([
    'us_aqi',
    'pm2_5',
    'pm10',
    'nitrogen_dioxide',
    'ozone',
  ]),
});
