import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { UI_STRINGS } from '../../lib/constants/i18n';
import type { SidebarSectionId } from '../../types';

const NAV_ORDER: ReadonlyArray<{ readonly id: SidebarSectionId; readonly badge: string }> = [
  { id: 'air-pulse', badge: '01' },
  { id: 'daylight-planner', badge: '02' },
  { id: 'clean-routes', badge: '03' },
  { id: 'indoor-shield', badge: '04' },
  { id: 'civic-hub', badge: '05' },
  { id: 'city-compare', badge: '06' },
];

export const Sidebar: React.FC = () => {
  const { activeSection, setActiveSection, theme, toggleTheme, language, setLanguage } = useAppContext();
  const t = UI_STRINGS[language];

  return (
    <aside
      aria-label="Primary Sidebar"
      className="flex w-full shrink-0 flex-col justify-between border-b border-slate-200 bg-white p-5 md:min-h-screen md:w-72 md:border-r md:border-b-0 dark:border-slate-800 dark:bg-slate-900"
    >
      <div>
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2" />
            </svg>
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
              OpenAir Assistant
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t.brandSubtitle}
            </p>
          </div>
        </div>

        <nav aria-label="Workspace Sections" role="tablist" className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 md:grid-cols-1">
          {NAV_ORDER.map((item) => {
            const isActive = activeSection === item.id;
            const copy = t.nav[item.id];
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveSection(item.id)}
                className={`group flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/80'
                }`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-semibold ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-100 text-slate-600 group-hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400'
                  }`}
                >
                  {item.badge}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold">{copy.label}</span>
                  <span
                    className={`hidden truncate text-xs md:block ${
                      isActive ? 'text-emerald-50' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {copy.caption}
                  </span>
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="mt-6 flex items-center justify-between gap-2 border-t border-slate-200 pt-4 dark:border-slate-800">
        <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => setLanguage('en')}
            className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
              language === 'en'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => setLanguage('hi')}
            className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
              language === 'hi'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            हिन्दी
          </button>
        </div>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          {theme === 'light' ? t.darkMode : t.lightMode}
        </button>
      </div>
    </aside>
  );
};
