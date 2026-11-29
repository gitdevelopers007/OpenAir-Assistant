# Accessibility (WCAG 2.1 AA) — OpenAir Assistant

**Author:** Sai Ganesh (`gitdevelopers007`)

## Inclusive Design Measures

- **Semantic Landmarks & Skip Navigation (`src/App.tsx`, `src/components/Navigation/Sidebar.tsx`):**
  - Provides a keyboard-focusable `Skip to main content` link targeting `#main-workspace`.
  - Uses semantic `<aside aria-label="Primary Sidebar">`, `<nav aria-label="Workspace Sections" role="tablist">`, `<main>`, and `<section aria-labelledby="...">` landmarks.
- **Screen Reader Twins (`src/components/shared/Sparkline.tsx`):**
  - Visual SVG sparklines carry `aria-hidden="true"` paired with an `.sr-only` text summary announcing minimum, maximum, and latest AQI values.
- **Keyboard & Dialog Semantics (`src/components/shared/GuideBot.tsx`):**
  - Interactive controls use native `<button>` and `<select>` elements with `focus-visible` emerald rings, `aria-selected` on active tabs, and `aria-expanded` + `role="dialog"` on the Demo Guide Bot.
- **Theme & Bilingual Support:**
  - High-contrast Light and Dark themes (`dark:` variants) and instant `EN` / `हिन्दी` language switching.
