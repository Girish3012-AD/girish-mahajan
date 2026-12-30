import journeyArtifactSketch from "../assets/images/journey_artifact_sketch_1798555666901.jpg";
import projectsJson from "./projects.json";
import skillsJson from "./skills.json";
import githubStatsJson from "./github-stats.json";

export type VerificationStatus = "CONFIRMED" | "NEEDS VERIFICATION" | "PLANNED";

export interface ProfileLink {
  id: string;
  label: string;
  url: string;
  handle: string;
}

export interface ProjectCaseStudy {
  problem: string;
  objective?: string;
  contribution?: string;
  data: string;
  approach: string;
  architecture?: string;
  workflow?: string;
  features?: string[];
  result: string;
  challenges?: string;
  solutions?: string;
  limitations?: string;
  whatIWouldChange: string;
}

// Single constant for the spotlight project name (never show client/company entities)
export const PROJECT_NAME = "AureoleBI";

export interface ProjectItem {
  slug: string;
  title: string;
  shortTitle: string;
  featured: boolean;
  isSpotlight?: boolean;
  category: "Data/ML" | "Web";
  track: string;
  year: string;
  statusLabel?: string;
  verificationStatus: VerificationStatus;
  summary: string;
  headlineMetric: string;
  repoUrl: string;
  liveDemoUrl?: string;
  docsUrl?: string;
  tags: string[];
  hasAmsExplorer: boolean;
  hasMfgExplorer?: boolean;
  caseStudy: ProjectCaseStudy;
  stack: string[];
}

export interface SkillGroup {
  group: string;
  skills: Array<{
    name: string;
    projectSlug: string;
    proofLabel: string;
    status: VerificationStatus;
  }>;
}

export interface GitHubStatsSnapshot {
  username: string;
  status: string;
  lastUpdated: string | null;
  currentlyBuilding: string;
  publicRepos: number | null;
  mergedPRs: number | null;
  followers: number | null;
  activityByYear: Record<string, Array<{ month: string; count: number }>>;
  note: string;
}

export interface StatMetric {
  id: string;
  numericTarget?: number;
  displayValue: string;
  label: string;
  detail: string;
  icon: "layers" | "trending" | "shield" | "git";
}

export interface TimelineEntry {
  id: string;
  period: string;
  organization: string;
  role: string;
  outcome: string;
  tag: string;
  status: VerificationStatus;
}

export interface RecognitionItem {
  id: string;
  title: string;
  detail: string;
  meta: string;
  url?: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  date: string;
  credentialUrl: string | null;
  credentialId: string | null;
  status: VerificationStatus;
  notes: string;
}

export interface HackathonItem {
  id: string;
  competition: string;
  problemStatement: string;
  project: string;
  projectSlug?: string;
  contribution: string;
  technologies: string[];
  participationStatus: string;
  result: string;
  evidence: string;
  status: VerificationStatus;
}

export interface CodingProfileCard {
  id: "github" | "leetcode" | "codechef";
  platform: string;
  handle: string;
  url: string;
  statsSource: string;
  metrics: Array<{ label: string; value: string }>;
  note: string;
  status: VerificationStatus;
}

export interface AnalyticsModule {
  id: string;
  title: string;
  category: string;
  tools: string[];
  status: VerificationStatus;
  summary: string;
  deliverables: string[];
  insightsNote: string;
  linkedProjectSlug?: string;
}

export const SITE_PROFILE = {
  name: "Girish Mahajan",
  fullName: "Girish Prakash Mahajan",
  monogram: "gm",
  tagline: "Data Analytics · BI · ML · Full-Stack",
  eyebrow: "B.TECH CSE (DATA SCIENCE) · 2024–2028",
  positioning:
    "Building evidence-based data pipelines, business intelligence systems, applied ML workflows, and full-stack software with Python, SQL, PostgreSQL, React, and FastAPI.",
  status: "Open to internships, roles & collaboration",
  role: "Co-Founder @ i Labs",
  institution: "R. C. Patel Institute of Technology, Shirpur",
  university: "Dr. Babasaheb Ambedkar Technological University",
  degree: "B.Tech, Computer Science and Engineering (Data Science)",
  admissionYear: "2024",
  expectedGraduation: "2028",
  gradYears: "2024–2028",
  location: "Shirpur, Maharashtra, India",
  email: "gpmahajan075@gmail.com",
  githubHandle: "Girish3012-AD",
  githubUrl: "https://github.com/Girish3012-AD",
  pagesUrl: "https://girish3012-ad.github.io/MyPortfolio/",
  heroPortrait: `${import.meta.env.BASE_URL}assets/aistudio/1000085383__2__b3cc7293.jpg`,
  journeyIllustration: journeyArtifactSketch,
} as const;

export const RESUME_PDF_URL = `${import.meta.env.BASE_URL}assets/aistudio/Girish_Mahajan_Data_Analyst_Resume_v6__1__b8d1de55.pdf`;
export const RESUME_DOWNLOAD_NAME = "Girish_Mahajan_Data_Analyst_Resume.pdf";

