# Problem Statement Alignment — OpenAir Assistant

**Author:** Sai Ganesh (`gitdevelopers007`)

## Vertical: Urban Air Quality & Public Health Resilience

Urban residents face rapidly shifting particulate levels across morning thermal inversions, heavy traffic corridors, and indoor spaces, yet standard AQI numbers rarely translate into actionable daily decisions.

**OpenAir Assistant** bridges raw air-quality telemetry and everyday decision-making across six integrated workflows:

1. **01 Air Pulse:** Connects 48 Indian cities to live Open-Meteo `PM2.5`, `PM10`, and `NO₂` readings, translating AQI into household-specific safe outdoor minutes, 3-day outlooks, and respirator filter guidance.
2. **02 Daylight Planner:** Schedules outdoor errands and exercise around midday thermal dispersion windows rather than peak morning/evening smog.
3. **03 Clean Route Finder:** Replaces shortest-distance routing with lowest-exposure corridor routing (Dijkstra) and compares inhaled `PM2.5` dose across transit modes.
4. **04 Indoor Air Shield:** Sizes residential air purifiers (`CADR` at 4 `ACH`) and provides practical low-cost filtration guides.
5. **05 Neighborhood Action:** Turns individual transit and anti-idling choices into measurable weekly `CO₂` reductions and local advisories.
6. **06 City Benchmark:** Enables instant side-by-side air-quality comparison between any two Indian cities.
