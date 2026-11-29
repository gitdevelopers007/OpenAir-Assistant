import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { useExposureRouting } from '../../hooks/useExposureRouting';
import { ROUTE_WAYPOINTS } from '../../lib/constants/data';
import { UI_STRINGS } from '../../lib/constants/i18n';

export const CleanRoutesView: React.FC = () => {
  const { language } = useAppContext();
  const t = UI_STRINGS[language].routes;
  const { origin, setOrigin, destination, setDestination, optimalRoute, modeComparisons } = useExposureRouting();

  return (
    <section aria-labelledby="clean-routes-heading" className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <h2 id="clean-routes-heading" className="text-2xl font-bold text-slate-900 dark:text-white">
          {t.heading}
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          {t.subtitle}
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="route-origin" className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
              Starting District
            </label>
            <select
              id="route-origin"
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              {ROUTE_WAYPOINTS.map((wp) => (
                <option key={wp} value={wp}>
                  {wp}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="route-destination" className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
              Destination District
            </label>
            <select
              id="route-destination"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              {ROUTE_WAYPOINTS.map((wp) => (
                <option key={wp} value={wp}>
                  {wp}
                </option>
              ))}
            </select>
          </div>
        </div>

        {optimalRoute ? (
          <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-800/50 dark:bg-emerald-950/30">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wide text-emerald-800 dark:text-emerald-300">
                Lowest-Exposure Corridor
              </span>
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                {optimalRoute.totalDistanceKm} km · Avg AQI {optimalRoute.weightedAvgAqi}
              </span>
            </div>
            <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">
              {optimalRoute.path.join(' → ')}
            </p>
          </div>
        ) : (
          <p className="mt-5 text-sm text-amber-700 dark:text-amber-300">
            No connected corridor found between these waypoints.
          </p>
        )}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <h3 className="mb-4 text-lg font-bold text-slate-900 dark:text-white">Travel Mode Exposure Comparison</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <th className="py-2.5 pr-4">Mode</th>
                <th className="py-2.5 pr-4">Duration</th>
                <th className="py-2.5 pr-4">Inhaled PM2.5</th>
                <th className="py-2.5 pr-4">CO₂</th>
                <th className="py-2.5">Risk</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {modeComparisons.map((row) => (
                <tr key={row.mode}>
                  <td className="py-3 pr-4 font-semibold text-slate-900 dark:text-white">{row.label}</td>
                  <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">{row.durationMinutes} min</td>
                  <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">{row.inhaledDoseUg} µg</td>
                  <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">{row.carbonEmissionKg} kg</td>
                  <td className="py-3 font-semibold text-slate-800 dark:text-slate-200">{row.healthRiskRating}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
