import { useState } from "react";
import { ArrowUpRight, Award, Eye, FileText } from "lucide-react";
import { isSafeHttpOrMailtoUrl } from "../data/portfolio";
import { ProofModal, type ProofItem } from "./ProofModal";

interface CertCardData {
  id: string;
  kicker: string;
  title: string;
  issuer: string;
  date?: string;
  credentialId?: string;
  url?: string;
  verifyLabel?: string;
  proofImage?: string;
  proofPdf?: string;
  note: string;
}

const BASE = import.meta.env.BASE_URL;

const PROOF_VERIFIED_CERTS: CertCardData[] = [
  {
    id: "cert-ml-prod",
    kicker: "MACHINE LEARNING & PRODUCTION",
    title: "Machine Learning in Production",
    issuer: "DeepLearning.AI · Coursera",
    date: "Oct 10, 2026",
    credentialId: "XIL9GDQL9Y58",
    url: "https://coursera.org/verify/XIL9GDQL9Y58",
    verifyLabel: "Verify on Coursera",
    proofImage: `${BASE}assets/proofs/coursera-ml-production.png`,
    proofPdf: `${BASE}assets/aistudio/COURSERA_ML_9b25750d.pdf`,
    note: "Online course authorized by DeepLearning.AI and offered through Coursera (signed by Andrew Ng). Identity verified by Coursera.",
  },
  {
    id: "cert-aws-academy",
    kicker: "CLOUD COMPUTING",
    title: "AWS Academy Graduate — Cloud Foundations",
    issuer: "AWS Academy · Training Badge",
    date: "Oct 18, 2026",
    url: "https://www.credly.com/go/rZNaRzRw",
    verifyLabel: "View Credly Badge",
    proofImage: `${BASE}assets/proofs/aws-academy-cloud-foundations.png`,
    proofPdf: `${BASE}assets/aistudio/241106086_AWS_Girish_Mahajan__1__36765eab.pdf`,
    note: "Certificate of completion for AWS Academy Graduate — Cloud Foundations Training Badge (20 course hours completed).",
  },
  {
    id: "cert-aws-devops",
    kicker: "DEVOPS & CLOUD",
    title: "AWS Certified DevOps Engineer — Professional",
    issuer: "Packt · Coursera",
    date: "Oct 10, 2026",
    credentialId: "8QZVN54BTNFP",
    url: "https://coursera.org/verify/8QZVN54BTNFP",
    verifyLabel: "Verify on Coursera",
    proofImage: `${BASE}assets/proofs/coursera-aws-devops.png`,
    proofPdf: `${BASE}assets/aistudio/COURSERA_DEVOPS_8639cee2.pdf`,
    note: "Online course certificate authorized by Packt and offered through Coursera. Identity verified by Coursera.",
  },
  {
    id: "cert-codechef-daa",
    kicker: "ALGORITHMS & DATA STRUCTURES",
    title: "Design and Analysis of Algorithms Lab (RCP23DPC302L)",
    issuer: "CodeChef PRO",
    date: "Oct 17, 2026",
    credentialId: "8d85282",
    url: "https://www.codechef.com/certificates/verify",
    verifyLabel: "Verify on CodeChef",
    proofImage: `${BASE}assets/proofs/codechef-daa-lab.png`,
    proofPdf: `${BASE}assets/aistudio/rcp_fy_24316-Design_and_Analysis_of_Algorithms_Laboratory__RCP23DPC302L__1__e16c261e.pdf`,
    note: "Completed all lessons and projects for RCP23DPC302L on CodeChef (Username: rcp_fy_24316). Verify with certificate ID 8d85282.",
  },
];

const ADDITIONAL_CERTS: CertCardData[] = [
  {
    id: "cert-codechef-dsa",
    kicker: "ALGORITHMS & DATA STRUCTURES",
    title: "Data Structures and Algorithms",
    issuer: "CodeChef PRO",
    date: "May 15, 2026",
    credentialId: "081099d",
    url: "https://www.codechef.com/certificates/verify",
    verifyLabel: "Verify on CodeChef",
    note: "Completed all lessons and projects on CodeChef (Username: rcp_fy_24316). Verify with certificate ID 081099d.",
  },
  {
    id: "cert-codechef-dbms",
    kicker: "DATABASES & SQL",
    title: "Database Systems Laboratory (RCP23DPC202L)",
    issuer: "CodeChef PRO",
    date: "Nov 24, 2025",
    credentialId: "954d09f",
    url: "https://www.codechef.com/certificates/verify",
    verifyLabel: "Verify on CodeChef",
    note: "Completed all lessons and projects for RCP23DPC202L on CodeChef (Username: rcp_fy_24316). Verify with certificate ID 954d09f.",
  },
  {
    id: "cert-codechef-java-oops",
    kicker: "JAVA & OOP",
    title: "Learn Java & OOPs concepts in Java",
    issuer: "CodeChef PRO",
    date: "May 15, 2025",
    credentialId: "072c08a",
    url: "https://www.codechef.com/certificates/verify",
    verifyLabel: "Verify on CodeChef",
    note: "Completed all lessons and projects on CodeChef (Username: rcp_fy_24316). Verify with certificate ID 072c08a.",
  },
  {
    id: "cert-python",
    kicker: "PROGRAMMING",
    title: "Python Programming Certificate",
    issuer: "CodeChef",
    note: "Verified from uploaded résumé.",
  },
  {
    id: "cert-sql",
    kicker: "DATA & QUERYING",
    title: "SQL Programming Certificate",
    issuer: "CodeChef",
    note: "Verified from uploaded résumé.",
  },
  {
    id: "cert-infosys-web",
    kicker: "WEB DEVELOPMENT",
    title: "HTML5, JavaScript & CSS3",
    issuer: "Infosys Springboard",
    note: "Verified completion across HTML5, JavaScript, and CSS3.",
  },
  {
    id: "cert-nptel-ml",
    kicker: "MACHINE LEARNING",
    title: "Introduction to Machine Learning",
    issuer: "NPTEL",
    note: "Verified NPTEL course completion.",
  },
  {
    id: "cert-nptel-java",
    kicker: "PROGRAMMING",
    title: "Programming in Java",
    issuer: "NPTEL",
    note: "Verified NPTEL course completion.",
  },
];

