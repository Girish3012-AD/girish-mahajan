import { Link } from "react-router-dom";
import { BarChart3, Braces, Code2, Database, Disc, Share2 } from "lucide-react";
import { SKILLS_MATRIX } from "../data/portfolio";

const GROUP_ICONS = [Code2, BarChart3, Braces, Database, Share2, Disc];

export function SkillsMatrix() {
  return (
    <section id="skills" className="section-band" aria-label="Skills and Technologies">
      <div className="container">
        <div className="section-header" style={{ marginBottom: "24px" }}>
          <div>
            <p className="canva-eyebrow">03 / TECHNICAL SKILLS</p>
            <h2 className="canva-h1" style={{ fontSize: "clamp(2.3rem, 4.4vw, 3.6rem)", marginBottom: 0 }}>
              SKILLS MATRIX<span className="accent-dot">.</span>
            </h2>
          </div>
          <p className="section-lede">
            Grouped tools and technologies linked directly to supporting project case studies.
          </p>
        </div>

        <div className="canva-grid-3">
          {SKILLS_MATRIX.map((col, idx) => {
            const Icon = GROUP_ICONS[idx % GROUP_ICONS.length];
            const confirmedSkills = col.skills.filter((s) => s.status === "CONFIRMED");
            const displaySkills = confirmedSkills.length > 0 ? confirmedSkills : col.skills;
            return (
              <article key={col.group} className="canva-card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", paddingBottom: "12px", borderBottom: "1px solid var(--border)" }}>
                  <h3 className="canva-card-title" style={{ fontSize: "1.05rem" }}>{col.group}</h3>
                  <Icon size={20} strokeWidth={1.7} style={{ color: "var(--accent-text)", flexShrink: 0 }} aria-hidden="true" />
                </div>

                <div className="canva-chip-wrap">
                  {displaySkills.map((skill) => (
                    <Link
                      key={`${col.group}-${skill.name}`}
                      to={`/projects/${skill.projectSlug}`}
                      className="canva-tag"
                      title={skill.proofLabel}
                    >
                      {skill.name}
                    </Link>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
