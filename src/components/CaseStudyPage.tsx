import { useEffect } from "react";
import { ArrowLeft, ArrowUpRight, FileText } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { getProjectBySlug, isSafeHttpOrMailtoUrl } from "../data/portfolio";
import { AmsExplorer } from "./AmsExplorer";
import { ManufacturingBiExplorer } from "./ManufacturingBiExplorer";
import { NotFoundPage } from "./NotFoundPage";
import { StatusBadge } from "./StatusBadge";

export function CaseStudyPage() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [slug]);

  if (!project) return <NotFoundPage />;

  const cs = project.caseStudy;
  const sections: Array<{ key: string; label: string; text: string; wide?: boolean }> = [
    { key: "problem", label: "01 · Problem Statement", text: cs.problem },
    { key: "objective", label: "02 · Objective", text: cs.objective ?? "Information pending verification." },
    { key: "contribution", label: "03 · My Contribution", text: cs.contribution ?? "Information pending verification." },
    { key: "data", label: "04 · Data & Evidence", text: cs.data },
    { key: "approach", label: "05 · Approach", text: cs.approach },
    { key: "architecture", label: "06 · Architecture", text: cs.architecture ?? "Information pending verification." },
    { key: "workflow", label: "07 · Workflow", text: cs.workflow ?? "Information pending verification." },
    { key: "result", label: "08 · Results", text: cs.result },
    { key: "challenges", label: "09 · Challenges", text: cs.challenges ?? "Information pending verification." },
    { key: "solutions", label: "10 · Solutions", text: cs.solutions ?? "Information pending verification." },
    { key: "limitations", label: "11 · Limitations", text: cs.limitations ?? "Information pending verification." },
    { key: "future", label: "12 · Future Improvements", text: cs.whatIWouldChange },
  ];

  return (
    <article className="case-study-shell">
      <div className="container">
        <Link to="/" className="editorial-link" style={{ marginBottom: "28px" }}>
          <ArrowLeft size={14} aria-hidden="true" />
          <span>Back to portfolio</span>
        </Link>

        <div style={{ marginTop: "20px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px", marginBottom: "10px" }}>
            <p className="eyebrow-row" style={{ margin: 0 }}>
              <span className="eyebrow-square" aria-hidden="true" />
              <span>
                {project.category} · {project.track} · {project.year}
              </span>
            </p>
            <StatusBadge status={project.verificationStatus} />
          </div>

          <h1 className="hero-name" style={{ fontSize: "clamp(2.2rem, 4.8vw, 3.8rem)", marginBottom: "14px" }}>
            {project.title}
            <span className="accent-dot">.</span>
          </h1>

          <p className="section-lede" style={{ maxWidth: "66ch", marginBottom: "22px" }}>
            {project.summary}
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", alignItems: "center" }}>
            <span className="card-metric" style={{ fontSize: "0.9rem" }}>
              {project.statusLabel ?? project.headlineMetric}
            </span>

            {isSafeHttpOrMailtoUrl(project.repoUrl) ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--sm btn--outline-dark"
              >
                <span>GitHub Repo</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ) : (
              <span className="mono" style={{ fontSize: "0.75rem", color: "var(--ink-muted)" }}>
                GitHub link: Pending verification
              </span>
            )}

            {isSafeHttpOrMailtoUrl(project.liveDemoUrl) ? (
              <a
                href={project.liveDemoUrl!}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--sm"
              >
                <span>Live Demo</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ) : (
              <span className="mono" style={{ fontSize: "0.75rem", color: "var(--ink-muted)" }}>
                Live demo: Not claimed live
              </span>
            )}

            {isSafeHttpOrMailtoUrl(project.docsUrl) && (
              <a
                href={project.docsUrl!}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--sm"
              >
                <FileText size={14} aria-hidden="true" />
                <span>Docs</span>
              </a>
            )}
          </div>
        </div>

        <div className="case-study-grid">
          {sections.map((sec) => (
            <section key={sec.key} className={`cs-block ${sec.wide ? "cs-block--wide" : ""}`}>
              <h2 className="field-label">{sec.label}</h2>
              <p className="field-text">{sec.text}</p>
            </section>
          ))}
        </div>

        {cs.features && cs.features.length > 0 && (
          <section className="cs-block" style={{ marginBottom: "24px" }}>
            <h2 className="field-label">Key Features</h2>
            <ul className="editorial-list">
              {cs.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </section>
        )}

        <div style={{ paddingTop: "16px", borderTop: "1px solid var(--border)" }}>
          <div className="field-label">Technology Stack</div>
          <p className="mono" style={{ margin: 0, fontSize: "0.82rem", color: "var(--ink-secondary)" }}>
            {project.stack.join(" · ")}
          </p>
        </div>

        {project.hasMfgExplorer && <ManufacturingBiExplorer />}
        {project.hasAmsExplorer && <AmsExplorer />}

        {!project.hasMfgExplorer && !project.hasAmsExplorer && project.slug === "customer-churn-retention" && (
          <div className="demo-box">
            <div className="field-label" style={{ marginBottom: "12px" }}>Dashboard Snapshot</div>
            <figure style={{ margin: 0 }}>
              <div
                style={{
                  borderRadius: "var(--radius-md)",
                  overflow: "hidden",
                  border: "1px solid var(--border)",
                  background: "#0B1117",
                }}
              >
                <img
                  src={`${import.meta.env.BASE_URL}assets/aistudio/Screenshot_2026-12-30_000158_eb46e922.png`}
                  alt="Customer Churn Analytics Streamlit dashboard featuring Single Prediction, Batch Prediction, and Analytics Dashboard"
                  style={{
                    width: "100%",
                    height: "auto",
                    display: "block",
                  }}
                />
              </div>
              <figcaption
                className="mono"
                style={{ marginTop: "10px", fontSize: "0.74rem", color: "var(--ink-muted)" }}
              >
                Customer Churn Analytics dashboard — Single Prediction, Batch Prediction (CSV upload), and Analytics Dashboard views.
              </figcaption>
            </figure>
          </div>
        )}

        {!project.hasMfgExplorer && !project.hasAmsExplorer && project.slug === "satquery-ai" && (
          <div className="demo-box">
            <div className="field-label" style={{ marginBottom: "12px" }}>Live Execution Snapshot</div>
            <figure style={{ margin: 0 }}>
              <div
                style={{
                  borderRadius: "var(--radius-md)",
                  overflow: "hidden",
                  border: "1px solid var(--border)",
                  background: "#0B1117",
                }}
              >
                <img
                  src={`${import.meta.env.BASE_URL}assets/aistudio/Screenshot_2026-12-24_102239_48c797b4.png`}
                  alt="SATQuery AI live execution view showing Leaflet Interactive Map and SAR_Deterministic_Characterizer evidence panel"
                  style={{
                    width: "100%",
                    height: "auto",
                    display: "block",
                  }}
                />
              </div>
              <figcaption
                className="mono"
                style={{ marginTop: "10px", fontSize: "0.74rem", color: "var(--ink-muted)" }}
              >
                SATQuery AI live execution — Interactive Map (Leaflet / OpenStreetMap) and deterministic SAR evidence panel (SAR_Deterministic_Characterizer).
              </figcaption>
            </figure>
          </div>
        )}

        {!project.hasMfgExplorer &&
          !project.hasAmsExplorer &&
          project.slug !== "customer-churn-retention" &&
          project.slug !== "satquery-ai" && (
          <div className="demo-box">
            <div className="field-label">Screenshots &amp; Visual Evidence</div>
            <div className="mfg-gallery-grid">
              <div className="mfg-screenshot-slot">
                <StatusBadge status="NEEDS VERIFICATION" />
                <strong style={{ fontFamily: "var(--font-display)", fontSize: "0.96rem", marginTop: "6px" }}>
                  Screenshots pending upload
                </strong>
                <span className="mono" style={{ fontSize: "0.72rem", color: "var(--ink-muted)" }}>
                  No mock images fabricated
                </span>
              </div>
              <div className="mfg-screenshot-slot">
                <StatusBadge status="NEEDS VERIFICATION" />
                <strong style={{ fontFamily: "var(--font-display)", fontSize: "0.96rem", marginTop: "6px" }}>
                  Documentation / Demo Link pending
                </strong>
                <span className="mono" style={{ fontSize: "0.72rem", color: "var(--ink-muted)" }}>
                  Attach verified repository artifacts
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
