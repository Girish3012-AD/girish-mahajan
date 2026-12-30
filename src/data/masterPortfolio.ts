import projectsJson from "./projects.json";
import skillsJson from "./skills.json";
import githubStatsJson from "./github-stats.json";
import {
  ABOUT_PROFILE,
  EDUCATION_COURSEWORK,
  GITHUB_STATS,
  ILABS_PRIVACY_NOTE,
  ILABS_PROJECTS,
  ILABS_SUMMARY,
  MFG_SCREENSHOT_SLOTS,
  PROFILE_LINKS,
  PROJECT_NAME,
  RESUME_DOWNLOAD_NAME,
  RESUME_PDF_URL,
  SITE_PROFILE,
  type GitHubStatsSnapshot,
  type ProjectItem,
  type SkillGroup,
  type VerificationStatus,
} from "./portfolio";
import {
  CAPABILITIES,
  FEATURED_WORK,
  JOURNEY_STEPS,
  MARQUEE_ITEMS,
  PORTFOLIO_PROFILE,
} from "./crimsonPortfolioData";

const BASE = import.meta.env.BASE_URL;

export interface UnifiedProofItem {
  title: string;
  kicker: string;
  issuer: string;
  date?: string;
  credentialId?: string;
  verifyUrl?: string;
  verifyLabel?: string;
  proofImage?: string;
  proofPdf?: string;
  note: string;
}

export interface UnifiedCertItem {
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
  featuredProof?: boolean;
}

export interface UnifiedHackathonItem {
  id: string;
  title: string;
  meta: string;
  detail: string;
  proof?: UnifiedProofItem;
}

export interface UnifiedProject {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: "Data/ML" | "Web" | "i Labs";
  track: string;
  year: string;
  headlineMetric: string;
  statusLabel: string;
  verificationStatus: VerificationStatus;
  summary: string;
  tags: string[];
  stack: string[];
  repoUrl?: string;
  liveDemoUrl?: string;
  docsUrl?: string;
  imageUrl?: string;
  imageAlt?: string;
  gallery?: Array<{ src: string; alt: string; title: string; caption: string }>;
  caseStudy: ProjectItem["caseStudy"];
}

export interface UnifiedCodingProfile {
  id: string;
  code: string;
  platform: string;
  handle: string;
  stat: string;
  detail: string;
  url: string;
}

export interface UnifiedTimelineMilestone {
  id: string;
  period: string;
  organization: string;
  role: string;
  tag: string;
  summary: string;
  status: VerificationStatus;
}

export interface FloatingShowcaseFrame {
  id: string;
  projectSlug: string;
  title: string;
  badge: string;
  metric: string;
  imageUrl: string;
  imageAlt: string;
}

export function cleanOptionalUrl(url: string | undefined | null): string | undefined {
  if (!url || url === "[TODO]") return undefined;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:" ? url : undefined;
  } catch {
    return undefined;
  }
}

export const MASTER_PROFILE = {
  name: PORTFOLIO_PROFILE.name,
  fullName: SITE_PROFILE.fullName,
  roleTagline: PORTFOLIO_PROFILE.roleTagline,
  secondaryRole: SITE_PROFILE.role,
  tagline: SITE_PROFILE.tagline,
  eyebrow: SITE_PROFILE.eyebrow,
  bio: PORTFOLIO_PROFILE.bio,
  positioning: SITE_PROFILE.positioning,
  status: SITE_PROFILE.status,
  location: PORTFOLIO_PROFILE.location,
  locationPlain: PORTFOLIO_PROFILE.locationPlain,
  primaryEmail: SITE_PROFILE.email,
  alternateEmail: PORTFOLIO_PROFILE.email,
  institution: SITE_PROFILE.institution,
  university: SITE_PROFILE.university,
  degree: SITE_PROFILE.degree,
  gradYears: SITE_PROFILE.gradYears,
  portraitUrl: SITE_PROFILE.heroPortrait,
  resumePdfUrl: RESUME_PDF_URL,
  resumeDownloadName: RESUME_DOWNLOAD_NAME,
  pagesUrl: SITE_PROFILE.pagesUrl,
  githubUrl: SITE_PROFILE.githubUrl,
  githubHandle: SITE_PROFILE.githubHandle,
  copyrightYear: PORTFOLIO_PROFILE.copyrightYear,
  about: ABOUT_PROFILE,
  coursework: EDUCATION_COURSEWORK,
  ilabsSummary: ILABS_SUMMARY,
  ilabsPrivacyNote: ILABS_PRIVACY_NOTE,
} as const;