export const ABOUT_PROFILE = {
  intro:
    "Data Science undergraduate seeking a Data Analyst Intern role, with project experience in Python, SQL, ETL, exploratory data analysis (EDA), and dashboards that turn data into business insights.",
  problemSolving:
    "Before reaching for a model or dashboard, I focus on data grain, schema constraints, leakage checks, and reproducibility. In AureoleBI, that principle became a hard rule: missing evidence is treated as a failed check, never as a pass.",
  philosophy:
    "Build cleanly, measure honestly, and verify claims against evidence. I prefer shipping maintainable pipelines with transparent limitations over flashy demos built on unverified numbers.",
  careerObjective:
    "Seeking Data Analyst, Business Intelligence, Data Science, ML, Python, or Full-Stack internship opportunities where I can contribute to production SQL/Python workflows, analytics engineering, and reliable reporting systems.",
  directions: [
    "Data Analytics",
    "Business Intelligence",
    "Data Science",
    "Machine Learning",
    "Python Development",
    "AI Engineering",
    "Full-Stack Development",
  ],
  strengths: [
    "Translating messy spreadsheet/CSV workflows into structured schemas, ETL pipelines, and SQL KPIs",
    "Verification-first thinking with automated unit, integrity, and end-to-end tests",
    "Connecting backend analytics pipelines cleanly to web interfaces and dashboards",
    "Honest scoping, documentation, and transparent status reporting",
  ],
} as const;

export const EDUCATION_COURSEWORK = [
  "DBMS",
  "DSA",
  "Probability and Statistics",
  "Machine Learning",
  "Data Mining",
] as const;

export const PROFILE_LINKS: ProfileLink[] = [
  {
    id: "github",
    label: "GitHub",
    url: "https://github.com/Girish3012-AD",
    handle: "Girish3012-AD",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/girish-mahajan-1ab914301/",
    handle: "in/girish-mahajan-1ab914301",
  },
  {
    id: "leetcode",
    label: "LeetCode",
    url: "https://leetcode.com/u/GIRISHMAHAJAN/",
    handle: "u/GIRISHMAHAJAN",
  },
  {
    id: "codechef",
    label: "CodeChef",
    url: "https://www.codechef.com/users/girish_3012",
    handle: "girish_3012",
  },
  {
    id: "devpost",
    label: "Devpost",
    url: "https://devpost.com/gpmahajan075?ref_content=user-portfolio&ref_feature=portfolio&ref_medium=global-nav",
    handle: "gpmahajan075",
  },
  {
    id: "aws",
    label: "AWS Builder",
    url: "https://builder.aws.com/community/@girish076",
    handle: "@girish076",
  },
  {
    id: "salesforce",
    label: "Trailblazer",
    url: "https://www.salesforce.com/trailblazer/nvjj3e4d38mou5g1vz",
    handle: "Salesforce",
  },
];

// Editable config fields: add exact profile URLs and handles once confirmed.
export const ADDITIONAL_PROFILE_SLOTS: { id: string; label: string; url: string; handle: string }[] = [
  { id: "kaggle", label: "Kaggle", url: "", handle: "Handle pending" },
  { id: "codeforces", label: "Codeforces", url: "", handle: "Handle pending" },
];

export const PROJECTS: ProjectItem[] = (projectsJson as ProjectItem[]).map((p) =>
  p.isSpotlight ? { ...p, title: PROJECT_NAME } : p
);
export const SPOTLIGHT_PROJECT: ProjectItem | undefined = PROJECTS.find((p) => p.isSpotlight);
export const FEATURED_PROJECTS: ProjectItem[] = PROJECTS.filter((p) => p.featured && !p.isSpotlight);
export const ARCHIVE_PROJECTS: ProjectItem[] = PROJECTS.filter((p) => !p.featured);
export const SKILLS_MATRIX: SkillGroup[] = skillsJson as SkillGroup[];
export const GITHUB_STATS: GitHubStatsSnapshot = githubStatsJson as GitHubStatsSnapshot;

export const STATS_STRIP: StatMetric[] = [
  {
    id: "projects",
    numericTarget: PROJECTS.length,
    displayValue: String(PROJECTS.length),
    label: "Cataloged Builds",
    detail: `1 spotlight · ${FEATURED_PROJECTS.length} featured · ${ARCHIVE_PROJECTS.length} more`,
    icon: "layers",
  },
  {
    id: "satquery-tests",
    numericTarget: 439,
    displayValue: "439",
    label: "SATQuery GIS Tests",
    detail: "Passing deterministic test suite",
    icon: "shield",
  },
  {
    id: "aureole-tests",
    numericTarget: 221,
    displayValue: "221",
    label: "AureoleBI Python Tests",
    detail: "7 skipped · +32 Playwright E2E",
    icon: "trending",
  },
  ...(GITHUB_STATS.publicRepos !== null
    ? [
        {
          id: "repos",
          numericTarget: GITHUB_STATS.publicRepos,
          displayValue: String(GITHUB_STATS.publicRepos),
          label: "GitHub Repositories",
          detail: `Synced from github.com/${GITHUB_STATS.username}`,
          icon: "git" as const,
        },
      ]
    : []),
];

