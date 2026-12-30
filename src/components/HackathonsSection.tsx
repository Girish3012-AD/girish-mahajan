import { useState } from "react";
import { ArrowUpRight, Eye, FileText } from "lucide-react";
import { SITE_PROFILE } from "../data/portfolio";
import { ProofModal, type ProofItem } from "./ProofModal";

interface HackathonCard {
  title: string;
  detail: string;
  meta: string;
  proof?: ProofItem;
}

const BASE = import.meta.env.BASE_URL;

const VERIFIED_EVENTS: HackathonCard[] = [
  {
    title: "Federated Intelligence Hackathon",
    detail: "Co-organized by NHA and IIT Kanpur — invited to travel to the IIT Kanpur campus for the grand finale on January 24, 2026.",
    meta: "NHA & IIT Kanpur · Grand Finale Invite",
  },
  {
    title: "Smart India Hackathon (SIH)",
    detail: "Team CogniSights — qualified Round-2 in Internal Smart India Hackathon 2026 at RCPIT Shirpur with SATQuery AI (ISRO PS26167).",
    meta: "SIH 2026 · Team CogniSights · PS26167",
    proof: {
      title: "Internal Smart India Hackathon 2026 — Team CogniSights",
      kicker: "OFFICIAL CERTIFICATE · RCPIT SHIRPUR",
      issuer: "R. C. Patel Institute of Technology, Shirpur",
      date: "2026",
      proofImage: `${BASE}assets/proofs/sih-cognisights-2026.png`,
      proofPdf: `${BASE}assets/aistudio/SIH_CogniSights_-_Girish_Prakash_Mahajan__6477c7ab.pdf`,
      note: "Certificate of Participation presented to Girish Prakash Mahajan (Team CogniSights) for qualifying Round-2 in Internal Smart India Hackathon 2026.",
    },
  },
  {
    title: "Avishkar Research Convention",
    detail: "Qualified Departmental Level Round-I (AVISHKAR 2026-27) at RCPIT Shirpur — Team DS3 (SatQuery_AI_Multimodel Vision Query Assistant, Pure Science).",
    meta: "Departmental Result · Team DS3 · 24.09.26",
    proof: {
      title: "AVISHKAR 2026-27 Departmental Level Round-I Result",
      kicker: "OFFICIAL DEPARTMENT RESULT · SEALED",
      issuer: "Dept. of CSE (Data Science), RCPIT Shirpur",
      date: "24.09.26",
      proofImage: `${BASE}assets/proofs/avishkar-departmental-result.png`,
      proofPdf: `${BASE}assets/aistudio/Department_Level_Avishkar_Result_bedf91cd.pdf`,
      note: "Listed at Sr. No. 9 · Team ID: DS3 · Title: SatQuery_AI_Multimodel Vision Query Assistant · Area/Discipline: Pure Science.",
    },
  },
  {
    title: "Build with Gemini XPRIZE",
    detail: "Submitted MockInterviewer, a STAR-scored AI interview simulator.",
    meta: "Submission",
  },
];

const CODING_LINKS = [
  {
    code: "LC",
    name: "LeetCode",
    stat: "30+",
    label: "DSA problems solved",
    url: "https://leetcode.com/u/GIRISHMAHAJAN/",
  },
  {
    code: "CC",
    name: "CodeChef",
    stat: "1★",
    label: "rcp_fy_24316 · 20 contests · 19 paths",
    url: "https://www.codechef.com/users/rcp_fy_24316",
  },
  {
    code: "GH",
    name: "GitHub",
    stat: "@Girish3012-AD",
    label: "Open-source & builds",
    url: SITE_PROFILE.githubUrl,
  },
];

export function HackathonsSection() {
  const [activeProof, setActiveProof] = useState<ProofItem | null>(null);

  return (
    <section
      id="hackathons"
      className="section-band section-band--alt"
      style={{ paddingTop: 0 }}
      aria-label="Hackathons and Coding Profiles"
    >
      <div className="container">
        <div className="field-label" style={{ marginBottom: "12px" }}>HACKATHONS &amp; RESEARCH</div>
        <div className="canva-grid-2" style={{ marginBottom: "22px", gap: "16px" }}>
          {VERIFIED_EVENTS.map((ev) => (
            <article key={ev.title} className="canva-card" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <span className="mono canva-lime" style={{ fontSize: "0.66rem", fontWeight: 700, letterSpacing: "0.08em" }}>
                {ev.meta}
              </span>
              <h3 className="canva-card-title" style={{ fontSize: "1.06rem" }}>{ev.title}</h3>
              <p style={{ margin: 0, fontSize: "0.86rem", color: "var(--ink-secondary)", lineHeight: 1.55 }}>
                {ev.detail}
              </p>
              {ev.proof && (
                <div style={{ marginTop: "auto", paddingTop: "4px", display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  <button
                    type="button"
                    className="btn btn--lime btn--sm"
                    onClick={() => setActiveProof(ev.proof ?? null)}
                  >
                    <Eye size={13} aria-hidden="true" />
                    <span>View Proof</span>
                  </button>
                  {ev.proof.proofPdf && (
                    <a
                      href={ev.proof.proofPdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--outline-lime btn--sm"
                    >
                      <FileText size={13} aria-hidden="true" />
                      <span>PDF</span>
                    </a>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>

        <div className="field-label" style={{ marginBottom: "12px" }}>CODING PROFILES</div>
        <div className="canva-grid-3">
          {CODING_LINKS.map((p) => (
            <a
              key={p.name}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="canva-card"
              style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "14px" }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "12px", minWidth: 0 }}>
                <span className="canva-badge-circle" style={{ width: "44px", height: "44px", fontSize: "0.95rem", flexShrink: 0 }}>
                  {p.code}
                </span>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.02rem", color: "var(--ink)" }}>
                    {p.name}
                  </div>
                  <div className="mono" style={{ fontSize: "0.7rem", color: "var(--ink-muted)" }}>
                    {p.label}
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px", flexShrink: 0 }}>
                <strong style={{ fontFamily: "var(--font-display)", fontSize: p.stat.length > 6 ? "0.78rem" : "1.2rem", color: "var(--accent-text)" }}>
                  {p.stat}
                </strong>
                <ArrowUpRight size={14} style={{ color: "var(--ink-muted)" }} aria-hidden="true" />
              </div>
            </a>
          ))}
        </div>
      </div>

      <ProofModal item={activeProof} onClose={() => setActiveProof(null)} />
    </section>
  );
}
