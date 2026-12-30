import { useState } from "react";
import { ArrowRight, Download } from "lucide-react";
import { SITE_PROFILE } from "../data/portfolio";
import { HeroBarChartSvg } from "./CanvaArtwork";

interface HeroSectionProps {
  onViewFeatured: () => void;
  onDownloadResume: () => void;
  onPreviewResume: () => void;
  onContact: () => void;
}

export function HeroSection({
  onViewFeatured,
  onDownloadResume,
  onPreviewResume,
}: HeroSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="home" className="hero-section" aria-label="Home and Introduction">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-left">
            <p className="canva-eyebrow">HELLO, I&apos;M GIRISH</p>

            <h1 className="hero-name">
              <span>GIRISH</span>
              <span>PRAKASH</span>
              <span>MAHAJAN</span>
            </h1>

            <p className="canva-sub-lime">
              BUILDING WITH DATA.
              <br />
              CREATING WITH TECHNOLOGY.
            </p>

            <p className="hero-tagline">
              Aspiring Data Analyst | Developer | AI &amp; ML Enthusiast
            </p>

            <p className="hero-statement">
              I enjoy understanding complex problems, exploring data, and building practical
              technology solutions that create meaningful impact.
            </p>

            <div className="hero-actions">
              <button type="button" className="btn btn--lime" onClick={onViewFeatured}>
                <span>Explore my projects</span>
                <ArrowRight size={14} aria-hidden="true" />
              </button>

              <button type="button" className="btn btn--outline-dark" onClick={onDownloadResume}>
                <Download size={14} aria-hidden="true" />
                <span>Download resume</span>
              </button>

              <button type="button" className="editorial-link-btn" onClick={onPreviewResume}>
                <span>Preview PDF</span>
              </button>
            </div>

            <div className="hero-meta-bar">
              <span>{SITE_PROFILE.location.toUpperCase()}</span>
              <span className="canva-lime">
                OPEN TO RELOCATING ACROSS INDIA FOR 2027 INTERNSHIPS &amp; ENTRY-LEVEL ROLES
              </span>
            </div>
          </div>

          <div className="hero-right">
            <div className="hero-halo-outer">
              <span className="hero-deco-sq hero-deco-sq--1" aria-hidden="true" />
              <span className="hero-deco-sq hero-deco-sq--2" aria-hidden="true" />
              <span className="hero-deco-glyph hero-deco-glyph--1" aria-hidden="true">{"</>"}</span>
              <span className="hero-deco-glyph hero-deco-glyph--2" aria-hidden="true">{"{}"}</span>

              <span className="hero-float-chip hero-chip--python" aria-hidden="true">Python</span>
              <span className="hero-float-chip hero-chip--ml" aria-hidden="true">Machine Learning</span>
              <span className="hero-float-chip hero-chip--powerbi" aria-hidden="true">Power BI</span>
              <span className="hero-float-chip hero-chip--sql" aria-hidden="true">SQL</span>
              <span className="hero-float-chip hero-chip--analytics" aria-hidden="true">Data Analytics</span>

              {!imgFailed ? (
                <div className="hero-portrait-frame">
                  <img
                    src={SITE_PROFILE.heroPortrait}
                    alt={`Portrait of ${SITE_PROFILE.fullName}`}
                    className="hero-portrait-img"
                    width={208}
                    height={288}
                    loading="eager"
                    decoding="sync"
                    fetchPriority="high"
                    onError={() => setImgFailed(true)}
                  />
                </div>
              ) : (
                <div className="hero-portrait-fallback" aria-label={SITE_PROFILE.name}>
                  GM<span className="accent-dot">.</span>
                </div>
              )}

              <HeroBarChartSvg />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