export const DATA_ANALYTICS_MODULES: AnalyticsModule[] = [
  {
    id: "sql-kpi",
    title: "SQL Analytics & KPI Views",
    category: "SQL · BI",
    tools: ["SQL", "PostgreSQL", "SQLite"],
    status: "CONFIRMED",
    summary: "Canonical SQL KPI views, schema validation, and independent KPI reconciliation workflows inside AureoleBI (tested on synthetic manufacturing CSVs).",
    deliverables: [
      "Normalized relational schema design (PostgreSQL target)",
      "Audited SQL KPI view definitions vs. ad-hoc spreadsheet formulas",
      "Independent verification recomputing metrics via a separate path",
    ],
    insightsNote: "Tested on 29 synthetic CSV files (14,861 clean rows, 1,107 injected defects). Not live company data.",
    linkedProjectSlug: "aureolebi",
  },
  {
    id: "python-cleaning-eda",
    title: "Python Data Cleaning & EDA",
    category: "Python · EDA",
    tools: ["Python", "Pandas", "NumPy", "OpenPyXL"],
    status: "CONFIRMED",
    summary: "Automated file ingestion, schema validation, null/duplicate quarantine, and tabular aggregations using Python and Pandas across AureoleBI and Academic Management System.",
    deliverables: [
      "Automated schema checks, type coercion, and defect quarantine",
      "Cohort attendance & assessment summaries in Pandas",
      "Batch lineage tracking tying transformed outputs to source CSVs",
    ],
    insightsNote: "OpenPyXL/Excel workbook exports and NumPy workflows vary by repo; attach notebook links to upgrade pending items.",
    linkedProjectSlug: "academic-management-system",
  },
  {
    id: "customer-analysis",
    title: "Customer & Retention Analytics",
    category: "Customer Case Study",
    tools: ["Python", "SQL", "XGBoost", "SHAP", "Streamlit"],
    status: "NEEDS VERIFICATION",
    summary: "Churn-scoring and behavioral segmentation architecture combining RFM features, temporal validation, SHAP driver analysis, and interactive dashboards.",
    deliverables: [
      "Customer snapshot grain reconciliation & leakage checks",
      "Behavioral cohort segmentation concepts (K-Means)",
      "Interpretability layout explaining top attrition drivers",
    ],
    insightsNote: "Source repository URL and reproducible metrics notebook are pending verification before publishing numeric ROC-AUC scores.",
    linkedProjectSlug: "customer-churn-retention",
  },
  {
    id: "excel-bi-dashboards",
    title: "Excel, Power BI & Tableau Dashboards",
    category: "BI · Dashboards",
    tools: ["Excel", "Advanced Excel", "Power BI", "Tableau"],
    status: "PLANNED",
    summary: "Dedicated showcase slots for standalone Excel workbooks, Power BI semantic models, and Tableau executive dashboards covering sales, customer, and inventory analysis.",
    deliverables: [
      "Sales analysis dashboard & variance KPIs (Planned — upload PBIX/TWB screenshots)",
      "Inventory turnover & stock-alert tracker (Planned — attach verified dataset)",
      "Advanced Excel pivot/formula case study (Planned — attach XLSX preview)",
    ],
    insightsNote: "No finished Power BI or Tableau dashboard files are claimed as published yet. Attach real workbook screenshots to promote status to CONFIRMED.",
  },
];

// Clearly labeled illustrative sample dataset ONLY for the interactive BI preview chart
export const ILLUSTRATIVE_KPI_PREVIEW = [
  { label: "Batch 01", cleanRate: 93.4, defects: 184 },
  { label: "Batch 02", cleanRate: 91.8, defects: 219 },
  { label: "Batch 03", cleanRate: 94.1, defects: 162 },
  { label: "Batch 04", cleanRate: 92.6, defects: 205 },
  { label: "Batch 05", cleanRate: 95.0, defects: 141 },
  { label: "Batch 06", cleanRate: 93.1, defects: 196 },
] as const;

export interface ILabsProjectItem {
  id: string;
  num: string;
  title: string;
  category: string;
  description: string;
  focusAreas: string[];
  repoUrl: string;
  repoStatus: string;
}

export const ILABS_SUMMARY =
  "At i Labs, I worked across a diverse set of digital products, from the Nirmaan website and Digitilize Shirpur initiative to a freelance-focused Creators Hub and Management Software SSM. This work reflects my interest in building useful web platforms and software for real-world needs.";

export const ILABS_PRIVACY_NOTE =
  "Repositories under github.com/ilabs4u are currently private or not publicly accessible; role-specific tech stacks and measurable impact metrics are intentionally omitted until verified.";

export const ILABS_PROJECTS: ILabsProjectItem[] = [
  {
    id: "nirmaan-website",
    num: "01",
    title: "Nirmaan Website",
    category: "Organizational Website",
    description:
      "Contributed to the Nirmaan website, helping present the initiative and its information through a dedicated web platform.",
    focusAreas: ["Web structure", "Responsive UI", "Content presentation"],
    repoUrl: "https://github.com/ilabs4u/Nirmaan-Website",
    repoStatus: "Private / Not publicly accessible",
  },
  {
    id: "digitilize-shirpur",
    num: "02",
    title: "Digitilize Shirpur",
    category: "Regional Digital Platform",
    description:
      "Contributed to Digitilize Shirpur, a digital initiative focused on bringing information and services related to Shirpur online.",
    focusAreas: ["Web platform", "Information access", "Digital services"],
    repoUrl: "https://github.com/ilabs4u/Digitilize.Shirpur.Com",
    repoStatus: "Private / Not publicly accessible",
  },
  {
    id: "creators-hub-freelance",
    num: "03",
    title: "Creators Hub — Freelance",
    category: "Freelance Marketplace",
    description:
      "Contributed to Creators Hub, a platform centered on creators and freelance work, with a digital experience for connecting users with opportunities and services.",
    focusAreas: ["Marketplace UX", "Listings & workflows", "Responsive UI"],
    repoUrl: "https://github.com/ilabs4u/create-hub-freelance-sm",
    repoStatus: "Private / Not publicly accessible",
  },
  {
    id: "management-software-ssm",
    num: "04",
    title: "Management Software SSM",
    category: "Operations & Admin Software",
    description:
      "Contributed to Management Software SSM, a software project intended to support management and administrative workflows.",
    focusAreas: ["Operations software", "Admin workflows", "Structured records"],
    repoUrl: "https://github.com/ilabs4u/Management-Software-SSM",
    repoStatus: "Private / Not publicly accessible",
  },
];

