// ============================================================
// server/aqiMath.ts
// US EPA PM2.5 and PM10 AQI breakpoint linear interpolation
// ============================================================

interface Breakpoint {
  readonly cLow: number;
  readonly cHigh: number;
  readonly iLow: number;
  readonly iHigh: number;
}

const PM25_BREAKPOINTS: readonly Breakpoint[] = [
  { cLow: 0, cHigh: 9.0, iLow: 0, iHigh: 50 },
  { cLow: 9.1, cHigh: 35.4, iLow: 51, iHigh: 100 },
  { cLow: 35.5, cHigh: 55.4, iLow: 101, iHigh: 150 },
  { cLow: 55.5, cHigh: 125.4, iLow: 151, iHigh: 200 },
  { cLow: 125.5, cHigh: 225.4, iLow: 201, iHigh: 300 },
  { cLow: 225.5, cHigh: 325.4, iLow: 301, iHigh: 500 },
];

const PM10_BREAKPOINTS: readonly Breakpoint[] = [
  { cLow: 0, cHigh: 54, iLow: 0, iHigh: 50 },
  { cLow: 55, cHigh: 154, iLow: 51, iHigh: 100 },
  { cLow: 155, cHigh: 254, iLow: 101, iHigh: 150 },
  { cLow: 255, cHigh: 354, iLow: 151, iHigh: 200 },
  { cLow: 355, cHigh: 424, iLow: 201, iHigh: 300 },
  { cLow: 425, cHigh: 604, iLow: 301, iHigh: 500 },
];

function subIndex(conc: number | null, table: readonly Breakpoint[], decimals: number): number | null {
  if (conc === null || !Number.isFinite(conc) || conc < 0) return null;
  const factor = 10 ** decimals;
  const truncated = Math.floor(conc * factor) / factor;

  for (const bp of table) {
    if (truncated >= bp.cLow && truncated <= bp.cHigh) {
      const span = bp.cHigh - bp.cLow;
      if (span <= 0) return bp.iHigh;
      return Math.round(((bp.iHigh - bp.iLow) / span) * (truncated - bp.cLow) + bp.iLow);
    }
  }
  return 500;
}

export function deriveAqiFromPm(pm25: number | null, pm10: number | null): number | null {
  const s25 = subIndex(pm25, PM25_BREAKPOINTS, 1);
  const s10 = subIndex(pm10, PM10_BREAKPOINTS, 0);
  if (s25 === null && s10 === null) return null;
  return Math.max(s25 ?? 0, s10 ?? 0);
}
