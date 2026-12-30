import { useState } from "react";
import { Palette } from "lucide-react";
import { PORTFOLIO_THEMES, usePortfolioTheme } from "../../context/ThemeContext";

export function ThemeSwitcher() {
  const { theme, themeMeta, setTheme } = usePortfolioTheme();
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-40 no-print">
      <div
        className="flex items-center gap-1.5 rounded-full border p-1.5 backdrop-blur-md shadow-[0_12px_32px_rgba(0,0,0,0.35)] transition-colors"
        style={{
          backgroundColor: "var(--hud-bg)",
          borderColor: "var(--border-hairline)",
        }}
        role="group"
        aria-label="Color theme switcher"
      >
        {open && (
          <div className="flex items-center gap-1 pl-1.5 pr-1">
            {PORTFOLIO_THEMES.map((item) => {
              const active = item.id === theme;
              return (
                <button
                  key={item.id}
                  type="button"
                  title={`${item.label} theme`}
                  aria-label={`Switch to ${item.label} theme`}
                  aria-pressed={active}
                  onClick={() => setTheme(item.id)}
                  className="flex items-center gap-1.5 rounded-full px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-all cursor-pointer"
                  style={{
                    backgroundColor: active ? "var(--accent-tint)" : "transparent",
                    color: active ? "var(--ink)" : "var(--ink-muted)",
                    border: active
                      ? "1px solid var(--accent-border)"
                      : "1px solid transparent",
                  }}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full shrink-0"
                    style={{
                      backgroundColor: item.swatch,
                      border:
                        item.mode === "light"
                          ? "1px solid rgba(17,17,17,0.35)"
                          : "1px solid rgba(255,255,255,0.28)",
                    }}
                    aria-hidden="true"
                  />
                  <span className="hidden sm:inline">{item.label}</span>
                </button>
              );
            })}
          </div>
        )}

        <button
          type="button"
          onClick={() => setOpen((p) => !p)}
          aria-expanded={open}
          aria-label="Toggle theme palette"
          className="inline-flex h-8 items-center gap-2 rounded-full px-3 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer"
          style={{
            color: "var(--ink)",
            backgroundColor: open ? "var(--accent-tint)" : "transparent",
          }}
        >
          <span
            className="h-2.5 w-2.5 rounded-full shrink-0"
            style={{
              backgroundColor: themeMeta.swatch,
              border:
                themeMeta.mode === "light"
                  ? "1px solid rgba(17,17,17,0.35)"
                  : "1px solid rgba(255,255,255,0.35)",
            }}
            aria-hidden="true"
          />
          <span>{open ? "Close" : themeMeta.label}</span>
          <Palette size={12} style={{ color: "var(--accent-text)" }} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
