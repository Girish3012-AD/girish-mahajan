import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type PortfolioThemeId = "crimson" | "lime" | "glacier" | "amber" | "paper";

export interface PortfolioThemeMeta {
  id: PortfolioThemeId;
  label: string;
  swatch: string;
  mode: "dark" | "light";
  accentHex: string;
  accentSoftHex: string;
}

export const PORTFOLIO_THEMES: readonly PortfolioThemeMeta[] = [
  { id: "crimson", label: "Crimson", swatch: "#e11d2e", mode: "dark", accentHex: "#e11d2e", accentSoftHex: "#ff4d5a" },
  { id: "lime", label: "Lime", swatch: "#a3e635", mode: "dark", accentHex: "#a3e635", accentSoftHex: "#bef264" },
  { id: "glacier", label: "Glacier", swatch: "#38bdf8", mode: "dark", accentHex: "#38bdf8", accentSoftHex: "#7dd3fc" },
  { id: "amber", label: "Amber", swatch: "#f59e0b", mode: "dark", accentHex: "#f59e0b", accentSoftHex: "#fbbf24" },
  { id: "paper", label: "Paper", swatch: "#f5f4f0", mode: "light", accentHex: "#b4141e", accentSoftHex: "#9b111b" },
] as const;

const STORAGE_KEY = "gm-portfolio-theme-v3";

function isValidTheme(value: unknown): value is PortfolioThemeId {
  return PORTFOLIO_THEMES.some((t) => t.id === value);
}

function getInitialTheme(): PortfolioThemeId {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isValidTheme(saved)) return saved;
  } catch {
    // Ignore storage errors
  }
  return "crimson";
}

interface ThemeContextValue {
  theme: PortfolioThemeId;
  themeMeta: PortfolioThemeMeta;
  setTheme: (next: PortfolioThemeId) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "crimson",
  themeMeta: PORTFOLIO_THEMES[0],
  setTheme: () => {},
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<PortfolioThemeId>(getInitialTheme);

  useEffect(() => {
    const meta = PORTFOLIO_THEMES.find((t) => t.id === theme) ?? PORTFOLIO_THEMES[0];
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = meta.mode;

    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute(
        "content",
        theme === "paper"
          ? "#f5f4f0"
          : theme === "lime"
            ? "#0c1218"
            : theme === "glacier"
              ? "#070e17"
              : theme === "amber"
                ? "#0c0907"
                : "#080808"
      );
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const themeMeta = PORTFOLIO_THEMES.find((t) => t.id === theme) ?? PORTFOLIO_THEMES[0];

  return (
    <ThemeContext.Provider value={{ theme, themeMeta, setTheme: setThemeState }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function usePortfolioTheme() {
  return useContext(ThemeContext);
}
