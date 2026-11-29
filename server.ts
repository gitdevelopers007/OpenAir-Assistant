// ============================================================
// server.ts
// Express 5 Backend Gateway for OpenAir Assistant
// ============================================================

import express, { type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { insightCache, hashPayload, pruneCache } from './server/cache';
import { validateZone, validatePersona, sanitizeText } from './server/validators';
import { helmetMiddleware, corsMiddleware, aiRateLimiter, safeErrorHandler } from './server/middleware';
import { getAiRoutineInsights, getEmergencyAdvisoryText } from './server/aiService';
import { CITIES, findCityByName } from './server/cities';
import { getCityAirQuality } from './server/openMeteo';
import { SERVER_CONFIG } from './server/config';
import { UnknownCityError, toPublicError } from './server/errors';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3001;

app.use(helmetMiddleware);
app.use(corsMiddleware);
app.use(express.json({ limit: '15kb' }));

app.get('/api/health', (_req: Request, res: Response) => {
  res.status(200).json({
    status: 'ok',
    uptime: Math.round(process.uptime()),
    timestamp: Date.now(),
    cacheEntries: insightCache.size,
  });
});

app.get('/api/cities', (_req: Request, res: Response) => {
  res.status(200).json({
    ok: true,
    cities: CITIES.map((c) => ({ name: c.name, state: c.state })),
  });
});

app.get('/api/aqi', async (req: Request, res: Response) => {
  const rawCity = typeof req.query.city === 'string' ? req.query.city : '';
  const city = findCityByName(rawCity);

  if (!city) {
    const errPayload = toPublicError(new UnknownCityError());
    res.status(errPayload.status).set('Cache-Control', 'no-store').json(errPayload.body);
    return;
  }

  try {
    const payload = await getCityAirQuality(city);
    res
      .status(200)
      .set('Cache-Control', `public, max-age=${Math.round(SERVER_CONFIG.cacheTtlMs / 1000)}`)
      .json(payload);
  } catch (err) {
    console.error('[OPENAIR AQI LOG] Upstream fetch failed:', err);
    const errPayload = toPublicError(err);
    const status = errPayload.status === 500 ? 502 : errPayload.status;
    res.status(status).set('Cache-Control', 'no-store').json({
      ok: false,
      code: errPayload.body.code === 'INTERNAL_ERROR' ? 'UPSTREAM_UNREACHABLE' : errPayload.body.code,
      error: 'Unable to reach the air quality feed right now. Showing local zone telemetry.',
    });
  }
});

app.post('/api/routine-insights', aiRateLimiter, async (req: Request, res: Response) => {
  const { persona, zone, language } = req.body as { persona?: unknown; zone?: unknown; language?: unknown };

  if (!validatePersona(persona) || !validateZone(zone)) {
    res.status(400).json({ error: 'Invalid input payload: persona or zone parameters out of bounds.' });
    return;
  }

  const cleanLang = sanitizeText(language || 'en', 10) || 'en';
  const cacheKey = `routine:${hashPayload({ p: persona.id, z: zone.zoneId, aqi: zone.aqi, inv: zone.inversionRisk, l: cleanLang })}`;

  const cached = insightCache.get(cacheKey);
  if (cached && Date.now() - cached.cachedAt < 5 * 60 * 1000) {
    res.status(200).json(cached.data);
    return;
  }

  const result = await getAiRoutineInsights(persona, zone, cleanLang);
  pruneCache();
  insightCache.set(cacheKey, { data: result, cachedAt: Date.now() });
  res.status(200).json(result);
});

app.post('/api/emergency-advisory', aiRateLimiter, async (req: Request, res: Response) => {
  const { zone, language } = req.body as { zone?: unknown; language?: unknown };

  if (!validateZone(zone)) {
    res.status(400).json({ error: 'Invalid zone parameters provided.' });
    return;
  }

  const cleanLang = sanitizeText(language || 'en', 10) || 'en';
  const advisoryText = await getEmergencyAdvisoryText(zone, cleanLang);
  res.status(200).json({ advisoryText });
});

const distPath = path.join(__dirname, 'dist');
if (process.env.NODE_ENV === 'production' || (process.env.NODE_ENV !== 'test' && fs.existsSync(distPath))) {
  app.use(express.static(distPath, { maxAge: '1d' }));
  app.get('/{*splat}', (_req: Request, res: Response) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

app.use(safeErrorHandler);

const isDirectExecution = process.argv[1] && path.resolve(process.argv[1]) === __filename;
if (isDirectExecution) {
  app.listen(PORT, () => {
    console.info(`[OpenAir Assistant] Backend listening on port ${PORT}`);
  });
}
