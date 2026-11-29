// ============================================================
// src/context/AppContext.tsx
// Unified state for OpenAir Assistant (City AQI, Zones, Household, Pledges)
// ============================================================

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { DEFAULT_ADVISORIES, DEFAULT_ZONES, PERSONA_PROFILES } from '../lib/constants/data';
import { fetchCityAqi, fetchEmergencyAdvisory } from '../services/apiService';
import { storageService } from '../services/storageService';
import type {
  CityAqiResponse,
  CommunityPledge,
  EmergencyAdvisory,
  HouseholdGroup,
  LanguageCode,
  PersonaProfile,
  SidebarSectionId,
  UrbanZone,
} from '../types';

interface AppContextValue {
  activeSection: SidebarSectionId;
  setActiveSection: (id: SidebarSectionId) => void;
  selectedCity: string;
  setSelectedCity: (city: string) => void;
  cityData: CityAqiResponse | null;
  cityLoading: boolean;
  cityError: string | null;
  refreshCityData: () => void;
  householdGroup: HouseholdGroup;
  setHouseholdGroup: (group: HouseholdGroup) => void;
  zones: UrbanZone[];
  selectedZone: UrbanZone;
  selectZone: (zoneId: string) => void;
  simulateSmogSpike: () => void;
  simulateCleanBreeze: () => void;
  selectedPersona: PersonaProfile;
  selectPersona: (personaId: string) => void;
  pledges: CommunityPledge[];
  togglePledge: (pledgeId: string) => void;
  advisories: EmergencyAdvisory[];
  triggerAdvisory: () => Promise<void>;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppContextProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeSection, setActiveSection] = useState<SidebarSectionId>('air-pulse');
  const [selectedCity, setSelectedCityState] = useState<string>(() => storageService.getCity());
  const [cityData, setCityData] = useState<CityAqiResponse | null>(null);
  const [cityLoading, setCityLoading] = useState<boolean>(false);
  const [cityError, setCityError] = useState<string | null>(null);
  const [refreshNonce, setRefreshNonce] = useState<number>(0);

  const [householdGroup, setHouseholdGroupState] = useState<HouseholdGroup>(() => storageService.getHousehold());
  const [zones, setZones] = useState<UrbanZone[]>(() => storageService.getZones());
  const [selectedZoneId, setSelectedZoneId] = useState<string>(DEFAULT_ZONES[0].zoneId);
  const [selectedPersonaId, setSelectedPersonaId] = useState<string>(PERSONA_PROFILES[0].id);
  const [pledges, setPledges] = useState<CommunityPledge[]>(() => storageService.getPledges());
  const [advisories, setAdvisories] = useState<EmergencyAdvisory[]>(DEFAULT_ADVISORIES);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => storageService.getTheme());
  const [language, setLanguageState] = useState<LanguageCode>(() => storageService.getLanguage());

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', theme === 'dark');
    }
    storageService.setTheme(theme);
  }, [theme]);

  useEffect(() => {
    let cancelled = false;
    fetchCityAqi(selectedCity)
      .then((result) => {
        if (!cancelled) {
          setCityData(result);
          setCityError(null);
          setCityLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setCityError(err instanceof Error ? err.message : 'Unable to load city air quality.');
          setCityLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [selectedCity, refreshNonce]);

  const setSelectedCity = useCallback((city: string) => {
    setCityLoading(true);
    setSelectedCityState(city);
    storageService.setCity(city);
  }, []);

  const refreshCityData = useCallback(() => {
    setCityLoading(true);
    setRefreshNonce((n) => n + 1);
  }, []);

  const setHouseholdGroup = useCallback((group: HouseholdGroup) => {
    setHouseholdGroupState(group);
    storageService.setHousehold(group);
  }, []);

  const selectedZone = zones.find((z) => z.zoneId === selectedZoneId) ?? zones[0];
  const selectedPersona = PERSONA_PROFILES.find((p) => p.id === selectedPersonaId) ?? PERSONA_PROFILES[0];

  const simulateSmogSpike = useCallback(() => {
    setZones((prev) => {
      const next = prev.map((z) => ({
        ...z,
        aqi: Math.min(450, Math.round(z.aqi * 1.45)),
        pm25: Number((z.pm25 * 1.5).toFixed(1)),
        windSpeedKmh: Math.max(2.0, Number((z.windSpeedKmh * 0.55).toFixed(1))),
        inversionRisk: true,
        trend24h: [...z.trend24h.slice(1), Math.min(450, Math.round(z.aqi * 1.45))],
      }));
      storageService.setZones(next);
      return next;
    });
  }, []);

  const simulateCleanBreeze = useCallback(() => {
    setZones((prev) => {
      const next = prev.map((z) => ({
        ...z,
        aqi: Math.max(32, Math.round(z.aqi * 0.55)),
        pm25: Number(Math.max(8, z.pm25 * 0.5).toFixed(1)),
        windSpeedKmh: Math.min(28, Number((z.windSpeedKmh * 1.6).toFixed(1))),
        inversionRisk: false,
        trend24h: [...z.trend24h.slice(1), Math.max(32, Math.round(z.aqi * 0.55))],
      }));
      storageService.setZones(next);
      return next;
    });
  }, []);

  const togglePledge = useCallback((pledgeId: string) => {
    setPledges((prev) => {
      const next = prev.map((p) =>
        p.id === pledgeId
          ? { ...p, isJoined: !p.isJoined, participantsCount: p.participantsCount + (p.isJoined ? -1 : 1) }
          : p,
      );
      storageService.setPledges(next);
      return next;
    });
  }, []);

  const triggerAdvisory = useCallback(async () => {
    try {
      const message = await fetchEmergencyAdvisory(selectedZone, language);
      if (message) {
        setAdvisories((prev) => [
          {
            id: `adv-${Date.now()}`,
            severity: selectedZone.aqi > 180 ? 'critical' : 'warning',
            title: `Zone Advisory: ${selectedZone.zoneName}`,
            message,
            affectedZones: [selectedZone.zoneName],
            issuedAt: Date.now(),
          },
          ...prev,
        ]);
      }
    } catch {
      // Fallback handled silently
    }
  }, [selectedZone, language]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const setLanguage = useCallback((lang: LanguageCode) => {
    setLanguageState(lang);
    storageService.setLanguage(lang);
  }, []);

  return (
    <AppContext.Provider
      value={{
        activeSection,
        setActiveSection,
        selectedCity,
        setSelectedCity,
        cityData,
        cityLoading,
        cityError,
        refreshCityData,
        householdGroup,
        setHouseholdGroup,
        zones,
        selectedZone,
        selectZone: setSelectedZoneId,
        simulateSmogSpike,
        simulateCleanBreeze,
        selectedPersona,
        selectPersona: setSelectedPersonaId,
        pledges,
        togglePledge,
        advisories,
        triggerAdvisory,
        theme,
        toggleTheme,
        language,
        setLanguage,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useAppContext(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used inside AppContextProvider');
  return ctx;
}