export const MASTER_MARQUEE_ITEMS = MARQUEE_ITEMS;

export const MASTER_HERO_METRICS = [
  { value: "0.86", label: "ROC-AUC (Churn Pipeline)" },
  { value: "439", label: "GIS Tests (SATQuery AI)" },
  { value: "221", label: "Python Tests (AureoleBI)" },
  { value: "12", label: "Cataloged Builds & Products" },
] as const;

export const MASTER_ABOUT_FACTS = [
  { label: "Studying", value: `${SITE_PROFILE.degree}, RCPIT / DBATU (${SITE_PROFILE.gradYears})` },
  { label: "Based in", value: PORTFOLIO_PROFILE.locationPlain },
  { label: "Role", value: `${SITE_PROFILE.role} · Data Analyst & AI Engineer` },
  { label: "Approach", value: "Evidence-first & reproducible" },
] as const;

// Map screenshots to project slugs so none of the uploaded screenshots are lost
const PROJECT_MEDIA_MAP: Record<
  string,
  {
    imageUrl?: string;
    imageAlt?: string;
    gallery?: Array<{ src: string; alt: string; title: string; caption: string }>;
  }
> = {
  aureolebi: {
    imageUrl: MFG_SCREENSHOT_SLOTS[0].src,
    imageAlt: MFG_SCREENSHOT_SLOTS[0].alt,
    gallery: MFG_SCREENSHOT_SLOTS.map((s) => ({
      src: s.src,
      alt: s.alt,
      title: s.title,
      caption: s.caption,
    })),
  },
  "customer-churn-retention": {
    imageUrl: `${BASE}assets/aistudio/Screenshot_2026-12-30_000158_eb46e922.png`,
    imageAlt:
      "Customer Churn Analytics dashboard showing Single Prediction, Batch Prediction, and Analytics Dashboard",
  },
  "satquery-ai": {
    imageUrl: `${BASE}assets/aistudio/Screenshot_2026-12-24_102239_48c797b4.png`,
    imageAlt:
      "SATQuery AI live execution view with interactive Leaflet map and SAR evidence panel",
  },
};

const rawProjects = (projectsJson as ProjectItem[]).map((p) =>
  p.isSpotlight ? { ...p, title: PROJECT_NAME } : p
);

// Build unified list preserving every single project from projects.json + dedicated i Labs product entries
const baseUnifiedProjects: UnifiedProject[] = rawProjects.map((p) => {
  const media = PROJECT_MEDIA_MAP[p.slug];
  const isGraphGuard = p.slug === "graphguard-ai";
  return {
    id: p.slug,
    slug: p.slug,
    title: p.title,
    shortTitle: p.shortTitle,
    category: p.slug === "i-labs-initiatives" ? "i Labs" : p.category,
    track: p.track,
    year: p.year,
    headlineMetric: p.headlineMetric,
    statusLabel: p.statusLabel ?? p.headlineMetric,
    verificationStatus: p.verificationStatus,
    summary: p.summary,
    tags: p.tags,
    stack: p.stack,
    repoUrl: cleanOptionalUrl(p.repoUrl),
    liveDemoUrl: cleanOptionalUrl(p.liveDemoUrl),
    docsUrl: cleanOptionalUrl(p.docsUrl),
    imageUrl: media?.imageUrl,
    imageAlt: media?.imageAlt,
    gallery: media?.gallery,
    caseStudy: isGraphGuard
      ? {
          ...p.caseStudy,
          result:
            "Semester project exploring real-time fraud topology inference targeting constrained CPU/ARM throughput (50–100 TPS noted in architecture notes; reproducible load-test benchmarks remain in progress / unverified).",
        }
      : p.caseStudy,
  };
});

// Add Nirmaan Website explicitly so all 4 individual i Labs products are individually visible
const nirmaanEntry: UnifiedProject = {
  id: "nirmaan-website",
  slug: "nirmaan-website",
  title: "Nirmaan Website",
  shortTitle: "Nirmaan",
  category: "i Labs",
  track: "Organizational Website · i Labs",
  year: "2025–2026",
  headlineMetric: "i Labs Product · Private Repo",
  statusLabel: "Private / Not publicly accessible",
  verificationStatus: "CONFIRMED",
  summary:
    "Contributed to the Nirmaan website under i Labs, helping present the initiative and its information through a structured, responsive web platform.",
  tags: ["Web Structure", "Responsive UI", "Content Presentation"],
  stack: ["Web Platform", "Responsive UI"],
  repoUrl: "https://github.com/ilabs4u/Nirmaan-Website",
  caseStudy: {
    problem: "Present the Nirmaan initiative clearly online for visitors and stakeholders.",
    objective: "Deliver a clean, responsive informational web platform under i Labs.",
    contribution: "Contributed to page structure, responsive UI, and content presentation.",
    data: "Initiative overview and structured informational sections.",
    approach: "Built a dedicated web platform prioritizing clarity and mobile usability.",
    result: "Shipped within the i Labs product suite; repository under github.com/ilabs4u is currently private.",
    limitations: "Repository is private or not publicly accessible; tech stack and traffic metrics are omitted until verified.",
    whatIWouldChange: "Add public case-study screenshots and architecture notes once permitted.",
  },
};

