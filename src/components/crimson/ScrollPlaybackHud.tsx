import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

const CHAPTERS = [
  { id: "home", code: "00", label: "INTRO" },
  { id: "about", code: "01", label: "ABOUT" },
  { id: "work", code: "02", label: "PIPELINE" },
  { id: "skills", code: "03", label: "TOOLKIT" },
  { id: "track-record", code: "04", label: "PROOF" },
  { id: "journey", code: "05", label: "JOURNEY" },
  { id: "contact", code: "06", label: "CONTACT" },
] as const;

export function ScrollPlaybackHud({ activeChapter }: { activeChapter: string }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const unsub = scrollYProgress.on("change", (v) => {
      setPercent(Math.round(Math.min(1, Math.max(0, v)) * 100));
    });
    return () => unsub();
  }, [scrollYProgress]);

  const currentIdx = Math.max(
    0,
    CHAPTERS.findIndex((c) => c.id === activeChapter)
  );
  const current = CHAPTERS[currentIdx] ?? CHAPTERS[0];

  const jumpTo = (id: string) => {
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      {/* Continuous top playback scrubber bar */}
      <div
        className="fixed top-0 inset-x-0 z-50 h-[2px] pointer-events-none no-print"
        style={{ backgroundColor: "var(--border-subtle)" }}
        aria-hidden="true"
      >
        <motion.div
          style={{
            scaleX,
            transformOrigin: "0% 50%",
            background: "linear-gradient(90deg, var(--accent-deep), var(--accent), var(--accent-bright))",
            boxShadow: "0 0 12px var(--accent-glow)",
          }}
          className="h-full w-full"
        />
      </div>

      {/* Bottom-left minimal cinema chapter scrubber (desktop/tablet) */}
      <aside
        className="fixed bottom-5 left-5 z-40 hidden lg:flex items-center gap-3 rounded-full px-3.5 py-2 backdrop-blur-md shadow-[0_12px_32px_rgba(0,0,0,0.22)] no-print"
        style={{
          border: "1px solid var(--border-hairline)",
          backgroundColor: "var(--hud-bg)",
        }}
        aria-label="Scroll chapter navigation"
      >
        <span
          className="font-mono text-[10px] font-semibold tracking-[0.18em] tabular-nums"
          style={{ color: "var(--accent-text)" }}
        >
          {current.code}
        </span>
        <span
          className="font-mono text-[10px] uppercase tracking-[0.2em] min-w-[66px]"
          style={{ color: "var(--ink)" }}
        >
          {current.label}
        </span>

        <div className="flex items-center gap-1.5" role="tablist" aria-label="Jump to section">
          {CHAPTERS.map((chap) => {
            const isActive = chap.id === current.id;
            return (
              <button
                key={chap.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Jump to ${chap.label}`}
                title={chap.label}
                onClick={() => jumpTo(chap.id)}
                className="h-1.5 rounded-full transition-all duration-200 cursor-pointer"
                style={{
                  width: isActive ? 20 : 6,
                  backgroundColor: isActive ? "var(--accent)" : "var(--border-strong)",
                  boxShadow: isActive ? "0 0 10px var(--accent-glow)" : "none",
                }}
              />
            );
          })}
        </div>

        <span
          className="font-mono text-[10px] tabular-nums w-8 text-right"
          style={{ color: "var(--ink-muted)" }}
        >
          {String(percent).padStart(2, "0")}%
        </span>
      </aside>
    </>
  );
}
