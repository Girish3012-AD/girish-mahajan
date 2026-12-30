import { Clock, Code2, Database, Share2, TrendingUp } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const CAPABILITIES = [
  {
    title: "SQL ANALYTICS",
    icon: Database,
    tags: ["SQL queries", "Joins & subqueries", "Aggregations", "KPI analysis", "Reporting views"],
  },
  {
    title: "PYTHON DATA ANALYSIS",
    icon: Code2,
    tags: ["Pandas", "NumPy", "Data cleaning", "ETL pipelines", "EDA"],
  },
  {
    title: "BUSINESS INTELLIGENCE",
    icon: Clock,
    tags: ["Excel", "Chart.js", "Streamlit", "Dashboard design", "KPI reporting"],
  },
  {
    title: "STATISTICS & ML",
    icon: Share2,
    tags: ["Hypothesis testing", "Scikit-learn", "XGBoost", "K-Means", "SHAP"],
  },
];

// Clearly labeled illustrative design preview series
const TREND_SERIES = [
  { month: "Jan", value: 32 },
  { month: "Feb", value: 38 },
  { month: "Mar", value: 35 },
  { month: "Apr", value: 48 },
  { month: "May", value: 55 },
  { month: "Jun", value: 62 },
];

const CATEGORY_SERIES = [
  { category: "A", value: 64 },
  { category: "B", value: 48 },
  { category: "C", value: 82 },
  { category: "D", value: 37 },
  { category: "E", value: 55 },
];

export function DataAnalyticsSection() {
  return (
    <section id="analytics" className="section-band section-band--alt" aria-label="Data Analytics and BI Highlights">
      <div className="container">
        <div className="section-header" style={{ marginBottom: "24px" }}>
          <div>
            <p className="canva-eyebrow">02 / DATA ANALYTICS &amp; BI</p>
            <h2 className="canva-h1" style={{ fontSize: "clamp(2.3rem, 4.4vw, 3.6rem)", marginBottom: 0 }}>
              ANALYTICS HIGHLIGHTS<span className="accent-dot">.</span>
            </h2>
          </div>
          <p className="section-lede">
            Core analytical capabilities paired with an illustrative dashboard layout preview.
          </p>
        </div>

        <div className="canva-grid-2" style={{ marginBottom: "24px" }}>
          {CAPABILITIES.map(({ title, icon: Icon, tags }) => (
            <article key={title} className="canva-card">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", marginBottom: "12px" }}>
                <h3 className="canva-card-title" style={{ fontSize: "1.08rem" }}>{title}</h3>
                <Icon size={20} strokeWidth={1.7} style={{ color: "var(--accent-text)", flexShrink: 0 }} aria-hidden="true" />
              </div>
              <div className="canva-chip-wrap" style={{ marginTop: 0 }}>
                {tags.map((t) => (
                  <span key={t} className="canva-tag">{t}</span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Illustrative Dashboard Preview */}
        <div className="canva-dash-shell">
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
            <div className="field-label" style={{ marginBottom: 0 }}>Interactive Dashboard Layout Preview</div>
            <span className="status-tag status-tag--confirmed">Illustrative Sample Data</span>
          </div>

          <div className="canva-grid-2">
            <div className="canva-chart-panel">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                <span className="field-label" style={{ marginBottom: 0 }}>Trend Over Time (Sample)</span>
                <TrendingUp size={15} style={{ color: "var(--accent-text)" }} aria-hidden="true" />
              </div>
              <div style={{ width: "100%", height: "190px" }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={TREND_SERIES} margin={{ top: 8, right: 12, left: -18, bottom: 0 }}>
                    <CartesianGrid stroke="var(--chart-grid)" strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="month" tick={{ fill: "var(--chart-axis)", fontSize: 11, fontFamily: "var(--font-mono)" }} axisLine={{ stroke: "var(--chart-grid)" }} tickLine={false} />
                    <YAxis tick={{ fill: "var(--chart-axis)", fontSize: 11, fontFamily: "var(--font-mono)" }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ background: "var(--bg-surface)", border: "1px solid var(--border)", borderRadius: "6px", color: "var(--ink)", fontSize: "12px" }} />
                    <Line type="monotone" dataKey="value" name="Sample Index" stroke="var(--accent)" strokeWidth={2.5} dot={{ r: 4, fill: "var(--accent)" }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="canva-chart-panel">
              <div className="field-label" style={{ marginBottom: "8px" }}>Category Comparison (Sample)</div>
              <div style={{ width: "100%", height: "190px" }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={CATEGORY_SERIES} margin={{ top: 8, right: 12, left: -18, bottom: 0 }}>
                    <CartesianGrid stroke="var(--chart-grid)" strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="category" tick={{ fill: "var(--chart-axis)", fontSize: 11, fontFamily: "var(--font-mono)" }} axisLine={{ stroke: "var(--chart-grid)" }} tickLine={false} />
                    <YAxis tick={{ fill: "var(--chart-axis)", fontSize: 11, fontFamily: "var(--font-mono)" }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ background: "var(--bg-surface)", border: "1px solid var(--border)", borderRadius: "6px", color: "var(--ink)", fontSize: "12px" }} />
                    <Bar dataKey="value" name="Sample Score" fill="var(--accent)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
          <p className="mono" style={{ margin: "10px 0 0", fontSize: "0.68rem", color: "var(--ink-muted)" }}>
            Figures above are illustrative sample data showing chart UI only—not live client or business data.
          </p>
        </div>
      </div>
    </section>
  );
}