export const JOURNEY_TIMELINE: TimelineEntry[] = [
  {
    id: "ilabs-cofounder",
    period: "2024 – Present",
    organization: "i Labs",
    role: "Co-Founder & Builder",
    outcome:
      "Contributed to multiple digital products across websites, a regional platform, a freelance marketplace, and management software — including Nirmaan Website, Digitilize Shirpur, Creators Hub — Freelance, and Management Software SSM (repositories are private or not publicly accessible).",
    tag: "Co-Founder · Startup",
    status: "CONFIRMED",
  },
  {
    id: "aureolebi-build",
    period: "2026",
    organization: "AureoleBI (Independent Build)",
    role: "Data Engineering & BI Developer",
    outcome:
      "Designing a manufacturing BI pipeline and independent data reliability engine tested against 29 synthetic CSV files (14,861 clean rows, 1,107 injected defects; 221 Python tests passed, 7 skipped; 32 Playwright E2E tests passed). No company deployment claimed.",
    tag: "Data Engineering + BI",
    status: "CONFIRMED",
  },
  {
    id: "sih-satquery",
    period: "2026",
    organization: "Smart India Hackathon (PS26167)",
    role: "Systems Builder · SATQuery AI (CogniSights)",
    outcome:
      "Contributed to an agentic vision-language workflow over Sentinel-1/2 imagery with deterministic GIS audit checks (439 passing tests). Individual module breakdown and official result pending verification.",
    tag: "Hackathon",
    status: "CONFIRMED",
  },
  {
    id: "gemini-xprize",
    period: "2026",
    organization: "Build with Gemini XPRIZE",
    role: "Developer · MockInterviewer (InterviewCopilot)",
    outcome:
      "Built a multi-step AI mock interview simulator with structured STAR scorecard evaluation using Gemini API, FastAPI, Dockerized MySQL, and React.",
    tag: "Hackathon",
    status: "CONFIRMED",
  },
  {
    id: "creatorhub-freelance",
    period: "2026",
    organization: "CreatorHub / Client Audits",
    role: "Full-Stack Developer",
    outcome:
      "Audited and engineered role-based web workflows using Next.js 15, TypeScript, Tailwind v4, and Supabase. Live deployment status and repo link pending verification.",
    tag: "Full-Stack",
    status: "NEEDS VERIFICATION",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "cert-ml-prod",
    name: "Machine Learning in Production",
    issuer: "DeepLearning.AI · Coursera",
    date: "Oct 10, 2026",
    credentialUrl: "https://coursera.org/verify/XIL9GDQL9Y58",
    credentialId: "XIL9GDQL9Y58",
    status: "CONFIRMED",
    notes: "Verified Coursera certificate PDF uploaded (authorized by DeepLearning.AI).",
  },
  {
    id: "cert-aws",
    name: "AWS Academy Graduate — Cloud Foundations — Training Badge",
    issuer: "AWS Academy",
    date: "Oct 18, 2026",
    credentialUrl: "https://www.credly.com/go/rZNaRzRw",
    credentialId: null,
    status: "CONFIRMED",
    notes: "Verified AWS Academy certificate PDF uploaded (20 course hours completed).",
  },
  {
    id: "cert-devops",
    name: "AWS Certified DevOps Engineer — Professional",
    issuer: "Packt · Coursera",
    date: "Oct 10, 2026",
    credentialUrl: "https://coursera.org/verify/8QZVN54BTNFP",
    credentialId: "8QZVN54BTNFP",
    status: "CONFIRMED",
    notes: "Verified Coursera certificate PDF uploaded (authorized by Packt).",
  },
  {
    id: "cert-codechef-daa",
    name: "Design and Analysis of Algorithms Laboratory (RCP23DPC302L)",
    issuer: "CodeChef PRO",
    date: "Oct 17, 2026",
    credentialUrl: "https://www.codechef.com/certificates/verify",
    credentialId: "8d85282",
    status: "CONFIRMED",
    notes: "Verified CodeChef PRO certificate PDF uploaded (Username: rcp_fy_24316).",
  },
  {
    id: "cert-codechef-dsa",
    name: "Data Structures and Algorithms",
    issuer: "CodeChef PRO",
    date: "May 15, 2026",
    credentialUrl: "https://www.codechef.com/certificates/verify",
    credentialId: "081099d",
    status: "CONFIRMED",
    notes: "Verified CodeChef PRO certificate (Username: rcp_fy_24316).",
  },
  {
    id: "cert-codechef-dbms",
    name: "Database Systems Laboratory (RCP23DPC202L)",
    issuer: "CodeChef PRO",
    date: "Nov 24, 2025",
    credentialUrl: "https://www.codechef.com/certificates/verify",
    credentialId: "954d09f",
    status: "CONFIRMED",
    notes: "Verified CodeChef PRO certificate (Username: rcp_fy_24316).",
  },
  {
    id: "cert-codechef-java-oops",
    name: "Learn Java & OOPs concepts in Java",
    issuer: "CodeChef PRO",
    date: "May 15, 2025",
    credentialUrl: "https://www.codechef.com/certificates/verify",
    credentialId: "072c08a",
    status: "CONFIRMED",
    notes: "Verified CodeChef PRO certificate (Username: rcp_fy_24316).",
  },
  {
    id: "cert-sql-python",
    name: "SQL and Python Programming Certificates",
    issuer: "CodeChef",
    date: "Resume verified",
    credentialUrl: null,
    credentialId: null,
    status: "CONFIRMED",
    notes: "Listed on your uploaded résumé.",
  },
  {
    id: "cert-infosys-web",
    name: "HTML5, JavaScript & CSS3",
    issuer: "Infosys Springboard",
    date: "Verified",
    credentialUrl: null,
    credentialId: null,
    status: "CONFIRMED",
    notes: "Verified completion across HTML5, JavaScript, and CSS3.",
  },
  {
    id: "cert-nptel-ml",
    name: "Introduction to Machine Learning",
    issuer: "NPTEL",
    date: "Verified",
    credentialUrl: null,
    credentialId: null,
    status: "CONFIRMED",
    notes: "Verified NPTEL course completion.",
  },
  {
    id: "cert-nptel-java",
    name: "Programming in Java",
    issuer: "NPTEL",
    date: "Verified",
    credentialUrl: null,
    credentialId: null,
    status: "CONFIRMED",
    notes: "Verified NPTEL course completion.",
  },
];

