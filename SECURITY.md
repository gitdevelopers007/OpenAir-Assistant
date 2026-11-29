# Security Architecture — OpenAir Assistant

**Author:** Sai Ganesh (`gitdevelopers007`)

## 1. HTTP & Transport Hardening (`server/middleware.ts`)

- **Helmet CSP & Headers:** Strict Content Security Policy (`default-src 'self'`, `script-src 'self'`, `object-src 'none'`), `X-Content-Type-Options: nosniff`, and `Referrer-Policy: strict-origin-when-cross-origin`.
- **Dynamic CORS Allowlist:** Restricts cross-origin requests to explicit local/preview origins with `credentials: false` and `GET`/`POST` methods only.
- **Payload & Rate Limiting:** JSON body size capped at `15kb`; AI endpoints (`/api/routine-insights`, `/api/emergency-advisory`) protected by `express-rate-limit` (`30` requests per minute per IP).

## 2. SSRF Prevention & Boundary Validation

- **Authoritative City Table (`server/cities.ts`):** All 48 Indian city coordinates (`lat`, `lon`) are frozen server-side. Client requests only pass a city name, eliminating Server-Side Request Forgery (SSRF).
- **Strict Input Validators (`server/validators.ts` & `src/services/apiService.ts`):** Server-side type guards and finite-number bounds checks validate `persona` and `zone` payloads; client-side `zod` schemas validate `/api/aqi` responses before rendering.

## 3. CWE-209 Safe Error Handling & Zero Client Secrets

- **Safe Error Handler:** `safeErrorHandler` logs internal errors server-side and returns generic HTTP `500` JSON (`{ error: 'Internal Server Error' }`) without leaking stack traces or file paths.
- **Secret Isolation:** `GEMINI_API_KEY` is read exclusively on the server (`server/aiService.ts`) and never bundled into the client. Live Open-Meteo readings require no API key.
