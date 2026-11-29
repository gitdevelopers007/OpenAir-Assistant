import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { UI_STRINGS } from '../../lib/constants/i18n';

export const CivicHubView: React.FC = () => {
  const { pledges, togglePledge, advisories, triggerAdvisory, language } = useAppContext();
  const t = UI_STRINGS[language].civic;

  const joinedCount = pledges.filter((p) => p.isJoined).length;
  const weeklyCo2Saved = pledges
    .filter((p) => p.isJoined)
    .reduce((acc, p) => acc + p.co2SavedKgPerWeek, 0)
    .toFixed(1);

  return (
    <section aria-labelledby="civic-hub-heading" className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 id="civic-hub-heading" className="text-2xl font-bold text-slate-900 dark:text-white">
              {t.heading}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {t.subtitle}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-emerald-50 px-4 py-2 text-right dark:bg-emerald-950/40">
              <span className="block text-xs text-slate-500 dark:text-slate-400">Active Pledges: {joinedCount}</span>
              <span className="text-sm font-bold text-emerald-700 dark:text-emerald-300">{weeklyCo2Saved} kg CO₂/week saved</span>
            </div>
            <button
              type="button"
              onClick={() => void triggerAdvisory()}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              Generate Zone Alert
            </button>
          </div>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {pledges.map((pledge) => (
            <div
              key={pledge.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/40"
            >
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
                  {pledge.category}
                </span>
                <h3 className="mt-1 text-sm font-bold text-slate-900 dark:text-white">{pledge.title}</h3>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{pledge.description}</p>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {pledge.participantsCount.toLocaleString()} neighbors
                </span>
                <button
                  type="button"
                  onClick={() => togglePledge(pledge.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    pledge.isJoined
                      ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                      : 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  {pledge.isJoined ? 'Joined' : 'Join Pledge'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Local Advisories</h3>
        {advisories.map((adv) => (
          <div
            key={adv.id}
            className="rounded-xl border border-amber-200 bg-amber-50/60 p-4 dark:border-amber-800/50 dark:bg-amber-950/30"
          >
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">{adv.title}</h4>
            <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">{adv.message}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
