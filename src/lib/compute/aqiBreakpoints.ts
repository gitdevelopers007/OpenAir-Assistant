// ============================================================
// src/lib/compute/aqiBreakpoints.ts
// US EPA AQI breakpoints, band classification & safe outdoor duration
// ============================================================

import type { AqiCategory, HouseholdGroup } from '../../types';

interface EpaBreakpoint {
  readonly cLow: number;
  readonly cHigh: number;
  readonly iLow: number;
  readonly iHigh: number;
}

const PM25_TABLE: readonly EpaBreakpoint[] = [
  { cLow: 0, cHigh: 9.0, iLow: 0, iHigh: 50 },
  { cLow: 9.1, cHigh: 35.4, iLow: 51, iHigh: 100 },
  { cLow: 35.5, cHigh: 55.4, iLow: 101, iHigh: 150 },
  { cLow: 55.5, cHigh: 125.4, iLow: 151, iHigh: 200 },
  { cLow: 125.5, cHigh: 225.4, iLow: 201, iHigh: 300 },
  { cLow: 225.5, cHigh: 325.4, iLow: 301, iHigh: 500 },
];

export function calculatePm25Aqi(pm25: number): number {
  if (!Number.isFinite(pm25) || pm25 < 0) return 0;
  const truncated = Math.floor(pm25 * 10) / 10;
  for (const bp of PM25_TABLE) {
    if (truncated >= bp.cLow && truncated <= bp.cHigh) {
      return Math.round(((bp.iHigh - bp.iLow) / (bp.cHigh - bp.cLow)) * (truncated - bp.cLow) + bp.iLow);
    }
  }
  return 500;
}

export function getAqiCategory(aqi: number): AqiCategory {
  if (aqi <= 50) return 'Good';
  if (aqi <= 100) return 'Moderate';
  if (aqi <= 150) return 'Unhealthy for Sensitive Groups';
  if (aqi <= 200) return 'Unhealthy';
  if (aqi <= 300) return 'Very Unhealthy';
  return 'Hazardous';
}

export function getAqiColor(aqi: number): string {
  if (aqi <= 50) return '#059669';
  if (aqi <= 100) return '#d97706';
  if (aqi <= 150) return '#ea580c';
  if (aqi <= 200) return '#dc2626';
  if (aqi <= 300) return '#9333ea';
  return '#881337';
}

export function getAqiBadgeStyle(aqi: number): { bg: string; text: string; border: string } {
  if (aqi <= 50) return { bg: 'bg-emerald-500/15', text: 'text-emerald-700 dark:text-emerald-300', border: 'border-emerald-500/30' };
  if (aqi <= 100) return { bg: 'bg-amber-500/15', text: 'text-amber-700 dark:text-amber-300', border: 'border-amber-500/30' };
  if (aqi <= 150) return { bg: 'bg-orange-500/15', text: 'text-orange-700 dark:text-orange-300', border: 'border-orange-500/30' };
  if (aqi <= 200) return { bg: 'bg-red-500/15', text: 'text-red-700 dark:text-red-300', border: 'border-red-500/30' };
  if (aqi <= 300) return { bg: 'bg-purple-500/15', text: 'text-purple-700 dark:text-purple-300', border: 'border-purple-500/30' };
  return { bg: 'bg-rose-900/20', text: 'text-rose-800 dark:text-rose-300', border: 'border-rose-700/40' };
}

const HOUSEHOLD_FACTOR: Record<HouseholdGroup, number> = {
  general: 1.0,
  child: 0.65,
  elderly: 0.6,
  sensitive: 0.45,
};

export function safeOutdoorMinutes(aqi: number, group: HouseholdGroup): number {
  const clamped = Math.max(0, Math.min(500, aqi));
  let base = 180;
  if (clamped > 300) base = 10;
  else if (clamped > 200) base = 20;
  else if (clamped > 150) base = 40;
  else if (clamped > 100) base = 75;
  else if (clamped > 50) base = 120;

  return Math.max(5, Math.round(base * HOUSEHOLD_FACTOR[group]));
}

export function outdoorReadinessSummary(aqi: number, group: HouseholdGroup): string {
  const mins = safeOutdoorMinutes(aqi, group);
  if (aqi <= 50) return `Air is clean. Outdoor plans are comfortable for up to ${mins} minutes.`;
  if (aqi <= 100) return `Fair air quality. Keep outdoor exertion balanced (around ${mins} minutes).`;
  if (aqi <= 150) return `Elevated particulates. Limit brisk outdoor activity to ${mins} minutes and prefer midday.`;
  if (aqi <= 200) return `Unhealthy air. Keep outdoor trips under ${mins} minutes and wear an N95 mask.`;
  return `Severe pollution. Stay indoors with filtered air; keep essential trips under ${mins} minutes with a fitted respirator.`;
}
