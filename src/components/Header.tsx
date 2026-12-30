import { useEffect, useRef, useState } from "react";
import { Command, FileDown, Menu, Moon, Sun, X } from "lucide-react";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "analytics", label: "Analytics" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

interface HeaderProps {
  activeSection: string;
  onNavigate: (id: string) => void;
  onDownloadResume: () => void;
  onPreviewResume: () => void;
  onOpenPalette: () => void;
  theme: "light" | "dark";
  onToggleTheme: () => void;
  progress: number;
}

export function Header({
  activeSection,
  onNavigate,
  onDownloadResume,
  onPreviewResume,
  onOpenPalette,
  theme,
  onToggleTheme,
  progress,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const handleJump = (id: string) => {
    setMenuOpen(false);
    onNavigate(id === "home" ? "top" : id);
  };

  return (
    <header className="site-header no-print">
      <div className="container header-inner">
        <a
          href="#/"
          className="brand-lockup"
          onClick={(e) => {
            e.preventDefault();
            handleJump("home");
          }}
        >
          GM<span className="accent-dot">.</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-link ${activeSection === item.id ? "nav-link--active" : ""}`}
              onClick={() => handleJump(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="btn btn--sm btn--icon header-desktop-only"
            onClick={onOpenPalette}
            aria-label="Open command palette (Ctrl or Cmd + K)"
            title="Command palette (Ctrl/Cmd + K)"
          >
            <Command size={14} aria-hidden="true" />
          </button>

          <button
            type="button"
            className="btn btn--sm btn--icon"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === "dark" ? "Light mode" : "Dark mode"}
          >
            {theme === "dark" ? <Sun size={14} aria-hidden="true" /> : <Moon size={14} aria-hidden="true" />}
          </button>

          <button
            ref={toggleBtnRef}
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div className="reading-progress-track" aria-hidden="true">
        <div
          className="reading-progress-bar"
          style={{ transform: `scaleX(${Math.max(0, Math.min(1, progress))})` }}
        />
      </div>

      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="mobile-drawer-list">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="mobile-drawer-link"
                onClick={() => handleJump(item.id)}
              >
                <span>{item.label}</span>
                <span className="mono canva-lime" style={{ fontSize: "0.78rem" }}>↓</span>
              </button>
            ))}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <button type="button" className="btn btn--outline-lime" onClick={() => { setMenuOpen(false); onPreviewResume(); }}>
              <span>Preview résumé</span>
            </button>
            <button type="button" className="btn btn--lime" onClick={() => { setMenuOpen(false); onDownloadResume(); }}>
              <FileDown size={14} aria-hidden="true" />
              <span>Download Resume</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