const TRAILHEAD_URL = "https://www.salesforce.com/trailblazer/nvjj3e4d38mou5g1vz";
const TRAILHEAD_PROOF: ProofItem = {
  title: "Salesforce Trailhead — Trailblazer Profile",
  kicker: "SALESFORCE TRAILHEAD · PROOF SNAPSHOT",
  issuer: "Salesforce Trailhead",
  date: "Captured Oct 20, 2026",
  verifyUrl: TRAILHEAD_URL,
  verifyLabel: "Open Trailblazer Profile",
  proofImage: `${BASE}assets/proofs/salesforce-trailhead-profile.png`,
  proofPdf: `${BASE}assets/aistudio/241106086_TrailHead_Girish_Mahajan__1__7c919215.pdf`,
  note: "Verified Explorer rank with 5 Badges, 7,175 Points, and 1 Trail. Completed modules: Admin Beginner, Data Modeling, Data Management, and Reports & Dashboards.",
};

const TRAILHEAD_STATS = [
  { label: "Rank", value: "Explorer" },
  { label: "Badges", value: "5" },
  { label: "Points", value: "7,175" },
  { label: "Trails", value: "1" },
] as const;

const TRAILHEAD_MODULES = [
  "Admin Beginner",
  "Data Modeling",
  "Data Management",
  "Reports & Dashboards",
] as const;

function toProofItem(cert: CertCardData): ProofItem {
  return {
    title: cert.title,
    kicker: cert.kicker,
    issuer: cert.issuer,
    date: cert.date,
    credentialId: cert.credentialId,
    verifyUrl: cert.url,
    verifyLabel: cert.verifyLabel,
    proofImage: cert.proofImage,
    proofPdf: cert.proofPdf,
    note: cert.note,
  };
}

