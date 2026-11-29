# Code Quality Architecture — OpenAir Assistant

**Author:** Sai Ganesh (`gitdevelopers007`)

## 1. Strict Type Safety & Static Analysis

- **TypeScript (`tsconfig.json`):** Configured with `"strict": true`, `"noUnusedLocals": true`, `"noUnusedParameters": true`, `"noFallthroughCasesInSwitch": true`, and `"noUncheckedSideEffectImports": true`. Verified with `npm run typecheck` (`tsc -b --noEmit`) with **0 errors**.
- **Oxlint (`.oxlintrc.json`):** Enforces React and TypeScript best practices (`no-explicit-any`, `no-unused-vars`, `react/jsx-key`, `react/no-danger`) with `--deny-warnings`. Verified with `npm run lint` (**0 warnings, 0 errors** across 37 files).

## 2. Modularity & Separation of Concerns

- **Backend Gateway (`server.ts`, `server/`):** Cleanly separates HTTP routing (`server.ts`), security middleware (`server/middleware.ts`), boundary validation (`server/validators.ts`), caching (`server/cache.ts`), upstream Open-Meteo integration (`server/openMeteo.ts`), city registry (`server/cities.ts`), and AI/heuristic fallback (`server/aiService.ts`).
- **Pure Domain Compute (`src/lib/compute/`):** Mathematical and algorithmic logic (`aqiBreakpoints.ts`, `dijkstraRouter.ts`, `iaqAndCommute.ts`) is isolated as pure, deterministic, side-effect-free TypeScript functions.
- **UI & State (`src/context/AppContext.tsx`, `src/components/`):** Feature-grouped React 19 components (`AirPulse`, `DaylightPlanner`, `CleanRoutes`, `IndoorShield`, `CivicHub`, `CityCompare`) with centralized bilingual copy in `src/lib/constants/i18n.ts`.