export const HACKATHONS: HackathonItem[] = [
  {
    id: "hack-sih",
    competition: "Smart India Hackathon (SIH)",
    problemStatement: "ISRO PS26167 — Multimodal geospatial flood analysis & spatial grounding.",
    project: "SATQuery AI (CogniSights)",
    projectSlug: "satquery-ai",
    contribution: "Sentinel-1 SAR & Sentinel-2 optical processing, NDWI/NDBI computation, 439 automated tests.",
    technologies: ["Python", "PyTorch", "GDAL", "Rasterio", "GeoPandas", "FastAPI", "React"],
    participationStatus: "Qualified Round-2 in Internal Smart India Hackathon 2026",
    result: "Team CogniSights qualified Round-2 in Internal Smart India Hackathon 2026 at RCPIT Shirpur.",
    evidence: "Official RCPIT Internal SIH 2026 certificate PDF uploaded + 439 automated tests.",
    status: "CONFIRMED",
  },
  {
    id: "hack-avishkar",
    competition: "Avishkar Research Convention",
    problemStatement: "AVISHKAR 2026-27 Departmental Level Round-I entry (Pure Science).",
    project: "SatQuery_AI_Multimodel Vision Query Assistant (Team DS3)",
    projectSlug: "satquery-ai",
    contribution: "Departmental-level presentation at Dept. of CSE (Data Science), RCPIT Shirpur.",
    technologies: ["Python", "PyTorch", "GDAL", "Rasterio", "GeoPandas", "FastAPI", "React"],
    participationStatus: "Qualified Departmental Level Round-I",
    result: "Listed at Sr. No. 9 (Team DS3) on official signed Departmental Round-I Result (24.09.26).",
    evidence: "Official signed & sealed Departmental Level Avishkar Result PDF uploaded.",
    status: "CONFIRMED",
  },
  {
    id: "hack-xprize",
    competition: "Build with Gemini XPRIZE Hackathon",
    problemStatement: "AI-assisted structured mock interview practice & STAR evaluation.",
    project: "MockInterviewer (InterviewCopilot)",
    projectSlug: "mock-interviewer",
    contribution: "Multi-step evaluation pipeline, FastAPI backend, Dockerized MySQL, React UI.",
    technologies: ["Gemini API", "FastAPI", "MySQL", "Docker", "React"],
    participationStatus: "Submitted",
    result: "No win/ranking claimed without verified evidence.",
    evidence: "Devpost profile linked (devpost.com/gpmahajan075); attach submission URL.",
    status: "CONFIRMED",
  },
];

export const CODING_PROFILES: CodingProfileCard[] = [
  {
    id: "github",
    platform: "GitHub",
    handle: "Girish3012-AD",
    url: "https://github.com/Girish3012-AD",
    statsSource:
      GITHUB_STATS.status === "synced" && GITHUB_STATS.lastUpdated
        ? `Synced ${getLastUpdatedLabel()}`
        : "Awaiting daily GitHub Actions sync",
    metrics: [
      {
        label: "Public Repos",
        value: GITHUB_STATS.publicRepos !== null ? String(GITHUB_STATS.publicRepos) : "Pending sync",
      },
      {
        label: "Followers",
        value: GITHUB_STATS.followers !== null ? String(GITHUB_STATS.followers) : "Pending sync",
      },
      {
        label: "Active Sync",
        value: GITHUB_STATS.status === "synced" ? "Live JSON" : "Awaiting CI",
      },
    ],
    note: "Contribution graph populates automatically via .github/workflows/deploy.yml with zero browser API keys.",
    status: GITHUB_STATS.status === "synced" ? "CONFIRMED" : "NEEDS VERIFICATION",
  },
  {
    id: "leetcode",
    platform: "LeetCode",
    handle: "u/GIRISHMAHAJAN",
    url: "https://leetcode.com/u/GIRISHMAHAJAN/",
    statsSource: "Uploaded résumé (verified snapshot)",
    metrics: [
      { label: "DSA Problems Solved", value: "30+" },
      { label: "Easy / Med / Hard", value: "Pending breakdown" },
      { label: "Contest Rating", value: "Pending" },
    ],
    note: "30+ DSA problems solved recorded on your uploaded résumé. Difficulty split not listed.",
    status: "CONFIRMED",
  },
  {
    id: "codechef",
    platform: "CodeChef",
    handle: "girish_3012",
    url: "https://www.codechef.com/users/girish_3012",
    statsSource: "Uploaded résumé (verified snapshot)",
    metrics: [
      { label: "Current Rating", value: "1085" },
      { label: "Contests", value: "17" },
      { label: "Certificates", value: "SQL & Python" },
    ],
    note: "Rating 1085 across 17 contests recorded on your uploaded résumé.",
    status: "CONFIRMED",
  },
];

