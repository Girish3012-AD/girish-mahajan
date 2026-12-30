import { useCallback, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { AboutBand } from "./components/crimson/AboutBand";
import { ContactFooterBand } from "./components/crimson/ContactFooterBand";
import { CrimsonHero } from "./components/crimson/CrimsonHero";
import { CursorSwarm } from "./components/crimson/CursorSwarm";
import { JourneyBand } from "./components/crimson/JourneyBand";
import { MarqueeStrip } from "./components/crimson/MarqueeStrip";
import { PortfolioHeader } from "./components/crimson/PortfolioHeader";
import { PrintSummary } from "./components/crimson/PrintSummary";
import { ScrollPlaybackHud } from "./components/crimson/ScrollPlaybackHud";
import { SkillsBand } from "./components/crimson/SkillsBand";
import { ThemeSwitcher } from "./components/crimson/ThemeSwitcher";
import { TrackRecordBand } from "./components/crimson/TrackRecordBand";
import { WorkBand } from "./components/crimson/WorkBand";
import { ThemeProvider } from "./context/ThemeContext";
import { MARQUEE_ITEMS } from "./data/crimsonPortfolioData";

const SECTION_IDS = [
  "home",
  "about",
  "work",
  "skills",
  "track-record",
  "journey",
  "contact",
] as const;

export default function App() {
  const [activeId, setActiveId] = useState<string>("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0.05, 0.25, 0.5] }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveId(id);
    }
  }, []);

  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        {/* Clean 1-Page A4 Summary for Print / Save PDF */}
        <PrintSummary />

        {/* Interactive Multi-Theme Scroll-Driven Portfolio */}
        <div
          className="screen-portfolio relative min-h-screen"
          style={{ backgroundColor: "var(--bg-base)", color: "var(--ink)" }}
        >
          <div className="crimson-ambient-bg" aria-hidden="true" />
          <div className="grid-hairline-bg" aria-hidden="true" />

          <CursorSwarm />
          <ScrollPlaybackHud activeChapter={activeId} />
          <ThemeSwitcher />
          <PortfolioHeader activeId={activeId} />

          <main className="relative z-10">
            <CrimsonHero
              onViewWork={() => scrollTo("work")}
              onContact={() => scrollTo("contact")}
            />

            <MarqueeStrip items={MARQUEE_ITEMS} />

            <AboutBand />
            <WorkBand />
            <SkillsBand />
            <TrackRecordBand />
            <JourneyBand />

            <MarqueeStrip items={MARQUEE_ITEMS} reverse tone="crimson" />

            <ContactFooterBand />
          </main>
        </div>
      </MotionConfig>
    </ThemeProvider>
  );
}
