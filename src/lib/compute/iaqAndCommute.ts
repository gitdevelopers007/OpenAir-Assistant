// ============================================================
// src/lib/compute/iaqAndCommute.ts
// Indoor CADR sizing, ventilation windows & commute inhaled dose math
// ============================================================

import type { RouteComparisonResult } from '../../types';

export function calculateRequiredCadr(areaSqFt: number, ceilingFt: number, targetAch = 4): number {
  if (!Number.isFinite(areaSqFt) || !Number.isFinite(ceilingFt) || areaSqFt <= 0 || ceilingFt <= 0) {
    return 0;
  }
  const volumeCuFt = areaSqFt * ceilingFt;
  return Math.round((volumeCuFt * targetAch) / 60);
}

export function estimateIndoorPm25(outdoorPm25: number, windowsSealed: boolean, hepaActive: boolean): number {
  const safeOutdoor = Math.max(0, outdoorPm25);
  let factor = 0.72;
  if (windowsSealed && hepaActive) factor = 0.18;
  else if (windowsSealed) factor = 0.48;
  else if (hepaActive) factor = 0.35;
  return Number((safeOutdoor * factor).toFixed(1));
}

export function compareCommuteModes(distanceKm: number, routeAvgAqi: number): RouteComparisonResult[] {
  const safeDist = Math.max(0.5, distanceKm);
  const pm25Approx = Math.max(8, routeAvgAqi * 0.45);
  const maskRequired = routeAvgAqi > 100;

  const modes: Array<{
    mode: RouteComparisonResult['mode'];
    label: string;
    speedKmh: number;
    ventilationRateLpm: number;
    filtrationFactor: number;
    co2PerKm: number;
  }> = [
    { mode: 'metro', label: 'Enclosed Metro Rail', speedKmh: 34, ventilationRateLpm: 10, filtrationFactor: 0.35, co2PerKm: 0.03 },
    { mode: 'bus', label: 'Electric / AC Bus', speedKmh: 20, ventilationRateLpm: 11, filtrationFactor: 0.55, co2PerKm: 0.05 },
    { mode: 'car', label: 'Recirculated AC Cab', speedKmh: 24, ventilationRateLpm: 10, filtrationFactor: 0.45, co2PerKm: 0.17 },
    { mode: 'cycling', label: 'Bicycle', speedKmh: 15, ventilationRateLpm: 32, filtrationFactor: 1.0, co2PerKm: 0 },
    { mode: 'walking', label: 'Walking', speedKmh: 5, ventilationRateLpm: 20, filtrationFactor: 1.0, co2PerKm: 0 },
  ];

  return modes.map((m) => {
    const durationMinutes = Math.max(3, Math.round((safeDist / m.speedKmh) * 60));
    const inhaledDoseUg = Number(((durationMinutes * m.ventilationRateLpm * pm25Approx * m.filtrationFactor) / 1000).toFixed(1));
    const carbonEmissionKg = Number((safeDist * m.co2PerKm).toFixed(2));
    let healthRiskRating: RouteComparisonResult['healthRiskRating'] = 'Low';
    if (inhaledDoseUg > 45) healthRiskRating = 'Extreme';
    else if (inhaledDoseUg > 25) healthRiskRating = 'High';
    else if (inhaledDoseUg > 12) healthRiskRating = 'Moderate';

    return {
      mode: m.mode,
      label: m.label,
      durationMinutes,
      inhaledDoseUg,
      carbonEmissionKg,
      healthRiskRating,
      recommended: m.mode === 'metro' || (routeAvgAqi <= 75 && m.mode === 'cycling'),
      maskRequired: maskRequired && m.filtrationFactor > 0.5,
    };
  });
}
