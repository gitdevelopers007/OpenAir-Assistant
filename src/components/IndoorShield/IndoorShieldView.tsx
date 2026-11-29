import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { DIY_HACK_GUIDES } from '../../lib/constants/data';
import { UI_STRINGS } from '../../lib/constants/i18n';
import { calculateRequiredCadr, estimateIndoorPm25 } from '../../lib/compute/iaqAndCommute';

const ROOM_PRESETS = [
  { id: 'bedroom', label: 'Bedroom', area: 160, ceiling: 9 },
  { id: 'living', label: 'Living Room', area: 280, ceiling: 10 },
  { id: 'study', label: 'Study / Office', area: 120, ceiling: 9 },
];

export const IndoorShieldView: React.FC = () => {
  const { selectedZone, language } = useAppContext();
  const t = UI_STRINGS[language].indoor;
  const [roomName, setRoomName] = useState('Bedroom');
  const [areaSqFt, setAreaSqFt] = useState(160);
  const [ceilingFt, setCeilingFt] = useState(9);
  const [windowsSealed, setWindowsSealed] = useState(true);
  const [hepaActive, setHepaActive] = useState(true);

  const requiredCadr = calculateRequiredCadr(areaSqFt, ceilingFt, 4);
  const estimatedIndoor = estimateIndoorPm25(selectedZone.pm25, windowsSealed, hepaActive);

  return (
    <section aria-labelledby="indoor-shield-heading" className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <h2 id="indoor-shield-heading" className="text-2xl font-bold text-slate-900 dark:text-white">
          {t.heading}
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          {t.subtitle}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {ROOM_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => {
                setRoomName(preset.label);
                setAreaSqFt(preset.area);
                setCeilingFt(preset.ceiling);
              }}
              className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                roomName === preset.label
                  ? 'border-emerald-500 bg-emerald-600 text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label htmlFor="room-area-input" className="block text-xs font-semibold uppercase text-slate-600 dark:text-slate-400">
              Floor Area (sq ft)
            </label>
            <input
              id="room-area-input"
              type="number"
              min={40}
              max={2500}
              value={areaSqFt}
              onChange={(e) => setAreaSqFt(Number(e.target.value) || 0)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>

          <div>
            <label htmlFor="ceiling-height-input" className="block text-xs font-semibold uppercase text-slate-600 dark:text-slate-400">
              Ceiling Height (ft)
            </label>
            <input
              id="ceiling-height-input"
              type="number"
              min={6}
              max={20}
              value={ceilingFt}
              onChange={(e) => setCeilingFt(Number(e.target.value) || 0)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/50">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Target CADR (4 ACH)</span>
            <p className="mt-1 text-2xl font-bold text-emerald-700 dark:text-emerald-400">{requiredCadr} CFM</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/50">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Est. Indoor PM2.5</span>
            <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">{estimatedIndoor} µg/m³</p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-4">
          <label className="inline-flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={windowsSealed}
              onChange={(e) => setWindowsSealed(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-emerald-600"
            />
            Seal window & door gaps
          </label>
          <label className="inline-flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={hepaActive}
              onChange={(e) => setHepaActive(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-emerald-600"
            />
            HEPA / MERV-13 filtration active
          </label>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {DIY_HACK_GUIDES.map((guide) => (
          <article
            key={guide.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
          >
            <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">{guide.efficiencyRating}</span>
            <h3 className="mt-1 text-base font-bold text-slate-900 dark:text-white">{guide.title}</h3>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">Estimated cost: {guide.costEstimate}</p>
            <ul className="mt-3 list-disc space-y-1.5 pl-4 text-xs text-slate-600 dark:text-slate-300">
              {guide.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
};
