import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { HOUSEHOLD_PROFILES, INDIAN_CITIES } from '../../lib/constants/data';
import { UI_STRINGS } from '../../lib/constants/i18n';
import {
  getAqiBadgeStyle,
  getAqiCategory,
  getAqiColor,
  outdoorReadinessSummary,
  safeOutdoorMinutes,
} from '../../lib/compute/aqiBreakpoints';
import { Sparkline } from '../shared/Sparkline';
import { OutlookAndMaskPanel } from './OutlookAndMaskPanel';
import { MicroZonesPanel } from './MicroZonesPanel';

/** Primary Air Pulse view combining city AQI, household readiness, outlook, and micro-zones. */
export const AirPulseView: React.FC = () => {
  const {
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
    selectZone,
    simulateSmogSpike,
    simulateCleanBreeze,
    language,
  } = useAppContext();

  const t = UI_STRINGS[language].airPulse;
  const activeAqi = cityData?.current.aqi ?? selectedZone.aqi;
  const activePm25 = cityData?.current.pm25 ?? selectedZone.pm25;
  const activePm10 = cityData?.current.pm10 ?? selectedZone.pm10;
  const activeNo2 = cityData?.current.no2 ?? selectedZone.no2;
  const category = getAqiCategory(activeAqi);
  const badge = getAqiBadgeStyle(activeAqi);
  const readiness = outdoorReadinessSummary(activeAqi, householdGroup);
  const safeMins = safeOutdoorMinutes(activeAqi, householdGroup);

  const hourlyTrend =
    cityData && cityData.hourly.length > 0
      ? cityData.hourly.map((h) => h.aqi).filter((v): v is number => v !== null)
      : selectedZone.trend24h;

  return (
    <section aria-labelledby="air-pulse-heading" className="space-y-6">
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 id="air-pulse-heading" className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              {t.heading}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{t.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={refreshCityData}
            disabled={cityLoading}
            className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            {cityLoading ? t.updating : t.refresh}
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label htmlFor="city-selector" className="block text-xs font-semibold tracking-wide text-slate-600 uppercase dark:text-slate-400">
              {t.chooseCity}
            </label>
            <select
              id="city-selector"
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              {INDIAN_CITIES.map((c) => (
                <option key={c.name} value={c.name}>
                  {c.name} — {c.state}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="household-selector" className="block text-xs font-semibold tracking-wide text-slate-600 uppercase dark:text-slate-400">
              {t.householdProfile}
            </label>
            <select
              id="household-selector"
              value={householdGroup}
              onChange={(e) => setHouseholdGroup(e.target.value as typeof householdGroup)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              {HOUSEHOLD_PROFILES.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label} ({p.detail})
                </option>
              ))}
            </select>
          </div>
        </div>

        {cityError && (
          <p role="status" className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-xs font-medium text-amber-800 dark:border-amber-700/50 dark:bg-amber-950/40 dark:text-amber-200">
            {cityError}
          </p>
        )}

        <div className="grid gap-4 pt-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                {cityData ? `${cityData.city} Index` : `${selectedZone.zoneName} Index`}
              </span>
              <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${badge.bg} ${badge.text} ${badge.border}`}>
                {category}
              </span>
            </div>
            <div className="mt-3 flex items-baseline gap-3">
              <span className="text-5xl font-extrabold tracking-tight" style={{ color: getAqiColor(activeAqi) }}>
                {activeAqi}
              </span>
              <span className="text-sm font-medium text-slate-500 dark:text-slate-400">US AQI</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{readiness}</p>
          </div>

          <div className="grid grid-cols-2 gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950/60">
            <div>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">PM2.5</span>
              <p className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
                {activePm25 !== null ? `${activePm25} µg/m³` : '—'}
              </p>
            </div>
            <div>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">PM10</span>
              <p className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
                {activePm10 !== null ? `${activePm10} µg/m³` : '—'}
              </p>
            </div>
            <div>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">NO₂</span>
              <p className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
                {activeNo2 !== null ? `${activeNo2} ppb` : '—'}
              </p>
            </div>
            <div>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{t.safeOutdoorCap}</span>
              <p className="mt-1 text-xl font-bold text-emerald-700 dark:text-emerald-400">{safeMins} min</p>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950/60">
            <div>
              <span className="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                {t.trajectory}
              </span>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{t.trajectoryNote}</p>
            </div>
            <div className="my-2">
              <Sparkline
                values={hourlyTrend}
                color={getAqiColor(activeAqi)}
                label={`${selectedCity} 24-hour AQI trend`}
              />
            </div>
            <div className="text-xs font-medium text-slate-600 dark:text-slate-400">
              Wind: {selectedZone.windSpeedKmh} km/h · Temp: {selectedZone.temperatureC}°C
            </div>
          </div>
        </div>
      </div>

      <OutlookAndMaskPanel
        outlookDays={cityData?.outlook ?? []}
        outlookHeading={t.outlookHeading}
        respiratorHeading={t.respiratorHeading}
      />

      <MicroZonesPanel
        zones={zones}
        selectedZone={selectedZone}
        selectZone={selectZone}
        simulateSmogSpike={simulateSmogSpike}
        simulateCleanBreeze={simulateCleanBreeze}
        heading={t.microZonesHeading}
        subtitle={t.microZonesSub}
        simSpikeLabel={t.simSpike}
        simBreezeLabel={t.simBreeze}
      />
    </section>
  );
};
