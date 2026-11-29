import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { PERSONA_PROFILES } from '../../lib/constants/data';
import { UI_STRINGS } from '../../lib/constants/i18n';
import { fetchRoutineInsights } from '../../services/apiService';
import type { AirRoutinePlan } from '../../types';

export const DaylightPlannerView: React.FC = () => {
  const { selectedPersona, selectPersona, selectedZone, language } = useAppContext();
  const t = UI_STRINGS[language].daylight;
  const [plan, setPlan] = useState<AirRoutinePlan | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const result = await fetchRoutineInsights(selectedPersona, selectedZone, language);
      setPlan(result);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section aria-labelledby="daylight-planner-heading" className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 id="daylight-planner-heading" className="text-2xl font-bold text-slate-900 dark:text-white">
              {t.heading}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {t.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={handleGenerate}
            disabled={loading}
            className="rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-emerald-700 disabled:opacity-50"
          >
            {loading ? t.buildingBtn : t.buildBtn}
          </button>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PERSONA_PROFILES.map((persona) => {
            const active = persona.id === selectedPersona.id;
            return (
              <button
                key={persona.id}
                type="button"
                onClick={() => selectPersona(persona.id)}
                className={`rounded-xl border p-4 text-left transition-all ${
                  active
                    ? 'border-emerald-500 bg-emerald-50/60 ring-1 ring-emerald-500 dark:bg-emerald-950/30'
                    : 'border-slate-200 bg-slate-50/50 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950/40'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-900 dark:text-white">{persona.name}</span>
                  <span className="rounded-md bg-slate-200/70 px-2 py-0.5 text-[11px] font-semibold uppercase text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    {persona.sensitivityLevel}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {persona.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {plan && (
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
                Recommended Outdoor Window
              </span>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                {plan.optimalOutdoorWindow.startHour}:00 – {plan.optimalOutdoorWindow.endHour}:00
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                {plan.optimalOutdoorWindow.rationale}
              </p>
            </div>
            <div className="rounded-xl bg-emerald-50 px-4 py-2 text-right dark:bg-emerald-950/40">
              <span className="block text-xs text-slate-500 dark:text-slate-400">Estimated CO₂ Offset</span>
              <span className="text-lg font-bold text-emerald-700 dark:text-emerald-300">{plan.carbonOffsetKg} kg</span>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {plan.hourlySchedule.map((slot) => (
              <div
                key={slot.hour}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-900 dark:text-white">{slot.timeLabel}</span>
                  <span className="rounded-full bg-slate-200 px-2.5 py-0.5 text-xs font-semibold text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                    AQI ~{slot.predictedAQI}
                  </span>
                </div>
                <p className="mt-1.5 text-sm font-semibold text-slate-800 dark:text-slate-200">{slot.activity}</p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{slot.healthImpactNotes}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
