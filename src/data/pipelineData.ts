import { MASTER_PROJECTS, type UnifiedProject } from "./masterPortfolio";

export type NodeStageId = "input" | "engine" | "audit" | "output";

export interface PipelineNode {
  id: NodeStageId;
  code: string;
  stage: string;
  title: string;
  summary: string;
  detail: string;
  spec: string;
  x: number; // SVG viewBox 0..1000
  y: number; // SVG viewBox 0..320
  accent: string;
}

export interface ProjectPipeline {
  project: UnifiedProject;
  tabLabel: string;
  headlineMetric: string;
  nodes: PipelineNode[];
  edges: Array<{ from: NodeStageId; to: NodeStageId }>;
}

const bySlug = (slug: string) => MASTER_PROJECTS.find((p) => p.slug === slug)!;

export const PROJECT_PIPELINES: ProjectPipeline[] = [
  {
    project: bySlug("aureolebi"),
    tabLabel: "AureoleBI",
    headlineMetric: "29 Synthetic CSVs · 221 Python Tests · 32 E2E",
    edges: [
      { from: "input", to: "engine" },
      { from: "engine", to: "audit" },
      { from: "audit", to: "output" },
    ],
    nodes: [
      {
        id: "input",
        code: "N01",
        stage: "DATA INPUT",
        title: "29 Synthetic CSVs",
        summary: "14,861 clean rows · 1,107 defects",
        detail:
          "Raw synthetic manufacturing extracts ingested with batch metadata and source-file lineage tracking (zero real company data).",
        spec: "CSV · Batch Lineage",
        x: 115,
        y: 160,
        accent: "#3b82f6",
      },
      {
        id: "engine",
        code: "N02",
        stage: "ETL & WAREHOUSE",
        title: "Validation + SQL KPIs",
        summary: "Quarantine defects & 12 KPIs",
        detail:
          "Python ETL enforces schema/domain rules, quarantines defective rows, loads normalized tables, and computes 12 business KPIs via SQL views.",
        spec: "Python · SQL · PostgreSQL / SQLite",
        x: 375,
        y: 110,
        accent: "#ec4899",
      },
      {
        id: "audit",
        code: "N03",
        stage: "RELIABILITY ENGINE",
        title: "Independent Audit",
        summary: "88/88 SHA-256 · 221 pytest",
        detail:
          "Runs drift detection, lineage audits, and independent KPI reconciliation where missing evidence always counts as a failed check.",
        spec: "Pytest · SHA-256 · 32 Playwright E2E",
        x: 635,
        y: 205,
        accent: "#14b8a6",
      },
      {
        id: "output",
        code: "N04",
        stage: "BI DASHBOARD",
        title: "React + TS Explorer",
        summary: "Fleet, Service & Warranty views",
        detail:
          "Interactive dashboard surfacing verified KPI cards, blocked metric caveats, and governed scope notices.",
        spec: "React · TypeScript · API",
        x: 885,
        y: 145,
        accent: "#e11d2e",
      },
    ],
  },
  {
    project: bySlug("customer-churn-retention"),
    tabLabel: "Churn ML",
    headlineMetric: "0.86 ROC-AUC · 81% Accuracy",
    edges: [
      { from: "input", to: "engine" },
      { from: "engine", to: "audit" },
      { from: "audit", to: "output" },
    ],
    nodes: [
      {
        id: "input",
        code: "N01",
        stage: "DATA INPUT",
        title: "Multi-Table Logs",
        summary: "5k+ users · 60k+ tx · 1.8M+ events",
        detail:
          "Customer profiles, transaction logs, and 1.8M+ app events aligned strictly before prediction snapshot date to prevent target leakage.",
        spec: "Python · SQL Tables",
        x: 115,
        y: 165,
        accent: "#3b82f6",
      },
      {
        id: "engine",
        code: "N02",
        stage: "FEATURE & MODEL",
        title: "XGBoost + RF + LR",
        summary: "Temporal split & K-Means",
        detail:
          "Engineered behavioral churn features, benchmarked Logistic Regression, Random Forest, and XGBoost, and segmented cohorts with K-Means.",
        spec: "Scikit-learn · XGBoost · K-Means",
        x: 375,
        y: 112,
        accent: "#ec4899",
      },
      {
        id: "audit",
        code: "N03",
        stage: "EXPLAINABILITY",
        title: "SHAP Driver Audit",
        summary: "0.86 ROC-AUC · 81% Accuracy",
        detail:
          "Evaluated on clean validation splits paired with SHAP factor-level driver attributions for transparent retention prioritization.",
        spec: "SHAP · Clean Validation",
        x: 635,
        y: 205,
        accent: "#14b8a6",
      },
      {
        id: "output",
        code: "N04",
        stage: "DELIVERY OUTPUT",
        title: "FastAPI + Streamlit",
        summary: "Single, batch & risk analytics",
        detail:
          "Serves real-time Single Prediction, CSV Batch Prediction, and interactive retention analytics dashboards.",
        spec: "FastAPI · Streamlit",
        x: 885,
        y: 145,
        accent: "#e11d2e",
      },
    ],
  },
  {
    project: bySlug("satquery-ai"),
    tabLabel: "SATQuery AI",
    headlineMetric: "SIH 2026 (PS26167) · 439 Passing Tests",
    edges: [
      { from: "input", to: "engine" },
      { from: "engine", to: "audit" },
      { from: "audit", to: "output" },
    ],
    nodes: [
      {
        id: "input",
        code: "N01",
        stage: "IMAGERY INPUT",
        title: "Sentinel-1/2 + Query",
        summary: "SAR/optical rasters & text",
        detail:
          "Ingests Sentinel-1 SAR and Sentinel-2 optical GeoTIFF scenes alongside natural-language Earth-observation queries.",
        spec: "GeoTIFF · STAC · Text",
        x: 115,
        y: 165,
        accent: "#a855f7",
      },
      {
        id: "engine",
        code: "N02",
        stage: "VLM & GIS ENGINE",
        title: "Qwen2-VL + NDWI/NDBI",
        summary: "Deterministic spectral math",
        detail:
          "Computes NDWI/NDBI indices with GDAL/Rasterio/GeoPandas and pairs deterministic outputs with agentic vision-language reasoning.",
        spec: "PyTorch · Rasterio · GeoPandas",
        x: 375,
        y: 115,
        accent: "#f97316",
      },
      {
        id: "audit",
        code: "N03",
        stage: "GIS AUDIT SUITE",
        title: "439 Passing Tests",
        summary: "CRS & evidence verification",
        detail:
          "Automated deterministic GIS audits validate CRS alignment, nodata masks, pixel counts, and 15-stage execution traces.",
        spec: "439 / 439 Passed",
        x: 635,
        y: 205,
        accent: "#14b8a6",
      },
      {
        id: "output",
        code: "N04",
        stage: "MAP OUTPUT",
        title: "React Leaflet & JSON",
        summary: "Interactive map + audit log",
        detail:
          "Renders grounded Leaflet map geometry, deterministic evidence panels, and downloadable JSON execution reports.",
        spec: "React · FastAPI · Leaflet",
        x: 885,
        y: 145,
        accent: "#e11d2e",
      },
    ],
  },
  {
    project: bySlug("graphguard-ai"),
    tabLabel: "GraphGuard",
    headlineMetric: "Semester Project · ST-GNN Benchmarks in Progress",
    edges: [
      { from: "input", to: "engine" },
      { from: "engine", to: "audit" },
      { from: "audit", to: "output" },
    ],
    nodes: [
      {
        id: "input",
        code: "N01",
        stage: "GRAPH STREAM",
        title: "Transaction Edges",
        summary: "Sliding-window entity graphs",
        detail:
          "Dynamic transaction streams stored in Memgraph capturing multi-hop AML and fraud ring topologies over time.",
        spec: "Memgraph · Dynamic Graph",
        x: 115,
        y: 155,
        accent: "#3b82f6",
      },
      {
        id: "engine",
        code: "N02",
        stage: "ST-GNN MODEL",
        title: "PyG (GAT + LSTM)",
        summary: "Spatio-temporal representation",
        detail:
          "Dynamic Spatio-Temporal Graph Neural Network trained with PyTorch Geometric and exported to ONNX Runtime for CPU serving.",
        spec: "PyTorch Geometric · ONNX",
        x: 375,
        y: 205,
        accent: "#eab308",
      },
      {
        id: "audit",
        code: "N03",
        stage: "BENCHMARK STATUS",
        title: "Load Testing Pending",
        summary: "Target CPU/ARM throughput",
        detail:
          "Architecture targets low-overhead CPU/ARM execution (50–100 TPS noted in design notes); reproducible p50/p95/p99 load tests are in progress.",
        spec: "Honest Status · In Progress",
        x: 635,
        y: 115,
        accent: "#14b8a6",
      },
      {
        id: "output",
        code: "N04",
        stage: "API OUTPUT",
        title: "FastAPI Risk Score",
        summary: "Real-time AML JSON endpoint",
        detail:
          "Exposes low-latency risk scoring predictions via FastAPI ready for downstream fraud-triage dashboards.",
        spec: "FastAPI · REST JSON",
        x: 885,
        y: 160,
        accent: "#e11d2e",
      },
    ],
  },
  {
    project: bySlug("academic-management-system"),
    tabLabel: "Academic Mgmt",
    headlineMetric: "4 Scoped Roles · Flask + SQLAlchemy",
    edges: [
      { from: "input", to: "engine" },
      { from: "engine", to: "audit" },
      { from: "audit", to: "output" },
    ],
    nodes: [
      {
        id: "input",
        code: "N01",
        stage: "ROLE INPUT",
        title: "Auth & Attendance",
        summary: "Admin, HoD, Faculty, Student",
        detail:
          "Session-based role decorators scope /admin, /hod, /faculty, and /student blueprints for attendance and marks entry.",
        spec: "Flask Blueprints · RBAC",
        x: 115,
        y: 165,
        accent: "#3b82f6",
      },
      {
        id: "engine",
        code: "N02",
        stage: "SERVICE LAYER",
        title: "Pandas + Scikit-learn",
        summary: "Rolling % & early warnings",
        detail:
          "Dedicated service modules aggregate cohort attendance percentages, internal totals, and early-warning risk flags.",
        spec: "pandas · scikit-learn",
        x: 375,
        y: 112,
        accent: "#f97316",
      },
      {
        id: "audit",
        code: "N03",
        stage: "RELATIONAL DB",
        title: "SQLAlchemy + SQLite",
        summary: "Normalized ORM schema",
        detail:
          "Enforces foreign-key relationships across users, departments, courses, enrollments, attendance logs, and assessments.",
        spec: "SQLAlchemy · SQLite",
        x: 635,
        y: 205,
        accent: "#14b8a6",
      },
      {
        id: "output",
        code: "N04",
        stage: "DASHBOARD",
        title: "4 Role Portals",
        summary: "Scoped tables & CSV export",
        detail:
          "Renders <75% attendance alerts, syllabus pacing, and personal progress dashboards tailored to each role.",
        spec: "Web Portal · CSV Export",
        x: 885,
        y: 145,
        accent: "#e11d2e",
      },
    ],
  },
  {
    project: bySlug("management-software-ssm"),
    tabLabel: "SSM App",
    headlineMetric: "i Labs Operations Build · Private Repo",
    edges: [
      { from: "input", to: "engine" },
      { from: "engine", to: "audit" },
      { from: "audit", to: "output" },
    ],
    nodes: [
      {
        id: "input",
        code: "N01",
        stage: "OPS INPUT",
        title: "Staff & Admin Records",
        summary: "Daily commercial operations",
        detail:
          "Captures real-world operational entries, user records, and structured administrative requests from staff.",
        spec: "Web Forms · Auth",
        x: 115,
        y: 165,
        accent: "#3b82f6",
      },
      {
        id: "engine",
        code: "N02",
        stage: "APPLICATION LAYER",
        title: "Full-Stack Workflows",
        summary: "CRUD & relational schema",
        detail:
          "Coordinates role-friendly business logic and persistent relational storage across everyday administrative tasks.",
        spec: "Full-Stack · Database",
        x: 375,
        y: 110,
        accent: "#f97316",
      },
      {
        id: "audit",
        code: "N03",
        stage: "PRIVACY NOTE",
        title: "Private i Labs Repo",
        summary: "Adopted workflow build",
        detail:
          "Repository under github.com/ilabs4u/Management-Software-SSM is private / not publicly accessible; commercial metrics omitted until verified.",
        spec: "i Labs Product #04",
        x: 635,
        y: 205,
        accent: "#14b8a6",
      },
      {
        id: "output",
        code: "N04",
        stage: "OPERATIONS OUTPUT",
        title: "Unified Admin Panel",
        summary: "Records & workflow visibility",
        detail:
          "Gives stakeholders clear, organized operational views to run day-to-day administrative processes.",
        spec: "Live Web Portal",
        x: 885,
        y: 145,
        accent: "#e11d2e",
      },
    ],
  },
];
