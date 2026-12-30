import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { MASTER_ABOUT_FACTS, MASTER_PROFILE } from "../../data/masterPortfolio";

const STATEMENT_WORDS = MASTER_PROFILE.about.intro.split(" ");

function ScrubWord({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.26em] will-change-[opacity]">
      {word}
    </motion.span>
  );
}

export function AboutBand() {
  const trackRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const factsY = useTransform(scrollYProgress, [0.0, 0.34], [38, 0]);
  const factsOpacity = useTransform(scrollYProgress, [0.0, 0.28], [0.3, 1]);
  const narrativeY = useTransform(scrollYProgress, [0.3, 0.72], [28, 0]);
  const narrativeOpacity = useTransform(scrollYProgress, [0.26, 0.66], [0.22, 1]);
  const eduY = useTransform(scrollYProgress, [0.46, 0.88], [32, 0]);
  const eduOpacity = useTransform(scrollYProgress, [0.42, 0.82], [0.25, 1]);
  const progressBar = useTransform(scrollYProgress, [0.02, 0.96], [0, 1]);

  return (
    <section
      ref={trackRef}
      id="about"
      className="relative z-10 md:min-h-[175vh] scroll-mt-16"
      aria-label="About and Education"
    >
      <div className="md:sticky md:top-0 md:flex md:min-h-screen md:flex-col md:justify-center py-20 md:py-14">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p
                className="font-mono text-xs uppercase tracking-[0.24em]"
                style={{ color: "var(--accent-text)" }}
              >
                01 / ABOUT &amp; EDUCATION
              </p>
              <h2
                className="mt-2 font-display text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-[0.1em] text-balance"
                style={{ color: "var(--ink)" }}
              >
                Background &amp; approach
              </h2>
            </div>

            <div className="hidden md:flex items-center gap-3">
              <span
                className="font-mono text-[10px] uppercase tracking-[0.18em]"
                style={{ color: "var(--ink-dim)" }}
              >
                Sequence
              </span>
              <div
                className="h-[2px] w-28 overflow-hidden"
                style={{ backgroundColor: "var(--border-hairline)" }}
              >
                <motion.div
                  style={{
                    scaleX: progressBar,
                    transformOrigin: "0% 50%",
                    backgroundColor: "var(--accent)",
                  }}
                  className="h-full w-full"
                />
              </div>
            </div>
          </div>

          {/* Quick-Fact Metadata Grid */}
          <motion.dl
            style={{ y: factsY, opacity: factsOpacity }}
            className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 will-change-transform"
          >
            {MASTER_ABOUT_FACTS.map((fact) => (
              <div key={fact.label} className="glass-card rounded-xl p-5 flex flex-col gap-2">
                <dt
                  className="font-mono text-[11px] uppercase tracking-[0.2em]"
                  style={{ color: "var(--ink-dim)" }}
                >
                  {fact.label}:
                </dt>
                <dd
                  className="text-sm font-medium leading-snug"
                  style={{ color: "var(--ink)" }}
                >
                  {fact.value}
                </dd>
              </div>
            ))}
          </motion.dl>

          {/* Word-by-word scrubbed editorial statement + problem solving */}
          <div
            className="mt-9 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 pt-8"
            style={{ borderTop: "1px solid var(--border-hairline)" }}
          >
            <p
              className="lg:col-span-7 text-xl sm:text-2xl md:text-[26px] font-semibold leading-[1.32] tracking-tight"
              style={{ color: "var(--ink)" }}
            >
              {STATEMENT_WORDS.map((word, idx) => {
                const start = 0.06 + (idx / STATEMENT_WORDS.length) * 0.54;
                const end = Math.min(0.88, start + 0.14);
                return (
                  <ScrubWord
                    key={`${word}-${idx}`}
                    word={word}
                    progress={scrollYProgress}
                    range={[start, end]}
                  />
                );
              })}
            </p>

            <motion.div
              style={{ y: narrativeY, opacity: narrativeOpacity }}
              className="lg:col-span-5 space-y-3 will-change-transform"
            >
              <p className="text-sm sm:text-[15px] leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
                {MASTER_PROFILE.about.problemSolving}
              </p>
              <p className="text-sm leading-relaxed" style={{ color: "var(--ink-muted)" }}>
                {MASTER_PROFILE.about.philosophy}
              </p>
            </motion.div>
          </div>

          {/* Education + Core Strengths Strip */}
          <motion.div
            style={{ y: eduY, opacity: eduOpacity }}
            className="mt-7 grid grid-cols-1 gap-4 lg:grid-cols-12 will-change-transform"
          >
            <div className="glass-card rounded-2xl p-5 sm:p-6 lg:col-span-7">
              <div className="flex items-start gap-3">
                <GraduationCap
                  size={20}
                  className="shrink-0 mt-0.5"
                  style={{ color: "var(--accent-text)" }}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p
                    className="font-mono text-[10px] uppercase tracking-[0.2em]"
                    style={{ color: "var(--accent-text)" }}
                  >
                    Education · {MASTER_PROFILE.gradYears}
                  </p>
                  <h3
                    className="mt-1 font-display text-xl sm:text-2xl font-bold uppercase tracking-[0.03em]"
                    style={{ color: "var(--ink)" }}
                  >
                    {MASTER_PROFILE.institution}
                  </h3>
                  <p className="text-xs sm:text-sm" style={{ color: "var(--ink-secondary)" }}>
                    {MASTER_PROFILE.degree} · {MASTER_PROFILE.university}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {MASTER_PROFILE.coursework.map((course) => (
                      <span
                        key={course}
                        className="rounded-md px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em]"
                        style={{
                          border: "1px solid var(--border-hairline)",
                          backgroundColor: "var(--bg-base)",
                          color: "var(--ink-secondary)",
                        }}
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-5 sm:p-6 lg:col-span-5 flex flex-col justify-between">
              <p
                className="font-mono text-[10px] uppercase tracking-[0.2em]"
                style={{ color: "var(--accent-text)" }}
              >
                Core Strengths
              </p>
              <ul className="mt-2.5 space-y-1.5 text-xs sm:text-[13px] leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
                {MASTER_PROFILE.about.strengths.map((s) => (
                  <li key={s} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full shrink-0" style={{ backgroundColor: "var(--accent)" }} aria-hidden="true" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
