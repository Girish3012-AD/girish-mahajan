import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { MASTER_SOCIAL_LINKS, MASTER_TIMELINE } from "../../data/masterPortfolio";

export function JourneyBand() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 55%"],
  });
  const lineScaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });

  return (
    <section
      id="journey"
      className="relative z-10 py-20 sm:py-28 scroll-mt-16"
      aria-label="Journey, Timeline, and Social Links"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div>
          <p
            className="font-mono text-xs uppercase tracking-[0.24em]"
            style={{ color: "var(--accent-text)" }}
          >
            05 / JOURNEY &amp; TIMELINE
          </p>
          <h2
            className="mt-2 font-display text-4xl sm:text-6xl md:text-7xl font-extrabold uppercase tracking-[0.05em] text-balance"
            style={{ color: "var(--ink)" }}
          >
            MY JOURNEY<span style={{ color: "var(--accent)" }}>.</span>
          </h2>
          <p
            className="mt-3 max-w-[58ch] text-base leading-relaxed"
            style={{ color: "var(--ink-muted)" }}
          >
            From starting Computer Science at RCPIT to building audited BI pipelines, geospatial
            AI, and i Labs digital products.
          </p>

          {/* Vertical Scroll-Progress Timeline Line + All Milestones */}
          <div ref={timelineRef} className="relative mt-12 pl-7 sm:pl-10">
            {/* Base hairline vertical rail */}
            <div
              className="absolute left-2 sm:left-3 top-2 bottom-2 w-[2px]"
              style={{ backgroundColor: "var(--border-hairline)" }}
              aria-hidden="true"
            />
            {/* Physically filling scroll-driven vertical line */}
            <motion.div
              style={{
                scaleY: lineScaleY,
                transformOrigin: "50% 0%",
                background:
                  "linear-gradient(180deg, var(--accent-deep), var(--accent), var(--accent-bright))",
                boxShadow: "0 0 12px var(--accent-glow)",
              }}
              className="absolute left-2 sm:left-3 top-2 bottom-2 w-[2px] will-change-transform"
              aria-hidden="true"
            />

            <div className="space-y-6">
              {MASTER_TIMELINE.map((milestone, idx) => (
                <motion.article
                  key={milestone.id}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: Math.min(idx * 0.04, 0.2), ease: [0.16, 1, 0.3, 1] }}
                  className="glass-card relative rounded-2xl p-5 sm:p-6"
                >
                  {/* Milestone node dot on timeline rail */}
                  <span
                    className="absolute -left-[25px] sm:-left-[33px] top-6 h-3 w-3 rounded-full"
                    style={{
                      backgroundColor: "var(--accent)",
                      boxShadow: "0 0 0 4px var(--bg-base), 0 0 12px var(--accent-glow)",
                    }}
                    aria-hidden="true"
                  />

                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span
                      className="font-mono text-sm font-semibold tracking-[0.08em] tabular-nums"
                      style={{ color: "var(--accent-text)" }}
                    >
                      {milestone.period}
                    </span>
                    <span
                      className="rounded px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em]"
                      style={{
                        border: "1px solid var(--border-hairline)",
                        color: "var(--ink-muted)",
                      }}
                    >
                      {milestone.tag}
                    </span>
                  </div>

                  <h3
                    className="mt-1.5 font-display text-xl sm:text-2xl font-bold uppercase tracking-[0.03em]"
                    style={{ color: "var(--ink)" }}
                  >
                    {milestone.organization}
                  </h3>
                  <p
                    className="font-mono text-xs uppercase tracking-[0.1em]"
                    style={{ color: "var(--ink-muted)" }}
                  >
                    {milestone.role}
                  </p>
                  <p
                    className="mt-2.5 text-sm leading-relaxed"
                    style={{ color: "var(--ink-secondary)" }}
                  >
                    {milestone.summary}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>

          {/* All 7 Verified Social, Coding & Cloud Links */}
          <div className="mt-16">
            <p
              className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-[0.1em]"
              style={{ color: "var(--ink)" }}
            >
              FIND ME HERE<span style={{ color: "var(--accent)" }}>.</span>
            </p>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {MASTER_SOCIAL_LINKS.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card group flex items-center justify-between gap-3 rounded-xl px-5 py-4"
                >
                  <div className="min-w-0">
                    <div
                      className="font-mono text-xs font-semibold uppercase tracking-[0.18em]"
                      style={{ color: "var(--ink)" }}
                    >
                      {social.label}
                    </div>
                    <div
                      className="mt-0.5 truncate font-mono text-[11px]"
                      style={{ color: "var(--ink-muted)" }}
                    >
                      {social.handle}
                    </div>
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    style={{ color: "var(--accent-text)" }}
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
