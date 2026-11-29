import React from 'react';
import { AppContextProvider, useAppContext } from './context/AppContext';
import { Sidebar } from './components/Navigation/Sidebar';
import { AirPulseView } from './components/AirPulse/AirPulseView';
import { DaylightPlannerView } from './components/DaylightPlanner/DaylightPlannerView';
import { CleanRoutesView } from './components/CleanRoutes/CleanRoutesView';
import { IndoorShieldView } from './components/IndoorShield/IndoorShieldView';
import { CivicHubView } from './components/CivicHub/CivicHubView';
import { CityCompareView } from './components/CityCompare/CityCompareView';
import { GuideBot } from './components/shared/GuideBot';

const WorkspaceShell: React.FC = () => {
  const { activeSection } = useAppContext();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 md:flex dark:bg-slate-950 dark:text-slate-100">
      <a
        href="#main-workspace"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-emerald-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Sidebar />

      <main id="main-workspace" className="flex-1 p-4 pb-20 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-5xl">
          {activeSection === 'air-pulse' && <AirPulseView />}
          {activeSection === 'daylight-planner' && <DaylightPlannerView />}
          {activeSection === 'clean-routes' && <CleanRoutesView />}
          {activeSection === 'indoor-shield' && <IndoorShieldView />}
          {activeSection === 'civic-hub' && <CivicHubView />}
          {activeSection === 'city-compare' && <CityCompareView />}
        </div>
      </main>

      <GuideBot />
    </div>
  );
};

export function App() {
  return (
    <AppContextProvider>
      <WorkspaceShell />
    </AppContextProvider>
  );
}

export default App;
