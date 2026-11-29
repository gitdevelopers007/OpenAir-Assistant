import { useMemo, useState } from "react";
import { CITIES } from "../lib";

interface CityPickerProps {
  readonly selectedCity: string | null;
  readonly onSelectCity: (city: string) => void;
  readonly missingError: string | null;
  readonly flashActive: boolean;
}

const FEATURED_METROS = ["Delhi", "Mumbai", "Bengaluru", "Chennai", "Hyderabad", "Kolkata"] as const;

/**
 * State-filtered dropdown and quick metro selector across 48 Indian cities.
 */
export function CityPicker({
  selectedCity,
  onSelectCity,
  missingError,
  flashActive,
}: CityPickerProps) {
  const [selectedState, setSelectedState] = useState<string>("ALL");

  const states = useMemo(
    () => Array.from(new Set(CITIES.map((c) => c.state))).sort((a, b) => a.localeCompare(b)),
    [],
  );

  const visibleCities = useMemo(
    () => (selectedState === "ALL" ? CITIES : CITIES.filter((c) => c.state === selectedState)),
    [selectedState],
  );

  return (
    <div
      className={`rounded-2xl border p-5 ${flashActive ? "step-flash" : ""}`}
      style={{ backgroundColor: "var(--surface)", borderColor: "var(--border)" }}
    >
      <p className="text-base font-bold">Choose Your City</p>
      <p className="mt-1 text-xs" style={{ color: "var(--text-muted)" }}>
        Filter by state or pick a city directly from {CITIES.length} supported locations.
      </p>

      <div className="mt-4 space-y-3">
        <div>
          <label
            htmlFor="state-filter-select"
            className="block text-xs font-medium"
            style={{ color: "var(--text-muted)" }}
          >
            Region / State
          </label>
          <select
            id="state-filter-select"
            value={selectedState}
            onChange={(event) => setSelectedState(event.target.value)}
            className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
            style={{
              backgroundColor: "var(--input-bg)",
              borderColor: "var(--border)",
              color: "var(--text)",
            }}
          >
            <option value="ALL">All States &amp; UTs ({CITIES.length} cities)</option>
            {states.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="city-dropdown-select"
            className="block text-xs font-medium"
            style={{ color: "var(--text-muted)" }}
          >
            City
          </label>
          <select
            id="city-dropdown-select"
            value={selectedCity ?? ""}
            onChange={(event) => {
              if (event.target.value) {
                onSelectCity(event.target.value);
              }
            }}
            aria-describedby={missingError != null ? "city-missing-error" : undefined}
            className="mt-1 w-full rounded-lg border px-3 py-2.5 text-sm font-medium"
            style={{
              backgroundColor: "var(--input-bg)",
              borderColor: missingError != null ? "var(--band-unhealthy-text)" : "var(--border)",
              color: "var(--text)",
            }}
          >
            <option value="">— Select a city —</option>
            {visibleCities.map((city) => (
              <option key={city.name} value={city.name}>
                {city.name} ({city.state})
              </option>
            ))}
          </select>
        </div>
      </div>

      {missingError != null && (
        <p
          id="city-missing-error"
          role="alert"
          className="mt-2 text-xs font-semibold"
          style={{ color: "var(--band-unhealthy-text)" }}
        >
          {missingError}
        </p>
      )}

      <div className="mt-4">
        <span className="block text-[11px] font-semibold tracking-wider uppercase" style={{ color: "var(--text-muted)" }}>
          Quick Metro Picks
        </span>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {FEATURED_METROS.map((metro) => {
            const isSelected = selectedCity === metro;
            return (
              <button
                key={metro}
                type="button"
                onClick={() => {
                  setSelectedState("ALL");
                  onSelectCity(metro);
                }}
                aria-pressed={isSelected}
                className="rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors"
                style={{
                  backgroundColor: isSelected ? "var(--accent-strong)" : "var(--surface-raised)",
                  borderColor: isSelected ? "var(--accent)" : "var(--border)",
                  color: isSelected ? "#ffffff" : "var(--text)",
                }}
              >
                {metro}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
