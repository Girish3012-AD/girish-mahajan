import { useRef, useState, type FormEvent, type PointerEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown, ChevronUp } from "lucide-react";
import { ARCHIVE_PROJECTS, FEATURED_PROJECTS, SITE_PROFILE, SKILLS_MATRIX, SPOTLIGHT_PROJECT } from "../data/portfolio";

interface TerminalEntry {
  id: number;
  cmd: string;
  out: string;
}

const INITIAL_LINES: TerminalEntry[] = [
  {
    id: 0,
    cmd: "help",
    out: "Available commands: help · whoami · projects · skills · contact · resume · clear",
  },
];

function RetroTerminal({ onDownloadResume }: { onDownloadResume: () => void }) {
  const [history, setHistory] = useState<TerminalEntry[]>(INITIAL_LINES);
  const [input, setInput] = useState("");
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const dragRef = useRef({ active: false, startX: 0, startY: 0, baseX: 0, baseY: 0 });
  const bodyRef = useRef<HTMLDivElement>(null);

  const onBarPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (window.matchMedia("(max-width: 960px)").matches) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { active: true, startX: e.clientX, startY: e.clientY, baseX: offset.x, baseY: offset.y };
  };
  const onBarPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    setOffset({
      x: Math.max(-40, Math.min(40, dragRef.current.baseX + (e.clientX - dragRef.current.startX))),
      y: Math.max(-24, Math.min(24, dragRef.current.baseY + (e.clientY - dragRef.current.startY))),
    });
  };
  const onBarPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    try { e.currentTarget.releasePointerCapture(e.pointerId); } catch { /* ignore */ }
  };

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === "clear") {
      setHistory([]);
      setInput("");
      return;
    }
    let out = "";
    switch (cmd) {
      case "help":
        out = "Commands: whoami · projects · skills · contact · resume · clear";
        break;
      case "whoami":
        out = `${SITE_PROFILE.fullName} — ${SITE_PROFILE.degree}\n${SITE_PROFILE.institution} (${SITE_PROFILE.gradYears})`;
        break;
      case "projects": {
        const list = SPOTLIGHT_PROJECT ? [SPOTLIGHT_PROJECT, ...FEATURED_PROJECTS] : FEATURED_PROJECTS;
        out = list.map((p, i) => `${i + 1}. ${p.title} [${p.category}]`).join("\n");
        break;
      }
      case "skills":
        out = SKILLS_MATRIX.map((g) => `${g.group}: ${g.skills.map((s) => s.name).join(", ")}`).join("\n");
        break;
      case "contact":
        out = `Email: ${SITE_PROFILE.email}\nGitHub: ${SITE_PROFILE.githubUrl}`;
        break;
      case "resume":
        onDownloadResume();
        out = "Downloading Girish_Mahajan_Data_Analyst_Resume.pdf ...";
        break;
      default:
        out = `Unknown command "${cmd}". Type "help".`;
    }
    setHistory((prev) => [...prev, { id: Date.now() + prev.length, cmd, out }]);
    setInput("");
    requestAnimationFrame(() => {
      if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(input);
  };

  return (
    <div className="terminal-shell" style={{ transform: `translate(${offset.x}px, ${offset.y}px)` }} aria-label="Interactive portfolio terminal">
      <div className="terminal-bar" onPointerDown={onBarPointerDown} onPointerMove={onBarPointerMove} onPointerUp={onBarPointerUp} onPointerCancel={onBarPointerUp}>
        <div className="terminal-dots" aria-hidden="true">
          <span className="terminal-dot terminal-dot--accent" />
          <span className="terminal-dot" />
          <span className="terminal-dot" />
        </div>
        <span>girish@portfolio ~ %</span>
        <button type="button" onClick={() => setOffset({ x: 0, y: 0 })} style={{ background: "none", border: 0, color: "inherit", fontSize: "0.68rem", cursor: "pointer" }}>
          reset
        </button>
      </div>
      <div ref={bodyRef} className="terminal-body" aria-live="polite">
        {history.map((item) => (
          <div key={item.id}>
            <div className="terminal-line-cmd">$ {item.cmd}</div>
            <pre className="terminal-line-out">{item.out}</pre>
          </div>
        ))}
      </div>
      <form className="terminal-form" onSubmit={handleSubmit}>
        <label htmlFor="retro-terminal-input" className="terminal-prompt">$</label>
        <input id="retro-terminal-input" type="text" className="terminal-input" value={input} onChange={(e) => setInput(e.target.value)} placeholder='Type "help", "projects", "resume"...' autoComplete="off" spellCheck={false} />
      </form>
    </div>
  );
}

export function ContributionsSection({ onDownloadResume }: { onDownloadResume?: () => void }) {
  const [archiveOpen, setArchiveOpen] = useState(false);

  return (
    <section id="contributions" className="section-band" aria-label="Complete project archive and interactive terminal">
      <div className="container">
        <div className="canva-grid-2" style={{ alignItems: "start" }}>
          <div>
            <p className="canva-eyebrow">INTERACTIVE EXPLORER</p>
            <h3 className="canva-h2" style={{ fontSize: "clamp(1.6rem, 2.6vw, 2.2rem)", marginBottom: "14px" }}>
              PROJECT ARCHIVE &amp; TERMINAL<span className="accent-dot">.</span>
            </h3>
            <p className="canva-lead" style={{ marginBottom: "18px" }}>
              Inspect all {ARCHIVE_PROJECTS.length} remaining cataloged builds or query verified
              project metadata directly inside the terminal.
            </p>
            <div className="archive-wrap" style={{ marginTop: 0 }}>
              <button
                type="button"
                className="archive-toggle"
                aria-expanded={archiveOpen}
                aria-controls="contributions-archive"
                onClick={() => setArchiveOpen((prev) => !prev)}
              >
                <div>
                  <div className="mono" style={{ fontSize: "0.74rem", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase" }}>
                    Full archive ({ARCHIVE_PROJECTS.length} cataloged builds)
                  </div>
                  <div style={{ fontSize: "0.8rem", color: "var(--ink-muted)", marginTop: "2px" }}>
                    {ARCHIVE_PROJECTS.map((p) => p.shortTitle).join(" · ")}
                  </div>
                </div>
                {archiveOpen ? <ChevronUp size={18} aria-hidden="true" /> : <ChevronDown size={18} aria-hidden="true" />}
              </button>

              {archiveOpen && (
                <div id="contributions-archive">
                  {ARCHIVE_PROJECTS.map((project) => (
                    <div key={project.slug} className="archive-row">
                      <div style={{ minWidth: 0 }}>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "baseline" }}>
                          <strong style={{ fontFamily: "var(--font-display)", fontSize: "1rem", textTransform: "uppercase" }}>
                            {project.shortTitle}
                          </strong>
                          <span className="mono" style={{ fontSize: "0.68rem", color: "var(--accent-text)" }}>
                            {project.verificationStatus}
                          </span>
                        </div>
                        <p style={{ margin: "3px 0 0", fontSize: "0.82rem", color: "var(--ink-muted)" }}>
                          {project.summary}
                        </p>
                      </div>
                      <Link to={`/projects/${project.slug}`} className="btn btn--outline-lime btn--sm">
                        <span>Case study</span>
                        <ArrowRight size={12} aria-hidden="true" />
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <RetroTerminal onDownloadResume={onDownloadResume ?? (() => {})} />
        </div>
      </div>
    </section>
  );
}
