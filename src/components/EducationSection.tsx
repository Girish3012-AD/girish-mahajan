import { EDUCATION_COURSEWORK, SITE_PROFILE } from "../data/portfolio";
import { GraduationCapSvg } from "./CanvaArtwork";

const YEARS = [
  { year: "2024", label: "ADMISSION", active: true, edge: true },
  { year: "2025", label: "", active: false, edge: false },
  { year: "2026", label: "", active: false, edge: false },
  { year: "2027", label: "", active: false, edge: false },
  { year: "2028", label: "EXPECTED GRADUATION", active: false, edge: true },
];

export function EducationSection() {
  return (
    <section id="education" className="section-band" aria-label="Education">
      <div className="container">
        <div className="section-header" style={{ marginBottom: "28px" }}>
          <div>
            <p className="canva-eyebrow">05 / EDUCATION</p>
            <h2 className="canva-h1" style={{ fontSize: "clamp(2.5rem, 4.8vw, 4rem)", marginBottom: 0 }}>
              EDUCATION
            </h2>
          </div>
          <p className="section-lede">
            Building a strong foundation in computer science, data science, and emerging
            technologies.
          </p>
        </div>

        <article className="canva-edu-card">
          <div className="canva-edu-top">
            <div style={{ display: "flex", alignItems: "center", gap: "20px", maxWidth: "620px" }}>
              <span className="canva-badge-circle canva-badge-circle--lg">RC</span>
              <div>
                <div className="field-label" style={{ marginBottom: "6px" }}>
                  BACHELOR OF TECHNOLOGY (B.TECH)
                </div>
                <h3 className="canva-h2" style={{ fontSize: "clamp(1.65rem, 2.9vw, 2.55rem)" }}>
                  R. C. PATEL INSTITUTE
                  <br />
                  OF TECHNOLOGY
                </h3>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <GraduationCapSvg />
              <div className="canva-edu-pill-stack">
                <span className="canva-edu-solid-tag">Computer Science</span>
                <span className="canva-edu-solid-tag">Data Science</span>
              </div>
            </div>
          </div>

          <div className="canva-edu-meta-grid">
            <div>
              <div className="mono" style={{ fontSize: "0.64rem", color: "var(--ink-muted)", letterSpacing: "0.1em", marginBottom: "6px" }}>
                SPECIALIZATION
              </div>
              <div style={{ fontWeight: 700, fontSize: "0.98rem", color: "var(--ink)" }}>
                Computer Science and Engineering (Data Science)
              </div>
            </div>
            <div>
              <div className="mono" style={{ fontSize: "0.64rem", color: "var(--ink-muted)", letterSpacing: "0.1em", marginBottom: "6px" }}>
                UNIVERSITY
              </div>
              <div style={{ fontWeight: 700, fontSize: "0.98rem", color: "var(--ink)" }}>
                Dr. Babasaheb Ambedkar Technological University (DBATU)
              </div>
            </div>
            <div>
              <div className="mono" style={{ fontSize: "0.64rem", color: "var(--ink-muted)", letterSpacing: "0.1em", marginBottom: "6px" }}>
                LOCATION
              </div>
              <div style={{ fontWeight: 700, fontSize: "0.98rem", color: "var(--ink)" }}>
                {SITE_PROFILE.location}
              </div>
            </div>
          </div>

          <div>
            <div className="mono" style={{ fontSize: "0.64rem", color: "var(--ink-muted)", letterSpacing: "0.1em", marginBottom: "10px" }}>
              ACADEMIC TIMELINE
            </div>
            <div className="canva-edu-timeline">
              {YEARS.map((item) => (
                <div key={item.year} className={`canva-edu-year ${item.edge ? "canva-edu-year--edge" : ""}`}>
                  <span className={`canva-edu-year-dot ${item.active ? "canva-edu-year-dot--active" : ""}`} aria-hidden="true" />
                  <span className="canva-edu-year-num">{item.year}</span>
                  {item.label && <span className="canva-edu-year-cap">{item.label}</span>}
                </div>
              ))}
            </div>
          </div>

          <div style={{ borderTop: "1px solid var(--border)", marginTop: "26px", paddingTop: "18px" }}>
            <div className="mono" style={{ fontSize: "0.74rem", color: "var(--ink-muted)" }}>
              <strong style={{ color: "var(--accent-text)" }}>RELEVANT COURSEWORK:</strong>{" "}
              {EDUCATION_COURSEWORK.join(" · ")}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
