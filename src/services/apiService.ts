// ============================================================
// src/services/apiService.ts
// Zod-validated client API service for OpenAir Assistant
// ============================================================

import { z } from 'zod';
import type { AirRoutinePlan, CityAqiResponse, PersonaProfile, UrbanZone } from '../types';

const HourlyReadingSchema = z.object({
  time: z.string(),
  aqi: z.number().nullable(),
  pm25: z.number().nullable(),
  pm10: z.number().nullable(),
  no2: z.number().nullable(),
  ozone: z.number().nullable(),
});

const DailyOutlookSchema = z.object({
  date: z.string(),
  minAqi: z.number(),
  avgAqi: z.number(),
  maxAqi: z.number(),
});

const CityAqiResponseSchema = z.object({
  ok: z.literal(true),
  city: z.string(),
  state: z.string(),
  source: z.string(),
  fetchedAt: z.string(),
  current: z.object({
    time: z.string(),
    aqi: z.number(),
    pm25: z.number().nullable(),
    pm10: z.number().nullable(),
    no2: z.number().nullable(),
    ozone: z.number().nullable(),
  }),
  hourly: z.array(HourlyReadingSchema),
  outlook: z.array(DailyOutlookSchema).optional(),
});

const AirRoutinePlanSchema = z.object({
  generatedAt: z.number(),
  persona: z.string(),
  optimalOutdoorWindow: z.object({
    startHour: z.number(),
    endHour: z.number(),
    rationale: z.string(),
  }),
  hourlySchedule: z.array(
    z.object({
      hour: z.number(),
      timeLabel: z.string(),
      activity: z.string(),
      recommendation: z.enum(['safe-outdoor', 'moderate-caution', 'indoor-only', 'mask-required']),
      predictedAQI: z.number(),
      smogDispersionFactor: z.number(),
      inversionLikelihood: z.enum(['low', 'moderate', 'high']),
      healthImpactNotes: z.string(),
      environmentalOffsetNotes: z.string(),
    }),
  ),
  totalExposureScore: z.number(),
  carbonOffsetKg: z.number(),
  generalAdvice: z.array(z.string()),
});

const AdvisoryResponseSchema = z.object({
  advisoryText: z.string().optional(),
});

const ErrorPayloadSchema = z.object({
  error: z.string().optional(),
});

/** Fetches live or cached air-quality readings for a supported Indian city. */
export async function fetchCityAqi(city: string): Promise<CityAqiResponse> {
  const res = await fetch(`/api/aqi?city=${encodeURIComponent(city)}`);
  const json: unknown = await res.json();
  if (!res.ok) {
    const errParsed = ErrorPayloadSchema.safeParse(json);
    const message = errParsed.success ? errParsed.data.error : undefined;
    throw new Error(message || `Failed to load air quality for ${city}`);
  }
  const parsed = CityAqiResponseSchema.safeParse(json);
  if (!parsed.success) {
    throw new Error('Unexpected response format from air quality service.');
  }
  return parsed.data;
}

/** Requests a tailored hourly clean-air routine for a persona and urban zone. */
export async function fetchRoutineInsights(
  persona: PersonaProfile,
  zone: UrbanZone,
  language: string,
): Promise<AirRoutinePlan> {
  const res = await fetch('/api/routine-insights', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ persona, zone, language }),
  });
  if (!res.ok) {
    throw new Error(`Routine service returned ${res.status}`);
  }
  const json: unknown = await res.json();
  const parsed = AirRoutinePlanSchema.safeParse(json);
  if (!parsed.success) {
    throw new Error('Unexpected response format from routine planner.');
  }
  return parsed.data;
}

/** Generates a localized emergency air-quality advisory for an urban zone. */
export async function fetchEmergencyAdvisory(zone: UrbanZone, language: string): Promise<string> {
  const res = await fetch('/api/emergency-advisory', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ zone, language }),
  });
  if (!res.ok) {
    throw new Error(`Advisory service returned ${res.status}`);
  }
  const json: unknown = await res.json();
  const parsed = AdvisoryResponseSchema.safeParse(json);
  return parsed.success ? (parsed.data.advisoryText ?? '') : '';
}
