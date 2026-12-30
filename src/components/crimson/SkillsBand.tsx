import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { MASTER_CAPABILITIES, MASTER_SKILLS_MATRIX } from "../../data/masterPortfolio";
import type { CapabilityItem } from "../../data/crimsonPortfolioData";

function CapabilityStageCard({
  cap,
  index,
  total,
  progress,
}: {
  cap: CapabilityItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = (index / total) * 0.68;
  const peak = start + 0.16;
  const opacity = useTransform(progress, [start, peak], [0.24, 1]);
  const y = useTransform(progress, [start, peak], [26, 0]);
  const scale = useTransform(progress, [start, peak], [0.96, 1]);

  return (
    <motion.article
      style={{ opacity, y, scale }}
      className="glass-card flex flex-col justify-between rounded-2xl p-6 will-change-transform"
    >
      <div>
        <span
          className="font-mono text-xs font-semibold tracking-[0.16em] tabular-nums"
          style={{ color: "var(--accent-text)" }}
        >
          {cap.index}
        </span>
        <h3
          className="mt-2 font-display text-2xl font-bold uppercase tracking-[0.04em]"
          style={{ color: "var(--ink)" }}
        >
          {cap.title}
        </h3>
        <p
          className="mt-2 text-sm leading-relaxed"
          style={{ color: "var(--ink-secondary)" }}
        >
          {cap.description}
        </p>
      </div>

      <p
        className="mt-4 pt-3 font-mono text-[11px] uppercase tracking-[0.14em]"
        style={{
          borderTop: "1px solid var(--border-subtle)",
          color: "var(--ink-muted)",
        }}
      >
        {cap.tools.join(" · ")}
      </p>
    </motion.article>
  );
}

export function SkillsBand() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const railScale = useTransform(scrollYProgress, [0.02, 0.92], [0, 1]);

  return (
    <section
      id="skills"
      className="relative z-10 scroll-mt-16"
      aria-label="Capabilities and Full Skills Matrix"
    >
      {/* Part A: Sticky Scroll-Driven 6 Capabilities */}
      <div ref={trackRef} className="relative md:min-h-[165vh]">
        <div className="md:sticky md:top-0 md:flex md:min-h-screen md:flex-col md:justify-center py-20 md:py-16">
          <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
            <div>
              <p
                className="font-mono text-xs uppercase tracking-[0.24em]"
                style={{ color: "var(--accent-text)" }}
              >
                03 / CAPABILITIES &amp; TOOLKIT
              </p>
              <h2
                className="mt-2 font-display text-4xl sm:text-6xl md:text-7xl font-extrabold uppercase tracking-[0.05em] text-balance"
                style={{ color: "var(--ink)" }}
              >
                THE TOOLKIT<span style={{ color: "var(--accent)" }}>.</span>
              </h2>
              <p
                className="mt-2 max-w-[60ch] text-base leading-relaxed"
                style={{ color: "var(--ink-muted)" }}
              >
                Python and SQL are where I spend most of my hours. VS Code and Git are always open.
              </p>
            </div>

            <div
              className="mt-7 h-[2px] w-full overflow-hidden"
              style={{ backgroundColor: "var(--border-hairline)" }}
              aria-hidden="true"
            >
              <motion.div
                style={{
                  scaleX: railScale,
                  transformOrigin: "0% 50%",
                  background:
                    "linear-gradient(90deg, var(--accent-deep), var(--accent), var(--accent-bright))",
                  boxShadow: "0 0 12px var(--accent-glow)",
                }}
                className="h-full w-full"
              />
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {MASTER_CAPABILITIES.map((cap, idx) => (
                <CapabilityStageCard
                  key={cap.index}
                  cap={cap}
                  index={idx}
                  total={MASTER_CAPABILITIES.length}
                  progress={scrollYProgress}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Part B: Complete Verified Technical Skills Matrix (All 6 Groups from skills.json) */}
      <div className="mx-auto max-w-6xl px-5 sm:px-8 pb-20">
        <div
          className="pt-10"
          style={{ borderTop: "1px solid var(--border-subtle)" }}
        >
          <p
            className="font-mono text-[11px] uppercase tracking-[0.22em]"
            style={{ color: "var(--accent-text)" }}
          >
            FULL VERIFIED SKILL MATRIX
          </p>
          <h3
            className="mt-1 font-display text-2xl sm:text-4xl font-extrabold uppercase tracking-[0.04em]"
            style={{ color: "var(--ink)" }}
          >
            Evidence-linked stack
          </h3>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {MASTER_SKILLS_MATRIX.map((group) => (
              <div key={group.group} className="glass-card rounded-2xl p-5">
                <h4
                  className="font-mono text-xs font-semibold uppercase tracking-[0.2em]"
                  style={{ color: "var(--accent-text)" }}
                >
                  {group.group}
                </h4>
                <ul className="mt-3.5 space-y-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-baseline justify-between gap-3 text-xs sm:text-[13px] pb-1.5 last:pb-0"
                      style={{ borderBottom: "1px solid var(--border-subtle)" }}
                    >
                      <span style={{ color: "var(--ink)" }}>{skill.name}</span>
                      <span
                        className="font-mono text-[10px] shrink-0"
                        style={{
                          color:
                            skill.status === "CONFIRMED"
                              ? "var(--ink-muted)"
                              : "var(--ink-dim)",
                        }}
                      >
                        {skill.proofLabel}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
