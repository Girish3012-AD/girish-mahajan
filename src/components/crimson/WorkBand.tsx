import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Database,
  SendHorizontal,
  ShieldCheck,
  X,
} from "lucide-react";
import { usePortfolioTheme } from "../../context/ThemeContext";
import {
  FLOATING_SHOWCASE_FRAMES,
  MASTER_PROFILE,
  MASTER_PROJECTS,
  type UnifiedProject,
} from "../../data/masterPortfolio";
import {
  PROJECT_PIPELINES,
  type NodeStageId,
  type PipelineNode,
} from "../../data/pipelineData";

type FilterCategory = "All" | "Data/ML" | "Web" | "i Labs";
const FILTER_OPTIONS: readonly FilterCategory[] = ["All", "Data/ML", "Web", "i Labs"];

function getStageIcon(id: NodeStageId) {
  switch (id) {
    case "input":
      return Database;
    case "engine":
      return Cpu;
    case "audit":
      return ShieldCheck;
    case "output":
      return SendHorizontal;
  }
}

function buildCurvePath(from: PipelineNode, to: PipelineNode): string {
  const mx = (from.x + to.x) / 2;
  return `M ${from.x} ${from.y} C ${mx} ${from.y}, ${mx} ${to.y}, ${to.x} ${to.y}`;
}

