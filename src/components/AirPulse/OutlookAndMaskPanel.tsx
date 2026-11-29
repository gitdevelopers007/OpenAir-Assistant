import React from 'react';
import { getAqiColor } from '../../lib/compute/aqiBreakpoints';
import type { DailyOutlook } from '../../types';

const MASK_OPTIONS = [
  { name: 'Cloth / Scarf', capture: '~15–25%', note: 'Not effective for fine PM2.5' },
  { name: 'Surgical Mask', capture: '~45–60%', note: 'Loose side gaps let smog in' },
  { name: 'N95 / FFP2', capture: '95%+', note: 'Recommended above AQI 100' },
  { name: 'N99 / P100', capture: '99%+', note: 'Best for Severe / Hazardous days' },
];

interface OutlookAndMaskPanelProps {
  outlookDays: readonly DailyOutlook[];
  outlookHeading: string;
  respiratorHeading: string;
}

/** Displays 3-day AQI outlook alongside respirator filtration ratings. */
export const OutlookAndMaskPanel: React.FC<OutlookAndMaskPanelProps> = ({
  outlookDays,
  outlookHeading,
  respiratorHeading,
}) => (
  <div className="grid gap-6 lg:grid-cols-2">
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
      <h3 className="text-lg font-bold text-slate-900 dark:text-white">{outlookHeading}</h3>
      <div className="mt-4 grid grid-cols-3 gap-3">
        {outlookDays.length > 0 ? (
          outlookDays.map((day) => (
            <div
              key={day.date}
              className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/50"
            >
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{day.date}</span>
              <p className="mt-1 text-2xl font-extrabold" style={{ color: getAqiColor(day.avgAqi) }}>
                {day.avgAqi}
              </p>
              <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                Low {day.minAqi} · Peak {day.maxAqi}
              </p>
            </div>
          ))
        ) : (
          <p className="col-span-3 text-xs text-slate-500 dark:text-slate-400">
            3-day outlook loads with city forecast data.
          </p>
        )}
      </div>
    </div>

    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
      <h3 className="text-lg font-bold text-slate-900 dark:text-white">{respiratorHeading}</h3>
      <div className="mt-4 grid grid-cols-2 gap-2.5">
        {MASK_OPTIONS.map((m) => (
          <div
            key={m.name}
            className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/50"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900 dark:text-white">{m.name}</span>
              <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">{m.capture}</span>
            </div>
            <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">{m.note}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);
