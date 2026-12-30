import { useEffect, useRef, useState } from "react";
import { GitBranch, Layers, ShieldCheck, TrendingUp } from "lucide-react";
import { STATS_STRIP, type StatMetric } from "../data/portfolio";

function StatIcon({ type }: { type: StatMetric["icon"] }) {
  switch (type) {
    case "layers":
      return <Layers size={15} strokeWidth={1.75} aria-hidden="true" />;
    case "trending":
      return <TrendingUp size={15} strokeWidth={1.75} aria-hidden="true" />;
    case "shield":
      return <ShieldCheck size={15} strokeWidth={1.75} aria-hidden="true" />;
    case "git":
      return <GitBranch size={15} strokeWidth={1.75} aria-hidden="true" />;
  }
}

function CountUpValue({ stat, active }: { stat: StatMetric; active: boolean }) {
  const [val, setVal] = useState<number>(stat.numericTarget ?? 0);

  useEffect(() => {
    if (stat.numericTarget === undefined || !active) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setVal(stat.numericTarget);
      return;
    }

    const target = stat.numericTarget;
    const duration = 650;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(target * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [stat.numericTarget, active]);

  if (stat.numericTarget === undefined) {
    return <>{stat.displayValue}</>;
  }
  return <>{val}</>;
}

export function StatsStrip() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} className="stats-strip" aria-label="Verified portfolio metrics">
      <div className="container">
        <div className="stats-grid">
          {STATS_STRIP.map((stat) => (
            <div key={stat.id} className="stat-cell">
              <div className="stat-top">
                <StatIcon type={stat.icon} />
                <span>{stat.label}</span>
              </div>
              <div className="stat-value">
                <CountUpValue stat={stat} active={visible} />
              </div>
              <div className="stat-detail">{stat.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
