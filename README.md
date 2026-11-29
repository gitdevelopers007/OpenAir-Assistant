# OpenAir Assistant

**Author:** Sai Ganesh (`gitdevelopers007`) · **License:** [MIT](LICENSE)

**OpenAir Assistant** is a full-stack Urban Air Quality & Public Health Resilience web application that helps residents across 48 Indian cities plan safer daily schedules, choose cleaner commute corridors, size indoor air filtration, benchmark cities, and coordinate neighborhood clean-air actions.

### Evaluation & Architecture Documentation
- [Code Quality](CODE_QUALITY.md) — Strict TypeScript, Oxlint (`0` warnings/errors), modular separation
- [Security](SECURITY.md) — Helmet CSP, CORS, rate limiting, SSRF-safe city table, CWE-209 error handling
- [Efficiency](EFFICIENCY.md) — 10-min Open-Meteo cache, SHA-256 LRU cache, Vite chunking, O(1) Demo Guide Bot
- [Testing](TESTING.md) — Vitest unit, routing, HTTP security, and UI/i18n verification
- [Accessibility](ACCESSIBILITY.md) — WCAG 2.1 AA landmarks, skip-link, `.sr-only` chart twins, EN/हिन्दी
- [Problem Statement Alignment](PROBLEM_STATEMENT_ALIGNMENT.md) — Urban Air Quality & Public Health Resilience mapping

---

## 1. Chosen Vertical

**Urban Air Quality & Public Health Resilience** — designed for households, commuters, schools, older adults, and respiratory-sensitive individuals navigating seasonal smog and fine particulate (`PM2.5` / `PM10`) episodes.

---

## 2. Approach and Logic

1. **US EPA AQI Breakpoint & Household Sensitivity Engine (`server/aqiMath.ts`, `src/lib/compute/aqiBreakpoints.ts`):**
   - Computes AQI using US EPA `PM2.5` and `PM10` piecewise linear breakpoints when upstream `us_aqi` is absent.
   - Scales recommended safe outdoor duration conservatively by household profile (`Standard Adult`, `Child / School-Age`, `Older Adult (65+)`, `Respiratory Sensitive`).
2. **Lowest-Exposure Corridor Routing (`src/lib/compute/dijkstraRouter.ts`, `src/lib/compute/iaqAndCommute.ts`):**
   - Models urban districts as a weighted graph where edge cost is `distanceKm * avgAqi`, using Dijkstra's algorithm to select the lowest-exposure path rather than shortest distance.
   - Compares inhaled `PM2.5` dose (`µg`) and `CO₂` emissions across 5 travel modes (`Enclosed Metro Rail`, `Electric / AC Bus`, `Recirculated AC Cab`, `Bicycle`, `Walking`).
3. **Indoor Air Quality & CADR Sizing (`src/lib/compute/iaqAndCommute.ts`):**
   - Calculates target Clean Air Delivery Rate (`CFM`) at 4 Air Changes per Hour (`ACH`) from room floor area and ceiling height, and models indoor `PM2.5` reduction from window sealing + HEPA filtration.
4. **Caching & Performance (`server/openMeteo.ts`, `server/cache.ts`):**
   - Single upstream Open-Meteo fetch per city with a 10-minute in-memory cache and matching `Cache-Control: public, max-age=600` headers.
   - Server-side SHA-256 LRU cache (100 entries) for routine schedule responses.
   - Pre-built, deterministic **OpenAir Guide Bot** (`src/components/shared/GuideBot.tsx`) requiring zero network calls.
5. **Security (`server/middleware.ts`, `server/validators.ts`, `server/cities.ts`):**
   - Express 5 with `helmet` (strict CSP, `Referrer-Policy`, `X-Content-Type-Options`), dynamic CORS allowlist, `express-rate-limit` (30 req/min on AI endpoints), strict boundary validators, SSRF-safe server-side 48-city coordinate table, and CWE-209 safe error handling.

---

## 3. How the Solution Works

- **01 Air Pulse:** Select any of 48 Indian cities and a household profile to view live US AQI, `PM2.5`, `PM10`, `NO₂`, safe outdoor cap, 24-hour trajectory, 3-day outlook, respirator filter guide, and neighborhood micro-zone dispersion simulator.
- **02 Daylight Planner:** Generates hour-by-hour activity schedules around midday atmospheric dispersion windows (optional Gemini AI with deterministic heuristic fallback).
- **03 Clean Route Finder:** Computes lowest-exposure corridors and compares travel mode exposure.
- **04 Indoor Air Shield:** Room CADR calculator and DIY filtration guides.
- **05 Neighborhood Action:** Community emission-reduction pledges and local advisories.
- **06 City Benchmark:** Side-by-side live comparison of any two Indian cities.
- **Bilingual & Accessible:** Instant `EN` / `हिन्दी` toggle, Light/Dark theme, skip-to-content link, semantic landmarks, and `.sr-only` data twins for SVG charts.

### Running Locally

```bash
npm install
npm run server   # Starts Express backend on http://localhost:3001
npm run dev      # Starts Vite frontend on http://localhost:5173
```

### Verification Commands

```bash
npm run lint       # Oxlint (--deny-warnings)
npm run typecheck  # Strict TypeScript check
npm run test:run   # Vitest suite
npm run build      # Production build
```

---

## 4. Assumptions Made

- **Authoritative City Coordinates:** City latitude/longitude are fixed in `server/cities.ts` (48 Indian cities) to prevent SSRF from arbitrary client coordinates.
- **Optional AI Key:** If `GEMINI_API_KEY` is not configured in `.env`, routine schedules and zone alerts fall back deterministically without failing or exposing errors.
- **Indoor Target ACH:** Purifier CADR calculations default to `4` Air Changes per Hour (`ACH`) for residential rooms.
- **Live Data Source:** City readings come from the public Open-Meteo Air Quality API (`CAMS`), which requires no API key.
