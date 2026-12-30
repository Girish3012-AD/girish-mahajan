import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, ChevronDown, ChevronUp, Lock } from "lucide-react";
import {
  ILABS_PROJECTS,
  MFG_SCREENSHOT_SLOTS,
  PROJECTS,
  isSafeHttpOrMailtoUrl,
} from "../data/portfolio";
import { ProjectCardVisual } from "./CanvaArtwork";

type FilterOption =
  | "ALL"
  | "DATA ANALYTICS"
  | "AI & ML"
  | "WEB & SOFTWARE";

const FILTER_OPTIONS: FilterOption[] = [
  "ALL",
  "DATA ANALYTICS",
  "AI & ML",
  "WEB & SOFTWARE",
];

interface TopProjectMeta {
  slug: string;
  variant: string;
  kicker: string;
  title: string;
  summary: string;
  metric: string;
  tags: string[];
  filters: FilterOption[];
}

const TOP_THREE: TopProjectMeta[] = [
  {
    slug: "aureolebi",
    variant: "aureolebi-spotlight",
    kicker: "MANUFACTURING ANALYTICS · BUSINESS INTELLIGENCE",
    title: "AureoleBI",
    summary:
      "3-layer manufacturing BI and data-reliability platform turning 29 synthetic CSV datasets (14,861 rows) into 12 audited KPIs with 221 Python tests passed.",
    metric: "14,861 synthetic rows · 221 tests",
    tags: ["Python", "PostgreSQL", "SQL", "ETL"],
    filters: ["DATA ANALYTICS", "WEB & SOFTWARE"],
  },
  {
    slug: "customer-churn-retention",
    variant: "customer-churn-retention",
    kicker: "CUSTOMER ANALYTICS · MACHINE LEARNING",
    title: "Customer Churn Prediction",
    summary:
      "End-to-end churn & retention pipeline engineering features across 5,000+ customers, benchmarking XGBoost (0.86 ROC-AUC, 81% accuracy) with SHAP and K-Means.",
    metric: "0.86 ROC-AUC · 81% accuracy",
    tags: ["Python", "SQL", "XGBoost", "SHAP", "Streamlit"],
    filters: ["DATA ANALYTICS", "AI & ML"],
  },
  {
    slug: "satquery-ai",
    variant: "satquery-ai",
    kicker: "GEOSPATIAL AI · ISRO PS26167",
    title: "SATQuery AI",
    summary:
      "Multimodal Sentinel-1/2 remote-sensing assistant computing NDWI/NDBI indices with deterministic spatial verification across 439 passing automated tests.",
    metric: "439 GIS tests · SIH Rounds 1 & 2",
    tags: ["Python", "PyTorch", "Rasterio", "FastAPI", "React"],
    filters: ["AI & ML", "DATA ANALYTICS"],
  },
];

const OTHER_BUILD_SLUGS = [
  "resumeforge",
  "shirpur-com-local-market",
  "graphguard-ai",
  "mock-interviewer",
  "academic-management-system",
  "digital-complaint-box",
] as const;

const OTHER_BUILD_META: Record<
  (typeof OTHER_BUILD_SLUGS)[number],
  { variant: string; kicker: string; filters: FilterOption[] }
> = {
  resumeforge: {
    variant: "resumeforge",
    kicker: "PRIVATE ATS GENERATOR · RENDER + FASTAPI",
    filters: ["WEB & SOFTWARE"],
  },
  "shirpur-com-local-market": {
    variant: "pending",
    kicker: "TOWN OS · FOR ALL SHIRPUR RESIDENTS",
    filters: ["WEB & SOFTWARE"],
  },
  "graphguard-ai": {
    variant: "pending",
    kicker: "SEMESTER PROJECT · ST-GNN FRAUD & AML",
    filters: ["AI & ML", "DATA ANALYTICS"],
  },
  "mock-interviewer": {
    variant: "mock-interviewer",
    kicker: "AI APPLICATION · GEMINI XPRIZE",
    filters: ["AI & ML", "WEB & SOFTWARE"],
  },
  "academic-management-system": {
    variant: "academic-management-system",
    kicker: "FULL-STACK ANALYTICS · ROLE-BASED PORTAL",
    filters: ["WEB & SOFTWARE", "DATA ANALYTICS"],
  },
  "digital-complaint-box": {
    variant: "digital-complaint-box",
    kicker: "WEB APPLICATION · SQL REPORTING",
    filters: ["WEB & SOFTWARE"],
  },
};

