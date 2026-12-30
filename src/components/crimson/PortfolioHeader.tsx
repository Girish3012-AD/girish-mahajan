import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { PORTFOLIO_THEMES, usePortfolioTheme } from "../../context/ThemeContext";
import { MASTER_NAV_LINKS, MASTER_PROFILE } from "../../data/masterPortfolio";

interface PortfolioHeaderProps {
  activeId: string;
}

export function PortfolioHeader({ activeId }: PortfolioHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, setTheme } = usePortfolioTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const showSurface = scrolled || mobileOpen;

  return (
    <header
      className="fixed top-0 inset-x-0 z-40 transition-colors duration-200 no-print"
      style={{
        backgroundColor: showSurface ? "var(--bg-header)" : "transparent",
        backdropFilter: showSurface ? "blur(12px)" : "none",
        WebkitBackdropFilter: showSurface ? "blur(12px)" : "none",
        borderBottom: showSurface ? "1px solid var(--border-hairline)" : "1px solid transparent",
      }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("home");
          }}
          className="font-display text-xl font-extrabold uppercase tracking-[0.16em] whitespace-nowrap shrink-0"
          style={{ color: "var(--ink)" }}
        >
          {MASTER_PROFILE.name.split(" ")[0]}
          <span style={{ color: "var(--accent)" }}>.</span>
        </a>

        {/* Clean Single-Line Navigation */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-7" aria-label="Primary Navigation">
          {MASTER_NAV_LINKS.map((link) => {
            const active = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                className="relative whitespace-nowrap shrink-0 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors"
                style={{ color: active ? "var(--ink)" : "var(--ink-muted)" }}
              >
                {link.label}
                {active && (
                  <span
                    className="absolute -bottom-1.5 inset-x-0 h-[1.5px]"
                    style={{ backgroundColor: "var(--accent)" }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg"
          style={{
            border: "1px solid var(--border-hairline)",
            backgroundColor: "var(--glass-bg)",
            color: "var(--ink)",
          }}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((p) => !p)}
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <nav
          className="md:hidden px-5 py-4 backdrop-blur-md"
          style={{
            borderTop: "1px solid var(--border-hairline)",
            backgroundColor: "var(--bg-surface)",
          }}
          aria-label="Mobile Navigation"
        >
          <div className="flex flex-col gap-1">
            {MASTER_NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                className="py-2.5 font-mono text-xs uppercase tracking-[0.2em] last:border-b-0"
                style={{
                  borderBottom: "1px solid var(--border-subtle)",
                  color: activeId === link.id ? "var(--accent-text)" : "var(--ink-secondary)",
                }}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div
            className="mt-4 pt-3 flex items-center justify-between gap-2"
            style={{ borderTop: "1px solid var(--border-subtle)" }}
          >
            <span
              className="font-mono text-[10px] uppercase tracking-[0.2em]"
              style={{ color: "var(--ink-muted)" }}
            >
              Theme
            </span>
            <div className="flex items-center gap-2">
              {PORTFOLIO_THEMES.map((t) => {
                const selected = t.id === theme;
                return (
                  <button
                    key={t.id}
                    type="button"
                    aria-label={`Switch to ${t.label} theme`}
                    aria-pressed={selected}
                    onClick={() => setTheme(t.id)}
                    className="h-6 w-6 rounded-full flex items-center justify-center"
                    style={{
                      border: selected ? "2px solid var(--accent)" : "1px solid var(--border-strong)",
                    }}
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full"
                      style={{
                        backgroundColor: t.swatch,
                        border: t.mode === "light" ? "1px solid rgba(0,0,0,0.22)" : "none",
                      }}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