export function WorkBand() {
  const pipelineTrackRef = useRef<HTMLDivElement>(null);
  const floatTrackRef = useRef<HTMLDivElement>(null);
  const { themeMeta } = usePortfolioTheme();

  const [activePipelineIdx, setActivePipelineIdx] = useState(0);
  const [activeNodeId, setActiveNodeId] = useState<NodeStageId>("engine");
  const [scrollStageIdx, setScrollStageIdx] = useState(1);
  const [filter, setFilter] = useState<FilterCategory>("All");
  const [modalProject, setModalProject] = useState<UnifiedProject | null>(null);
  const [modalGalleryIdx, setModalGalleryIdx] = useState(0);

  // Scroll timeline for interactive node map
  const { scrollYProgress } = useScroll({
    target: pipelineTrackRef,
    offset: ["start start", "end end"],
  });
  const wireProgress = useTransform(scrollYProgress, [0.05, 0.85], [0, 1]);
  const canvasGlowOpacity = useTransform(scrollYProgress, [0, 0.3, 0.85, 1], [0.25, 0.85, 0.85, 0.35]);

  // Scroll timeline for floating horizontal preview frames
  const { scrollYProgress: floatProgress } = useScroll({
    target: floatTrackRef,
    offset: ["start end", "end start"],
  });
  const floatTrackX = useTransform(floatProgress, [0.08, 0.92], ["4%", "-32%"]);
  const floatTrackTilt = useTransform(floatProgress, [0.1, 0.5, 0.9], [1.2, 0, -1.2]);

  useEffect(() => {
    const stages: NodeStageId[] = ["input", "engine", "audit", "output"];
    const unsub = scrollYProgress.on("change", (v) => {
      const idx = Math.min(3, Math.max(0, Math.floor(v * 4.2)));
      setScrollStageIdx(idx);
      if (v > 0.02 && v < 0.98) {
        setActiveNodeId(stages[idx]);
      }
    });
    return () => unsub();
  }, [scrollYProgress]);

  useEffect(() => {
    if (!modalProject) return;
    setModalGalleryIdx(0);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalProject(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modalProject]);

  const currentPipeline = PROJECT_PIPELINES[activePipelineIdx] ?? PROJECT_PIPELINES[0];
  const activeNode =
    currentPipeline.nodes.find((n) => n.id === activeNodeId) ?? currentPipeline.nodes[0];

  const handleSelectPipeline = (idx: number) => {
    setActivePipelineIdx(idx);
    setActiveNodeId("input");
  };

  const openBySlug = (slug: string) => {
    const found = MASTER_PROJECTS.find((p) => p.slug === slug);
    if (found) setModalProject(found);
  };

  const filteredProjects =
    filter === "All"
      ? MASTER_PROJECTS
      : MASTER_PROJECTS.filter((p) => p.category === filter);

  return (
    <section
      id="work"
      className="relative z-10 scroll-mt-16"
      aria-label="Interactive Project Data Pipelines and Complete Showcase"
    >
      {/* Part A: Sticky Interactive Node-Map Pipeline */}
      <div ref={pipelineTrackRef} className="relative md:min-h-[185vh]">
        <div className="md:sticky md:top-0 md:flex md:min-h-screen md:flex-col md:justify-center py-20 md:py-14">
          <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p
                  className="font-mono text-xs uppercase tracking-[0.24em]"
                  style={{ color: "var(--accent-text)" }}
                >
                  02 / INTERACTIVE PIPELINE &amp; SHOWCASE
                </p>
                <h2
                  className="mt-1.5 font-display text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-[0.04em] text-balance"
                  style={{ color: "var(--ink)" }}
                >
                  THINGS I&apos;VE BUILT<span style={{ color: "var(--accent)" }}>.</span>
                </h2>
              </div>

              {/* Pipeline Switcher Tabs */}
              <div
                className="flex flex-wrap gap-1.5 rounded-xl p-1.5 backdrop-blur-md"
                style={{
                  border: "1px solid var(--border-hairline)",
                  backgroundColor: "var(--glass-bg)",
                }}
                role="tablist"
                aria-label="Select project pipeline"
              >
                {PROJECT_PIPELINES.map((item, idx) => {
                  const isSelected = idx === activePipelineIdx;
                  return (
                    <button
                      key={item.project.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => handleSelectPipeline(idx)}
                      className={`min-h-[36px] whitespace-nowrap rounded-lg px-3 py-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] transition-all cursor-pointer ${
                        isSelected ? "theme-btn-primary" : ""
                      }`}
                      style={
                        isSelected
                          ? { boxShadow: "0 0 18px var(--accent-glow)" }
                          : { color: "var(--ink-muted)" }
                      }
                    >
                      {item.tabLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Node-Map Canvas */}
            <div
              className="relative mt-6 overflow-hidden rounded-2xl backdrop-blur-md shadow-[0_24px_60px_rgba(0,0,0,0.22)]"
              style={{
                border: "1px solid var(--border-hairline)",
                backgroundColor: "var(--bg-canvas)",
              }}
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-35"
                style={{
                  backgroundImage: "radial-gradient(var(--dot-grid) 1px, transparent 1px)",
                  backgroundSize: "24px 24px",
                }}
                aria-hidden="true"
              />
              <motion.div
                style={{ opacity: canvasGlowOpacity, background: "var(--canvas-radial)" }}
                className="pointer-events-none absolute inset-0"
                aria-hidden="true"
              />

              {/* Top Pipeline Meta Strip */}
              <div
                className="relative z-10 flex flex-wrap items-center justify-between gap-3 px-5 py-3.5"
                style={{ borderBottom: "1px solid var(--border-subtle)" }}
              >
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3
                    className="font-display text-xl sm:text-2xl font-bold uppercase tracking-[0.04em]"
                    style={{ color: "var(--ink)" }}
                  >
                    {currentPipeline.project.title}
                  </h3>
                  <span
                    className="font-mono text-xs tabular-nums"
                    style={{ color: "var(--accent-text)" }}
                  >
                    {currentPipeline.headlineMetric}
                  </span>
                </div>
                <span
                  className="font-mono text-[10px] uppercase tracking-[0.18em] tabular-nums"
                  style={{ color: "var(--ink-muted)" }}
                >
                  Stage {scrollStageIdx + 1}/4 · Click any node
                </span>
              </div>

              {/* Desktop SVG Node Graph Stage */}
              <div className="relative z-10 hidden md:block h-[300px] lg:h-[320px] w-full">
                <svg
                  viewBox="0 0 1000 320"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  <defs>
                    <filter id="pipelineSignalGlow" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="3.5" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {currentPipeline.edges.map((edge, idx) => {
                    const fromNode = currentPipeline.nodes.find((n) => n.id === edge.from)!;
                    const toNode = currentPipeline.nodes.find((n) => n.id === edge.to)!;
                    const d = buildCurvePath(fromNode, toNode);
                    const isHighlighted =
                      edge.from === activeNodeId || edge.to === activeNodeId;

                    return (
                      <g key={`${edge.from}-${edge.to}`}>
                        <path
                          d={d}
                          fill="none"
                          stroke="var(--border-hairline)"
                          strokeWidth="2"
                          strokeDasharray="6 6"
                        />
                        <motion.path
                          d={d}
                          fill="none"
                          stroke={isHighlighted ? themeMeta.accentSoftHex : themeMeta.accentHex}
                          strokeWidth={isHighlighted ? 3 : 2.2}
                          style={{ pathLength: wireProgress }}
                          filter="url(#pipelineSignalGlow)"
                        />
                        <circle
                          r="4"
                          fill={themeMeta.mode === "light" ? themeMeta.accentHex : "#ffffff"}
                          filter="url(#pipelineSignalGlow)"
                        >
                          <animateMotion
                            dur={`${2.6 + idx * 0.35}s`}
                            repeatCount="indefinite"
                            path={d}
                          />
                        </circle>
                      </g>
                    );
                  })}
                </svg>

                {currentPipeline.nodes.map((node) => {
                  const Icon = getStageIcon(node.id);
                  const isSelected = node.id === activeNode.id;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setActiveNodeId(node.id)}
                      style={{
                        left: `${(node.x / 1000) * 100}%`,
                        top: `${(node.y / 320) * 100}%`,
                        transform: isSelected
                          ? "translate(-50%, -50%) scale(1.04)"
                          : "translate(-50%, -50%)",
                        borderColor: isSelected ? "var(--accent)" : "var(--border-hairline)",
                        backgroundColor: isSelected ? "var(--bg-node-active)" : "var(--bg-node)",
                        boxShadow: isSelected ? "0 0 28px var(--accent-glow-soft)" : "none",
                      }}
                      className="absolute w-[188px] lg:w-[205px] rounded-xl border p-3.5 text-left transition-all duration-200 cursor-pointer backdrop-blur-md"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em]"
                          style={{ color: isSelected ? "var(--accent-text)" : node.accent }}
                        >
                          {node.code} · {node.stage}
                        </span>
                        <Icon
                          size={14}
                          style={{ color: isSelected ? "var(--accent-text)" : node.accent }}
                          aria-hidden="true"
                        />
                      </div>
                      <div
                        className="mt-1.5 font-display text-lg font-bold uppercase tracking-[0.03em] leading-tight"
                        style={{ color: "var(--ink)" }}
                      >
                        {node.title}
                      </div>
                      <div
                        className="mt-1 text-xs leading-snug"
                        style={{ color: "var(--ink-muted)" }}
                      >
                        {node.summary}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Mobile Vertical Pipeline Flow */}
              <div className="relative z-10 flex flex-col gap-3 p-4 md:hidden">
                {currentPipeline.nodes.map((node, idx) => {
                  const Icon = getStageIcon(node.id);
                  const isSelected = node.id === activeNode.id;
                  return (
                    <div key={node.id} className="flex flex-col items-stretch">
                      <button
                        type="button"
                        onClick={() => setActiveNodeId(node.id)}
                        className="rounded-xl border p-3.5 text-left transition-colors"
                        style={{
                          borderColor: isSelected ? "var(--accent)" : "var(--border-hairline)",
                          backgroundColor: isSelected ? "var(--bg-node-active)" : "var(--bg-node)",
                        }}
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em]"
                            style={{ color: isSelected ? "var(--accent-text)" : node.accent }}
                          >
                            {node.code} · {node.stage}
                          </span>
                          <Icon
                            size={14}
                            style={{ color: isSelected ? "var(--accent-text)" : node.accent }}
                            aria-hidden="true"
                          />
                        </div>
                        <div
                          className="mt-1 font-display text-lg font-bold uppercase"
                          style={{ color: "var(--ink)" }}
                        >
                          {node.title}
                        </div>
                        <div className="text-xs" style={{ color: "var(--ink-muted)" }}>
                          {node.summary}
                        </div>
                      </button>
                      {idx < currentPipeline.nodes.length - 1 && (
                        <div
                          className="mx-auto h-4 w-[2px]"
                          style={{ backgroundColor: "var(--accent-border)" }}
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Bottom Active Node Inspector Bar */}
              <div
                className="relative z-10 grid grid-cols-1 items-center gap-5 px-5 py-4 lg:grid-cols-12"
                style={{
                  borderTop: "1px solid var(--border-subtle)",
                  backgroundColor: "var(--bg-inspector)",
                }}
              >
                <div className="lg:col-span-7 min-w-0">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.16em]">
                    <span style={{ color: activeNode.accent }}>
                      {activeNode.code} · {activeNode.stage}
                    </span>
                    <span style={{ color: "var(--ink-dim)" }}>·</span>
                    <span style={{ color: "var(--ink-muted)" }}>{activeNode.spec}</span>
                  </div>
                  <p
                    className="mt-1.5 text-sm leading-relaxed"
                    style={{ color: "var(--ink-secondary)" }}
                  >
                    {activeNode.detail}
                  </p>
                </div>

                <div className="lg:col-span-5 flex flex-wrap items-center justify-start gap-3 lg:justify-end">
                  {currentPipeline.project.imageUrl && (
                    <button
                      type="button"
                      onClick={() => setModalProject(currentPipeline.project)}
                      className="hidden sm:block overflow-hidden rounded-lg bg-black w-28 aspect-[16/9] cursor-pointer"
                      style={{ border: "1px solid var(--border-hairline)" }}
                      aria-label={`Open ${currentPipeline.project.title} screenshot and breakdown`}
                    >
                      <img
                        src={currentPipeline.project.imageUrl}
                        alt={currentPipeline.project.imageAlt ?? currentPipeline.project.title}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-top"
                      />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => setModalProject(currentPipeline.project)}
                    className="theme-btn-primary inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] cursor-pointer whitespace-nowrap"
                  >
                    <span>Case Study</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </button>

                  {currentPipeline.project.repoUrl && (
                    <a
                      href={currentPipeline.project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] whitespace-nowrap"
                      style={{
                        border: "1px solid var(--border-strong)",
                        color: "var(--ink-secondary)",
                      }}
                    >
                      <span>GitHub</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Part B: Scroll-Synced Floating Preview Frames (Glide Horizontally in Depth) */}
      <div
        ref={floatTrackRef}
        className="relative overflow-hidden py-14 sm:py-20"
        style={{
          borderTop: "1px solid var(--border-subtle)",
          borderBottom: "1px solid var(--border-subtle)",
        }}
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8 mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p
              className="font-mono text-[11px] uppercase tracking-[0.22em]"
              style={{ color: "var(--accent-text)" }}
            >
              LIVE SCREENSHOT REEL
            </p>
            <h3
              className="mt-1 font-display text-2xl sm:text-4xl font-extrabold uppercase tracking-[0.04em]"
              style={{ color: "var(--ink)" }}
            >
              Scroll-synced project frames
            </h3>
          </div>
          <span
            className="font-mono text-[10px] uppercase tracking-[0.18em]"
            style={{ color: "var(--ink-muted)" }}
          >
            Click any frame for full details
          </span>
        </div>

        {/* Desktop horizontal scrubbed reel */}
        <motion.div
          style={{ x: floatTrackX, rotate: floatTrackTilt }}
          className="hidden md:flex gap-5 px-8 will-change-transform w-max"
        >
          {FLOATING_SHOWCASE_FRAMES.map((frame) => (
            <button
              key={frame.id}
              type="button"
              onClick={() => openBySlug(frame.projectSlug)}
              className="glass-card group relative w-[370px] lg:w-[420px] shrink-0 overflow-hidden rounded-2xl p-3 text-left cursor-pointer"
            >
              <div
                className="overflow-hidden rounded-xl aspect-[16/10]"
                style={{ backgroundColor: "var(--bg-surface)" }}
              >
                <img
                  src={frame.imageUrl}
                  alt={frame.imageAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="mt-3 flex items-center justify-between gap-3 px-1">
                <div className="min-w-0">
                  <div
                    className="font-display text-lg font-bold uppercase tracking-[0.03em] truncate"
                    style={{ color: "var(--ink)" }}
                  >
                    {frame.title}
                  </div>
                  <div
                    className="font-mono text-[10px] uppercase tracking-[0.14em]"
                    style={{ color: "var(--accent-text)" }}
                  >
                    {frame.metric}
                  </div>
                </div>
                <span
                  className="shrink-0 rounded px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em]"
                  style={{
                    border: "1px solid var(--border-hairline)",
                    color: "var(--ink-muted)",
                  }}
                >
                  {frame.badge}
                </span>
              </div>
            </button>
          ))}
        </motion.div>

        {/* Mobile horizontal swipe reel */}
        <div className="flex md:hidden gap-4 overflow-x-auto px-5 pb-2 snap-x snap-mandatory">
          {FLOATING_SHOWCASE_FRAMES.map((frame) => (
            <button
              key={frame.id}
              type="button"
              onClick={() => openBySlug(frame.projectSlug)}
              className="glass-card w-[82vw] max-w-[330px] shrink-0 snap-center overflow-hidden rounded-2xl p-2.5 text-left cursor-pointer"
            >
              <div
                className="overflow-hidden rounded-xl aspect-[16/10]"
                style={{ backgroundColor: "var(--bg-surface)" }}
              >
                <img
                  src={frame.imageUrl}
                  alt={frame.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="mt-2.5 px-1">
                <div
                  className="font-display text-base font-bold uppercase truncate"
                  style={{ color: "var(--ink)" }}
                >
                  {frame.title}
                </div>
                <div className="font-mono text-[10px]" style={{ color: "var(--accent-text)" }}>
                  {frame.metric}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Part C: Complete Verified Project Catalog (All 12 Builds Preserved) */}
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p
              className="font-mono text-[11px] uppercase tracking-[0.22em]"
              style={{ color: "var(--accent-text)" }}
            >
              COMPLETE CATALOG · {MASTER_PROJECTS.length} BUILDS
            </p>
            <h3
              className="mt-1 font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-[0.04em]"
              style={{ color: "var(--ink)" }}
            >
              All projects &amp; products<span style={{ color: "var(--accent)" }}>.</span>
            </h3>
            <p className="mt-1.5 max-w-[60ch] text-xs sm:text-sm" style={{ color: "var(--ink-muted)" }}>
              {MASTER_PROFILE.ilabsPrivacyNote}
            </p>
          </div>

          <div
            className="flex flex-wrap gap-1.5 rounded-xl p-1"
            style={{
              border: "1px solid var(--border-hairline)",
              backgroundColor: "var(--glass-bg)",
            }}
            role="tablist"
            aria-label="Filter projects by category"
          >
            {FILTER_OPTIONS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(cat)}
                  className={`rounded-lg px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap ${
                    active ? "theme-btn-primary" : ""
                  }`}
                  style={active ? undefined : { color: "var(--ink-muted)" }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.4, delay: (idx % 3) * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card flex flex-col justify-between rounded-2xl p-5"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span
                    className="font-mono text-[10px] uppercase tracking-[0.16em]"
                    style={{ color: "var(--accent-text)" }}
                  >
                    {project.category} · {project.year}
                  </span>
                  <span
                    className="font-mono text-[9px] uppercase tracking-[0.12em] rounded px-1.5 py-0.5 shrink-0"
                    style={{
                      border: "1px solid var(--border-subtle)",
                      color:
                        project.verificationStatus === "CONFIRMED"
                          ? "var(--ink-secondary)"
                          : "var(--accent-text)",
                    }}
                  >
                    {project.verificationStatus === "CONFIRMED" ? "Verified" : "In Progress"}
                  </span>
                </div>

                {project.imageUrl && (
                  <button
                    type="button"
                    onClick={() => setModalProject(project)}
                    className="mt-3 block w-full overflow-hidden rounded-xl aspect-[16/9] cursor-pointer"
                    style={{
                      border: "1px solid var(--border-subtle)",
                      backgroundColor: "var(--bg-surface)",
                    }}
                  >
                    <img
                      src={project.imageUrl}
                      alt={project.imageAlt ?? project.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-300 hover:scale-[1.03]"
                    />
                  </button>
                )}

                <h4
                  className="mt-3 font-display text-xl font-bold uppercase tracking-[0.03em] leading-snug"
                  style={{ color: "var(--ink)" }}
                >
                  {project.title}
                </h4>

                <p
                  className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em]"
                  style={{ color: "var(--ink-dim)" }}
                >
                  {project.headlineMetric}
                </p>

                <p
                  className="mt-2.5 text-xs sm:text-[13px] leading-relaxed"
                  style={{ color: "var(--ink-secondary)" }}
                >
                  {project.summary}
                </p>
              </div>

              <div className="mt-4 pt-3" style={{ borderTop: "1px solid var(--border-subtle)" }}>
                <p
                  className="font-mono text-[10px] leading-relaxed"
                  style={{ color: "var(--ink-muted)" }}
                >
                  {project.tags.slice(0, 5).join(" · ")}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setModalProject(project)}
                    className="theme-btn-primary inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] cursor-pointer"
                  >
                    <span>Details</span>
                    <ArrowRight size={12} aria-hidden="true" />
                  </button>
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[34px] items-center gap-1 rounded-lg px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em]"
                      style={{
                        border: "1px solid var(--border-hairline)",
                        color: "var(--ink-secondary)",
                      }}
                    >
                      <span>GitHub</span>
                      <ArrowUpRight size={12} aria-hidden="true" />
                    </a>
                  )}
                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[34px] items-center gap-1 rounded-lg px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em]"
                      style={{
                        border: "1px solid var(--accent-border)",
                        color: "var(--accent-text)",
                      }}
                    >
                      <span>Live</span>
                      <ArrowUpRight size={12} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Rich Case-Study Modal (Preserving Every Case Study Detail + Multi-Image Gallery) */}
      <AnimatePresence>
        {modalProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setModalProject(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${modalProject.title} breakdown`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm no-print"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl p-6 sm:p-8 shadow-2xl"
              style={{
                border: "1px solid var(--border-hairline)",
                backgroundColor: "var(--bg-surface)",
                color: "var(--ink)",
              }}
            >
              <div
                className="flex items-start justify-between gap-4 pb-5"
                style={{ borderBottom: "1px solid var(--border-subtle)" }}
              >
                <div>
                  <p
                    className="font-mono text-xs uppercase tracking-[0.14em] tabular-nums"
                    style={{ color: "var(--accent-text)" }}
                  >
                    {modalProject.track} · {modalProject.headlineMetric}
                  </p>
                  <h3
                    className="mt-1 font-display text-2xl sm:text-4xl font-extrabold uppercase tracking-[0.03em]"
                    style={{ color: "var(--ink)" }}
                  >
                    {modalProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModalProject(null)}
                  aria-label="Close project details"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg cursor-pointer"
                  style={{
                    border: "1px solid var(--border-hairline)",
                    backgroundColor: "var(--glass-bg)",
                    color: "var(--ink-secondary)",
                  }}
                >
                  <X size={18} />
                </button>
              </div>

              {/* Multi-Screenshot Gallery or Single Screenshot */}
              {modalProject.gallery && modalProject.gallery.length > 0 ? (
                <div className="mt-5">
                  <div
                    className="overflow-hidden rounded-xl"
                    style={{
                      border: "1px solid var(--border-hairline)",
                      backgroundColor: "var(--bg-base)",
                    }}
                  >
                    <img
                      src={modalProject.gallery[modalGalleryIdx].src}
                      alt={modalProject.gallery[modalGalleryIdx].alt}
                      className="w-full h-auto block"
                    />
                  </div>
                  <p className="mt-2 text-xs leading-relaxed" style={{ color: "var(--ink-muted)" }}>
                    <strong style={{ color: "var(--ink)" }}>
                      {modalProject.gallery[modalGalleryIdx].title}:
                    </strong>{" "}
                    {modalProject.gallery[modalGalleryIdx].caption}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {modalProject.gallery.map((shot, i) => (
                      <button
                        key={shot.title}
                        type="button"
                        onClick={() => setModalGalleryIdx(i)}
                        className={`rounded-md px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] cursor-pointer ${
                          i === modalGalleryIdx ? "theme-btn-primary" : ""
                        }`}
                        style={
                          i === modalGalleryIdx
                            ? undefined
                            : {
                                border: "1px solid var(--border-hairline)",
                                color: "var(--ink-muted)",
                              }
                        }
                      >
                        {i + 1}. {shot.title}
                      </button>
                    ))}
                  </div>
                </div>
              ) : modalProject.imageUrl ? (
                <div
                  className="mt-5 overflow-hidden rounded-xl"
                  style={{
                    border: "1px solid var(--border-hairline)",
                    backgroundColor: "var(--bg-base)",
                  }}
                >
                  <img
                    src={modalProject.imageUrl}
                    alt={modalProject.imageAlt ?? modalProject.title}
                    className="w-full h-auto block"
                  />
                </div>
              ) : null}

              <div className="mt-6 space-y-4">
                {(
                  [
                    ["01 · Problem", modalProject.caseStudy.problem],
                    ["02 · Data & Scope", modalProject.caseStudy.data],
                    ["03 · Approach", modalProject.caseStudy.approach],
                    modalProject.caseStudy.architecture
                      ? ["04 · Architecture", modalProject.caseStudy.architecture]
                      : null,
                    ["05 · Result & Evidence", modalProject.caseStudy.result],
                    modalProject.caseStudy.limitations
                      ? ["06 · Limitations", modalProject.caseStudy.limitations]
                      : null,
                    ["07 · Next Steps", modalProject.caseStudy.whatIWouldChange],
                  ].filter(Boolean) as Array<[string, string]>
                ).map(([label, text]) => (
                  <div
                    key={label}
                    className="pb-3.5 last:pb-0"
                    style={{ borderBottom: "1px solid var(--border-subtle)" }}
                  >
                    <h4
                      className="font-mono text-[11px] uppercase tracking-[0.2em]"
                      style={{ color: "var(--accent-text)" }}
                    >
                      {label}
                    </h4>
                    <p
                      className="mt-1 text-sm leading-relaxed"
                      style={{ color: "var(--ink-secondary)" }}
                    >
                      {text}
                    </p>
                  </div>
                ))}

                {modalProject.caseStudy.features && modalProject.caseStudy.features.length > 0 && (
                  <div className="pt-1">
                    <h4
                      className="font-mono text-[11px] uppercase tracking-[0.2em]"
                      style={{ color: "var(--accent-text)" }}
                    >
                      Key Features
                    </h4>
                    <ul className="mt-2 space-y-1 text-sm" style={{ color: "var(--ink-secondary)" }}>
                      {modalProject.caseStudy.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <span
                            className="mt-1.5 h-1.5 w-1.5 rounded-full shrink-0"
                            style={{ backgroundColor: "var(--accent)" }}
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div
                className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-5"
                style={{ borderTop: "1px solid var(--border-subtle)" }}
              >
                <p
                  className="font-mono text-[11px] uppercase tracking-[0.12em]"
                  style={{ color: "var(--ink-dim)" }}
                >
                  {modalProject.stack.join(" · ")}
                </p>
                {modalProject.repoUrl && (
                  <a
                    href={modalProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em]"
                    style={{
                      border: "1px solid var(--accent-border)",
                      backgroundColor: "var(--accent-tint)",
                      color: "var(--ink)",
                    }}
                  >
                    <span>GitHub Repo</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
