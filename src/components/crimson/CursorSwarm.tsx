import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion";
import { usePortfolioTheme } from "../../context/ThemeContext";

interface SwarmAgent {
  id: string;
  label: string;
  color: string;
  pillBg: string;
  pillText: string;
  border: string;
  glow: string;
  baseX: number; // %
  baseY: number; // %
  driftX: number;
  driftY: number;
  duration: number;
  depth: number;
  boxSize?: string;
}

const SWARM_AGENTS: SwarmAgent[] = [
  {
    id: "sql",
    label: "SQL",
    color: "#3b82f6",
    pillBg: "rgba(59, 130, 246, 0.16)",
    pillText: "#93c5fd",
    border: "rgba(96, 165, 250, 0.55)",
    glow: "0 0 18px rgba(59, 130, 246, 0.55)",
    baseX: 11,
    baseY: 28,
    driftX: 28,
    driftY: 18,
    duration: 9.5,
    depth: 0.025,
    boxSize: "48×14",
  },
  {
    id: "model",
    label: "Model",
    color: "#ec4899",
    pillBg: "rgba(236, 72, 153, 0.16)",
    pillText: "#f9a8d4",
    border: "rgba(244, 114, 182, 0.55)",
    glow: "0 0 18px rgba(236, 72, 153, 0.55)",
    baseX: 82,
    baseY: 23,
    driftX: -24,
    driftY: 22,
    duration: 10.8,
    depth: 0.035,
  },
  {
    id: "features",
    label: "Features",
    color: "#eab308",
    pillBg: "rgba(234, 179, 8, 0.15)",
    pillText: "#fde047",
    border: "rgba(250, 204, 21, 0.5)",
    glow: "0 0 18px rgba(234, 179, 8, 0.48)",
    baseX: 17,
    baseY: 70,
    driftX: 22,
    driftY: -20,
    duration: 11.4,
    depth: 0.02,
  },
  {
    id: "geospatial",
    label: "Geospatial",
    color: "#a855f7",
    pillBg: "rgba(168, 85, 247, 0.16)",
    pillText: "#d8b4fe",
    border: "rgba(192, 132, 252, 0.55)",
    glow: "0 0 18px rgba(168, 85, 247, 0.55)",
    baseX: 77,
    baseY: 64,
    driftX: -26,
    driftY: -16,
    duration: 12.2,
    depth: 0.03,
    boxSize: "89×14",
  },
  {
    id: "api",
    label: "API",
    color: "#f97316",
    pillBg: "rgba(249, 115, 22, 0.16)",
    pillText: "#fdba74",
    border: "rgba(251, 146, 60, 0.55)",
    glow: "0 0 18px rgba(249, 115, 22, 0.5)",
    baseX: 67,
    baseY: 36,
    driftX: 20,
    driftY: 16,
    duration: 8.8,
    depth: 0.04,
  },
  {
    id: "auditor",
    label: "Auditor",
    color: "#14b8a6",
    pillBg: "rgba(20, 184, 166, 0.16)",
    pillText: "#5eead4",
    border: "rgba(45, 212, 191, 0.55)",
    glow: "0 0 18px rgba(20, 184, 166, 0.5)",
    baseX: 31,
    baseY: 18,
    driftX: 18,
    driftY: 20,
    duration: 10.2,
    depth: 0.028,
  },
];

function PointerNode({
  agent,
  mx,
  my,
  isLight,
}: {
  agent: SwarmAgent;
  mx: MotionValue<number>;
  my: MotionValue<number>;
  isLight: boolean;
}) {
  const scaledX = useTransform(mx, (v) => v * agent.depth * 18);
  const scaledY = useTransform(my, (v) => v * agent.depth * 18);
  const springX = useSpring(scaledX, { stiffness: 70, damping: 18, mass: 0.8 });
  const springY = useSpring(scaledY, { stiffness: 70, damping: 18, mass: 0.8 });

  return (
    <motion.div
      style={{
        left: `${agent.baseX}%`,
        top: `${agent.baseY}%`,
        x: springX,
        y: springY,
      }}
      className="absolute hidden md:block pointer-events-none select-none"
    >
      <motion.div
        animate={{
          x: [0, agent.driftX, -agent.driftX * 0.6, 0],
          y: [0, agent.driftY, -agent.driftY * 0.5, 0],
        }}
        transition={{
          duration: agent.duration,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="flex items-start gap-1"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 18 18"
          fill="none"
          aria-hidden="true"
          style={{ filter: `drop-shadow(${agent.glow})` }}
        >
          <path
            d="M2.2 1.8L15.4 7.4L9.2 9.4L6.8 15.8L2.2 1.8Z"
            fill={agent.color}
            stroke="rgba(255,255,255,0.85)"
            strokeWidth="1"
            strokeLinejoin="round"
          />
        </svg>

        <div className="mt-2.5 flex flex-col items-start gap-1">
          <span
            className="inline-flex items-center px-2 py-0.5 rounded-full font-mono text-[10px] font-medium tracking-wide backdrop-blur-md"
            style={{
              backgroundColor: isLight ? "rgba(255,255,255,0.88)" : agent.pillBg,
              color: isLight ? agent.color : agent.pillText,
              border: `1px solid ${agent.border}`,
              boxShadow: isLight ? `0 4px 12px rgba(0,0,0,0.08)` : agent.glow,
            }}
          >
            {agent.label}
          </span>
          {agent.boxSize && (
            <span
              className="inline-flex items-center px-1.5 py-px rounded-[3px] border border-dashed font-mono text-[9px] tabular-nums"
              style={{
                borderColor: "var(--border-strong)",
                backgroundColor: "var(--hud-bg)",
                color: "var(--ink-muted)",
              }}
            >
              {agent.boxSize}
            </span>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export function CursorSwarm() {
  const [reduced, setReduced] = useState(false);
  const { themeMeta } = usePortfolioTheme();
  const isLight = themeMeta.mode === "light";
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);

    const onMove = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      mx.set((e.clientX - cx) / 14);
      my.set((e.clientY - cy) / 14);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      mq.removeEventListener("change", onChange);
      window.removeEventListener("mousemove", onMove);
    };
  }, [mx, my]);

  if (reduced) return null;

  return (
    <div
      className="fixed inset-0 z-[1] overflow-hidden pointer-events-none no-print"
      aria-hidden="true"
    >
      {/* Subtle wireframe bounding box indicators */}
      <div
        className="hidden lg:flex items-center gap-1.5 absolute top-[12%] left-[5%] px-2 py-0.5 border border-dashed font-mono text-[10px]"
        style={{
          borderColor: "var(--border-strong)",
          backgroundColor: "var(--glass-bg)",
          color: "var(--ink-muted)",
        }}
      >
        <span>Hero</span>
        <span style={{ color: "var(--ink-dim)" }}>·</span>
        <span className="tabular-nums">1440×820</span>
      </div>
      <div
        className="hidden lg:flex items-center gap-1.5 absolute top-[11%] right-[5%] px-2 py-0.5 border border-dashed font-mono text-[10px]"
        style={{
          borderColor: "var(--border-strong)",
          backgroundColor: "var(--glass-bg)",
          color: "var(--ink-muted)",
        }}
      >
        <span>Menu</span>
        <span style={{ color: "var(--ink-dim)" }}>·</span>
        <span className="tabular-nums">89×14</span>
      </div>

      {SWARM_AGENTS.map((agent) => (
        <PointerNode key={agent.id} agent={agent} mx={mx} my={my} isLight={isLight} />
      ))}
    </div>
  );
}
