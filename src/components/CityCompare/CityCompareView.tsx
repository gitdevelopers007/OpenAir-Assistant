import React, { useEffect, useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { INDIAN_CITIES } from '../../lib/constants/data';
import { UI_STRINGS } from '../../lib/constants/i18n';
import { getAqiBadgeStyle, getAqiCategory, getAqiColor } from '../../lib/compute/aqiBreakpoints';
import { fetchCityAqi } from '../../services/apiService';
import type { CityAqiResponse } from '../../types';

export const CityCompareView: React.FC = () => {
  const { selectedCity, cityData, language } = useAppContext();
  const t = UI_STRINGS[language].compare;

  const [cityA, setCityA] = useState(selectedCity);
  const [cityB, setCityB] = useState(selectedCity === 'Bengaluru' ? 'Delhi' : 'Bengaluru');
  const [dataA, setDataA] = useState<CityAqiResponse | null>(cityData);
  const [dataB, setDataB] = useState<CityAqiResponse | null>(null);
  const [compareError, setCompareError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchCityAqi(cityA)
      .then((res) => {
        if (!cancelled) {
          setDataA(res);
          setCompareError(null);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setCompareError(err instanceof Error ? err.message : 'Unable to load comparison data.');
        }
      });
    return () => {
      cancelled = true;
    };
  }, [cityA]);

  useEffect(() => {
    let cancelled = false;
    fetchCityAqi(cityB)
      .then((res) => {
        if (!cancelled) {
          setDataB(res);
          setCompareError(null);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setCompareError(err instanceof Error ? err.message : 'Unable to load comparison data.');
        }
      });
    return () => {
      cancelled = true;
    };
  }, [cityB]);

  const aqiA = dataA?.current.aqi ?? null;
  const aqiB = dataB?.current.aqi ?? null;
  const delta = aqiA !== null && aqiB !== null ? Math.abs(aqiA - aqiB) : null;
  const cleanerCity =
    aqiA !== null && aqiB !== null
      ? aqiA === aqiB
        ? 'Equal'
        : aqiA < aqiB
          ? cityA
          : cityB
      : null;

  return (
    <section aria-labelledby="city-compare-heading" className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <h2 id="city-compare-heading" className="text-2xl font-bold text-slate-900 dark:text-white">
          {t.heading}
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{t.subtitle}</p>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="compare-city-a" className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
              {t.cityA}
            </label>
            <select
              id="compare-city-a"
              value={cityA}
              onChange={(e) => setCityA(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              {INDIAN_CITIES.map((c) => (
                <option key={c.name} value={c.name}>
                  {c.name} — {c.state}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="compare-city-b" className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
              {t.cityB}
            </label>
            <select
              id="compare-city-b"
              value={cityB}
              onChange={(e) => setCityB(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              {INDIAN_CITIES.map((c) => (
                <option key={c.name} value={c.name}>
                  {c.name} — {c.state}
                </option>
              ))}
            </select>
          </div>
        </div>

        {compareError && (
          <p role="status" className="mt-4 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2 text-xs font-medium text-amber-800 dark:border-amber-700/50 dark:bg-amber-950/40 dark:text-amber-200">
            {compareError}
          </p>
        )}

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {[
            { name: cityA, data: dataA },
            { name: cityB, data: dataB },
          ].map((entry) => {
            const val = entry.data?.current.aqi ?? 0;
            const badge = getAqiBadgeStyle(val);
            return (
              <div
                key={entry.name}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950/50"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">{entry.name}</h3>
                  {entry.data && (
                    <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${badge.bg} ${badge.text} ${badge.border}`}>
                      {getAqiCategory(val)}
                    </span>
                  )}
                </div>
                <p className="mt-3 text-4xl font-extrabold" style={{ color: entry.data ? getAqiColor(val) : undefined }}>
                  {entry.data ? `${val} AQI` : 'Loading…'}
                </p>
                {entry.data && (
                  <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
                    PM2.5: {entry.data.current.pm25 ?? '—'} µg/m³ · PM10: {entry.data.current.pm10 ?? '—'} µg/m³
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {delta !== null && cleanerCity && (
          <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-sm font-semibold text-emerald-900 dark:border-emerald-800/50 dark:bg-emerald-950/30 dark:text-emerald-200">
            {t.cleanerLabel}: {cleanerCity === 'Equal' ? 'Both cities currently match' : `${cleanerCity} is ${delta} AQI points cleaner`}
          </div>
        )}
      </div>
    </section>
  );
};
