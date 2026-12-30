import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { ILABS_PRIVACY_NOTE, ILABS_PROJECTS, ILABS_SUMMARY } from "../data/portfolio";

export function JourneySection() {
  return (
    <section id="experience" className="section-band section-band--alt" aria-label="Experience">
      <div className="container">
        <div className="section-header" style={{ marginBottom: "24px" }}>
          <div>
            <p className="canva-eyebrow">04 / EXPERIENCE</p>
            <h2 className="canva-h1" style={{ fontSize: "clamp(2.3rem, 4.4vw, 3.6rem)", marginBottom: 0 }}>
              EXPERIENCE<span className="accent-dot">.</span>
            </h2>
          </div>
          <p className="section-lede">
            Entrepreneurial building experience focused on practical web platforms and software workflows.
          </p>
        </div>

        <article className="canva-card canva-card--wide">
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-start", gap: "12px", marginBottom: "14px" }}>
            <div>
              <div className="field-label" style={{ color: "var(--ink-muted)", marginBottom: "4px" }}>
                2024 – PRESENT · ENTREPRENEURIAL INITIATIVE
              </div>
              <h3 className="canva-h2" style={{ fontSize: "clamp(1.6rem, 2.8vw, 2.2rem)", marginBottom: "4px" }}>
                I LABS
              </h3>
              <div style={{ fontWeight: 700, fontSize: "0.94rem", color: "var(--accent-text)" }}>
                Co-Founder &amp; Builder
              </div>
            </div>
            <Link to="/projects/i-labs-initiatives" className="btn btn--outline-lime btn--sm">
              <span>View Case Study</span>
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>

          <blockquote
            style={{
              margin: "0 0 16px",
              padding: "12px 16px",
              borderLeft: "2px solid var(--accent)",
              background: "var(--bg)",
              borderRadius: "0 var(--radius-sm) var(--radius-sm) 0",
              fontSize: "0.9rem",
              color: "var(--ink-secondary)",
              lineHeight: 1.6,
            }}
          >
            {ILABS_SUMMARY}
          </blockquote>

          <div className="canva-chip-wrap" style={{ marginTop: 0, marginBottom: "12px" }}>
            {ILABS_PROJECTS.map((item) => (
              <span key={item.id} className="canva-tag" title={item.category}>
                {item.title}
              </span>
            ))}
          </div>

          <p style={{ margin: 0, fontSize: "0.78rem", color: "var(--ink-muted)", fontStyle: "italic" }}>
            {ILABS_PRIVACY_NOTE}
          </p>
        </article>
      </div>
    </section>
  );
}