export function CertificationsSection() {
  const [activeProof, setActiveProof] = useState<ProofItem | null>(null);

  return (
    <section id="certifications" className="section-band section-band--alt" aria-label="Certifications and Hackathons">
      <div className="container">
        <div className="section-header" style={{ marginBottom: "24px" }}>
          <div>
            <p className="canva-eyebrow">06 / CERTIFICATIONS &amp; HACKATHONS</p>
            <h2 className="canva-h1" style={{ fontSize: "clamp(2.3rem, 4.4vw, 3.6rem)", marginBottom: 0 }}>
              VERIFIED CREDENTIALS<span className="accent-dot">.</span>
            </h2>
          </div>
          <p className="section-lede">
            Certificate proofs with direct verification links and original PDFs, ready for recruiter review.
          </p>
        </div>

        {/* Proof-Backed Certificates Grid */}
        <div className="canva-grid-2" style={{ gap: "18px", marginBottom: "18px" }}>
          {PROOF_VERIFIED_CERTS.map((cert) => (
            <article
              key={cert.id}
              className="canva-card"
              style={{ display: "flex", flexDirection: "column", gap: "12px", padding: "18px" }}
            >
              {cert.proofImage && (
                <button
                  type="button"
                  onClick={() => setActiveProof(toProofItem(cert))}
                  aria-label={`Preview ${cert.title} certificate proof`}
                  style={{
                    display: "block",
                    width: "100%",
                    padding: 0,
                    margin: 0,
                    border: "1px solid var(--border)",
                    borderRadius: "var(--radius-sm)",
                    overflow: "hidden",
                    background: "#0B1117",
                    cursor: "pointer",
                    aspectRatio: "16 / 10",
                  }}
                >
                  <img
                    src={cert.proofImage}
                    alt={`${cert.title} certificate`}
                    loading="lazy"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "center",
                      display: "block",
                    }}
                  />
                </button>
              )}

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "10px" }}>
                <div style={{ minWidth: 0 }}>
                  <div className="field-label" style={{ marginBottom: "4px" }}>{cert.kicker}</div>
                  <h3 className="canva-card-title" style={{ fontSize: "1.12rem", lineHeight: 1.25 }}>
                    {cert.title}
                  </h3>
                </div>
                <Award size={19} strokeWidth={1.7} style={{ color: "var(--accent-text)", flexShrink: 0 }} aria-hidden="true" />
              </div>

              <div
                className="mono"
                style={{
                  fontSize: "0.73rem",
                  color: "var(--ink-secondary)",
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "6px 12px",
                }}
              >
                <span>{cert.issuer}</span>
                {cert.date && <span style={{ color: "var(--ink-muted)" }}>· {cert.date}</span>}
                {cert.credentialId && (
                  <span style={{ color: "var(--accent-text)" }}>ID: {cert.credentialId}</span>
                )}
              </div>

              <div style={{ marginTop: "auto", paddingTop: "4px", display: "flex", flexWrap: "wrap", gap: "8px" }}>
                <button
                  type="button"
                  className="btn btn--lime btn--sm"
                  onClick={() => setActiveProof(toProofItem(cert))}
                >
                  <Eye size={13} aria-hidden="true" />
                  <span>View Proof</span>
                </button>
                {cert.proofPdf && (
                  <a
                    href={cert.proofPdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--outline-lime btn--sm"
                  >
                    <FileText size={13} aria-hidden="true" />
                    <span>PDF</span>
                  </a>
                )}
                {isSafeHttpOrMailtoUrl(cert.url) && (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--outline-lime btn--sm"
                  >
                    <span>Verify</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Salesforce Trailhead Verified Profile & Modules */}
        <article
          className="canva-card"
          style={{
            marginBottom: "18px",
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr)",
            gap: "16px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "16px 22px",
            }}
          >
            <div style={{ minWidth: 0, flex: "1 1 340px" }}>
              <div className="field-label" style={{ marginBottom: "6px" }}>
                SALESFORCE TRAILHEAD · VERIFIED PROFILE
              </div>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "10px 20px",
                  marginBottom: "10px",
                  alignItems: "baseline",
                }}
              >
                {TRAILHEAD_STATS.map((s) => (
                  <div key={s.label} style={{ display: "inline-flex", alignItems: "baseline", gap: "6px" }}>
                    <strong style={{ fontFamily: "var(--font-display)", fontSize: "1.18rem", color: "var(--accent-text)" }}>
                      {s.value}
                    </strong>
                    <span className="mono" style={{ fontSize: "0.7rem", color: "var(--ink-muted)", textTransform: "uppercase" }}>
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>
              <div className="canva-chip-wrap">
                {TRAILHEAD_MODULES.map((mod) => (
                  <span key={mod} className="canva-tag">{mod}</span>
                ))}
              </div>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center", flexShrink: 0 }}>
              <button
                type="button"
                className="btn btn--lime btn--sm"
                onClick={() => setActiveProof(TRAILHEAD_PROOF)}
              >
                <Eye size={13} aria-hidden="true" />
                <span>View Proof</span>
              </button>
              <a
                href={TRAILHEAD_PROOF.proofPdf}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline-lime btn--sm"
              >
                <FileText size={13} aria-hidden="true" />
                <span>PDF</span>
              </a>
              <a
                href={TRAILHEAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline-lime btn--sm"
              >
                <span>View Trailblazer</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>

        {/* Additional Résumé-Verified Credentials */}
        <div className="field-label" style={{ marginBottom: "10px", marginTop: "8px" }}>
          ADDITIONAL VERIFIED CREDENTIALS
        </div>
        <div className="canva-grid-3" style={{ gap: "14px" }}>
          {ADDITIONAL_CERTS.map((cert) => (
            <article key={cert.id} className="canva-card" style={{ display: "flex", flexDirection: "column", gap: "8px", padding: "16px 18px" }}>
              <div className="field-label" style={{ marginBottom: "2px", fontSize: "0.62rem" }}>{cert.kicker}</div>
              <h3 className="canva-card-title" style={{ fontSize: "1.02rem", lineHeight: 1.25 }}>{cert.title}</h3>
              <div
                className="mono"
                style={{
                  fontSize: "0.72rem",
                  color: "var(--ink-secondary)",
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "4px 10px",
                  marginTop: "auto",
                  paddingTop: "4px",
                }}
              >
                <span>{cert.issuer}</span>
                {cert.date && <span style={{ color: "var(--ink-muted)" }}>· {cert.date}</span>}
                {cert.credentialId && (
                  <span style={{ color: "var(--accent-text)" }}>ID: {cert.credentialId}</span>
                )}
              </div>
              {isSafeHttpOrMailtoUrl(cert.url) && (
                <div style={{ paddingTop: "2px" }}>
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--outline-lime btn--sm"
                  >
                    <span>Verify</span>
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>

      <ProofModal item={activeProof} onClose={() => setActiveProof(null)} />
    </section>
  );
}
