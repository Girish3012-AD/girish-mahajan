import { useState } from "react";
import {
  BarChart3,
  Clock,
  Code2,
  Compass,
  FileCode2,
  ListChecks,
  MessageSquare,
  Search,
  Share2,
  Target,
} from "lucide-react";
import { SITE_PROFILE } from "../data/portfolio";
import { CtaBanner } from "./CanvaArtwork";

const OBJECTIVES = [
  { icon: BarChart3, label: "Data Analytics" },
  { icon: Clock, label: "Business Intelligence" },
  { icon: Share2, label: "AI & Machine Learning" },
  { icon: Code2, label: "Software Development" },
];

const STRENGTHS = [
  { icon: Compass, label: "Analytical Thinking" },
  { icon: Target, label: "Problem Solving" },
  { icon: Search, label: "Research & Exploration" },
  { icon: ListChecks, label: "Continuous Learning" },
  { icon: FileCode2, label: "Technical Development" },
  { icon: MessageSquare, label: "Communication" },
];

const PRINCIPLES = [
  { num: "01", text: "Understand before building." },
  { num: "02", text: "Learn by experimenting." },
  { num: "03", text: "Build practical solutions." },
  { num: "04", text: "Improve through feedback." },
];

export function AboutSection({ onExploreProjects }: { onExploreProjects?: () => void }) {
  const [imgFailed, setImgFailed] = useState(false);

  const jumpProjects = () => {
    if (onExploreProjects) {
      onExploreProjects();
    } else {
      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="about" className="section-band" aria-label="About Me">
      <div className="container">
        {/* 01 / ABOUT ME */}
        <div className="canva-split-hero">
          <div>
            <p className="canva-eyebrow">01 / ABOUT ME</p>
            <h2 className="canva-h1" style={{ fontSize: "clamp(2.8rem, 5.4vw, 4.6rem)" }}>
              GET TO
              <br />
              KNOW ME<span className="accent-dot">.</span>
            </h2>
            <p className="canva-sub-lime">
              CURIOUS MIND. ANALYTICAL THINKER. BUILDER.
            </p>
            <p style={{ fontSize: "1.08rem", fontWeight: 700, color: "var(--ink)", lineHeight: 1.5, margin: "0 0 18px", maxWidth: "48ch" }}>
              I&apos;m {SITE_PROFILE.fullName}, a Computer Science and Engineering student
              specializing in Data Science at {SITE_PROFILE.institution}.
            </p>
            <div style={{ width: "44px", height: "2px", background: "var(--accent)", marginBottom: "18px" }} />
            <div className="canva-lead" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <p style={{ margin: 0 }}>
                I enjoy understanding complex problems, exploring data, experimenting with
                technology, and building practical solutions.
              </p>
              <p style={{ margin: 0 }}>
                My interests span Data Analytics, Business Intelligence, Software Development,
                Artificial Intelligence, and Machine Learning.
              </p>
              <p style={{ margin: 0 }}>
                I believe that understanding a problem deeply is the first step towards solving it
                effectively.
              </p>
            </div>
          </div>

          <aside className="canva-about-profile">
            <div className="mono" style={{ fontSize: "0.68rem", color: "var(--ink-muted)", letterSpacing: "0.1em" }}>
              {"</>"} PROFILE
            </div>
            <div className="canva-about-photo-wrap">
              {!imgFailed ? (
                <img
                  src={SITE_PROFILE.heroPortrait}
                  alt={`Portrait of ${SITE_PROFILE.fullName}`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                />
              ) : (
                <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display)", fontSize: "2.5rem", fontWeight: 800 }}>
                  GM.
                </div>
              )}
            </div>
            <div className="canva-card" style={{ padding: "18px 20px" }}>
              <div className="field-label" style={{ marginBottom: "4px" }}>STUDYING</div>
              <div style={{ fontWeight: 700, fontSize: "0.94rem", color: "var(--ink)", marginBottom: "12px" }}>
                Computer Science &amp; Engineering, Data Science
              </div>
              <div className="field-label" style={{ marginBottom: "4px" }}>INSTITUTE</div>
              <div style={{ fontWeight: 700, fontSize: "0.92rem", color: "var(--ink)" }}>
                {SITE_PROFILE.institution}
              </div>
            </div>
          </aside>
        </div>

        {/* 02 / PHILOSOPHY */}
        <div className="canva-card canva-card--wide">
          <p className="canva-eyebrow">02 / PHILOSOPHY</p>
          <div className="canva-philosophy-grid">
            <h3 className="canva-h2" style={{ fontSize: "clamp(1.75rem, 3.3vw, 2.75rem)" }}>
              UNDERSTANDING PROBLEMS IS THE FIRST STEP{" "}
              <span className="canva-lime">TO SOLVING THEM.</span>
            </h3>
            <p className="canva-philosophy-divider" style={{ margin: 0 }}>
              I focus on understanding the actual problem before choosing a technology or developing
              a solution. I value research, logical thinking, experimentation, and continuous
              improvement.
            </p>
          </div>
        </div>

        {/* 03 / OBJECTIVE */}
        <div className="canva-block-gap">
          <div className="section-header" style={{ marginBottom: "22px" }}>
            <div>
              <p className="canva-eyebrow">03 / OBJECTIVE</p>
              <h3 className="canva-h2">
                WHAT I&apos;M WORKING
                <br />
                TOWARDS
              </h3>
            </div>
            <p className="section-lede">
              Building practical technical solutions, developing strong analytical skills, and
              applying data and technology to solve meaningful real-world problems.
            </p>
          </div>

          <div className="canva-grid-4">
            {OBJECTIVES.map(({ icon: Icon, label }) => (
              <div key={label} className="canva-icon-card">
                <Icon size={24} strokeWidth={1.7} aria-hidden="true" />
                <strong>{label}</strong>
              </div>
            ))}
          </div>
        </div>

        {/* 04 / STRENGTHS */}
        <div className="canva-block-gap">
          <p className="canva-eyebrow">04 / STRENGTHS</p>
          <h3 className="canva-h2" style={{ marginBottom: "22px" }}>CORE STRENGTHS</h3>
          <div className="canva-grid-3">
            {STRENGTHS.map(({ icon: Icon, label }) => (
              <div key={label} className="canva-icon-card">
                <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
                <strong>{label}</strong>
              </div>
            ))}
          </div>
        </div>

        {/* 05 / PRINCIPLES */}
        <div className="canva-block-gap">
          <p className="canva-eyebrow">05 / PRINCIPLES</p>
          <h3 className="canva-h2" style={{ marginBottom: "22px" }}>HOW I WORK</h3>
          <div className="canva-grid-4">
            {PRINCIPLES.map((item) => (
              <div key={item.num} className="canva-principle-col">
                <div className="canva-principle-num">{item.num}</div>
                <p style={{ margin: 0, fontWeight: 700, fontSize: "0.94rem", color: "var(--ink)", lineHeight: 1.4 }}>
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        <CtaBanner
          line1="CURIOUS TODAY."
          line2="BUILDING BETTER"
          line3="SOLUTIONS TOMORROW."
          buttonLabel="Explore my projects"
          onAction={jumpProjects}
        />
      </div>
    </section>
  );
}
