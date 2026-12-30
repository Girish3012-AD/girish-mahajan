import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Award, Eye, FileText } from "lucide-react";
import { usePortfolioTheme } from "../../context/ThemeContext";
import {
  MASTER_CERTIFICATIONS,
  MASTER_CODING_PROFILES,
  MASTER_HACKATHONS,
  TRAILHEAD_SNAPSHOT,
  type UnifiedCertItem,
  type UnifiedProofItem,
} from "../../data/masterPortfolio";
import { CrimsonProofModal } from "./CrimsonProofModal";

function certToProof(cert: UnifiedCertItem): UnifiedProofItem {
  return {
    title: cert.title,
    kicker: cert.kicker,
    issuer: cert.issuer,
    date: cert.date,
    credentialId: cert.credentialId,
    verifyUrl: cert.url,
    verifyLabel: cert.verifyLabel,
    proofImage: cert.proofImage,
    proofPdf: cert.proofPdf,
    note: cert.note,
  };
}

export function TrackRecordBand() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { themeMeta } = usePortfolioTheme();
  const [activeProof, setActiveProof] = useState<UnifiedProofItem | null>(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const gaugePath = useTransform(scrollYProgress, [0.05, 0.62], [0, 0.86]);
  const metricScale = useTransform(scrollYProgress, [0.05, 0.55], [0.84, 1]);
  const quoteY = useTransform(scrollYProgress, [0.28, 0.78], [44, 0]);
  const quoteOpacity = useTransform(scrollYProgress, [0.25, 0.72], [0.15, 1]);

  const featuredCerts = MASTER_CERTIFICATIONS.filter((c) => c.featuredProof);
  const additionalCerts = MASTER_CERTIFICATIONS.filter((c) => !c.featuredProof);

  return (
    <section
      id="track-record"
      className="relative z-10 scroll-mt-16"
      aria-label="Track Record, Certifications, Hackathons, and Coding Profiles"
    >
      {/* Part A: Sticky Scrubbed ROC-AUC Arc Gauge & Philosophy */}
      <div ref={trackRef} className="relative md:min-h-[155vh]">
        <div className="md:sticky md:top-0 md:flex md:min-h-screen md:flex-col md:justify-center py-20 md:py-16">
          <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
            <p
              className="font-mono text-xs uppercase tracking-[0.24em]"
              style={{ color: "var(--accent-text)" }}
            >
              04 / TRACK RECORD &amp; PROOF
            </p>
            <h2
              className="mt-2 font-display text-4xl sm:text-6xl md:text-7xl font-extrabold uppercase tracking-[0.04em] text-balance"
              style={{ color: "var(--ink)" }}
            >
              REAL DATA. HONEST RESULTS<span style={{ color: "var(--accent)" }}>.</span>
            </h2>

            <div className="glass-card mt-9 grid grid-cols-1 items-center gap-8 rounded-2xl p-7 sm:p-10 md:grid-cols-12">
              <motion.div
                style={{ scale: metricScale }}
                className="md:col-span-4 flex items-center justify-center md:justify-start will-change-transform"
              >
                <div className="relative flex h-44 w-44 sm:h-48 sm:w-48 items-center justify-center">
                  <svg
                    viewBox="0 0 180 180"
                    className="absolute inset-0 h-full w-full -rotate-90"
                    aria-hidden="true"
                  >
                    <circle
                      cx="90"
                      cy="90"
                      r="76"
                      fill="none"
                      stroke="var(--border-hairline)"
                      strokeWidth="6"
                    />
                    <motion.circle
                      cx="90"
                      cy="90"
                      r="76"
                      fill="none"
                      stroke={themeMeta.accentHex}
                      strokeWidth="6"
                      strokeLinecap="round"
                      style={{
                        pathLength: gaugePath,
                        filter: "drop-shadow(0 0 10px var(--accent-glow))",
                      }}
                    />
                  </svg>
                  <div className="text-center">
                    <span
                      className="block font-mono text-5xl sm:text-6xl font-semibold leading-none tracking-tight tabular-nums"
                      style={{ color: "var(--ink)" }}
                    >
                      0.86
                    </span>
                    <span
                      className="mt-1 block font-mono text-[10px] uppercase tracking-[0.22em]"
                      style={{ color: "var(--accent-text)" }}
                    >
                      ROC-AUC
                    </span>
                  </div>
                </div>
              </motion.div>

              <div className="md:col-span-8 space-y-3">
                <p
                  className="text-lg sm:text-xl leading-relaxed"
                  style={{ color: "var(--ink-secondary)" }}
                >
                  ROC-AUC (81% accuracy) on my Customer Churn Prediction pipeline across 5,000+
                  customers, 60,000+ transactions, and 1.8M+ app events — paired with SHAP
                  explainability and temporal validation splits.
                </p>
                <p className="font-mono text-xs" style={{ color: "var(--ink-muted)" }}>
                  Plus 439 passing GIS tests (SATQuery AI) · 221 Python tests + 32 Playwright E2E +
                  88/88 SHA-256 checks (AureoleBI, synthetic data only).
                </p>
              </div>
            </div>

            <motion.div
              style={{
                y: quoteY,
                opacity: quoteOpacity,
                border: "1px solid var(--accent-border)",
                background: "var(--philosophy-bg)",
              }}
              className="mt-6 rounded-2xl p-7 sm:p-10 backdrop-blur-md will-change-transform"
            >
              <p
                className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-[0.06em]"
                style={{ color: "var(--ink)" }}
              >
                LESS HYPE. MORE TESTING<span style={{ color: "var(--accent)" }}>.</span>
              </p>
              <blockquote
                className="mt-5 font-serif italic text-xl sm:text-3xl leading-snug tracking-[0.02em]"
                style={{ color: "var(--ink-secondary)" }}
              >
                &ldquo;IF YOU DIDN&apos;T VERIFY IT AGAINST A BASELINE, YOU DON&apos;T KNOW IF IT
                WORKS.&rdquo;
              </blockquote>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Part B: Verified Certifications & Proof Gallery (All 12 + Trailhead Snapshot) */}
      <div
        id="certifications"
        className="mx-auto max-w-6xl px-5 sm:px-8 pb-20 scroll-mt-20"
      >
        <div
          className="pt-12"
          style={{ borderTop: "1px solid var(--border-subtle)" }}
        >
          <p
            className="font-mono text-[11px] uppercase tracking-[0.22em]"
            style={{ color: "var(--accent-text)" }}
          >
            VERIFIED CREDENTIALS · {MASTER_CERTIFICATIONS.length} CERTIFICATES + TRAILHEAD
          </p>
          <h3
            className="mt-1 font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-[0.04em]"
            style={{ color: "var(--ink)" }}
          >
            Certifications &amp; Proofs<span style={{ color: "var(--accent)" }}>.</span>
          </h3>

          {/* 4 Proof-Backed Certificate Cards with PNG Previews */}
          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
            {featuredCerts.map((cert) => (
              <article key={cert.id} className="glass-card rounded-2xl p-5 flex flex-col gap-3">
                {cert.proofImage && (
                  <button
                    type="button"
                    onClick={() => setActiveProof(certToProof(cert))}
                    className="block w-full overflow-hidden rounded-xl aspect-[16/10] cursor-pointer"
                    style={{
                      border: "1px solid var(--border-hairline)",
                      backgroundColor: "var(--bg-base)",
                    }}
                    aria-label={`Preview ${cert.title} certificate proof`}
                  >
                    <img
                      src={cert.proofImage}
                      alt={`${cert.title} certificate`}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-300 hover:scale-[1.03]"
                    />
                  </button>
                )}

                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p
                      className="font-mono text-[10px] uppercase tracking-[0.16em]"
                      style={{ color: "var(--accent-text)" }}
                    >
                      {cert.kicker}
                    </p>
                    <h4
                      className="mt-1 font-display text-xl font-bold uppercase tracking-[0.03em] leading-snug"
                      style={{ color: "var(--ink)" }}
                    >
                      {cert.title}
                    </h4>
                  </div>
                  <Award
                    size={18}
                    className="shrink-0 mt-1"
                    style={{ color: "var(--accent-text)" }}
                    aria-hidden="true"
                  />
                </div>

                <p className="font-mono text-[11px]" style={{ color: "var(--ink-muted)" }}>
                  {cert.issuer}
                  {cert.date ? ` · ${cert.date}` : ""}
                  {cert.credentialId ? ` · ID: ${cert.credentialId}` : ""}
                </p>

                <div className="mt-auto pt-1 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveProof(certToProof(cert))}
                    className="theme-btn-primary inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] cursor-pointer"
                  >
                    <Eye size={13} aria-hidden="true" />
                    <span>View Proof</span>
                  </button>
                  {cert.proofPdf && (
                    <a
                      href={cert.proofPdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em]"
                      style={{
                        border: "1px solid var(--border-hairline)",
                        color: "var(--ink-secondary)",
                      }}
                    >
                      <FileText size={12} aria-hidden="true" />
                      <span>PDF</span>
                    </a>
                  )}
                  {cert.url && (
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-lg px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em]"
                      style={{
                        border: "1px solid var(--border-hairline)",
                        color: "var(--ink-secondary)",
                      }}
                    >
                      <span>Verify</span>
                      <ArrowUpRight size={12} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>

          {/* Salesforce Trailhead Verified Profile Strip */}
          <div className="glass-card mt-5 rounded-2xl p-5 sm:p-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0">
              <p
                className="font-mono text-[10px] uppercase tracking-[0.2em]"
                style={{ color: "var(--accent-text)" }}
              >
                SALESFORCE TRAILHEAD · VERIFIED PROFILE SNAPSHOT
              </p>
              <div className="mt-2 flex flex-wrap items-baseline gap-x-6 gap-y-2">
                {TRAILHEAD_SNAPSHOT.stats.map((s) => (
                  <span key={s.label} className="inline-flex items-baseline gap-1.5">
                    <strong
                      className="font-display text-2xl font-extrabold"
                      style={{ color: "var(--ink)" }}
                    >
                      {s.value}
                    </strong>
                    <span
                      className="font-mono text-[10px] uppercase tracking-[0.14em]"
                      style={{ color: "var(--ink-muted)" }}
                    >
                      {s.label}
                    </span>
                  </span>
                ))}
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {TRAILHEAD_SNAPSHOT.modules.map((mod) => (
                  <span
                    key={mod}
                    className="rounded-md px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em]"
                    style={{
                      border: "1px solid var(--border-hairline)",
                      color: "var(--ink-secondary)",
                    }}
                  >
                    {mod}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setActiveProof(TRAILHEAD_SNAPSHOT.proof)}
                className="theme-btn-primary inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] cursor-pointer"
              >
                <Eye size={13} aria-hidden="true" />
                <span>View Proof</span>
              </button>
              <a
                href={TRAILHEAD_SNAPSHOT.proof.proofPdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em]"
                style={{
                  border: "1px solid var(--border-hairline)",
                  color: "var(--ink-secondary)",
                }}
              >
                <FileText size={12} aria-hidden="true" />
                <span>PDF</span>
              </a>
              <a
                href={TRAILHEAD_SNAPSHOT.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-1 rounded-lg px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em]"
                style={{
                  border: "1px solid var(--border-hairline)",
                  color: "var(--ink-secondary)",
                }}
              >
                <span>Trailblazer</span>
                <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Remaining 8 Verified Credentials */}
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {additionalCerts.map((cert) => (
              <article key={cert.id} className="glass-card rounded-xl p-4 flex flex-col gap-1.5">
                <p
                  className="font-mono text-[9px] uppercase tracking-[0.16em]"
                  style={{ color: "var(--accent-text)" }}
                >
                  {cert.kicker}
                </p>
                <h4
                  className="font-display text-base font-bold uppercase leading-snug"
                  style={{ color: "var(--ink)" }}
                >
                  {cert.title}
                </h4>
                <p className="mt-auto pt-2 font-mono text-[10px]" style={{ color: "var(--ink-muted)" }}>
                  {cert.issuer}
                  {cert.date ? ` · ${cert.date}` : ""}
                  {cert.credentialId ? ` · ID: ${cert.credentialId}` : ""}
                </p>
                {cert.url && (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.12em] pt-1"
                    style={{ color: "var(--accent-text)" }}
                  >
                    <span>Verify</span>
                    <ArrowUpRight size={11} aria-hidden="true" />
                  </a>
                )}
              </article>
            ))}
          </div>

          {/* Hackathons & Research Achievements */}
          <div className="mt-12">
            <p
              className="font-mono text-[11px] uppercase tracking-[0.22em]"
              style={{ color: "var(--accent-text)" }}
            >
              HACKATHONS &amp; RESEARCH
            </p>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              {MASTER_HACKATHONS.map((ev) => (
                <article key={ev.id} className="glass-card rounded-2xl p-5 flex flex-col gap-2">
                  <span
                    className="font-mono text-[10px] uppercase tracking-[0.16em]"
                    style={{ color: "var(--accent-text)" }}
                  >
                    {ev.meta}
                  </span>
                  <h4
                    className="font-display text-xl font-bold uppercase tracking-[0.03em]"
                    style={{ color: "var(--ink)" }}
                  >
                    {ev.title}
                  </h4>
                  <p className="text-xs sm:text-sm leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
                    {ev.detail}
                  </p>
                  {ev.proof && (
                    <div className="mt-auto pt-2 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveProof(ev.proof ?? null)}
                        className="theme-btn-primary inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] cursor-pointer"
                      >
                        <Eye size={12} aria-hidden="true" />
                        <span>View Proof</span>
                      </button>
                      {ev.proof.proofPdf && (
                        <a
                          href={ev.proof.proofPdf}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[34px] items-center gap-1 rounded-lg px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em]"
                          style={{
                            border: "1px solid var(--border-hairline)",
                            color: "var(--ink-secondary)",
                          }}
                        >
                          <FileText size={12} aria-hidden="true" />
                          <span>PDF</span>
                        </a>
                      )}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>

          {/* Coding Profiles */}
          <div className="mt-12">
            <p
              className="font-mono text-[11px] uppercase tracking-[0.22em]"
              style={{ color: "var(--accent-text)" }}
            >
              CODING PROFILES
            </p>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {MASTER_CODING_PROFILES.map((p) => (
                <a
                  key={p.id}
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card group flex items-center justify-between gap-3 rounded-xl p-4"
                >
                  <div className="min-w-0">
                    <div
                      className="font-display text-lg font-bold uppercase leading-tight"
                      style={{ color: "var(--ink)" }}
                    >
                      {p.platform}
                    </div>
                    <div className="font-mono text-[10px] truncate" style={{ color: "var(--ink-muted)" }}>
                      {p.handle} · {p.detail}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <strong
                      className="font-display text-2xl font-extrabold"
                      style={{ color: "var(--accent-text)" }}
                    >
                      {p.stat}
                    </strong>
                    <ArrowUpRight
                      size={14}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      style={{ color: "var(--ink-muted)" }}
                      aria-hidden="true"
                    />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <CrimsonProofModal item={activeProof} onClose={() => setActiveProof(null)} />
    </section>
  );
}