const ssmEntry: UnifiedProject = {
  id: "management-software-ssm",
  slug: "management-software-ssm",
  title: "Management Software SSM",
  shortTitle: "SSM App",
  category: "i Labs",
  track: "Operations & Admin Software · i Labs",
  year: "2026",
  headlineMetric: "Commercial Operations · i Labs",
  statusLabel: "Private / Not publicly accessible",
  verificationStatus: "CONFIRMED",
  summary:
    "Real-world business management software built under i Labs to support daily administrative records, user workflows, and operational coordination.",
  tags: ["Operations Software", "Admin Workflows", "Structured Records"],
  stack: ["Full-Stack", "Database", "Admin Workflows"],
  repoUrl: "https://github.com/ilabs4u/Management-Software-SSM",
  caseStudy: {
    problem:
      FEATURED_WORK.find((w) => w.id === "management-software-ssm")?.breakdown.problem ??
      "Streamline daily administrative records and operational workflows.",
    data: "Operational records, staff workflows, and structured business data.",
    approach:
      "Engineered full-stack CRUD workflows, structured relational storage, and role-friendly dashboards tailored around staff operations.",
    result:
      "Built and adopted inside a live operational workflow under i Labs. Repository under github.com/ilabs4u is currently private / not publicly accessible.",
    limitations: "Specific tech stack and commercial metrics remain private while repository access is restricted.",
    whatIWouldChange: "Publish sanitized architecture diagrams and workflow screenshots when cleared.",
  },
};

// Reorder cleanly so spotlight & top verified builds appear first, followed by all remaining projects (zero dropped)
const ORDER = [
  "aureolebi",
  "customer-churn-retention",
  "satquery-ai",
  "graphguard-ai",
  "academic-management-system",
  "management-software-ssm",
  "digital-complaint-box",
  "mock-interviewer",
  "resumeforge",
  "shirpur-com-local-market",
  "creatorhub",
  "nirmaan-website",
];

const allBySlug = new Map<string, UnifiedProject>();
baseUnifiedProjects
  .filter((p) => p.slug !== "i-labs-initiatives")
  .forEach((p) => allBySlug.set(p.slug, p));
allBySlug.set(nirmaanEntry.slug, nirmaanEntry);
allBySlug.set(ssmEntry.slug, ssmEntry);

export const MASTER_PROJECTS: UnifiedProject[] = ORDER.map((slug) => allBySlug.get(slug)).filter(
  (p): p is UnifiedProject => Boolean(p)
);

export const MASTER_ILABS_PRODUCTS = ILABS_PROJECTS;

export const FLOATING_SHOWCASE_FRAMES: FloatingShowcaseFrame[] = [
  {
    id: "frame-churn",
    projectSlug: "customer-churn-retention",
    title: "Customer Churn Analytics",
    badge: "ML · SHAP",
    metric: "0.86 ROC-AUC · 81% Acc",
    imageUrl: `${BASE}assets/aistudio/Screenshot_2026-12-30_000158_eb46e922.png`,
    imageAlt: "Customer Churn Analytics Dashboard",
  },
  {
    id: "frame-satquery",
    projectSlug: "satquery-ai",
    title: "SATQuery AI (CogniSights)",
    badge: "SIH PS26167",
    metric: "439 Passing Tests",
    imageUrl: `${BASE}assets/aistudio/Screenshot_2026-12-24_102239_48c797b4.png`,
    imageAlt: "SATQuery AI interactive map and SAR evidence panel",
  },
  {
    id: "frame-aureole-1",
    projectSlug: "aureolebi",
    title: "AureoleBI · Fleet & AMC",
    badge: "SYNTHETIC BI",
    metric: "120 Units · 50/50 Checks",
    imageUrl: MFG_SCREENSHOT_SLOTS[0].src,
    imageAlt: MFG_SCREENSHOT_SLOTS[0].alt,
  },
  {
    id: "frame-aureole-2",
    projectSlug: "aureolebi",
    title: "AureoleBI · Service & Reliability",
    badge: "AUDIT ENGINE",
    metric: "180 Tickets · 39.27 h MTTR",
    imageUrl: MFG_SCREENSHOT_SLOTS[1].src,
    imageAlt: MFG_SCREENSHOT_SLOTS[1].alt,
  },
  {
    id: "frame-aureole-3",
    projectSlug: "aureolebi",
    title: "AureoleBI · Warranty & Workforce",
    badge: "GOVERNED KPI",
    metric: "45 Claims · 221 Python Tests",
    imageUrl: MFG_SCREENSHOT_SLOTS[2].src,
    imageAlt: MFG_SCREENSHOT_SLOTS[2].alt,
  },
];

