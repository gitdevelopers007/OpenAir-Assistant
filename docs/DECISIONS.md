# Architecture Decision Records — OpenAir Assistant

## ADR-001: Server-Side Authoritative 48-City Coordinate Registry
- **Context:** Fetching air quality by client-supplied latitude/longitude creates an SSRF surface.
- **Decision:** Store frozen coordinates for all 48 Indian cities in `server/cities.ts` and accept only canonical city names via `GET /api/aqi?city=...`.

## ADR-002: Dual-Layer Caching (Open-Meteo + SHA-256 LRU)
- **Context:** Repeated city and routine requests waste upstream bandwidth and increase latency.
- **Decision:** Cache Open-Meteo payloads per city for 10 minutes (`Cache-Control: public, max-age=600`, `no-store` on errors) and cache AI/heuristic routines in a 100-entry SHA-256 LRU map (`server/cache.ts`).

## ADR-003: Typed Domain Errors & CWE-209 Sanitization
- **Context:** Raw exceptions can leak filesystem paths or stack traces to clients.
- **Decision:** Route domain errors through `server/errors.ts` (`OpenAirError`, `UnknownCityError`, `UpstreamUnreachableError`, `toPublicError`) and `safeErrorHandler` in `server/middleware.ts`.

## ADR-004: Zero-Network Pre-Built Demo Guide Bot
- **Context:** Users need quick in-app guidance on how to use each section without incurring LLM latency or API costs.
- **Decision:** Implement `GuideBot.tsx` as a deterministic, bilingual (`EN`/`हिन्दी`) FAQ matcher running in `O(1)`/linear local lookup.