export const RECOGNITION_ITEMS: RecognitionItem[] = [
  {
    id: "sih-ps26167",
    title: "Smart India Hackathon · ISRO PS26167",
    detail: "Cleared college-level Rounds 1 and 2 with SATQuery AI (439 automated tests).",
    meta: "CONFIRMED",
  },
  {
    id: "avishkar-rcpit",
    title: "Avishkar Research Convention",
    detail: "Qualified at departmental level at RCPIT Shirpur.",
    meta: "CONFIRMED",
  },
  {
    id: "cp-milestones",
    title: "Competitive Programming",
    detail: "CodeChef rating 1085 across 17 contests; solved 30+ DSA problems on LeetCode.",
    meta: "CONFIRMED",
  },
  {
    id: "xprize-gemini",
    title: "Build with Gemini XPRIZE",
    detail: "Submitted MockInterviewer (InterviewCopilot), a STAR-scored AI simulator.",
    meta: "CONFIRMED",
  },
  {
    id: "ssm-client",
    title: "i Labs Commercial Build",
    detail: "Management Software SSM repository published for franchise operations.",
    meta: "Active Repo",
    url: "https://github.com/ilabs4u/Management-Software-SSM",
  },
];

export const RESUME_DATA = {
  fullName: "GIRISH PRAKASH MAHAJAN",
  contactLine: "Shirpur, Maharashtra, India | gpmahajan075@gmail.com",
  linksLine1: [
    { label: "linkedin.com/in/girish-mahajan-1ab914301", url: "https://www.linkedin.com/in/girish-mahajan-1ab914301/" },
    { label: "github.com/Girish3012-AD", url: "https://github.com/Girish3012-AD" },
  ],
  linksLine2: [
    { label: "leetcode.com/u/GIRISHMAHAJAN", url: "https://leetcode.com/u/GIRISHMAHAJAN/" },
    { label: "codechef.com/users/girish_3012", url: "https://www.codechef.com/users/girish_3012" },
  ],
  summary:
    "Data Science undergraduate seeking a Data Analyst Intern role, with project experience in Python, SQL, ETL, exploratory data analysis (EDA) and dashboards that turn data into business insights.",
  skills: [
    { label: "Programming and Query Languages", value: "Python, SQL, Java" },
    { label: "Data Analysis and ETL", value: "Pandas, NumPy, EDA, Data Cleaning, ETL Pipelines, Feature Engineering, KPI Reporting" },
    { label: "Data Visualization", value: "Matplotlib, Seaborn, Chart.js, Streamlit, Dashboard Development" },
    { label: "Machine Learning and Statistics", value: "Statistical Analysis, Hypothesis Testing, Scikit-learn, XGBoost, Logistic Regression, Random Forest, K-Means, SHAP" },
    { label: "Databases and Tools", value: "PostgreSQL, MySQL, SQLite, Git, GitHub, FastAPI" },
  ],
  projects: [
    {
      title: "AureoleBI — Enterprise Manufacturing Analytics & ETL Platform",
      stack: "Python, PostgreSQL, SQLite, SQL, ETL",
      bullets: [
        "Designed a 3-layer business intelligence and data-reliability platform modeled on manufacturing sales, collections and supplier quality workflows (synthetic data only).",
        "Built a Python ETL pipeline turning 29 datasets (14,861 rows) and 6 raw exports into 12 business KPIs.",
        "Verified data reliability with 15/15 unit tests and 88/88 SHA-256 integrity checks.",
      ],
    },
    {
      title: "Customer Churn & Retention Analytics Pipeline",
      stack: "Python, SQL, Scikit-learn, XGBoost, SHAP, FastAPI, Streamlit",
      bullets: [
        "Engineered churn features from 5,000+ customers, 60,000+ transactions and 1.8M+ app events.",
        "Benchmarked Logistic Regression, Random Forest and XGBoost (0.86 ROC-AUC, 81% accuracy) with SHAP.",
        "Segmented customers with K-Means and built a Streamlit and FastAPI app for risk scoring and retention.",
      ],
    },
    {
      title: "SATQuery AI — Multimodal Geospatial Intelligence Assistant",
      stack: "Python, PyTorch, GDAL, Rasterio, GeoPandas, FastAPI, React",
      bullets: [
        "Processed Sentinel-1 SAR and Sentinel-2 optical imagery; computed NDWI/NDBI from optical bands.",
        "Validated raster processing, spatial grounding and visualization with 439 automated tests.",
      ],
    },
    {
      title: "Digital Complaint Management System",
      stack: "Python, Flask, SQLite, Chart.js",
      bullets: [
        "Developed a grievance system with role-based authentication and Pending, In Progress, Resolved tracking.",
        "Wrote SQL aggregations for a dashboard showing complaint trends by status, category and month.",
      ],
    },
  ],
  education: {
    degree: "B.Tech, Computer Science and Engineering (Data Science)",
    period: "2024 – 2028 (Expected)",
    school: "R. C. Patel Institute of Technology, Shirpur (Dr. Babasaheb Ambedkar Technological University)",
    coursework: "DBMS, DSA, Probability and Statistics, Machine Learning, Data Mining",
  },
  achievements: [
    "Smart India Hackathon: cleared college-level Rounds 1 and 2 with SATQuery AI (ISRO PS26167).",
    "Avishkar Research Convention: qualified at departmental level at RCPIT Shirpur.",
    "Competitive Programming: CodeChef rating 1085 across 17 contests; solved 30+ DSA problems on LeetCode.",
  ],
  certifications: [
    "Machine Learning in Production — DeepLearning.AI / Coursera (ID: XIL9GDQL9Y58)",
    "AWS Academy Graduate — Cloud Foundations Training Badge (20 hrs, Credly)",
    "AWS Certified DevOps Engineer — Professional — Packt / Coursera (ID: 8QZVN54BTNFP)",
    "Design and Analysis of Algorithms Lab: RCP23DPC302L — CodeChef PRO (ID: 8d85282)",
    "Data Structures and Algorithms — CodeChef PRO (ID: 081099d)",
    "Database Systems Lab: RCP23DPC202L — CodeChef PRO (ID: 954d09f)",
    "Learn Java & OOPs concepts in Java — CodeChef PRO (ID: 072c08a)",
    "SQL and Python Programming Certificates (CodeChef)",
    "Infosys Springboard — HTML5, JavaScript, CSS3",
    "NPTEL — Introduction to Machine Learning & Programming in Java",
  ],
} as const;

