import { useEffect, useRef, useState } from "react";
import { Maximize2, X } from "lucide-react";
import {
  MFG_ARCHITECTURE_STEPS,
  MFG_NEXT_STEPS,
  MFG_RELIABILITY_ENGINE,
  MFG_SCREENSHOT_SLOTS,
  MFG_TESTING_STATS,
  type MfgSnapshotItem,
} from "../data/portfolio";

export function ManufacturingBiExplorer() {
  const [activeStepId, setActiveStepId] =
    useState<(typeof MFG_ARCHITECTURE_STEPS)[number]["id"]>("sources");
  const [zoomed, setZoomed] = useState<MfgSnapshotItem | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!zoomed) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setZoomed(null);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [zoomed]);

  const activeStep =
    MFG_ARCHITECTURE_STEPS.find((s) => s.id === activeStepId) ?? MFG_ARCHITECTURE_STEPS[0];

  return (
    <div>
      {/* 1. Architecture (Clickable Diagram) */}
      <div className="demo-box">
        <div className="field-label">Architecture (Clickable Pipeline)</div>
        <h2 className="section-heading" style={{ fontSize: "1.6rem", marginBottom: "10px" }}>
          End-to-end system flow<span className="accent-dot">.</span>
        </h2>
        <p style={{ margin: "0 0 18px", fontSize: "0.9rem", color: "var(--ink-muted)" }}>
          Click any stage below to inspect its responsibility and reliability gate.
        </p>

        <div className="mfg-arch-flow" role="tablist" aria-label="Manufacturing BI architecture stages">
          {MFG_ARCHITECTURE_STEPS.map((step, idx) => (
            <div key={step.id} className="mfg-arch-node-wrap">
              <button
                type="button"
                role="tab"
                aria-selected={activeStepId === step.id}
                className={`mfg-arch-step ${activeStepId === step.id ? "mfg-arch-step--active" : ""}`}
                onClick={() => setActiveStepId(step.id)}
              >
                <span className="mono mfg-arch-index">{String(idx + 1).padStart(2, "0")}</span>
                <span>{step.label}</span>
              </button>
              {idx < MFG_ARCHITECTURE_STEPS.length - 1 && (
                <span className="mfg-arch-arrow" aria-hidden="true">→</span>
              )}
            </div>
          ))}
        </div>

        <div className="mfg-arch-detail" role="tabpanel">
          <div className="field-label" style={{ marginBottom: "4px" }}>
            Stage · {activeStep.label}
          </div>
          <h3 style={{ margin: "0 0 6px", fontFamily: "var(--font-display)", fontSize: "1.18rem" }}>
            {activeStep.title}
          </h3>
          <p className="field-text" style={{ marginBottom: "8px" }}>{activeStep.description}</p>
          <div className="mono" style={{ fontSize: "0.75rem", color: "var(--ink-muted)" }}>
            {activeStep.detail}
          </div>
        </div>
      </div>

      {/* 2. Data Reliability Engine */}
      <div className="demo-box">
        <div className="field-label">Separate Verification Engine</div>
        <h2 className="section-heading" style={{ fontSize: "1.6rem", marginBottom: "18px" }}>
          Data reliability engine<span className="accent-dot">.</span>
        </h2>

        <div className="mfg-engine-grid">
          {MFG_RELIABILITY_ENGINE.map((pillar, i) => (
            <div key={pillar.title} className="cs-block" style={{ padding: "20px" }}>
              <div className="mono" style={{ fontSize: "0.7rem", color: "var(--accent-text)", marginBottom: "6px" }}>
                0{i + 1}
              </div>
              <h3 style={{ margin: "0 0 6px", fontFamily: "var(--font-display)", fontSize: "1.02rem" }}>
                {pillar.title}
              </h3>
              <p className="field-text" style={{ fontSize: "0.88rem" }}>{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Testing Stats */}
      <div className="demo-box">
        <div className="field-label">Verified Synthetic Test Suite</div>
        <h2 className="section-heading" style={{ fontSize: "1.6rem", marginBottom: "18px" }}>
          Testing stats<span className="accent-dot">.</span>
        </h2>

        <div className="mfg-stats-grid">
          {MFG_TESTING_STATS.map((stat) => (
            <div key={stat.label} className="mfg-stat-card">
              <div className="stat-value">{stat.value}</div>
              <div className="stat-detail">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Key Decision */}
      <div className="demo-box" style={{ background: "var(--accent-soft)", borderColor: "var(--accent-border)" }}>
        <div className="field-label">Key Design Decision</div>
        <p
          style={{
            margin: 0,
            fontFamily: "var(--font-display)",
            fontSize: "clamp(1.25rem, 2.2vw, 1.65rem)",
            fontWeight: 700,
            letterSpacing: "-0.025em",
            lineHeight: 1.3,
            color: "var(--ink)",
          }}
        >
          Missing evidence is treated as a failed check, never as a pass<span className="accent-dot">.</span>
        </p>
      </div>

      {/* 5. Dashboard Snapshots */}
      <div className="demo-box">
        <div className="field-label">Dashboard Snapshots · Independent Synthetic Demo</div>
        <h2 className="section-heading" style={{ fontSize: "1.6rem", marginBottom: "8px" }}>
          AureoleBI Snapshots<span className="accent-dot">.</span>
        </h2>
        <p style={{ margin: "0 0 18px", fontSize: "0.9rem", color: "var(--ink-muted)" }}>
          Captured from the Track 1 synthetic demonstration (not actual Aureole business data).
          Click any snapshot to inspect at full size.
        </p>

        <div className="canva-grid-3" style={{ gap: "16px" }}>
          {MFG_SCREENSHOT_SLOTS.map((shot) => (
            <figure
              key={shot.id}
              style={{
                margin: 0,
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-md)",
                background: "var(--bg)",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <button
                type="button"
                onClick={(e) => {
                  triggerRef.current = e.currentTarget;
                  setZoomed(shot);
                }}
                style={{
                  position: "relative",
                  padding: 0,
                  border: 0,
                  background: "var(--bg-alt)",
                  cursor: "zoom-in",
                  display: "block",
                  width: "100%",
                  overflow: "hidden",
                }}
                aria-label={`Enlarge ${shot.title}`}
              >
                <img
                  src={shot.src}
                  alt={shot.alt}
                  loading="lazy"
                  style={{
                    width: "100%",
                    aspectRatio: "16 / 9",
                    objectFit: "cover",
                    objectPosition: "top left",
                    display: "block",
                  }}
                />
                <span
                  style={{
                    position: "absolute",
                    right: "8px",
                    bottom: "8px",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "4px",
                    padding: "4px 8px",
                    borderRadius: "4px",
                    background: "rgba(14, 21, 27, 0.85)",
                    color: "#FFFFFF",
                    fontSize: "0.68rem",
                    fontFamily: "var(--font-mono)",
                    border: "1px solid rgba(180, 240, 86, 0.45)",
                  }}
                  aria-hidden="true"
                >
                  <Maximize2 size={11} />
                  <span>Zoom</span>
                </span>
              </button>
              <figcaption style={{ padding: "12px 14px", display: "flex", flexDirection: "column", gap: "4px" }}>
                <strong style={{ fontFamily: "var(--font-display)", fontSize: "0.98rem", color: "var(--ink)" }}>
                  {shot.title}
                </strong>
                <span style={{ fontSize: "0.78rem", color: "var(--ink-secondary)", lineHeight: 1.5 }}>
                  {shot.caption}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {zoomed && (
        <div
          className="cmdk-backdrop no-print"
          role="dialog"
          aria-modal="true"
          aria-label={`${zoomed.title} full snapshot`}
          onClick={() => {
            setZoomed(null);
            triggerRef.current?.focus();
          }}
        >
          <div
            className="modal-card"
            style={{ maxWidth: "min(1100px, 96vw)", width: "100%" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header" style={{ marginBottom: "12px" }}>
              <div>
                <div className="field-label" style={{ marginBottom: "2px" }}>AureoleBI · Synthetic Demonstration</div>
                <h3 className="canva-card-title">{zoomed.title}</h3>
              </div>
              <button
                type="button"
                className="btn btn--sm btn--icon"
                aria-label="Close enlarged snapshot"
                onClick={() => {
                  setZoomed(null);
                  triggerRef.current?.focus();
                }}
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>
            <img
              src={zoomed.src}
              alt={zoomed.alt}
              style={{
                width: "100%",
                height: "auto",
                display: "block",
                borderRadius: "var(--radius-sm)",
                border: "1px solid var(--border)",
              }}
            />
            <p className="field-text" style={{ marginTop: "10px", fontSize: "0.84rem" }}>
              {zoomed.caption}
            </p>
          </div>
        </div>
      )}

      {/* 6. Next Steps */}
      <div className="demo-box">
        <div className="field-label">Roadmap</div>
        <h2 className="section-heading" style={{ fontSize: "1.6rem", marginBottom: "14px" }}>
          Next steps<span className="accent-dot">.</span>
        </h2>
        <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "8px", color: "var(--ink-secondary)", fontSize: "0.94rem" }}>
          {MFG_NEXT_STEPS.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
