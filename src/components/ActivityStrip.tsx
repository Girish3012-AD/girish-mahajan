import { useState } from "react";
import { GITHUB_STATS, SITE_PROFILE } from "../data/portfolio";

const YEARS = ["2026", "2025", "2024"] as const;
const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function ActivityStrip() {
  const [year, setYear] = useState<(typeof YEARS)[number]>("2026");
  const rows = GITHUB_STATS.activityByYear[year] ?? [];
  const hasData = rows.length === 12 && rows.some((r) => r.count > 0);
  const total = hasData ? rows.reduce((sum, r) => sum + r.count, 0) : 0;
  const peak = hasData ? Math.max(...rows.map((r) => r.count), 1) : 1;

  if (!hasData) return null;

  return (
    <section className="section-band section-band--alt" aria-label="GitHub activity by year">
      <div className="container">
        <div className="activity-panel">
          <div className="activity-toolbar">
            <div>
              <p className="eyebrow-row" style={{ marginBottom: "8px" }}>
                <span className="eyebrow-square" aria-hidden="true" />
                <span>Activity Breakdown · {year}</span>
              </p>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(1.9rem, 3.2vw, 2.6rem)",
                  fontWeight: 700,
                  letterSpacing: "-0.04em",
                  lineHeight: 1.05,
                }}
                className="tabular"
              >
                {hasData ? `${total} contributions` : "Awaiting live sync"}
              </div>
            </div>

            <div className="segmented-control" role="tablist" aria-label="Select activity year">
              {YEARS.map((y) => (
                <button
                  key={y}
                  type="button"
                  role="tab"
                  aria-selected={year === y}
                  className={`seg-btn ${year === y ? "seg-btn--active" : ""}`}
                  onClick={() => setYear(y)}
                >
                  {y}
                </button>
              ))}
            </div>
          </div>

          {hasData ? (
            <div className="months-grid">
              {MONTH_NAMES.map((label, idx) => {
                const count = rows[idx]?.count ?? 0;
                const heightPct = Math.max(6, Math.round((count / peak) * 100));
                const isPeak = count === peak && count > 0;
                return (
                  <div key={label} className="month-col" title={`${label} ${year}: ${count}`}>
                    <div className="month-bar-track">
                      <div
                        className={`month-bar-fill ${isPeak ? "month-bar-fill--peak" : ""}`}
                        style={{ height: `${heightPct}%` }}
                      />
                    </div>
                    <span className="month-label">{label}</span>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="empty-sync-box">
              <strong style={{ fontFamily: "var(--font-display)", fontSize: "1rem" }}>
                No fabricated counts shown for {year}.
              </strong>
              <p style={{ margin: 0, fontSize: "0.88rem", color: "var(--ink-muted)", maxWidth: "66ch" }}>
                Once pushed to GitHub, the scheduled daily workflow fetches real monthly
                contributions for <strong>github.com/{SITE_PROFILE.githubHandle}</strong> and
                populates this Jan–Dec chart automatically—zero API tokens exposed in browser code.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
