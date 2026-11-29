# Efficiency & Performance Architecture — OpenAir Assistant

**Author:** Sai Ganesh (`gitdevelopers007`)

## 1. Dual-Layer Server Caching

- **Open-Meteo 10-Minute City Cache (`server/openMeteo.ts`):** Performs a single upstream fetch per city (combining current AQI, 24-hour trajectory, and 3-day outlook) and caches the payload for 10 minutes (`Cache-Control: public, max-age=600`). Error responses return `Cache-Control: no-store`.
- **SHA-256 LRU Response Cache (`server/cache.ts`):** Hashes `(persona, zone, aqi, inversionRisk, language)` with a 16-character SHA-256 digest and caches routine schedules up to 100 entries with oldest-key eviction.

## 2. Algorithmic & Bundle Efficiency

- **Dijkstra Lowest-Exposure Router (`src/lib/compute/dijkstraRouter.ts`):** Computes lowest-exposure urban corridors in deterministic polynomial time over the neighborhood graph.
- **Zero-Network Demo Guide Bot (`src/components/shared/GuideBot.tsx`):** Answers usage questions in `O(1)` / linear keyword lookup locally with zero external API calls.
- **Optimized Production Bundle (`vite.config.ts`):** Separates third-party dependencies into a cacheable `vendor` chunk (`index.html` `0.77 kB` gzip, CSS `6.31 kB` gzip, app JS `18.74 kB` gzip).
