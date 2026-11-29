# Testing Strategy & Verification — OpenAir Assistant

**Author:** Sai Ganesh (`gitdevelopers007`)

## Test Suite Overview (`npm run test:run`)

All automated tests run via **Vitest** (`jsdom` environment) and verify both pure domain logic and live Express HTTP endpoints:

1. **`src/test/aqiAndMath.test.ts` (6 tests):**
   - US EPA `PM2.5` & `PM10` breakpoint interpolation and server `deriveAqiFromPm` fallback.
   - Household sensitivity scaling (`safeOutdoorMinutes`) and category classification.
   - Indoor `CADR` sizing (`4 ACH`), HEPA reduction modeling, and commute inhaled-dose comparison.
   - 48-city client/server parity and case-insensitive lookup.
2. **`src/test/routing.test.ts` (4 tests):**
   - Dijkstra lowest-exposure pathfinding (`Home District` → `Greenway Trail` → `Metro Interchange`).
   - Identity path, unreachable/unknown node handling, and `useExposureRouting` hook state updates.
3. **`src/test/serverAndSecurity.test.ts` (4 tests):**
   - Live Express server `/api/health` and Helmet security headers (`X-Content-Type-Options`, `Referrer-Policy`).
   - `/api/cities` 48-city contract and `/api/aqi` `400` + `no-store` rejection for unknown cities.
   - `/api/routine-insights` boundary validation (`400` on out-of-range inputs, `200` on valid payloads).
4. **`src/test/uiAndAccessibility.test.tsx` (3 tests):**
   - Left-hand sidebar navigation across all 6 modules, CADR inputs, and community pledge toggles.
   - Bilingual `EN` / `हिन्दी` switching and pre-built Demo Guide Bot interaction.
