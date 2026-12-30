import {
  MASTER_ABOUT_FACTS,
  MASTER_CAPABILITIES,
  MASTER_CERTIFICATIONS,
  MASTER_HACKATHONS,
  MASTER_PROFILE,
  MASTER_PROJECTS,
  MASTER_SOCIAL_LINKS,
  MASTER_TIMELINE,
} from "../../data/masterPortfolio";

export function PrintSummary() {
  return (
    <article className="print-only-summary">
      <header style={{ borderBottom: "1.5px solid #111", paddingBottom: "8px", marginBottom: "10px" }}>
        <h1 style={{ fontSize: "18pt", fontWeight: 800, margin: 0, letterSpacing: "0.04em" }}>
          {MASTER_PROFILE.fullName}
        </h1>
        <p style={{ fontSize: "9pt", fontWeight: 600, margin: "2px 0 3px", color: "#8f1119" }}>
          {MASTER_PROFILE.roleTagline} · {MASTER_PROFILE.secondaryRole}
        </p>
        <p style={{ fontSize: "8pt", margin: 0, color: "#333" }}>
          {MASTER_PROFILE.locationPlain} · {MASTER_PROFILE.primaryEmail}
        </p>
        <p style={{ fontSize: "7.5pt", margin: "2px 0 0", color: "#444" }}>
          {MASTER_SOCIAL_LINKS.map((s) => `${s.label}: ${s.handle}`).join(" · ")}
        </p>
      </header>

      <section style={{ marginBottom: "8px" }}>
        <h2 style={{ fontSize: "9pt", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", borderBottom: "0.75px solid #ccc", paddingBottom: "2px", marginBottom: "3px" }}>
          Summary &amp; Education
        </h2>
        <p style={{ margin: 0, fontSize: "8.2pt" }}>{MASTER_PROFILE.about.intro}</p>
        <p style={{ margin: "3px 0 0", fontSize: "7.8pt", color: "#333" }}>
          {MASTER_ABOUT_FACTS.map((f) => `${f.label}: ${f.value}`).join(" | ")}
        </p>
        <p style={{ margin: "2px 0 0", fontSize: "7.8pt", color: "#444" }}>
          Coursework: {MASTER_PROFILE.coursework.join(", ")}
        </p>
      </section>

      <section style={{ marginBottom: "8px" }}>
        <h2 style={{ fontSize: "9pt", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", borderBottom: "0.75px solid #ccc", paddingBottom: "2px", marginBottom: "4px" }}>
          Selected Projects ({MASTER_PROJECTS.length} Total Cataloged)
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          {MASTER_PROJECTS.slice(0, 6).map((p) => (
            <div key={p.id}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <strong style={{ fontSize: "8.5pt" }}>{p.title}</strong>
                <span style={{ fontSize: "7.5pt", color: "#8f1119", fontWeight: 600 }}>{p.headlineMetric}</span>
              </div>
              <p style={{ margin: "1px 0 0", fontSize: "7.8pt" }}>{p.summary}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ marginBottom: "8px" }}>
        <h2 style={{ fontSize: "9pt", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", borderBottom: "0.75px solid #ccc", paddingBottom: "2px", marginBottom: "3px" }}>
          Capabilities &amp; Certifications
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2px 12px", fontSize: "7.8pt", marginBottom: "4px" }}>
          {MASTER_CAPABILITIES.map((c) => (
            <div key={c.index}>
              <strong>{c.title}:</strong> {c.tools.join(", ")}
            </div>
          ))}
        </div>
        <p style={{ margin: 0, fontSize: "7.4pt", color: "#333" }}>
          <strong>Verified Credentials ({MASTER_CERTIFICATIONS.length}):</strong>{" "}
          {MASTER_CERTIFICATIONS.map((c) => c.title).join(" · ")}
        </p>
      </section>

      <section>
        <h2 style={{ fontSize: "9pt", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", borderBottom: "0.75px solid #ccc", paddingBottom: "2px", marginBottom: "3px" }}>
          Highlights &amp; Journey
        </h2>
        <ul style={{ margin: 0, paddingLeft: "14px", fontSize: "7.6pt" }}>
          {MASTER_HACKATHONS.map((h) => (
            <li key={h.id} style={{ marginBottom: "1px" }}>
              <strong>{h.title}:</strong> {h.meta}
            </li>
          ))}
          {MASTER_TIMELINE.slice(0, 2).map((t) => (
            <li key={t.id} style={{ marginBottom: "1px" }}>
              <strong>{t.period} — {t.organization}:</strong> {t.role}
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
