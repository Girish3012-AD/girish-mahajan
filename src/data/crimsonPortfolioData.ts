export interface FeaturedWorkItem {
  id: string;
  title: string;
  highlightStat: string;
  summary: string;
  tags: string[];
  repoUrl?: string;
  imageUrl?: string;
  imageAlt?: string;
  breakdown: {
    problem: string;
    method: string;
    proof: string;
    action: string;
  };
}

export interface SecondaryWorkItem {
  id: string;
  title: string;
  stack: string;
  summary: string;
}

export interface CapabilityItem {
  index: string;
  title: string;
  description: string;
  tools: string[];
}

export interface TimelineStep {
  period: string;
  text: string;
}

export interface SocialItem {
  label: string;
  handle?: string;
  url: string;
}

export const PORTFOLIO_PROFILE = {
  name: "GIRISH MAHAJAN",
  fullName: "Girish Prakash Mahajan",
  roleTagline: "DATA ANALYST & AI ENGINEER",
  bio: "B.Tech CSE (Data Science) student who builds predictive pipelines, geospatial AI systems, and production web tools grounded in honest data.",
  location: "SHIRPUR, MAHARASHTRA, INDIA",
  locationPlain: "Shirpur, Maharashtra, India (Open to relocate)",
  email: "prakashmahajan075@gmail.com",
  institution: "R.C. Patel Institute of Technology (RCPIT), DBATU",
  degree: "B.Tech CSE (Data Science), RCPIT / DBATU (2024–2028)",
  portraitUrl: `${import.meta.env.BASE_URL}assets/aistudio/1000085383__2__b3cc7293.jpg`,
  copyrightYear: 2026,
} as const;

export const MARQUEE_ITEMS = [
  "PYTHON",
  "SQL",
  "PANDAS",
  "XGBOOST",
  "PYTORCH",
  "FASTAPI",
  "REACT",
  "RASTERIO",
  "GEOPANDAS",
  "SHAP",
  "STREAMLIT",
  "DOCKER",
] as const;

export const HERO_METRICS = [
  { value: "0.86", label: "ROC-AUC (Churn Pipeline)" },
  { value: "50–100", label: "TPS (GraphGuard AI)" },
  { value: "439", label: "Passing tests (SATQuery AI)" },
] as const;

export const ABOUT_FACTS = [
  { label: "Studying", value: "B.Tech CSE (Data Science), RCPIT / DBATU (2024–2028)" },
  { label: "Based in", value: "Shirpur, Maharashtra, India (Open to relocate)" },
  { label: "Focus", value: "Data Analytics, ML & GenAI Systems" },
  { label: "Approach", value: "Evidence-first & reproducible" },
] as const;

export const FEATURED_WORK: FeaturedWorkItem[] = [
  {
    id: "customer-churn",
    title: "Customer Churn & Retention Pipeline",
    highlightStat: "0.86 ROC-AUC · 81% Accuracy",
    summary:
      "End-to-end preprocessing, feature engineering, classification modeling (XGBoost, Random Forest, Logistic Regression), SHAP explainability, and interactive dashboard.",
    tags: ["Python", "XGBoost", "SHAP", "FastAPI"],
    imageUrl: `${import.meta.env.BASE_URL}assets/aistudio/Screenshot_2026-12-30_000158_eb46e922.png`,
    imageAlt: "Customer Churn Analytics dashboard showing Single Prediction, Batch Prediction, and Analytics Dashboard",
    breakdown: {
      problem:
        "Identify customers at elevated churn risk early enough for retention teams to intervene using multi-table behavioral and subscription records.",
      method:
        "Built an end-to-end preprocessing and feature engineering workflow, compared Logistic Regression, Random Forest, and XGBoost on clean validation splits, added SHAP explanations for individual risk drivers, and wrapped inference in FastAPI + an interactive dashboard.",
      proof:
        "Achieved 0.86 ROC-AUC and 81% accuracy with transparent driver attributions rather than black-box probability scores.",
      action:
        "Inspect predictions via Single Prediction, CSV Batch Prediction, and the retention Analytics Dashboard to prioritize outreach.",
    },
  },
  {
    id: "satquery-ai",
    title: "SATQuery AI / CogniSights",
    highlightStat: "SIH 2026 (PS26167) · 439 passing tests",
    summary:
      "Natural-language satellite imagery analysis system for Earth observation data using Sentinel-2 discovery, NDWI/NDBI indices, and vision-language reasoning.",
    tags: ["PyTorch", "Qwen2-VL", "Rasterio", "React"],
    imageUrl: `${import.meta.env.BASE_URL}assets/aistudio/Screenshot_2026-12-24_102239_48c797b4.png`,
    imageAlt: "SATQuery AI live execution view with interactive Leaflet map and SAR evidence panel",
    breakdown: {
      problem:
        "Translate natural-language geospatial questions into verifiable Earth-observation analysis over Sentinel-2 imagery without hallucinated spatial claims.",
      method:
        "Combined Sentinel-2 scene discovery, deterministic NDWI/NDBI raster index calculations using Rasterio, and Qwen2-VL vision-language reasoning paired with an interactive React map interface.",
      proof:
        "Built for Smart India Hackathon 2026 (PS26167) and backed by 439 passing automated tests verifying raster processing, spatial grounding, and UI output.",
      action:
        "Run natural-language queries, inspect grounded map geometry and evidence panels, and export structured JSON execution reports.",
    },
  },
  {
    id: "graphguard-ai",
    title: "GraphGuard AI",
    highlightStat: "50–100 TPS · Zero-cost ARM VPS",
    summary:
      "High-throughput AI system engineered and deployed efficiently on resource-constrained ARM infrastructure.",
    tags: ["Python", "FastAPI", "ML Systems", "ARM"],
    breakdown: {
      problem:
        "Serve low-latency machine learning inference at steady throughput without relying on expensive GPU cloud instances.",
      method:
        "Designed a lean Python and FastAPI inference pipeline tuned for memory efficiency and predictable latency on ARM compute nodes.",
      proof:
        "Sustained 50–100 TPS operating on zero-cost ARM VPS infrastructure.",
      action:
        "Monitor throughput and latency profiles under concurrent requests while keeping deployment overhead minimal.",
    },
  },
  {
    id: "management-software-ssm",
    title: "Management Software SSM",
    highlightStat: "Commercial deployment · Active client",
    summary:
      "Real-world business management software built and adopted for live commercial operations.",
    tags: ["Business App", "Full-Stack", "Database"],
    repoUrl: "https://github.com/ilabs4u/Management-Software-SSM",
    breakdown: {
      problem:
        "Streamline daily administrative records, user workflows, and operational coordination inside a live business environment.",
      method:
        "Engineered full-stack CRUD workflows, structured relational database storage, and role-friendly dashboards tailored around operational staff.",
      proof:
        "Deployed commercially and actively used to run real client workflows.",
      action:
        "Review architecture details on GitHub (note: organization repository access may depend on visibility settings).",
    },
  },
];

