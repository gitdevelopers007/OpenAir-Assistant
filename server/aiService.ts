// ============================================================
// server/aiService.ts
// Server-side Gemini gateway with deterministic heuristic fallback
// ============================================================

import { GoogleGenerativeAI } from '@google/generative-ai';
import type { ValidatedPersona, ValidatedZone } from './validators';

const geminiApiKey = process.env.NODE_ENV === 'test' ? '' : (process.env.GEMINI_API_KEY || '');
const aiClient = geminiApiKey ? new GoogleGenerativeAI(geminiApiKey) : null;

function buildHourlySlots(persona: ValidatedPersona, zone: ValidatedZone) {
  const isHighRisk = persona.sensitivityLevel === 'high' || zone.aqi > 150;
  const safeStart = zone.inversionRisk ? 13 : 11;
  const safeEnd = zone.inversionRisk ? 16 : 17;

  return [7, 8, 9, 12, 14, 17, 19, 21].map((h) => {
    const isMorningInversion = h >= 7 && h <= 10 && zone.inversionRisk;
    const isMiddaySafe = h >= safeStart && h <= safeEnd;

    let recommendation: 'safe-outdoor' | 'moderate-caution' | 'indoor-only' | 'mask-required' = 'moderate-caution';
    let activity = 'Indoor focus work or light rest';
    let healthNote = 'Keep indoor filtration running and windows sealed.';

    if (isMorningInversion) {
      recommendation = 'indoor-only';
      activity = 'Stay indoors with HEPA filtration active';
      healthNote = `Morning thermal inversion active (AQI ${zone.aqi}). Keep doors and windows closed.`;
    } else if (isMiddaySafe && zone.aqi < 200) {
      recommendation = isHighRisk ? 'moderate-caution' : 'safe-outdoor';
      activity = isHighRisk ? 'Brief walk with N95 respirator' : 'Best window for outdoor errands and exercise';
      healthNote = 'Midday solar warming improves vertical air mixing and lowers surface particulates.';
    } else if (h >= 17) {
      recommendation = isHighRisk ? 'indoor-only' : 'mask-required';
      activity = 'Evening indoor activities and low-smoke cooking';
      healthNote = 'Evening traffic and cooling air trap fine particulates near ground level.';
    }

    return {
      hour: h,
      timeLabel: `${h.toString().padStart(2, '0')}:00`,
      activity,
      recommendation,
      predictedAQI: Math.max(30, Math.round(isMorningInversion ? zone.aqi * 1.15 : isMiddaySafe ? zone.aqi * 0.7 : zone.aqi)),
      smogDispersionFactor: isMiddaySafe ? 0.85 : 0.35,
      inversionLikelihood: isMorningInversion ? 'high' : isMiddaySafe ? 'low' : 'moderate',
      healthImpactNotes: healthNote,
      environmentalOffsetNotes: 'Choosing rail or electric transit saves roughly 1.8 kg CO2.',
    };
  });
}

export function generateHeuristicRoutine(persona: ValidatedPersona, zone: ValidatedZone, language: string) {
  const isHighRisk = persona.sensitivityLevel === 'high' || zone.aqi > 150;
  const safeStart = zone.inversionRisk ? 13 : 11;
  const safeEnd = zone.inversionRisk ? 16 : 17;

  return {
    generatedAt: Date.now(),
    persona: persona.name,
    language,
    optimalOutdoorWindow: {
      startHour: safeStart,
      endHour: safeEnd,
      rationale: `Midday warmth disperses trapped surface particulates between ${safeStart}:00 and ${safeEnd}:00, lowering street-level PM2.5.`,
    },
    hourlySchedule: buildHourlySlots(persona, zone),
    totalExposureScore: Math.round(zone.pm25 * (isHighRisk ? 2.1 : 4.5)),
    carbonOffsetKg: 3.4,
    generalAdvice: [
      'Run a CADR-matched HEPA purifier in bedrooms (target at least 4 air changes per hour).',
      'Keep windows closed during calm early morning hours (06:00 - 10:00).',
      'Wear a well-fitted N95 or FFP2 respirator outdoors when AQI climbs above 100.',
      'Check on older adults and sensitive household members whenever AQI exceeds 150.',
    ],
  };
}

export async function getAiRoutineInsights(persona: ValidatedPersona, zone: ValidatedZone, cleanLang: string) {
  if (aiClient) {
    try {
      const model = aiClient.getGenerativeModel({ model: 'gemini-3.1-flash-lite' });
      const prompt = `You are OpenAir Assistant, an urban air quality and respiratory safety planner.
Generate a structured JSON response for a daily clean-air routine.
Profile: ${persona.name} (${persona.subCategory}, Sensitivity: ${persona.sensitivityLevel})
Zone: ${zone.zoneName}
Telemetry: AQI ${zone.aqi}, PM2.5: ${zone.pm25} ug/m3, NO2: ${zone.no2} ppb, Temp: ${zone.temperatureC}C, Wind: ${zone.windSpeedKmh} km/h, Inversion Risk: ${zone.inversionRisk}
Language: ${cleanLang}
Return ONLY a strict valid JSON object matching this structure:
{"generatedAt": ${Date.now()}, "persona": "${persona.name}", "optimalOutdoorWindow": {"startHour": 13, "endHour": 16, "rationale": "Clear explanation"}, "hourlySchedule": [{"hour": 8, "timeLabel": "08:00", "activity": "Activity", "recommendation": "indoor-only", "predictedAQI": ${zone.aqi}, "smogDispersionFactor": 0.4, "inversionLikelihood": "high", "healthImpactNotes": "Impact", "environmentalOffsetNotes": "Offset"}], "totalExposureScore": 120, "carbonOffsetKg": 4.2, "generalAdvice": ["string"]}`;

      const aiResponse = await model.generateContent(prompt);
      const jsonMatch = aiResponse.response.text().match(/\{[\s\S]*\}/);
      if (jsonMatch) return JSON.parse(jsonMatch[0]);
    } catch (err) {
      console.error('[AI GATEWAY LOG] Routine generation fallback triggered:', err);
    }
  }
  return generateHeuristicRoutine(persona, zone, cleanLang);
}

export async function getEmergencyAdvisoryText(zone: ValidatedZone, cleanLang: string): Promise<string> {
  if (aiClient) {
    try {
      const model = aiClient.getGenerativeModel({ model: 'gemini-3.1-flash-lite' });
      const prompt = `You are OpenAir Assistant public safety broadcaster. Generate an urgent 2-sentence air-quality advisory in language "${cleanLang}" for ${zone.zoneName} reporting AQI ${zone.aqi} (PM2.5: ${zone.pm25} ug/m3, boundary inversion: ${zone.inversionRisk}). Focus on respirators, indoor sealing, and vulnerable residents. Return ONLY the advisory text.`;
      const aiResponse = await model.generateContent(prompt);
      const text = aiResponse.response.text().trim();
      if (text) return text;
    } catch (err) {
      console.error('[AI ADVISORY LOG] Falling back to default advisory:', err);
    }
  }
  return `AIR QUALITY ALERT: ${zone.zoneName} is reporting AQI ${zone.aqi} (PM2.5: ${zone.pm25} µg/m³). Boundary layer inversion detected. Schools should pause outdoor sports, sensitive residents should keep rooms sealed with HEPA filtration, and commuters should prefer enclosed transit.`;
}