export const MASTER_CAPABILITIES = CAPABILITIES;
export const MASTER_SKILLS_MATRIX: SkillGroup[] = skillsJson as SkillGroup[];
export const MASTER_GITHUB_STATS: GitHubStatsSnapshot = GITHUB_STATS ?? (githubStatsJson as GitHubStatsSnapshot);

export const MASTER_CERTIFICATIONS: UnifiedCertItem[] = [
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
    featuredProof: true,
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
    featuredProof: true,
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
    featuredProof: true,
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
    featuredProof: true,
  },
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

export const TRAILHEAD_SNAPSHOT = {
  url: "https://www.salesforce.com/trailblazer/nvjj3e4d38mou5g1vz",
  stats: [
    { label: "Rank", value: "Explorer" },
    { label: "Badges", value: "5" },
    { label: "Points", value: "7,175" },
    { label: "Trails", value: "1" },
  ],
  modules: ["Admin Beginner", "Data Modeling", "Data Management", "Reports & Dashboards"],
  proof: {
    title: "Salesforce Trailhead — Trailblazer Profile",
    kicker: "SALESFORCE TRAILHEAD · PROOF SNAPSHOT",
    issuer: "Salesforce Trailhead",
    date: "Captured Oct 20, 2026",
    verifyUrl: "https://www.salesforce.com/trailblazer/nvjj3e4d38mou5g1vz",
    verifyLabel: "Open Trailblazer Profile",
    proofImage: `${BASE}assets/proofs/salesforce-trailhead-profile.png`,
    proofPdf: `${BASE}assets/aistudio/241106086_TrailHead_Girish_Mahajan__1__7c919215.pdf`,
    note: "Verified Explorer rank with 5 Badges, 7,175 Points, and 1 Trail. Completed modules: Admin Beginner, Data Modeling, Data Management, and Reports & Dashboards.",
  } satisfies UnifiedProofItem,
} as const;

export const MASTER_HACKATHONS: UnifiedHackathonItem[] = [
  {
    id: "hack-federated",
    title: "Federated Intelligence Hackathon",
    meta: "NHA & IIT Kanpur · Grand Finale Invite",
    detail:
      "Co-organized by NHA and IIT Kanpur — invited to travel to the IIT Kanpur campus for the grand finale on January 24, 2026.",
  },
  {
    id: "hack-sih",
    title: "Smart India Hackathon (SIH)",
    meta: "SIH 2026 · Team CogniSights · PS26167",
    detail:
      "Team CogniSights — qualified Round-2 in Internal Smart India Hackathon 2026 at RCPIT Shirpur with SATQuery AI (ISRO PS26167).",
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
    id: "hack-avishkar",
    title: "Avishkar Research Convention",
    meta: "Departmental Result · Team DS3 · 24.09.26",
    detail:
      "Qualified Departmental Level Round-I (AVISHKAR 2026-27) at RCPIT Shirpur — Team DS3 (SatQuery_AI_Multimodel Vision Query Assistant, Pure Science).",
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
    id: "hack-xprize",
    title: "Build with Gemini XPRIZE",
    meta: "Hackathon Submission · Devpost",
    detail: "Submitted MockInterviewer (InterviewCopilot), a STAR-scored AI interview simulator.",
  },
];

