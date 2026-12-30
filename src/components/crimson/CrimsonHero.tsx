import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowRight, FileText, Mail } from "lucide-react";
import { MASTER_HERO_METRICS, MASTER_PROFILE } from "../../data/masterPortfolio";

interface CrimsonHeroProps {
  onViewWork: () => void;
  onContact: () => void;
}

export function CrimsonHero({ onViewWork, onContact }: CrimsonHeroProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const trackRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  // Kinetic scroll-scrubbed transforms (60fps transform + opacity only)
  const wordmarkX = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const wordmarkScale = useTransform(scrollYProgress, [0, 1], [1, 1.22]);
  const wordmarkOpacity = useTransform(scrollYProgress, [0, 0.72, 1], [0.95, 0.45, 0.08]);

  const firstNameX = useTransform(scrollYProgress, [0, 0.85], [0, -34]);
  const lastNameX = useTransform(scrollYProgress, [0, 0.85], [0, 34]);
  const heroTitleOpacity = useTransform(scrollYProgress, [0, 0.78, 1], [1, 0.92, 0.42]);

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -38]);
  const portraitScale = useTransform(scrollYProgress, [0, 0.6, 1], [1, 1.05, 0.94]);
  const portraitRotate = useTransform(scrollYProgress, [0, 1], [0, -2]);

  const secondaryOpacity = useTransform(scrollYProgress, [0.06, 0.36], [0.5, 1]);
  const secondaryY = useTransform(scrollYProgress, [0.06, 0.42], [28, 0]);

  const m1Y = useTransform(scrollYProgress, [0.04, 0.32], [24, 0]);
  const m1Op = useTransform(scrollYProgress, [0.04, 0.28], [0.45, 1]);
  const m2Y = useTransform(scrollYProgress, [0.1, 0.42], [30, 0]);
  const m2Op = useTransform(scrollYProgress, [0.1, 0.36], [0.38, 1]);
  const m3Y = useTransform(scrollYProgress, [0.18, 0.52], [34, 0]);
  const m3Op = useTransform(scrollYProgress, [0.18, 0.46], [0.32, 1]);
  const m4Y = useTransform(scrollYProgress, [0.24, 0.62], [38, 0]);
  const m4Op = useTransform(scrollYProgress, [0.24, 0.56], [0.28, 1]);

  const metricTransforms = [
    { y: m1Y, opacity: m1Op },
    { y: m2Y, opacity: m2Op },
    { y: m3Y, opacity: m3Op },
    { y: m4Y, opacity: m4Op },
  ];

  const [firstName, lastName] = MASTER_PROFILE.name.split(" ");

  return (
    <section
      ref={trackRef}
      id="home"
      className="relative z-10 md:min-h-[175vh]"
      aria-label="Hero Introduction"
    >
      <div className="md:sticky md:top-0 md:flex md:min-h-screen md:flex-col md:justify-center overflow-hidden pt-24 pb-16 sm:pt-24 sm:pb-12">
        {/* Scrubbed Oversized Hollow Outlined Display Text */}
        <div
          className="pointer-events-none absolute inset-x-0 top-[14%] sm:top-[9%] flex justify-center overflow-hidden"
          aria-hidden="true"
        >
          <motion.span
            style={{ x: wordmarkX, scale: wordmarkScale, opacity: wordmarkOpacity }}
            className="stroke-display font-display text-[clamp(4.8rem,22vw,20rem)] font-extrabold uppercase leading-[0.8] tracking-[0.04em] whitespace-nowrap will-change-transform"
          >
            PORTFOLIO
          </motion.span>
        </div>

        <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Kinetic Typographic Column */}
            <motion.div
              style={{ opacity: heroTitleOpacity }}
              className="lg:col-span-8 will-change-transform"
            >
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="font-mono text-[11px] uppercase tracking-[0.24em] mb-2"
                style={{ color: "var(--ink-muted)" }}
              >
                {MASTER_PROFILE.eyebrow} · {MASTER_PROFILE.secondaryRole}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="font-serif italic text-2xl sm:text-3xl mb-1"
                style={{ color: "var(--ink-secondary)" }}
              >
                Hello, I&apos;m
              </motion.p>

              {/* Split-Word Kinetic Headline */}
              <h1
                className="font-display text-[clamp(3.6rem,9.8vw,7.3rem)] font-extrabold uppercase leading-[0.85] tracking-[-0.02em]"
                style={{ color: "var(--ink)" }}
              >
                <span className="block overflow-hidden">
                  <motion.span
                    style={{ x: firstNameX }}
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                    className="inline-block will-change-transform"
                  >
                    {firstName}
                  </motion.span>
                </span>
                <span className="block overflow-hidden">
                  <motion.span
                    style={{ x: lastNameX, color: "var(--ink)" }}
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                    className="inline-block will-change-transform"
                  >
                    {lastName}
                    <span style={{ color: "var(--accent)" }}>.</span>
                  </motion.span>
                </span>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="mt-3.5 font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.26em]"
                style={{ color: "var(--accent-text)" }}
              >
                {MASTER_PROFILE.roleTagline}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="mt-4 max-w-[58ch] text-base sm:text-lg leading-relaxed"
                style={{ color: "var(--ink-secondary)" }}
              >
                {MASTER_PROFILE.bio}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6 flex flex-wrap items-center gap-3"
              >
                <button
                  type="button"
                  onClick={onViewWork}
                  className="theme-btn-primary inline-flex min-h-[44px] items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold cursor-pointer whitespace-nowrap"
                >
                  <span>Explore projects</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>

                <a
                  href={`mailto:${MASTER_PROFILE.primaryEmail}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onContact();
                  }}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium backdrop-blur-md transition-all whitespace-nowrap"
                  style={{
                    border: "1px solid var(--border-strong)",
                    backgroundColor: "var(--glass-bg)",
                    color: "var(--ink)",
                  }}
                >
                  <Mail size={15} aria-hidden="true" />
                  <span>Get in touch</span>
                </a>

                <a
                  href={MASTER_PROFILE.resumePdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-5 py-2.5 font-mono text-xs uppercase tracking-[0.12em] backdrop-blur-md transition-all whitespace-nowrap"
                  style={{
                    border: "1px solid var(--border-hairline)",
                    backgroundColor: "var(--glass-bg)",
                    color: "var(--ink-secondary)",
                  }}
                >
                  <FileText size={14} aria-hidden="true" />
                  <span>Résumé PDF</span>
                </a>
              </motion.div>
            </motion.div>

            {/* Right Framed Portrait with Counter-Parallax + Subtle Rotation */}
            <motion.div
              style={{ y: portraitY, scale: portraitScale, rotate: portraitRotate }}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="hidden sm:flex lg:col-span-4 justify-start lg:justify-end will-change-transform"
            >
              <div className="glass-card relative w-[215px] lg:w-[258px] overflow-hidden rounded-2xl p-2.5">
                {!imgFailed ? (
                  <div
                    className="relative overflow-hidden rounded-xl aspect-[3/4]"
                    style={{ backgroundColor: "var(--bg-surface)" }}
                  >
                    <img
                      src={MASTER_PROFILE.portraitUrl}
                      alt={`Portrait of ${MASTER_PROFILE.fullName}`}
                      className="h-full w-full object-cover object-top"
                      width={208}
                      height={288}
                      loading="eager"
                      decoding="sync"
                      referrerPolicy="no-referrer"
                      onError={() => setImgFailed(true)}
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                  </div>
                ) : (
                  <div
                    className="flex aspect-[3/4] w-full items-center justify-center rounded-xl font-display text-5xl font-extrabold"
                    style={{ backgroundColor: "var(--bg-surface)", color: "var(--ink)" }}
                  >
                    GM<span style={{ color: "var(--accent)" }}>.</span>
                  </div>
                )}
                <div
                  className="mt-2.5 flex items-center justify-between px-1 font-mono text-[10px] uppercase tracking-[0.16em]"
                  style={{ color: "var(--ink-muted)" }}
                >
                  <span>Girish M.</span>
                  <span style={{ color: "var(--accent-text)" }}>{MASTER_PROFILE.gradYears}</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Secondary Intro Block */}
          <motion.div
            style={{
              opacity: secondaryOpacity,
              y: secondaryY,
              borderTop: "1px solid var(--border-hairline)",
            }}
            className="mt-9 sm:mt-11 pt-5 will-change-transform"
          >
            <div
              className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.22em]"
              style={{ color: "var(--ink-muted)" }}
            >
              <span style={{ color: "var(--accent-text)" }}>WHAT I DO</span>
              <span aria-hidden="true" style={{ color: "var(--ink-dim)" }}>
                |
              </span>
              <span>{MASTER_PROFILE.location}</span>
              <span aria-hidden="true" style={{ color: "var(--ink-dim)" }}>
                |
              </span>
              <span>{MASTER_PROFILE.status}</span>
            </div>

            <div className="mt-2.5 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <h2
                className="font-display text-2xl sm:text-4xl font-bold uppercase tracking-[0.04em] text-balance"
                style={{ color: "var(--ink)" }}
              >
                Turning messy data into audited decisions
              </h2>
              <p
                className="max-w-[46ch] text-sm leading-relaxed"
                style={{ color: "var(--ink-muted)" }}
              >
                {MASTER_PROFILE.tagline} — backed by reproducible pipelines, automated tests, and honest limits.
              </p>
            </div>
          </motion.div>

          {/* 4 Verified Key Metrics Row scrubbed sequentially */}
          <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {MASTER_HERO_METRICS.map((metric, idx) => (
              <motion.div
                key={metric.label}
                style={{ y: metricTransforms[idx].y, opacity: metricTransforms[idx].opacity }}
                className="glass-card rounded-xl p-4 sm:p-5 flex flex-col justify-between gap-1.5 will-change-transform"
              >
                <div className="flex items-start justify-between gap-2">
                  <span
                    className="font-mono text-2xl sm:text-3xl font-semibold tracking-tight tabular-nums"
                    style={{ color: "var(--ink)" }}
                  >
                    {metric.value}
                  </span>
                  <ArrowDownRight
                    size={15}
                    className="shrink-0 mt-1"
                    style={{ color: "var(--accent)" }}
                    aria-hidden="true"
                  />
                </div>
                <span
                  className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em]"
                  style={{ color: "var(--ink-muted)" }}
                >
                  {metric.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
