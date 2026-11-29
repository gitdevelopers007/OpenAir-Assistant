import { describe, expect, it } from 'vitest';
import { calculatePm25Aqi, getAqiCategory, safeOutdoorMinutes } from '../lib/compute/aqiBreakpoints';
import { calculateRequiredCadr, compareCommuteModes, estimateIndoorPm25 } from '../lib/compute/iaqAndCommute';
import { INDIAN_CITIES } from '../lib/constants/data';
import { CITIES, findCityByName } from '../../server/cities';
import { deriveAqiFromPm } from '../../server/aqiMath';

describe('US EPA AQI & Household Safety Math', () => {
  it('computes exact PM2.5 breakpoint boundaries', () => {
    expect(calculatePm25Aqi(0)).toBe(0);
    expect(calculatePm25Aqi(9.0)).toBe(50);
    expect(calculatePm25Aqi(35.4)).toBe(100);
    expect(calculatePm25Aqi(55.4)).toBe(150);
    expect(calculatePm25Aqi(125.4)).toBe(200);
    expect(calculatePm25Aqi(400)).toBe(500);
  });

  it('derives server AQI from PM2.5 and PM10 taking the higher sub-index', () => {
    expect(deriveAqiFromPm(null, null)).toBeNull();
    expect(deriveAqiFromPm(35.4, 54)).toBe(100);
    expect(deriveAqiFromPm(9.0, 154)).toBe(100);
  });

  it('classifies AQI categories and scales safe outdoor minutes by household profile', () => {
    expect(getAqiCategory(40)).toBe('Good');
    expect(getAqiCategory(140)).toBe('Unhealthy for Sensitive Groups');
    expect(getAqiCategory(260)).toBe('Very Unhealthy');

    const generalMins = safeOutdoorMinutes(140, 'general');
    const sensitiveMins = safeOutdoorMinutes(140, 'sensitive');
    expect(sensitiveMins).toBeLessThan(generalMins);
    expect(safeOutdoorMinutes(450, 'sensitive')).toBeGreaterThanOrEqual(5);
  });
});

describe('Indoor CADR & Commute Dose Math', () => {
  it('calculates required CADR for 4 ACH and models HEPA reduction', () => {
    expect(calculateRequiredCadr(150, 10, 4)).toBe(100);
    expect(calculateRequiredCadr(300, 10, 4)).toBe(200);
    expect(calculateRequiredCadr(0, 10, 4)).toBe(0);

    const unsealed = estimateIndoorPm25(100, false, false);
    const sealedHepa = estimateIndoorPm25(100, true, true);
    expect(sealedHepa).toBeLessThan(unsealed);
  });

  it('ranks enclosed metro lower in inhaled PM2.5 dose than open-air cycling', () => {
    const results = compareCommuteModes(6, 180);
    const metro = results.find((r) => r.mode === 'metro');
    const cycling = results.find((r) => r.mode === 'cycling');
    expect(metro).toBeDefined();
    expect(cycling).toBeDefined();
    expect(metro!.inhaledDoseUg).toBeLessThan(cycling!.inhaledDoseUg);
    expect(cycling!.maskRequired).toBe(true);
  });
});

describe('Authoritative 48-City Table Consistency', () => {
  it('keeps client and server 48-city lists aligned and case-insensitive', () => {
    expect(INDIAN_CITIES).toHaveLength(48);
    expect(CITIES).toHaveLength(48);
    expect(INDIAN_CITIES.map((c) => c.name)).toEqual(CITIES.map((c) => c.name));
    expect(findCityByName('  delhi ')?.state).toBe('Delhi');
    expect(findCityByName('Atlantis')).toBeUndefined();
  });
});