export const MASTER_CODING_PROFILES: UnifiedCodingProfile[] = [
  {
    id: "github",
    code: "GH",
    platform: "GitHub",
    handle: "@Girish3012-AD",
    stat: MASTER_GITHUB_STATS.publicRepos !== null ? `${MASTER_GITHUB_STATS.publicRepos}` : "Live",
    detail: "Open-source builds & workflows",
    url: "https://github.com/Girish3012-AD",
  },
  {
    id: "leetcode",
    code: "LC",
    platform: "LeetCode",
    handle: "u/GIRISHMAHAJAN",
    stat: "30+",
    detail: "DSA problems solved (résumé)",
    url: "https://leetcode.com/u/GIRISHMAHAJAN/",
  },
  {
    id: "codechef-rcp",
    code: "CC",
    platform: "CodeChef (Campus)",
    handle: "rcp_fy_24316",
    stat: "1★",
    detail: "Bronze · 20 contests · 19 paths",
    url: "https://www.codechef.com/users/rcp_fy_24316",
  },
  {
    id: "codechef-main",
    code: "CC",
    platform: "CodeChef (Profile)",
    handle: "girish_3012",
    stat: "1085",
    detail: "17 contests · SQL & Python certs",
    url: "https://www.codechef.com/users/girish_3012",
  },
];

export const MASTER_SOCIAL_LINKS = PROFILE_LINKS;

export const MASTER_TIMELINE: UnifiedTimelineMilestone[] = [
  {
    id: "edu-rcpit",
    period: "2024 – 2028",
    organization: "R. C. Patel Institute of Technology, Shirpur (DBATU)",
    role: "B.Tech, Computer Science & Engineering (Data Science)",
    tag: "Education",
    summary:
      "Core coursework in DBMS, DSA, Probability and Statistics, Machine Learning, and Data Mining.",
    status: "CONFIRMED",
  },
  {
    id: "ilabs-cofounder",
    period: "2024 – Present",
    organization: "i Labs",
    role: "Co-Founder & Builder",
    tag: "Startup · 4 Products",
    summary:
      "Contributed across Nirmaan Website, Digitilize Shirpur (Shirpur.com Town OS), Creators Hub — Freelance, and Management Software SSM (repositories private / not publicly accessible).",
    status: "CONFIRMED",
  },
  {
    id: "foundations-2025",
    period: "2025",
    organization: "Foundational Web & Database Builds",
    role: "Full-Stack Developer",
    tag: "Flask · SQLite · React",
    summary:
      "Shipped Digital Complaint Box (Flask, SQLite, Chart.js) alongside Java OOP & Database Systems Lab PRO certifications on CodeChef.",
    status: "CONFIRMED",
  },
  {
    id: "aureolebi-2026",
    period: "2026",
    organization: "AureoleBI (Independent Build)",
    role: "Data Engineering & BI Developer",
    tag: "Data Engineering + BI",
    summary:
      "Built a 3-layer manufacturing BI pipeline & independent data reliability engine tested against 29 synthetic CSV files (14,861 clean rows, 1,107 injected defects; 221 Python tests passed, 7 skipped; 32 Playwright E2E; 88/88 SHA-256 checks).",
    status: "CONFIRMED",
  },
  {
    id: "sih-avishkar-2026",
    period: "2026",
    organization: "Smart India Hackathon (PS26167) & Avishkar 2026-27",
    role: "Systems Builder · SATQuery AI (CogniSights / Team DS3)",
    tag: "Hackathon & Research",
    summary:
      "Qualified Round-2 Internal SIH 2026 & Avishkar Departmental Round-I with SATQuery AI: Sentinel-1/2 processing, NDWI/NDBI indices, and 439 passing automated GIS tests.",
    status: "CONFIRMED",
  },
  {
    id: "nha-iitk-2026",
    period: "Jan 2026",
    organization: "Federated Intelligence Hackathon (NHA & IIT Kanpur)",
    role: "Grand Finale Invitee",
    tag: "National Invite",
    summary:
      "Invited to travel to the IIT Kanpur campus for the Federated Intelligence Hackathon grand finale on January 24, 2026.",
    status: "CONFIRMED",
  },
  {
    id: "xprize-2026",
    period: "2026",
    organization: "Build with Gemini XPRIZE & Independent ML Builds",
    role: "AI / Full-Stack Builder",
    tag: "GenAI · ML · ATS",
    summary:
      "Submitted MockInterviewer (STAR-scored simulator), built Customer Churn Pipeline (0.86 ROC-AUC, 81% accuracy), ResumeForge (private Render deploy), and GraphGuard AI (semester ST-GNN project).",
    status: "CONFIRMED",
  },
  {
    id: "targeting-2027",
    period: "2026 – 2027",
    organization: "Open to Internships & Roles",
    role: "Data Analyst · BI · Junior Data Engineer · AI/ML",
    tag: "Next Chapter",
    summary:
      JOURNEY_STEPS[3]?.text ??
      "Third-year B.Tech CSE (Data Science) student targeting Data Analyst, Junior Data Engineer, and AI/ML internships & 2027 roles.",
    status: "CONFIRMED",
  },
];

export const MASTER_NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "track-record", label: "Proof" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
] as const;
