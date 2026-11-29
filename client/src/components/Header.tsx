import type { ThemeMode } from "../hooks/useTheme";
import { SAMPLE_PRESETS, type SamplePreset } from "../lib";

interface HeaderProps {
  readonly theme: ThemeMode;
  readonly onToggleTheme: () => void;
  readonly onSelectSample: (preset: SamplePreset) => void;
}

/**
 * Left-hand sidebar navigation for OpenAir Assistant with branding,
 * theme switcher, and one-tap household presets.
 */
export function Header({ theme, onToggleTheme, onSelectSample }: HeaderProps) {
  return (
    <aside
      aria-label="Primary Sidebar"
      className="flex w-full shrink-0 flex-col justify-between border-b p-5 md:min-h-screen md:w-72 md:border-r md:border-b-0"
      style={{
        backgroundColor: "var(--surface)",
        borderColor: "var(--border)",
        color: "var(--text)",
      }}
    >
      <div>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white font-bold">
            OA
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight">OpenAir Assistant</h1>
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>
              Clean Air & Exposure Guide
            </p>
          </div>
        </div>

        <p className="mt-4 text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
          Choose your city and household profile to view outdoor safety windows, indoor filtration guidance, and hourly trends.
        </p>

        <div className="mt-6 space-y-2" aria-label="Sample households">
          <span className="block text-[11px] font-semibold tracking-wider uppercase" style={{ color: "var(--text-muted)" }}>
            Quick Household Presets
          </span>
          {SAMPLE_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => onSelectSample(preset)}
              className="block w-full rounded-xl border px-3.5 py-2 text-left text-xs font-medium transition-colors hover:opacity-90"
              style={{
                backgroundColor: "var(--bg)",
                borderColor: "var(--border)",
                color: "var(--text)",
              }}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 border-t pt-4" style={{ borderColor: "var(--border)" }}>
        <button
          type="button"
          onClick={onToggleTheme}
          className="w-full rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors"
          style={{
            backgroundColor: "var(--bg)",
            borderColor: "var(--border)",
            color: "var(--text)",
          }}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
          {theme === "dark" ? "☀ Light mode" : "☾ Dark mode"}
        </button>
      </div>
    </aside>
  );
}