export const MFG_ARCHITECTURE_STEPS = [
  {
    id: "sources",
    label: "Sources",
    title: "Synthetic CSV Source Files",
    description:
      "29 synthetic CSV files modeling typical manufacturing records (including 1,107 deliberately injected defects across formats, missing values, and anomalies).",
    detail: "Input grain: raw synthetic CSV extracts (zero real company data).",
  },
  {
    id: "ingestion",
    label: "Ingestion",
    title: "Structured File Ingestion",
    description:
      "Loads incoming files with deterministic tracking metadata so every downstream record traces back to its originating batch and source file.",
    detail: "Captures source file name, load timestamp, and raw row counts.",
  },
  {
    id: "validation",
    label: "Validation",
    title: "Schema & Rule Validation",
    description:
      "Checks required columns, data types, domain bounds, duplicates, and null constraints. Missing evidence is treated as a failed check, never as a pass.",
    detail: "Blocks silent corruption from passing undetected into KPI views.",
  },
  {
    id: "etl",
    label: "ETL",
    title: "Standardized Transformation",
    description:
      "Cleans formatting inconsistencies, reconciles units and keys, and separates valid records from quarantined defective rows for audit review.",
    detail: "Preserves 14,861 clean rows while surfacing injected defects.",
  },
  {
    id: "database",
    label: "Database",
    title: "Relational Warehouse Storage",
    description:
      "Stores normalized fact and dimension structures targeting PostgreSQL with reproducible SQL schemas and constraints.",
    detail: "Next step: full PostgreSQL integration testing.",
  },
  {
    id: "kpi-views",
    label: "KPI views",
    title: "SQL KPI Aggregation Views",
    description:
      "Defines canonical KPI metrics in SQL views so dashboards read from one audited definition rather than duplicated spreadsheet formulas.",
    detail: "Cross-checked by independent KPI reconciliation.",
  },
  {
    id: "api",
    label: "API",
    title: "Typed Data & Reliability API",
    description:
      "Exposes verified KPI series alongside reliability check results and status indicators to the frontend interface.",
    detail: "Separates dashboard delivery from independent verification.",
  },
  {
    id: "dashboard",
    label: "React dashboard",
    title: "React + TypeScript Dashboard",
    description:
      "Presents checked manufacturing KPIs and reliability statuses with end-to-end flows covered by 32 passing Playwright tests.",
    detail: "Status: in development · synthetic data only.",
  },
] as const;

export const MFG_RELIABILITY_ENGINE = [
  {
    title: "Data quality",
    description: "Validates schema integrity, required fields, duplicates, value bounds, and formatting defects before KPIs are published.",
  },
  {
    title: "Drift detection",
    description: "Monitors shifts in distributions and incoming file characteristics across batches to catch silent upstream changes.",
  },
  {
    title: "Lineage audit",
    description: "Tracks how KPI figures link back through transformations, tables, and source CSV files for full inspectability.",
  },
  {
    title: "Independent KPI reconciliation",
    description: "Recomputes key metrics through a separate verification path to confirm dashboard numbers match underlying data.",
  },
  {
    title: "Reliability scoring",
    description: "Summarizes check outcomes into clear trust signals—where missing evidence always counts as a failed check, never a pass.",
  },
] as const;

export const MFG_TESTING_STATS = [
  { value: "29", label: "Synthetic CSV files" },
  { value: "14,861", label: "Clean rows" },
  { value: "1,107", label: "Injected defects" },
  { value: "221", label: "Python tests passed (7 skipped)" },
  { value: "32", label: "End-to-end tests passed" },
] as const;

export interface MfgSnapshotItem {
  id: string;
  title: string;
  caption: string;
  src: string;
  alt: string;
}

