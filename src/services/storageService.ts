// ============================================================
// src/services/storageService.ts
// Safe persistence helpers with SSR/test environment guards
// ============================================================

import { DEFAULT_PLEDGES, DEFAULT_ZONES } from '../lib/constants/data';
import type { CommunityPledge, HouseholdGroup, LanguageCode, UrbanZone } from '../types';

const KEYS = {
  CITY: 'openair_city',
  HOUSEHOLD: 'openair_household',
  THEME: 'openair_theme',
  LANG: 'openair_lang',
  ZONES: 'openair_zones',
  PLEDGES: 'openair_pledges',
} as const;

function safeGet(key: string): string | null {
  try {
    if (typeof window === 'undefined' || !window.localStorage || typeof window.localStorage.getItem !== 'function') {
      return null;
    }
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSet(key: string, value: string): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage || typeof window.localStorage.setItem !== 'function') {
      return;
    }
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage quota or restricted-mode errors
  }
}

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const storageService = {
  getCity(): string {
    return safeGet(KEYS.CITY) || 'Delhi';
  },
  setCity(city: string): void {
    safeSet(KEYS.CITY, city);
  },
  getHousehold(): HouseholdGroup {
    const val = safeGet(KEYS.HOUSEHOLD);
    if (val === 'general' || val === 'child' || val === 'elderly' || val === 'sensitive') return val;
    return 'general';
  },
  setHousehold(group: HouseholdGroup): void {
    safeSet(KEYS.HOUSEHOLD, group);
  },
  getTheme(): 'light' | 'dark' {
    return safeGet(KEYS.THEME) === 'dark' ? 'dark' : 'light';
  },
  setTheme(theme: 'light' | 'dark'): void {
    safeSet(KEYS.THEME, theme);
  },
  getLanguage(): LanguageCode {
    return safeGet(KEYS.LANG) === 'hi' ? 'hi' : 'en';
  },
  setLanguage(lang: LanguageCode): void {
    safeSet(KEYS.LANG, lang);
  },
  getZones(): UrbanZone[] {
    return safeParse<UrbanZone[]>(safeGet(KEYS.ZONES), DEFAULT_ZONES);
  },
  setZones(zones: UrbanZone[]): void {
    safeSet(KEYS.ZONES, JSON.stringify(zones));
  },
  getPledges(): CommunityPledge[] {
    return safeParse<CommunityPledge[]>(safeGet(KEYS.PLEDGES), DEFAULT_PLEDGES);
  },
  setPledges(pledges: CommunityPledge[]): void {
    safeSet(KEYS.PLEDGES, JSON.stringify(pledges));
  },
};