export const MORE_PROJECTS: SecondaryWorkItem[] = [
  {
    id: "digital-complaint-box",
    title: "Digital Complaint Box",
    stack: "Flask + SQLite",
    summary:
      "Structured grievance tracking app with role-based authentication and status reporting across Pending, In Progress, and Resolved tickets.",
  },
  {
    id: "mock-interviewer",
    title: "MockInterviewer",
    stack: "Gemini API · FastAPI · React",
    summary:
      "Structured mock interview simulator generating tailored behavioral and technical questions with rubric-based evaluation.",
  },
  {
    id: "creatorhub",
    title: "CreatorHub",
    stack: "Full-Stack Marketplace",
    summary:
      "Freelance and creator-focused platform connecting users with services and opportunities through structured listings and dashboards.",
  },
  {
    id: "ilabs",
    title: "ilabs",
    stack: "Web Platforms · Software Suite",
    summary:
      "Multi-product initiative spanning Nirmaan Website, Digitilize Shirpur, Creators Hub, and Management Software SSM.",
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    index: "/01",
    title: "Data Analytics",
    description: "EDA, cleaning, KPI interpretation, and interactive reporting.",
    tools: ["SQL", "Pandas", "Excel", "Power BI"],
  },
  {
    index: "/02",
    title: "Machine Learning",
    description: "Supervised models, feature engineering, cross-validation, and drift checks.",
    tools: ["Scikit-learn", "XGBoost", "SHAP"],
  },
  {
    index: "/03",
    title: "Generative AI",
    description: "LLM workflows, vision-language models, structured outputs, and agents.",
    tools: ["Gemini", "PyTorch", "Qwen2-VL", "LangGraph"],
  },
  {
    index: "/04",
    title: "Geospatial AI",
    description: "Satellite scene discovery, raster/vector processing, and spatial indices.",
    tools: ["Rasterio", "GDAL", "GeoPandas", "STAC"],
  },
  {
    index: "/05",
    title: "Backend & APIs",
    description: "REST APIs, database integration, validation, and testing.",
    tools: ["FastAPI", "Flask", "SQLite", "MySQL"],
  },
  {
    index: "/06",
    title: "Frontend & Deploy",
    description: "Responsive dashboards and lightweight cloud deployment.",
    tools: ["React", "TypeScript", "Streamlit", "Docker"],
  },
];

export const JOURNEY_STEPS: TimelineStep[] = [
  {
    period: "2024",
    text: "Joined R.C. Patel Institute of Technology (RCPIT), DBATU for B.Tech CSE (Data Science).",
  },
  {
    period: "2025",
    text: "Built foundational web, backend, and database projects (Flask, SQLite, React).",
  },
  {
    period: "2026",
    text: "Built Customer Churn Pipeline, SATQuery AI (SIH 2026 PS26167), GraphGuard AI, and Management Software SSM.",
  },
  {
    period: "2026–27",
    text: "Third-year B.Tech CSE (Data Science) student targeting Data Analyst, Junior Data Engineer, and AI/ML internships & 2027 roles.",
  },
];

export const SOCIAL_LINKS: SocialItem[] = [
  {
    label: "GITHUB",
    handle: "Girish3012-AD",
    url: "https://github.com/Girish3012-AD",
  },
  {
    label: "LINKEDIN",
    url: "https://www.linkedin.com/in/girish-mahajan-1ab914301/",
  },
  {
    label: "LEETCODE",
    handle: "GIRISHMAHAJAN",
    url: "https://leetcode.com/u/GIRISHMAHAJAN/",
  },
  {
    label: "DEVPOST",
    url: "https://devpost.com/gpmahajan075?ref_content=user-portfolio&ref_feature=portfolio&ref_medium=global-nav",
  },
];

export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;