export const MFG_SCREENSHOT_SLOTS: readonly MfgSnapshotItem[] = [
  {
    id: "shot-fleet-amc",
    title: "Fleet & AMC Dashboard",
    caption:
      "Track 1 synthetic demonstration: 120 installed units, 31.67% active AMC coverage, ₹42,23,568.25 total value, product family & AMC status distributions (50/50 checks passed).",
    src: `${import.meta.env.BASE_URL}assets/aistudio/Screenshot_2026-12-14_222938_2bb2d754.png`,
    alt: "AureoleBI Fleet and AMC dashboard showing KPI-01 Installed equipment 120, KPI-02 AMC active coverage 31.67 percent, KPI-03 AMC total value, and synthetic demonstration notice",
  },
  {
    id: "shot-service-reliability",
    title: "Service & Reliability Dashboard",
    caption:
      "180 logged tickets, 168 resolved, 39.27 h raw calendar-hour MTTR, 65.00% first-time fix rate, plus explicit MTBF blocked state and measurement caveats.",
    src: `${import.meta.env.BASE_URL}assets/aistudio/Screenshot_2026-12-14_222952_5b506dc6.png`,
    alt: "AureoleBI Service and Reliability dashboard showing service tickets, resolved tickets, MTTR, first-time fix rate, blocked MTBF card, and measurement caveats",
  },
  {
    id: "shot-warranty-workforce",
    title: "Warranty & Workforce Dashboard",
    caption:
      "45 warranty claim tickets, ₹5,09,889.39 warranty servicing cost, ₹11,330.88 average cost, warranty vs chargeable split, and governed scope withheld by design.",
    src: `${import.meta.env.BASE_URL}assets/aistudio/Screenshot_2026-12-14_223006_8cf5005d.png`,
    alt: "AureoleBI Warranty and Workforce dashboard showing warranty claims, servicing cost, average warranty cost, warranty vs chargeable split bar, and governed scope section",
  },
];

export const MFG_NEXT_STEPS = [
  "PostgreSQL integration testing across schema migrations, constraints, and KPI views.",
  "Validation on approved real data once access and governance sign-off are granted.",
  "Decision-support and forecasting features (not built or claimed yet).",
] as const;

export const AMS_ROLE_DATA = {
  Admin: {
    summary: "Oversees department rosters, role permissions, course catalogs, and semester rollovers.",
    columns: ["Department", "Active Faculty", "Enrolled Students", "Attendance Avg"],
    rows: [
      ["Computer Science", "18", "342", "84.6%"],
      ["Data Science", "11", "186", "88.2%"],
      ["Information Tech", "14", "264", "81.9%"],
    ],
  },
  HoD: {
    summary: "Reviews cohort attendance trends, faculty syllabus pacing, and scikit-learn at-risk flags.",
    columns: ["Semester", "Course", "Syllabus %", "Flagged Students"],
    rows: [
      ["Sem V", "Database Management (SQL)", "88%", "6"],
      ["Sem V", "Applied Statistics", "81%", "9"],
      ["Sem VI", "Machine Learning Foundations", "76%", "4"],
    ],
  },
  Faculty: {
    summary: "Marks session attendance, uploads internal assessment marks, and exports pandas summary sheets.",
    columns: ["Student ID (Demo)", "Name (Synthetic)", "Attendance", "Risk Flag"],
    rows: [
      ["DS-2024-014", "Aarav Kulkarni", "92%", "On track"],
      ["DS-2024-027", "Meera Deshmukh", "68%", "Needs check-in"],
      ["DS-2024-041", "Rohan Patil", "83%", "On track"],
    ],
  },
  Student: {
    summary: "Tracks personal subject-wise attendance, internal marks, and upcoming assignment checkpoints.",
    columns: ["Course", "Classes Attended", "Internal Score", "Status"],
    rows: [
      ["SQL & Warehousing", "34 / 38 (89%)", "27 / 30", "Safe"],
      ["Python for Data Science", "31 / 36 (86%)", "25 / 30", "Safe"],
      ["Probability & Stats", "22 / 30 (73%)", "19 / 30", "Watch (<75%)"],
    ],
  },
} as const;

export const AMS_ARCHITECTURE_LAYERS = [
  {
    id: "routes",
    label: "1. Routes (Flask Blueprints)",
    title: "HTTP Routing & Role Guards",
    description:
      "Blueprint handlers separate /admin, /hod, /faculty, and /student endpoints with session-based role decorators before delegating business logic.",
    items: ["auth_bp — login, logout, session check", "admin_bp — departments, users, courses", "faculty_bp — attendance & marks POST", "student_bp — read-only personal views"],
  },
  {
    id: "services",
    label: "2. Services (pandas & scikit-learn)",
    title: "Analytics & Risk-Flag Pipeline",
    description:
      "Service modules pull filtered query sets into pandas DataFrames to compute rolling attendance %, internal totals, and scikit-learn early-warning flags.",
    items: ["attendance_svc — threshold alerts (<75%)", "grading_svc — cohort mean & percentile", "risk_svc — scikit-learn classification", "export_svc — clean CSV summary reports"],
  },
  {
    id: "database",
    label: "3. Database (SQLAlchemy + SQLite)",
    title: "Normalized Relational Schema",
    description:
      "SQLAlchemy ORM models enforce foreign-key relationships across users, roles, subjects, enrollments, attendance records, and internal assessments.",
    items: ["users (id, email, role_enum, dept_id)", "courses (id, code, title, faculty_id)", "attendance (student_id, course_id, date, present)", "assessments (student_id, course_id, score, max)"],
  },
] as const;

export function isSafeHttpOrMailtoUrl(url: string | undefined | null): boolean {
  if (!url || url === "[TODO]") return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:" || parsed.protocol === "mailto:";
  } catch {
    return false;
  }
}

export function getProjectBySlug(slug: string | undefined): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getLastUpdatedLabel(): string {
  if (!GITHUB_STATS.lastUpdated) return "Pending first GitHub Action sync";
  const d = new Date(GITHUB_STATS.lastUpdated);
  if (Number.isNaN(d.getTime())) return GITHUB_STATS.lastUpdated;
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}