function hasPublicRepoUrl(url: string | undefined): url is string {
  if (!url) return false;
  if (url.trim().startsWith("[TODO]")) return false;
  if (url.includes("github.com/ilabs4u/")) return false;
  return isSafeHttpOrMailtoUrl(url);
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<FilterOption>("ALL");
  const [moreOpen, setMoreOpen] = useState(false);

  const visibleTop =
    filter === "ALL"
      ? TOP_THREE
      : TOP_THREE.filter((p) => p.filters.includes(filter));

  const otherBuilds = OTHER_BUILD_SLUGS.map((slug) => {
    const data = PROJECTS.find((p) => p.slug === slug);
    return data ? { data, meta: OTHER_BUILD_META[slug] } : null;
  }).filter(
    (entry): entry is NonNullable<typeof entry> =>
      entry !== null && (filter === "ALL" || entry.meta.filters.includes(filter))
  );

  const [spotlight, ...restTop] = visibleTop;

  return (
    <section id="projects" className="section-band" aria-label="Featured Projects">
      <div className="container">
        <div className="section-header" style={{ marginBottom: "24px" }}>
          <div>
            <p className="canva-eyebrow">01 / FEATURED PROJECTS</p>
            <h2 className="canva-h1" style={{ fontSize: "clamp(2.3rem, 4.4vw, 3.6rem)", marginBottom: 0 }}>
              TOP BUILDS<span className="accent-dot">.</span>
            </h2>
          </div>
          <p className="section-lede">
            Three flagship analytics and AI projects up front, with every additional build linked
            once below—zero duplicate summaries.
          </p>
        </div>

        {/* Category Filter */}
        <div className="canva-filter-bar" role="group" aria-label="Filter projects">
          {FILTER_OPTIONS.map((opt) => (
            <button
              key={opt}
              type="button"
              aria-pressed={filter === opt}
              className={`canva-filter-btn ${filter === opt ? "canva-filter-btn--active" : ""}`}
              onClick={() => setFilter(opt)}
            >
              {opt}
            </button>
          ))}
        </div>

        {/* Top Spotlight Card */}
        {spotlight && (() => {
          const record = PROJECTS.find((p) => p.slug === spotlight.slug);
          const showPublicGithub = hasPublicRepoUrl(record?.repoUrl);
          return (
            <article id="featured-project" className="canva-card canva-card--wide" style={{ marginBottom: "20px" }}>
              <div className="canva-spotlight-grid">
                {spotlight.slug === "aureolebi" && MFG_SCREENSHOT_SLOTS[0] ? (
                  <Link
                    to={`/projects/${spotlight.slug}`}
                    style={{
                      display: "block",
                      borderRadius: "var(--radius-md)",
                      overflow: "hidden",
                      border: "1px solid var(--border)",
                      background: "var(--bg-alt)",
                    }}
                    aria-label="Open AureoleBI case study and all 3 snapshots"
                  >
                    <img
                      src={MFG_SCREENSHOT_SLOTS[0].src}
                      alt={MFG_SCREENSHOT_SLOTS[0].alt}
                      style={{
                        width: "100%",
                        aspectRatio: "16 / 9",
                        objectFit: "cover",
                        objectPosition: "top left",
                        display: "block",
                      }}
                    />
                  </Link>
                ) : (
                  <ProjectCardVisual variant={spotlight.variant} />
                )}
                <div>
                  <div className="mono canva-lime" style={{ fontSize: "0.7rem", fontWeight: 700, marginBottom: "4px" }}>
                    {spotlight.metric}
                  </div>
                  <div className="field-label" style={{ color: "var(--ink-muted)", marginBottom: "6px" }}>
                    {spotlight.kicker}
                  </div>
                  <h3 className="canva-h2" style={{ fontSize: "clamp(1.85rem, 3vw, 2.5rem)", marginBottom: "10px" }}>
                    {spotlight.title}
                  </h3>
                  <p style={{ margin: "0 0 14px", fontSize: "0.94rem", color: "var(--ink-secondary)", lineHeight: 1.6 }}>
                    {spotlight.summary}
                  </p>
                  <div className="canva-chip-wrap" style={{ marginTop: 0, marginBottom: "18px" }}>
                    {spotlight.tags.map((t) => (
                      <span key={t} className="canva-tag">{t}</span>
                    ))}
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                    <Link to={`/projects/${spotlight.slug}`} className="btn btn--lime btn--sm">
                      <span>View Case Study</span>
                      <ArrowRight size={13} aria-hidden="true" />
                    </Link>
                    {showPublicGithub && (
                      <a href={record!.repoUrl} target="_blank" rel="noopener noreferrer" className="btn btn--outline-lime btn--sm">
                        <span>GitHub</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })()}

        {/* Remaining Top 2 Cards */}
        {restTop.length > 0 && (
          <div className="canva-grid-2" style={{ marginBottom: "28px" }}>
            {restTop.map((proj) => {
              const record = PROJECTS.find((p) => p.slug === proj.slug);
              const showPublicGithub = hasPublicRepoUrl(record?.repoUrl);
              return (
                <article key={proj.slug} className="canva-card" style={{ display: "flex", flexDirection: "column" }}>
                  {proj.slug === "customer-churn-retention" ? (
                    <Link
                      to={`/projects/${proj.slug}`}
                      aria-label="Open Customer Churn Prediction case study"
                      style={{
                        display: "block",
                        borderRadius: "var(--radius-sm)",
                        overflow: "hidden",
                        border: "1px solid var(--border)",
                        background: "#0B1117",
                        marginBottom: "14px",
                      }}
                    >
                      <img
                        src={`${import.meta.env.BASE_URL}assets/aistudio/Screenshot_2026-12-30_000158_eb46e922.png`}
                        alt="Customer Churn Analytics dashboard showing Single Prediction, Batch Prediction, and Analytics Dashboard"
                        loading="lazy"
                        style={{
                          width: "100%",
                          aspectRatio: "16 / 10",
                          objectFit: "cover",
                          objectPosition: "top center",
                          display: "block",
                        }}
                      />
                    </Link>
                  ) : proj.slug === "satquery-ai" ? (
                    <Link
                      to={`/projects/${proj.slug}`}
                      aria-label="Open SATQuery AI case study"
                      style={{
                        display: "block",
                        borderRadius: "var(--radius-sm)",
                        overflow: "hidden",
                        border: "1px solid var(--border)",
                        background: "#0B1117",
                        marginBottom: "14px",
                      }}
                    >
                      <img
                        src={`${import.meta.env.BASE_URL}assets/aistudio/Screenshot_2026-12-24_102239_48c797b4.png`}
                        alt="SATQuery AI live execution view showing Interactive Map and SAR evidence objects"
                        loading="lazy"
                        style={{
                          width: "100%",
                          aspectRatio: "16 / 10",
                          objectFit: "cover",
                          objectPosition: "center",
                          display: "block",
                        }}
                      />
                    </Link>
                  ) : (
                    <ProjectCardVisual variant={proj.variant} />
                  )}
                  <div className="mono canva-lime" style={{ fontSize: "0.68rem", fontWeight: 700, marginBottom: "4px" }}>
                    {proj.metric}
                  </div>
                  <div className="field-label" style={{ color: "var(--ink-muted)", marginBottom: "4px" }}>
                    {proj.kicker}
                  </div>
                  <h3 className="canva-card-title" style={{ marginBottom: "8px" }}>{proj.title}</h3>
                  <p style={{ margin: "0 0 12px", fontSize: "0.88rem", color: "var(--ink-secondary)", lineHeight: 1.55 }}>
                    {proj.summary}
                  </p>
                  <div className="canva-chip-wrap" style={{ marginTop: 0, marginBottom: "18px" }}>
                    {proj.tags.map((t) => (
                      <span key={t} className="canva-tag">{t}</span>
                    ))}
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "auto" }}>
                    <Link to={`/projects/${proj.slug}`} className="btn btn--lime btn--sm">
                      <span>View Case Study</span>
                      <ArrowRight size={13} aria-hidden="true" />
                    </Link>
                    {showPublicGithub && (
                      <a href={record!.repoUrl} target="_blank" rel="noopener noreferrer" className="btn btn--outline-lime btn--sm">
                        <span>GitHub</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Secondary Builds (One Home Each) */}
        <div className="archive-wrap" style={{ marginTop: "8px" }}>
          <button
            type="button"
            className="archive-toggle"
            aria-expanded={moreOpen}
            aria-controls="more-projects-panel"
            onClick={() => setMoreOpen((prev) => !prev)}
          >
            <div>
              <div className="mono" style={{ fontSize: "0.74rem", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase" }}>
                More Projects ({otherBuilds.length + 1} builds · i Labs, ResumeForge, Shirpur.com, GraphGuard AI &amp; more)
              </div>
              <div style={{ fontSize: "0.8rem", color: "var(--ink-muted)", marginTop: "2px" }}>
                Click to inspect semester builds, Town OS, private ATS tooling, and i Labs initiatives
              </div>
            </div>
            {moreOpen ? <ChevronUp size={18} aria-hidden="true" /> : <ChevronDown size={18} aria-hidden="true" />}
          </button>

          {moreOpen && (
            <div id="more-projects-panel" style={{ padding: "18px", display: "flex", flexDirection: "column", gap: "14px" }}>
              {/* i Labs grouped card */}
              <div
                style={{
                  padding: "16px 18px",
                  border: "1px solid var(--border)",
                  borderRadius: "var(--radius-sm)",
                  background: "var(--bg)",
                }}
              >
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
                  <strong style={{ fontFamily: "var(--font-display)", fontSize: "1.12rem", textTransform: "uppercase" }}>
                    i Labs — 4 Digital Products
                  </strong>
                  <Link to="/projects/i-labs-initiatives" className="btn btn--outline-lime btn--sm">
                    <span>View Case Study</span>
                    <ArrowRight size={12} aria-hidden="true" />
                  </Link>
                </div>
                <p style={{ margin: "0 0 12px", fontSize: "0.84rem", color: "var(--ink-secondary)", lineHeight: 1.55 }}>
                  Contributed across an organizational website, regional digital platform, freelance
                  marketplace, and management software. Repositories are private or not publicly
                  accessible.
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {ILABS_PROJECTS.map((item) => (
                    <a
                      key={item.id}
                      href={item.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--outline-dark btn--sm"
                      style={{ fontSize: "0.74rem", padding: "6px 10px" }}
                      title={`${item.title} (${item.repoStatus})`}
                    >
                      <Lock size={11} aria-hidden="true" />
                      <span>{item.title}</span>
                      <span className="mono" style={{ fontSize: "0.62rem", color: "var(--ink-muted)" }}>Private</span>
                      <ArrowUpRight size={11} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>

              {otherBuilds.map(({ data, meta }) => {
                const showPublicGithub = hasPublicRepoUrl(data.repoUrl);
                return (
                  <div
                    key={data.slug}
                    className="archive-row"
                    style={{
                      padding: "14px 16px",
                      border: "1px solid var(--border)",
                      borderRadius: "var(--radius-sm)",
                      background: "var(--bg)",
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <div className="mono" style={{ fontSize: "0.62rem", color: "var(--ink-muted)", letterSpacing: "0.08em", marginBottom: "2px" }}>
                        {meta.kicker}
                      </div>
                      <strong style={{ fontFamily: "var(--font-display)", fontSize: "1.06rem", textTransform: "uppercase" }}>
                        {data.title}
                      </strong>
                      <p style={{ margin: "3px 0 0", fontSize: "0.84rem", color: "var(--ink-secondary)" }}>
                        {data.summary}
                      </p>
                    </div>
                    <div style={{ display: "flex", gap: "8px", flexShrink: 0 }}>
                      <Link to={`/projects/${data.slug}`} className="btn btn--outline-lime btn--sm">
                        <span>View Case Study</span>
                        <ArrowRight size={12} aria-hidden="true" />
                      </Link>
                      {showPublicGithub && (
                        <a href={data.repoUrl} target="_blank" rel="noopener noreferrer" className="btn btn--outline-dark btn--sm">
                          <span>GitHub</span>
                          <ArrowUpRight size={12} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
