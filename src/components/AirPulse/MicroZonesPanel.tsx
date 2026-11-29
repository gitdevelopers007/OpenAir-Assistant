import React from 'react';
import { getAqiColor } from '../../lib/compute/aqiBreakpoints';
import type { UrbanZone } from '../../types';

interface MicroZonesPanelProps {
  zones: readonly UrbanZone[];
  selectedZone: UrbanZone;
  selectZone: (zoneId: string) => void;
  simulateSmogSpike: () => void;
  simulateCleanBreeze: () => void;
  heading: string;
  subtitle: string;
  simSpikeLabel: string;
  simBreezeLabel: string;
}

/** Renders neighborhood micro-zone cards and weather dispersion simulation controls. */
export const MicroZonesPanel: React.FC<MicroZonesPanelProps> = ({
  zones,
  selectedZone,
  selectZone,
  simulateSmogSpike,
  simulateCleanBreeze,
  heading,
  subtitle,
  simSpikeLabel,
  simBreezeLabel,
}) => (
  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">{heading}</h3>
        <p className="text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={simulateSmogSpike}
          className="rounded-xl border border-orange-300 bg-orange-50 px-3.5 py-2 text-xs font-semibold text-orange-800 transition-colors hover:bg-orange-100 dark:border-orange-800/60 dark:bg-orange-950/40 dark:text-orange-200"
        >
          {simSpikeLabel}
        </button>
        <button
          type="button"
          onClick={simulateCleanBreeze}
          className="rounded-xl border border-emerald-300 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-100 dark:border-emerald-800/60 dark:bg-emerald-950/40 dark:text-emerald-200"
        >
          {simBreezeLabel}
        </button>
      </div>
    </div>

    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {zones.map((zone) => {
        const isSelected = zone.zoneId === selectedZone.zoneId;
        return (
          <button
            key={zone.zoneId}
            type="button"
            onClick={() => selectZone(zone.zoneId)}
            className={`rounded-xl border p-4 text-left transition-all ${
              isSelected
                ? 'border-emerald-500 bg-emerald-50/50 ring-1 ring-emerald-500 dark:bg-emerald-950/20'
                : 'border-slate-200 bg-slate-50/60 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950/40'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                {zone.zoneName}
              </span>
              <span className="text-sm font-bold" style={{ color: getAqiColor(zone.aqi) }}>
                {zone.aqi}
              </span>
            </div>
            <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
              PM2.5: {zone.pm25} µg/m³ · Wind {zone.windSpeedKmh} km/h
            </p>
          </button>
        );
      })}
    </div>
  </div>
);
