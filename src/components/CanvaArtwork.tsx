import { ArrowRight } from "lucide-react";

/* ---------- Closing CTA Banner (reused across Canva pages) ---------- */
interface CtaBannerProps {
  line1: string;
  line2: string;
  line3?: string;
  subtitle?: string;
  buttonLabel: string;
  onAction: () => void;
  href?: string;
}

export function CtaBanner({
  line1,
  line2,
  line3,
  subtitle,
  buttonLabel,
  onAction,
  href,
}: CtaBannerProps) {
  return (
    <div className="canva-cta-banner">
      <div>
        <div className="canva-cta-headline">
          <span>{line1}</span>
          <span className="canva-lime">{line2}</span>
          {line3 && <span className="canva-lime">{line3}</span>}
        </div>
        {subtitle && <p className="canva-cta-sub">{subtitle}</p>}
      </div>

      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--lime canva-cta-btn"
        >
          <span>{buttonLabel}</span>
          <ArrowRight size={15} aria-hidden="true" />
        </a>
      ) : (
        <button type="button" className="btn btn--lime canva-cta-btn" onClick={onAction}>
          <span>{buttonLabel}</span>
          <ArrowRight size={15} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

/* ---------- Horizontal Connected Step Timeline ---------- */
export interface StepItem {
  num: string;
  title: string;
  desc: string;
}

export function StepTimeline({
  steps,
  columns,
}: {
  steps: StepItem[];
  columns: 4 | 5 | 6;
}) {
  return (
    <div className={`canva-steps canva-steps--${columns}`}>
      {steps.map((step, i) => {
        const isLast = i === steps.length - 1;
        return (
          <div key={step.num} className="canva-step-item">
            <div className="canva-step-track">
              <span className={`canva-step-circle ${isLast ? "canva-step-circle--solid" : ""}`}>
                {step.num}
              </span>
              {!isLast && <span className="canva-step-line" aria-hidden="true" />}
            </div>
            <h4 className="canva-step-title">{step.title}</h4>
            <p className="canva-step-desc">{step.desc}</p>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- Hero Bottom-Right Rising Bars ---------- */
export function HeroBarChartSvg() {
  return (
    <svg
      className="hero-deco-bars"
      viewBox="0 0 88 96"
      fill="none"
      aria-hidden="true"
    >
      <rect x="4" y="64" width="10" height="32" rx="1" fill="#465D2D" />
      <rect x="24" y="48" width="10" height="48" rx="1" fill="#5D7B36" />
      <rect x="44" y="34" width="10" height="62" rx="1" fill="#739941" />
      <rect x="64" y="14" width="10" height="82" rx="1" fill="#9FD64D" />
      <rect x="52" y="44" width="18" height="18" stroke="#B4F056" strokeWidth="1.5" />
    </svg>
  );
}

/* ---------- Skills Code Terminal Card ---------- */
export function SkillsCodeCard() {
  return (
    <div className="canva-code-card" aria-label="Sample Python data science workflow">
      <div className="canva-code-dots" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <pre className="canva-code-body">
        <span className="canva-lime">import pandas as pd</span>
        {"\n"}
        <span className="canva-lime">import numpy as np</span>
        {"\n\n"}
        df = pd.read_csv(&quot;data.csv&quot;)
        {"\n"}
        df = df.dropna()
        {"\n\n"}
        df.describe()
        {"\n"}
        model.fit(X_train, y_train)
      </pre>
    </div>
  );
}

/* ---------- Analytics Hero Chart Card ---------- */
export function AnalyticsHeroChartSvg() {
  return (
    <div className="canva-visual-frame" aria-hidden="true">
      <div className="canva-code-dots" style={{ marginBottom: "10px" }}>
        <span />
        <span />
        <span />
      </div>
      <svg viewBox="0 0 360 190" fill="none" className="canva-svg-full">
        <line x1="16" y1="166" x2="344" y2="166" stroke="#24323F" strokeWidth="1.5" />
        <rect x="26" y="122" width="18" height="44" rx="2" fill="#32412E" />
        <rect x="54" y="108" width="18" height="58" rx="2" fill="#384B2F" />
        <rect x="82" y="114" width="18" height="52" rx="2" fill="#3E5431" />
        <rect x="110" y="96" width="18" height="70" rx="2" fill="#466033" />
        <rect x="138" y="88" width="18" height="78" rx="2" fill="#4D6B36" />
        <rect x="166" y="72" width="18" height="94" rx="2" fill="#547739" />
        <polyline
          points="32,124 72,110 112,96 154,102 198,74 242,84 286,54 334,32"
          stroke="#B4F056"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {[
          [32, 124],
          [72, 110],
          [112, 96],
          [154, 102],
          [198, 74],
          [242, 84],
          [286, 54],
          [334, 32],
        ].map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="4.5" fill="#0E151B" stroke="#B4F056" strokeWidth="2" />
        ))}
        <rect x="180" y="20" width="90" height="44" rx="5" fill="#17232E" stroke="#2D3F4F" strokeWidth="1.2" />
        <line x1="192" y1="34" x2="236" y2="34" stroke="#B4F056" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="192" y1="48" x2="254" y2="48" stroke="#5E7183" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );
}

/* ---------- Projects Hero Architecture Flow ---------- */
export function ProjectsFlowHeroSvg() {
  return (
    <div className="canva-flow-hero" aria-hidden="true">
      <svg viewBox="0 0 280 148" fill="none" className="canva-svg-full">
        <line x1="56" y1="42" x2="224" y2="108" stroke="#607F38" strokeWidth="1.2" strokeDasharray="4 4" />
        <line x1="112" y1="26" x2="170" y2="26" stroke="#B4F056" strokeWidth="1.6" />
        <line x1="56" y1="46" x2="56" y2="96" stroke="#B4F056" strokeWidth="1.6" />
        <line x1="224" y1="46" x2="224" y2="96" stroke="#B4F056" strokeWidth="1.6" />
        <line x1="112" y1="116" x2="170" y2="116" stroke="#B4F056" strokeWidth="1.6" />
        <rect x="14" y="8" width="98" height="36" rx="6" fill="#151F28" stroke="#B4F056" strokeWidth="1.4" />
        <text x="63" y="31" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="DM Sans, sans-serif">UI</text>
        <rect x="170" y="8" width="98" height="36" rx="6" fill="#151F28" stroke="#B4F056" strokeWidth="1.4" />
        <text x="219" y="31" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="DM Sans, sans-serif">API</text>
        <rect x="14" y="96" width="98" height="36" rx="6" fill="#151F28" stroke="#B4F056" strokeWidth="1.4" />
        <text x="63" y="119" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="DM Sans, sans-serif">Data</text>
        <rect x="170" y="96" width="98" height="36" rx="6" fill="#151F28" stroke="#B4F056" strokeWidth="1.4" />
        <text x="219" y="119" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="DM Sans, sans-serif">Model</text>
      </svg>
      <div className="canva-flow-meta">
        <span>{"{ build: 'practical' }"}</span>
        <span>git commit -m &quot;ship it&quot;</span>
      </div>
    </div>
  );
}

/* ---------- Project Card Schematic Thumbnails ---------- */
export function ProjectCardVisual({ variant }: { variant: string }) {
  if (variant === "aureolebi-spotlight") {
    return (
      <div className="canva-proj-stage canva-proj-stage--wide" aria-hidden="true">
        <svg viewBox="0 0 420 220" fill="none" className="canva-svg-full">
          {[14, 150, 286].map((x) => (
            <g key={x}>
              <rect x={x} y="14" width="120" height="44" rx="5" fill="#18242F" stroke="#2C3D4D" strokeWidth="1.2" />
              <line x1={x + 14} y1="29" x2={x + 56} y2="29" stroke="#B4F056" strokeWidth="2.5" strokeLinecap="round" />
              <line x1={x + 14} y1="44" x2={x + 92} y2="44" stroke="#4D6172" strokeWidth="2" strokeLinecap="round" />
            </g>
          ))}
          <rect x="14" y="74" width="218" height="132" rx="6" fill="#131C24" stroke="#253442" strokeWidth="1.2" />
          <rect x="34" y="148" width="22" height="42" rx="2" fill="#465D2D" />
          <rect x="66" y="128" width="22" height="62" rx="2" fill="#5A7A35" />
          <rect x="98" y="116" width="22" height="74" rx="2" fill="#6F953E" />
          <rect x="130" y="96" width="22" height="94" rx="2" fill="#82AF45" />
          <rect x="162" y="110" width="22" height="80" rx="2" fill="#6C923C" />
          <rect x="194" y="90" width="22" height="100" rx="2" fill="#B4F056" />
          <rect x="252" y="76" width="154" height="32" rx="5" fill="#192631" stroke="#B4F056" strokeWidth="1.4" />
          <text x="329" y="97" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">Source</text>
          <line x1="329" y1="108" x2="329" y2="124" stroke="#B4F056" strokeWidth="1.5" />
          <rect x="252" y="124" width="154" height="32" rx="5" fill="#192631" stroke="#B4F056" strokeWidth="1.4" />
          <text x="329" y="145" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">Pipeline</text>
          <line x1="329" y1="156" x2="329" y2="172" stroke="#B4F056" strokeWidth="1.5" />
          <rect x="252" y="172" width="154" height="32" rx="5" fill="#192631" stroke="#B4F056" strokeWidth="1.4" />
          <text x="329" y="193" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">BI</text>
        </svg>
      </div>
    );
  }

  if (variant === "aureolebi") {
    return (
      <div className="canva-proj-stage" aria-hidden="true">
        <svg viewBox="0 0 320 156" fill="none" className="canva-svg-full">
          <rect x="18" y="18" width="60" height="24" rx="4" fill="#192530" stroke="#B4F056" strokeWidth="1.2" />
          <text x="48" y="34" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600">Data</text>
          <line x1="78" y1="30" x2="108" y2="30" stroke="#B4F056" strokeWidth="1.4" />
          <rect x="108" y="18" width="76" height="24" rx="4" fill="#192530" stroke="#B4F056" strokeWidth="1.2" />
          <text x="146" y="34" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600">Pipeline</text>
          <line x1="184" y1="30" x2="214" y2="30" stroke="#B4F056" strokeWidth="1.4" />
          <rect x="214" y="18" width="46" height="24" rx="4" fill="#192530" stroke="#B4F056" strokeWidth="1.2" />
          <text x="237" y="34" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600">BI</text>
          <rect x="22" y="102" width="18" height="40" rx="2" fill="#465D2D" />
          <rect x="50" y="92" width="18" height="50" rx="2" fill="#5A7A35" />
          <rect x="78" y="76" width="18" height="66" rx="2" fill="#6F953E" />
          <rect x="106" y="66" width="18" height="76" rx="2" fill="#84B146" />
          <rect x="134" y="80" width="18" height="62" rx="2" fill="#6C923C" />
          <rect x="162" y="56" width="18" height="86" rx="2" fill="#B4F056" />
          <line x1="210" y1="92" x2="288" y2="92" stroke="#53687A" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="210" y1="108" x2="274" y2="108" stroke="#425565" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="210" y1="124" x2="262" y2="124" stroke="#364655" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  if (variant === "satquery-ai") {
    return (
      <div className="canva-proj-stage" aria-hidden="true">
        <svg viewBox="0 0 320 156" fill="none" className="canva-svg-full">
          <ellipse cx="118" cy="78" rx="88" ry="56" stroke="#465F2A" strokeWidth="1.2" />
          <ellipse cx="118" cy="78" rx="64" ry="40" stroke="#6B8E38" strokeWidth="1.4" />
          <ellipse cx="118" cy="78" rx="38" ry="24" stroke="#9AD14C" strokeWidth="1.5" />
          <ellipse cx="118" cy="78" rx="16" ry="11" stroke="#B4F056" strokeWidth="1.5" />
          <circle cx="118" cy="78" r="4" fill="#B4F056" />
          <rect x="208" y="34" width="92" height="88" rx="6" fill="#17232E" stroke="#324656" strokeWidth="1.2" />
          <line x1="224" y1="58" x2="276" y2="58" stroke="#7E91A1" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="224" y1="74" x2="284" y2="74" stroke="#B4F056" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="224" y1="90" x2="268" y2="90" stroke="#4C6070" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  if (variant === "resumeforge") {
    return (
      <div className="canva-proj-stage" aria-hidden="true">
        <svg viewBox="0 0 320 156" fill="none" className="canva-svg-full">
          <rect x="26" y="20" width="98" height="116" rx="5" fill="#DCE4EC" />
          <line x1="40" y1="40" x2="108" y2="40" stroke="#1E2B37" strokeWidth="3" strokeLinecap="round" />
          <line x1="40" y1="58" x2="96" y2="58" stroke="#536574" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="40" y1="74" x2="108" y2="74" stroke="#536574" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="40" y1="90" x2="88" y2="90" stroke="#536574" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="138" y1="78" x2="174" y2="78" stroke="#B4F056" strokeWidth="2" />
          <path d="M167 71l7 7-7 7" stroke="#B4F056" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="188" y="20" width="106" height="116" rx="5" fill="#17232E" stroke="#314454" strokeWidth="1.2" />
          <circle cx="278" cy="36" r="4" fill="#B4F056" />
          <line x1="204" y1="54" x2="270" y2="54" stroke="#B4F056" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="204" y1="74" x2="278" y2="74" stroke="#5E7182" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="204" y1="92" x2="262" y2="92" stroke="#4A5D6D" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="204" y1="110" x2="250" y2="110" stroke="#3E4F5E" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  if (variant === "customer-churn-retention") {
    return (
      <div className="canva-proj-stage" aria-hidden="true">
        <svg viewBox="0 0 320 156" fill="none" className="canva-svg-full">
          <rect x="26" y="92" width="16" height="46" rx="2" fill="#465D2D" />
          <rect x="50" y="76" width="16" height="62" rx="2" fill="#5D7D36" />
          <rect x="74" y="64" width="16" height="74" rx="2" fill="#6F953E" />
          <rect x="98" y="48" width="16" height="90" rx="2" fill="#89BA47" />
          <rect x="122" y="34" width="16" height="104" rx="2" fill="#B4F056" />
          <rect x="146" y="54" width="16" height="84" rx="2" fill="#6D943D" />
          <line x1="184" y1="138" x2="294" y2="28" stroke="#3D4E5E" strokeWidth="1.2" strokeDasharray="4 4" />
          <path d="M184 138 Q210 62 294 28" stroke="#B4F056" strokeWidth="2.2" fill="none" />
          {[
            [184, 138],
            [218, 72],
            [256, 46],
            [294, 28],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="3.5" fill="#B4F056" />
          ))}
        </svg>
      </div>
    );
  }

  if (variant === "churn-scatter") {
    return (
      <div className="canva-proj-stage" aria-hidden="true">
        <svg viewBox="0 0 320 156" fill="none" className="canva-svg-full">
          <line x1="94" y1="104" x2="220" y2="54" stroke="#85B646" strokeWidth="1.5" strokeDasharray="5 5" />
          {[
            [62, 102],
            [74, 92],
            [82, 114],
            [92, 104],
            [70, 120],
            [98, 90],
            [88, 128],
            [56, 116],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="4.5" fill="#B4F056" />
          ))}
          {[
            [212, 46],
            [228, 60],
            [244, 38],
            [258, 56],
            [226, 78],
            [248, 74],
            [268, 42],
            [240, 96],
            [274, 68],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="4.5" fill="#9EB0C0" />
          ))}
        </svg>
      </div>
    );
  }

  if (variant === "academic-management-system") {
    return (
      <div className="canva-proj-stage" aria-hidden="true">
        <svg viewBox="0 0 320 156" fill="none" className="canva-svg-full">
          <rect x="20" y="18" width="54" height="120" rx="5" fill="#17232E" stroke="#2D3E4E" strokeWidth="1.2" />
          <rect x="88" y="18" width="212" height="120" rx="5" fill="#131C24" stroke="#2D3E4E" strokeWidth="1.2" />
          {[42, 66, 90, 114].map((y) => (
            <line key={`s-${y}`} x1="30" y1={y} x2="64" y2={y} stroke="#4D6172" strokeWidth="2.5" strokeLinecap="round" />
          ))}
          {[
            [42, "#B4F056"],
            [66, "#B4F056"],
            [90, "#7C91A1"],
            [114, "#4C6070"],
          ].map(([y, col]) => (
            <g key={`r-${y}`}>
              <circle cx="106" cy={Number(y)} r="4" fill={String(col)} />
              <line x1="120" y1={Number(y)} x2="210" y2={Number(y)} stroke="#738798" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="226" y1={Number(y)} x2="282" y2={Number(y)} stroke="#415465" strokeWidth="2.2" strokeLinecap="round" />
            </g>
          ))}
        </svg>
      </div>
    );
  }

  if (variant === "digital-complaint-box") {
    return (
      <div className="canva-proj-stage" aria-hidden="true">
        <svg viewBox="0 0 320 156" fill="none" className="canva-svg-full">
          <rect x="24" y="20" width="112" height="116" rx="6" fill="#17232E" stroke="#2E4050" strokeWidth="1.2" />
          <rect x="38" y="38" width="84" height="16" rx="3" fill="#0E151B" stroke="#364A5B" />
          <rect x="38" y="64" width="84" height="32" rx="3" fill="#0E151B" stroke="#364A5B" />
          <rect x="38" y="106" width="84" height="18" rx="3" fill="#B4F056" />
          <line x1="146" y1="78" x2="174" y2="78" stroke="#B4F056" strokeWidth="2" />
          <path d="M167 71l7 7-7 7" stroke="#B4F056" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="186" y="20" width="110" height="116" rx="6" fill="#131C24" stroke="#2E4050" strokeWidth="1.2" />
          {[
            [46, "#B4F056"],
            [74, "#B4F056"],
            [102, "#7C91A1"],
          ].map(([y, col]) => (
            <g key={`c-${y}`}>
              <circle cx="204" cy={Number(y)} r="4" fill={String(col)} />
              <line x1="218" y1={Number(y)} x2="278" y2={Number(y)} stroke="#6B7F90" strokeWidth="2.5" strokeLinecap="round" />
            </g>
          ))}
        </svg>
      </div>
    );
  }

  if (variant === "mock-interviewer") {
    return (
      <div className="canva-proj-stage" aria-hidden="true">
        <svg viewBox="0 0 320 156" fill="none" className="canva-svg-full">
          <rect x="24" y="22" width="194" height="34" rx="6" fill="#18242F" stroke="#304353" strokeWidth="1.2" />
          <line x1="40" y1="36" x2="152" y2="36" stroke="#8597A7" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="40" y1="46" x2="112" y2="46" stroke="#4D6172" strokeWidth="2" strokeLinecap="round" />
          <rect x="98" y="68" width="198" height="38" rx="6" fill="#18242F" stroke="#B4F056" strokeWidth="1.4" />
          <line x1="116" y1="84" x2="246" y2="84" stroke="#CBD5E1" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="116" y1="95" x2="206" y2="95" stroke="#6E8293" strokeWidth="2" strokeLinecap="round" />
          <circle cx="272" cy="128" r="13" fill="#B4F056" />
          <circle cx="272" cy="128" r="4" fill="#0E151B" />
        </svg>
      </div>
    );
  }

  if (variant === "i-labs") {
    return (
      <div className="canva-proj-stage canva-proj-stage--wide" aria-hidden="true">
        <svg viewBox="0 0 360 190" fill="none" className="canva-svg-full">
          <rect x="16" y="14" width="328" height="122" rx="8" fill="#121A22" stroke="#2D3F4F" strokeWidth="1.3" />
          <circle cx="32" cy="28" r="3" fill="#4C5E6F" />
          <circle cx="44" cy="28" r="3" fill="#4C5E6F" />
          <circle cx="56" cy="28" r="3" fill="#4C5E6F" />
          <rect x="34" y="48" width="138" height="12" rx="2" fill="#DCE4EC" />
          <rect x="34" y="70" width="90" height="8" rx="2" fill="#B4F056" />
          <rect x="202" y="48" width="122" height="72" rx="6" fill="#192530" stroke="#B4F056" strokeWidth="1.2" />
          {[34, 86, 138].map((x) => (
            <rect key={x} x={x} y="92" width="42" height="32" rx="3" fill="#192530" stroke="#364A5B" />
          ))}
          <polyline
            points="24,174 88,164 152,168 228,150 326,136"
            stroke="#B4F056"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text x="18" y="186" fill="#7D8E9E" fontSize="9" fontFamily="JetBrains Mono, monospace">
            ILLUSTRATION ONLY
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="canva-proj-stage canva-proj-stage--pending" aria-hidden="true">
      <svg viewBox="0 0 180 76" fill="none" style={{ width: "130px", height: "auto" }}>
        <rect x="8" y="8" width="164" height="60" rx="5" fill="#18242F" stroke="#304353" strokeWidth="1.2" />
        <line x1="24" y1="26" x2="108" y2="26" stroke="#607384" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="24" y1="40" x2="128" y2="40" stroke="#425464" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="144" cy="48" r="10" stroke="#B4F056" strokeWidth="1.6" />
      </svg>
      <span className="canva-pending-cap">{variant === "cert" ? "CERTIFICATE IMAGE PENDING" : "EVIDENCE PENDING"}</span>
    </div>
  );
}

/* ---------- Git Branch Graph SVG ---------- */
export function GitBranchSvg({ horizontal = false }: { horizontal?: boolean }) {
  return (
    <svg
      viewBox="0 0 92 220"
      fill="none"
      className={horizontal ? "canva-git-svg-sm" : "canva-git-svg"}
      aria-hidden="true"
    >
      <line x1="24" y1="16" x2="24" y2="204" stroke="#2F4252" strokeWidth="1.8" />
      <line x1="68" y1="54" x2="68" y2="162" stroke="#2F4252" strokeWidth="1.8" />
      <line x1="24" y1="42" x2="68" y2="54" stroke="#486332" strokeWidth="1.6" />
      <line x1="24" y1="176" x2="68" y2="162" stroke="#486332" strokeWidth="1.6" />
      <circle cx="24" cy="16" r="5" fill="#B4F056" />
      <circle cx="24" cy="42" r="5" fill="#0E151B" stroke="#B4F056" strokeWidth="2" />
      <circle cx="68" cy="54" r="5" fill="#0E151B" stroke="#B4F056" strokeWidth="2" />
      <circle cx="24" cy="96" r="5" fill="#B4F056" />
      <circle cx="68" cy="112" r="5" fill="#0E151B" stroke="#B4F056" strokeWidth="2" />
      <circle cx="24" cy="144" r="5" fill="#0E151B" stroke="#B4F056" strokeWidth="2" />
      <circle cx="68" cy="162" r="5" fill="#0E151B" stroke="#B4F056" strokeWidth="2" />
      <circle cx="24" cy="176" r="5" fill="#B4F056" />
      <circle cx="24" cy="204" r="5" fill="#0E151B" stroke="#B4F056" strokeWidth="2" />
    </svg>
  );
}

/* ---------- Experience Hero Node Chart ---------- */
export function ExperienceGrowthSvg() {
  return (
    <div className="canva-visual-frame" aria-hidden="true">
      <svg viewBox="0 0 340 200" fill="none" className="canva-svg-full">
        <line x1="20" y1="172" x2="320" y2="172" stroke="#24323F" strokeWidth="1.4" />
        <polyline
          points="36,154 104,128 172,102 240,70 304,32"
          stroke="#B4F056"
          strokeWidth="1.8"
        />
        {[
          ["01", 36, 154, false],
          ["02", 104, 128, false],
          ["03", 172, 102, false],
          ["04", 240, 70, false],
          ["05", 304, 32, true],
        ].map(([label, cx, cy, filled]) => (
          <g key={String(label)}>
            <line x1={Number(cx)} y1={Number(cy)} x2={Number(cx)} y2="172" stroke="#1E2C38" strokeWidth="1.2" />
            <circle
              cx={Number(cx)}
              cy={Number(cy)}
              r={filled ? 8 : 5.5}
              fill={filled ? "#B4F056" : "#0E151B"}
              stroke="#B4F056"
              strokeWidth="2"
            />
            <text
              x={Number(cx)}
              y="190"
              textAnchor="middle"
              fill={filled ? "#B4F056" : "#7D8E9E"}
              fontSize="11"
              fontFamily="JetBrains Mono, monospace"
            >
              {label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

/* ---------- Experience Vertical Bars Staircase ---------- */
export function ExperienceBarsSvg() {
  return (
    <svg viewBox="0 0 260 220" fill="none" className="canva-svg-full" style={{ maxWidth: "240px" }} aria-hidden="true">
      {[
        ["01", 10, 178, 34, "#151F28", "#2B3C4B", "#7D8E9E"],
        ["02", 60, 146, 66, "#18242F", "#334757", "#94A3B8"],
        ["03", 110, 110, 102, "#1A2935", "#3E5668", "#B4F056"],
        ["04", 160, 74, 138, "#1E303E", "#4A667A", "#B4F056"],
        ["05", 210, 32, 180, "#B4F056", "#B4F056", "#0E151B"],
      ].map(([num, x, y, h, fill, stroke, txt]) => (
        <g key={String(num)}>
          <rect
            x={Number(x)}
            y={Number(y)}
            width="38"
            height={Number(h)}
            rx="4"
            fill={String(fill)}
            stroke={String(stroke)}
            strokeWidth="1.2"
          />
          <text
            x={Number(x) + 19}
            y={Number(y) + 20}
            textAnchor="middle"
            fill={String(txt)}
            fontSize="11"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
          >
            {num}
          </text>
        </g>
      ))}
    </svg>
  );
}

/* ---------- Certifications Hero Stack ---------- */
export function CertStackSvg() {
  return (
    <div className="canva-visual-frame canva-visual-frame--tall" aria-hidden="true">
      <svg viewBox="0 0 320 210" fill="none" className="canva-svg-full">
        <text x="18" y="24" fill="#6F8293" fontSize="12" fontFamily="JetBrains Mono, monospace">SQL</text>
        <text x="274" y="42" fill="#6F8293" fontSize="14" fontFamily="JetBrains Mono, monospace">{"{}"}</text>
        <rect x="64" y="44" width="212" height="106" rx="8" fill="#182632" stroke="#2D4050" strokeWidth="1.2" transform="rotate(-4 170 97)" />
        <rect x="44" y="68" width="224" height="108" rx="8" fill="#131D26" stroke="#B4F056" strokeWidth="1.4" />
        <line x1="68" y1="98" x2="184" y2="98" stroke="#9AAAB9" strokeWidth="3" strokeLinecap="round" />
        <line x1="68" y1="116" x2="210" y2="116" stroke="#4F6273" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="68" y1="130" x2="164" y2="130" stroke="#3D4E5E" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="236" cy="148" r="14" fill="#B4F056" />
        <text x="68" y="158" fill="#B4F056" fontSize="14" fontWeight="700" fontFamily="JetBrains Mono, monospace">{"</>"}</text>
        <text x="18" y="198" fill="#6F8293" fontSize="12" fontFamily="JetBrains Mono, monospace">PYTHON</text>
        <text x="256" y="198" fill="#6F8293" fontSize="12" fontFamily="JetBrains Mono, monospace">CSS</text>
      </svg>
    </div>
  );
}

/* ---------- Hackathon Hero Constellation ---------- */
export function HackathonNetworkSvg() {
  return (
    <div className="canva-visual-frame canva-visual-frame--tall" aria-hidden="true">
      <svg viewBox="0 0 320 230" fill="none" className="canva-svg-full">
        <text x="16" y="22" fill="#7D8E9E" fontSize="11" fontFamily="JetBrains Mono, monospace">{"{ idea }"}</text>
        <line x1="46" y1="42" x2="196" y2="62" stroke="#314454" strokeWidth="1.3" />
        <line x1="196" y1="62" x2="274" y2="28" stroke="#314454" strokeWidth="1.3" />
        <line x1="196" y1="62" x2="174" y2="146" stroke="#B4F056" strokeWidth="1.4" />
        <line x1="104" y1="112" x2="174" y2="146" stroke="#314454" strokeWidth="1.3" />
        <line x1="104" y1="112" x2="46" y2="198" stroke="#314454" strokeWidth="1.3" />
        <line x1="174" y1="146" x2="136" y2="200" stroke="#B4F056" strokeWidth="1.4" />
        <line x1="174" y1="146" x2="270" y2="122" stroke="#314454" strokeWidth="1.3" />
        <line x1="270" y1="122" x2="136" y2="200" stroke="#314454" strokeWidth="1.3" />
        {[
          [46, 42, false],
          [274, 28, false],
          [196, 62, true],
          [104, 112, false],
          [174, 146, true],
          [270, 122, false],
          [136, 200, false],
          [46, 198, false],
        ].map(([x, y, fill]) => (
          <circle
            key={`${x}-${y}`}
            cx={Number(x)}
            cy={Number(y)}
            r={fill ? 5 : 4.5}
            fill={fill ? "#B4F056" : "#0E151B"}
            stroke="#B4F056"
            strokeWidth="1.8"
          />
        ))}
        <text x="16" y="220" fill="#B4F056" fontSize="14" fontWeight="700" fontFamily="JetBrains Mono, monospace">{"</>"}</text>
        <text x="234" y="218" fill="#7D8E9E" fontSize="11" fontFamily="JetBrains Mono, monospace">build();</text>
      </svg>
    </div>
  );
}

/* ---------- Education Graduation Cap SVG ---------- */
export function GraduationCapSvg() {
  return (
    <svg viewBox="0 0 116 84" fill="none" className="canva-edu-cap" aria-hidden="true">
      <polygon points="58,10 106,32 58,54 10,32" stroke="#B4F056" strokeWidth="2.2" fill="rgba(180,240,86,0.06)" strokeLinejoin="round" />
      <path d="M32,42 V60 C32,68 84,68 84,60 V42" stroke="#B4F056" strokeWidth="2.2" fill="none" />
      <line x1="106" y1="32" x2="106" y2="68" stroke="#B4F056" strokeWidth="2.2" />
      <circle cx="106" cy="72" r="4.5" fill="#B4F056" />
    </svg>
  );
}
