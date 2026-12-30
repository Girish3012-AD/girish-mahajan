import { ArrowUpRight } from "lucide-react";
import { SITE_PROFILE } from "../data/portfolio";
import { GitBranchSvg } from "./CanvaArtwork";

export function CodingProfilesSection() {
  return (
    <section id="profiles" className="section-band" aria-label="Coding Profiles">
      <div className="container">
        <div className="section-header" style={{ marginBottom: "28px" }}>
          <div>
            <p className="canva-eyebrow">08 / CODING PROFILES</p>
            <h2 className="canva-h1" style={{ fontSize: "clamp(2.5rem, 4.8vw, 4rem)", marginBottom: 0 }}>
              CODING PROFILES
            </h2>
          </div>
          <p className="section-lede">
            Building problem-solving skills through consistent practice and development.
          </p>
        </div>

        <div className="canva-profiles-bento">
          {/* Primary GitHub Card */}
          <article className="canva-github-hero-card">
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "18px", marginBottom: "24px" }}>
                <span className="canva-badge-circle canva-badge-circle--lg">GH</span>
                <div>
                  <div className="field-label" style={{ marginBottom: "2px" }}>PRIMARY PROFILE</div>
                  <h3 className="canva-h2" style={{ fontSize: "2.1rem" }}>GitHub</h3>
                </div>
              </div>

              <div style={{ borderTop: "1px solid var(--border)", paddingTop: "18px", marginBottom: "18px" }}>
                <div className="mono" style={{ fontSize: "0.66rem", color: "var(--ink-muted)", letterSpacing: "0.1em", marginBottom: "4px" }}>
                  USERNAME
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.6rem, 2.8vw, 2.3rem)", fontWeight: 800, color: "var(--accent-text)", lineHeight: 1.05 }}>
                  {SITE_PROFILE.githubHandle}
                </div>
              </div>

              <div className="mono" style={{ fontSize: "0.66rem", color: "var(--ink-muted)", letterSpacing: "0.1em", marginBottom: "6px" }}>
                FOCUS
              </div>
              <p style={{ margin: "0 0 24px", fontSize: "0.94rem", color: "var(--ink-secondary)", maxWidth: "34ch" }}>
                Projects, repositories and open-source development.
              </p>

              <a
                href={SITE_PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--lime"
              >
                <span>View profile</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>

            <GitBranchSvg />
          </article>

          {/* Right Stacked LeetCode + CodeChef Cards */}
          <div className="canva-profile-stack">
            <article className="canva-profile-row-card">
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "16px" }}>
                  <span className="canva-badge-circle">LC</span>
                  <div>
                    <h3 className="canva-h2" style={{ fontSize: "1.8rem" }}>LeetCode</h3>
                    <div className="mono canva-lime" style={{ fontSize: "0.78rem", fontWeight: 600 }}>
                      @GIRISHMAHAJAN
                    </div>
                  </div>
                </div>
                <p style={{ margin: 0, fontSize: "0.88rem", color: "var(--ink-secondary)" }}>
                  Easy, Medium and Hard problem-solving experience.
                </p>
              </div>
              <div className="canva-profile-stat-side">
                <div className="canva-big-num">30+</div>
                <div className="field-label" style={{ marginTop: "6px", marginBottom: "14px" }}>
                  PROBLEMS SOLVED
                </div>
                <a
                  href="https://leetcode.com/u/GIRISHMAHAJAN/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--outline-lime btn--sm"
                >
                  <span>View profile</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </div>
            </article>

            <article className="canva-profile-row-card">
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "16px" }}>
                  <span className="canva-badge-circle">CC</span>
                  <div>
                    <h3 className="canva-h2" style={{ fontSize: "1.8rem" }}>CodeChef</h3>
                    <div className="mono canva-lime" style={{ fontSize: "0.78rem", fontWeight: 600 }}>
                      @girish_3012
                    </div>
                  </div>
                </div>
                <p style={{ margin: 0, fontSize: "0.88rem", color: "var(--ink-secondary)" }}>
                  Competitive programming through rated contests.
                </p>
              </div>
              <div className="canva-profile-stat-side">
                <div style={{ display: "flex", gap: "20px", alignItems: "baseline", flexWrap: "wrap" }}>
                  <div>
                    <div className="canva-big-num" style={{ fontSize: "clamp(1.65rem, 2.5vw, 2.35rem)" }}>
                      1085
                    </div>
                    <div className="field-label" style={{ fontSize: "0.58rem", marginTop: "4px", marginBottom: "12px" }}>
                      RATING (RÉSUMÉ)
                    </div>
                  </div>
                  <div>
                    <div className="canva-big-num" style={{ fontSize: "clamp(1.65rem, 2.5vw, 2.35rem)" }}>
                      17
                    </div>
                    <div className="field-label" style={{ fontSize: "0.58rem", marginTop: "4px", marginBottom: "12px" }}>
                      CONTESTS
                    </div>
                  </div>
                </div>
                <a
                  href="https://www.codechef.com/users/girish_3012"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--outline-lime btn--sm"
                >
                  <span>View profile</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
