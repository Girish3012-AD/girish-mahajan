import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { Search } from "lucide-react";
import { PROJECTS, SITE_PROFILE } from "../data/portfolio";

interface CommandAction {
  id: string;
  label: string;
  group: string;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onNavigateSection: (id: string) => void;
  onOpenProject: (slug: string) => void;
  onCopyEmail: () => void;
  onDownloadResume: () => void;
  onToggleTheme: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onNavigateSection,
  onOpenProject,
  onCopyEmail,
  onDownloadResume,
  onToggleTheme,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions = useMemo<CommandAction[]>(() => {
    const base: CommandAction[] = [
      { id: "sec-top", label: "Jump to Home / Top", group: "Section", run: () => onNavigateSection("top") },
      { id: "sec-projects", label: "Jump to Featured Projects", group: "Section", run: () => onNavigateSection("projects") },
      { id: "sec-analytics", label: "Jump to Data Analytics & BI", group: "Section", run: () => onNavigateSection("analytics") },
      { id: "sec-skills", label: "Jump to Technical Skills", group: "Section", run: () => onNavigateSection("skills") },
      { id: "sec-experience", label: "Jump to Experience (i Labs)", group: "Section", run: () => onNavigateSection("experience") },
      { id: "sec-education", label: "Jump to Education", group: "Section", run: () => onNavigateSection("education") },
      { id: "sec-certifications", label: "Jump to Certifications & Hackathons", group: "Section", run: () => onNavigateSection("certifications") },
      { id: "sec-hackathons", label: "Jump to Hackathons & Coding Profiles", group: "Section", run: () => onNavigateSection("hackathons") },
      { id: "sec-contact", label: "Jump to Contact", group: "Section", run: () => onNavigateSection("contact") },
      { id: "act-email", label: `Copy email (${SITE_PROFILE.email})`, group: "Action", run: onCopyEmail },
      { id: "act-resume", label: "Download résumé (PDF)", group: "Action", run: onDownloadResume },
      { id: "act-github", label: `Open GitHub (${SITE_PROFILE.githubHandle})`, group: "Action", run: () => window.open(SITE_PROFILE.githubUrl, "_blank", "noopener,noreferrer") },
      { id: "act-theme", label: "Toggle Light / Dark Mode", group: "Action", run: onToggleTheme },
    ];
    for (const p of PROJECTS) {
      base.push({
        id: `proj-${p.slug}`,
        label: `Case Study: ${p.title}`,
        group: "Project",
        run: () => onOpenProject(p.slug),
      });
    }
    return base;
  }, [onNavigateSection, onOpenProject, onCopyEmail, onDownloadResume, onToggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActiveIndex(0);
    requestAnimationFrame(() => inputRef.current?.focus());
  }, [open]);

  if (!open) return null;

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % Math.max(filtered.length, 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + Math.max(filtered.length, 1)) % Math.max(filtered.length, 1));
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      filtered[activeIndex].run();
      onClose();
    }
  };

  return (
    <div
      className="cmdk-backdrop no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={onClose}
      onKeyDown={handleKeyDown}
    >
      <div className="cmdk-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="cmdk-input-row">
          <Search size={16} aria-hidden="true" style={{ color: "var(--ink-muted)" }} />
          <input
            ref={inputRef}
            type="text"
            className="cmdk-input"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Jump to section, open project, copy email, download résumé..."
            aria-label="Search commands"
          />
          <span className="kbd-hint">ESC</span>
        </div>

        <div className="cmdk-list" role="listbox">
          {filtered.length === 0 ? (
            <div style={{ padding: "20px", textAlign: "center", fontSize: "0.86rem", color: "var(--ink-muted)" }}>
              No matching commands found.
            </div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="option"
                aria-selected={idx === activeIndex}
                className={`cmdk-item ${idx === activeIndex ? "cmdk-item--active" : ""}`}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => {
                  item.run();
                  onClose();
                }}
              >
                <span>{item.label}</span>
                <span className="cmdk-item-group">{item.group}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
