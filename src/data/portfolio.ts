export interface PipelineNodeDetail {
  stage: string;
  tech: string;
  detail: string;
  guard: string;
}

export interface ProjectCardItem {
  id: string;
  tag: string;
  year: string;
  name: string;
  tagline: string;
  purpose: string;
  badgeText: string;
  period: string;
  role: string;
  tone: string;
  summary: string;
  challenge: string;
  architectureFlow: string[];
  pipelineNodes: PipelineNodeDetail[];
  verifiedMetrics: string[];
  stack: string[];
  repoUrl: string;
  theme: {
    bg: string;
    fg: string;
    accent: string;
    muted: string;
    visualType: "graph" | "network" | "qr" | "map" | "vision" | "guardrail";
  };
}

export interface TimelineItem {
  id: string;
  period: string;
  role: string;
  org: string;
  location: string;
  accent: string;
  stat: string;
  pipeline: string[];
  link?: string;
  linkLabel?: string;
  highlights: string[];
}

export interface CapabilityItem {
  num: string;
  title: string;
  description: string;
  artifact: string;
  tone: string;
  demoLines: string[];
}

export interface WorkflowStep {
  step: string;
  tag: string;
  title: string;
  detail: string;
  visualType: "race" | "polyglot" | "guard" | "ship";
}

export interface FieldNote {
  id: string;
  date: string;
  title: string;
  topic: string;
  readTime: string;
  tone: string;
  excerpt: string;
  body: string[];
  repoLabel: string;
  repoUrl: string;
}

export interface ProofCardItem {
  id: string;
  tone: string;
  visualMetric: string;
  flowPills: string[];
  quote: string;
  author: string;
  role: string;
}

export interface StickerItem {
  id: string;
  label: string;
  sub: string;
  bg: string;
  fg: string;
  rotate: number;
}

export type VaultDomainId =
  | "languages"
  | "backend"
  | "frontend"
  | "ai"
  | "databases"
  | "infra";

export interface VaultTechItem {
  name: string;
  icon:
    | "terminal"
    | "cpu"
    | "code"
    | "layers"
    | "server"
    | "radio"
    | "globe"
    | "layout"
    | "map"
    | "brain"
    | "search"
    | "shield"
    | "table"
    | "database"
    | "graph"
    | "cloud"
    | "box"
    | "check"
    | "git";
  purpose: string;
  projects: { label: string; projectId?: string }[];
}

export interface VaultTechGroup {
  purposeLabel: string;
  items: VaultTechItem[];
}

export interface VaultDomain {
  id: VaultDomainId;
  index: string;
  title: string;
  summary: string;
  groups: VaultTechGroup[];
}

export const PROFILE = {
  name: "Krishnaraj Singh",
  firstName: "Krishnaraj",
  handle: "Krishnaraj-06",
  headlineRole: "Software Development Engineer · Backend Engineer · AI/ML Enthusiast",
  location: "Mumbai, India",
  university: "B.E. Computer Engineering '27 · University of Mumbai",
  email: "singhkrishnaraj027@gmail.com",
  phone: "+91 9699588803",
  links: {
    github: "https://github.com/Krishnaraj-06",
    linkedin: "https://www.linkedin.com/in/krishnarajsingh06/",
    leetcode: "https://leetcode.com/u/Krishnaraj_007/",
    x: "https://x.com/codee_99",
    linktree: "https://linktr.ee/Krishnaraj_06",
    resume: "/resume.pdf",
  },
  metrics: {
    hackathon: "Top 5 / 50+ Teams",
    aws: "AWS Cloud Architecting & Foundations '26",
  },
};

export const DESK_STICKERS: StickerItem[] = [
  {
    id: "cisco",
    label: "CISCO",
    sub: "AI Intern '26",
    bg: "#8db8ff",
    fg: "#14140f",
    rotate: -6,
  },
  {
    id: "hackathon",
    label: "TOP 5 / 50+",
    sub: "Hackathon '26",
    bg: "#cdeb6a",
    fg: "#14140f",
    rotate: 5,
  },
  {
    id: "aws",
    label: "AWS x2",
    sub: "Architecting '26",
    bg: "#ffd84d",
    fg: "#14140f",
    rotate: -4,
  },
  {
    id: "ci",
    label: "6/6 CI GREEN",
    sub: "pytest + node:test",
    bg: "#f5a9cb",
    fg: "#14140f",
    rotate: 6,
  },
];

export const PROJECTS: ProjectCardItem[] = [
  {
    id: "agentgraph",
    tag: "Backend & Graph",
    year: "2026",
    name: "AgentGraph-SE",
    tagline: "Multi-tenant SE Knowledge Graph & Concurrency Engine",
    purpose:
      "Built for engineering teams drowning in scattered commits and PR history—maps repositories into a searchable graph so developers can trace dependencies and code ownership without duplicate sync bugs.",
    badgeText: "19 APIs · 500-Batch Neo4j",
    period: "Aug 2026 – Present",
    role: "Backend & Knowledge Graph Architecture",
    tone: "#8db8ff",
    summary:
      "Ingests GitHub commits, PRs, and file histories into normalized PostgreSQL tables while projecting batched engineering graphs into Neo4j and Qdrant vector stores behind JWT workspace RBAC.",
    challenge:
      "Simultaneous repository syncs risked race conditions, duplicate commit nodes, and GitHub API throttling. Solved with pg_advisory_xact_lock, SHA deduplication, and asyncio.Semaphore(10).",
    architectureFlow: [
      "Next.js App Router",
      "FastAPI (19 Endpoints)",
      "PostgreSQL + Advisory Locks",
      "Neo4j (500-Batch) + Qdrant (1536-d)",
    ],
    pipelineNodes: [
      {
        stage: "Next.js App Router",
        tech: "TypeScript · React",
        detail: "Serves multi-tenant workspace UI, commit inspection views, and JWT-authenticated sync triggers.",
        guard: "Strict TypeScript + next lint verified in GitHub Actions CI.",
      },
      {
        stage: "FastAPI (19 Endpoints)",
        tech: "Python · asyncio.Semaphore(10)",
        detail: "40 backend modules handling auth RBAC, GitHub ingestion pagination, and graph/vector orchestration.",
        guard: "Concurrency cap via asyncio.Semaphore(10) prevents GitHub REST throttling.",
      },
      {
        stage: "PostgreSQL + Advisory Locks",
        tech: "Async SQLAlchemy · Alembic",
        detail: "Persists 8 normalized relational tables with SHA-based commit deduplication.",
        guard: "pg_advisory_xact_lock serializes simultaneous syncs on the same repository.",
      },
      {
        stage: "Neo4j (500-Batch) + Qdrant (1536-d)",
        tech: "Neo4j · Qdrant · Docker",
        detail: "Projects commits, PRs, and files in 500-record batches alongside 1536-d code vectors.",
        guard: "Idempotent MERGE writes ensure partial sync retries never duplicate nodes.",
      },
    ],
    verifiedMetrics: [
      "19 FastAPI REST endpoints across 40 backend modules",
      "8 PostgreSQL tables managed with async SQLAlchemy & Alembic",
      "500-record batched Neo4j writes across 6 entity/edge types",
      "7 pytest tests + ruff + tsc + next lint verified in CI",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "Neo4j", "Qdrant", "Next.js", "TypeScript", "Docker"],
    repoUrl: "https://github.com/Krishnaraj-06/AgentGraph-SE",
    theme: {
      bg: "linear-gradient(155deg, #2563eb 0%, #1e1b4b 100%)",
      fg: "#ffffff",
      accent: "#93c5fd",
      muted: "rgba(255,255,255,0.8)",
      visualType: "graph",
    },
  },
  {
    id: "netsage",
    tag: "Cisco Internship",
    year: "2026",
    name: "NetSage AI",
    tagline: "Deterministic Rule Engine + LLM Fault Diagnostics",
    purpose:
      "Built during my Cisco internship to help network engineers triage router and VLAN outages faster—pairing clear fault explanations with strict Python rules that block unsafe AI config guesses.",
    badgeText: "33 Rules · 30 Cases",
    period: "Jun 2026 – Aug 2026",
    role: "AI Intern — CISCO",
    tone: "#ffd84d",
    summary:
      "CLI diagnostics assistant and Streamlit audit workbench pairing evidence-constrained LLM troubleshooting with an independent pure-Python ipaddress validator and HITL sign-off workflow.",
    challenge:
      "Unconstrained LLM network fixes risk worsening live outages. Enforced evidence-only JSON output, 33 deterministic checks across 8 fault domains, and mandatory Accept/Edit/Reject engineer audit logs.",
    architectureFlow: [
      "Cisco IOS Telemetry",
      "LLM CLI (--dry-run)",
      "Pure-Python (33 Rules)",
      "Streamlit HITL Audit Log",
    ],
    pipelineNodes: [
      {
        stage: "Cisco IOS Telemetry",
        tech: "CLI Parser · 30 Scenarios",
        detail: "Captures structured device outputs across 8 fault domains including VLAN, DHCP, DNS, ACL, and NAT.",
        guard: "Read-only diagnostic ingestion cleanly separated from live configuration writes.",
      },
      {
        stage: "LLM CLI (--dry-run)",
        tech: "OpenAI / Ollama · Structured JSON",
        detail: "Synthesizes cross-layer fault hypotheses constrained strictly to observed evidence fields.",
        guard: "--dry-run execution prevents unverified changes from ever reaching devices.",
      },
      {
        stage: "Pure-Python (33 Rules)",
        tech: "stdlib ipaddress · pytest",
        detail: "Runs deterministic CIDR, subnet mask, gateway containment, broadcast conflict, and LPM checks.",
        guard: "33 checker unit tests + 12 pytest checks verify deterministic validation outside prompts.",
      },
      {
        stage: "Streamlit HITL Audit Log",
        tech: "Streamlit · Audit Trail",
        detail: "Presents flagged issues with calibrated confidence tiers for human engineer sign-off.",
        guard: "15-case Accepted / Edited / Rejected engineer audit log enforces human review.",
      },
    ],
    verifiedMetrics: [
      "30 structured scenarios spanning 8 network fault domains",
      "33 pure-Python (ipaddress) checks for VLAN, DHCP, DNS, ACL & NAT",
      "15-case human-in-the-loop review log (Accepted/Edited/Rejected)",
      "12 pytest checks + 33 checker tests verified in CI",
    ],
    stack: ["Python", "ipaddress", "OpenAI", "Ollama", "Streamlit", "pytest"],
    repoUrl: "https://github.com/Krishnaraj-06/NetStage-AI",
    theme: {
      bg: "linear-gradient(160deg, #eff6ff 0%, #dbeafe 100%)",
      fg: "#14140f",
      accent: "#2563eb",
      muted: "#334155",
      visualType: "network",
    },
  },
  {
    id: "attendiq",
    tag: "Real-Time API",
    year: "2025",
    name: "AttendIQ",
    tagline: "QR, Haversine Geofence & Biometric Attendance System",
    purpose:
      "Built for campuses to eliminate proxy attendance—confirms a student is physically inside the classroom using expiring QR codes, 100m GPS checks, and face matching.",
    badgeText: "40 APIs · Socket.IO",
    period: "Jul 2024 – May 2025",
    role: "Backend & Real-Time Architecture",
    tone: "#cdeb6a",
    summary:
      "Modular Express, Socket.IO, and SQLite platform eliminating proxy attendance via 10-minute expiring QR tokens, Haversine classroom GPS verification, rate limiting, and facial matching.",
    challenge:
      "Static QR codes are easy to forward remotely, and the initial app lived in a 3,423-line server file. Modularized into 12 src/ files and gated check-ins behind 3 orthogonal verification signals.",
    architectureFlow: [
      "Faculty/Student UI",
      "Express (40 APIs / 12 Modules)",
      "QR + 100m GPS + Face Guard",
      "SQLite + Socket.IO Live Rooms",
    ],
    pipelineNodes: [
      {
        stage: "Faculty/Student UI",
        tech: "JS · Live QR Scanner",
        detail: "Generates time-bound session QR codes for faculty and captures check-in telemetry for students.",
        guard: "10-minute rotating QR expiry blocks screenshot reuse across lectures.",
      },
      {
        stage: "Express (40 APIs / 12 Modules)",
        tech: "Node.js · JWT · bcrypt",
        detail: "Refactored from a 3,423-line server monolith into 12 clean modular src/ route and service files.",
        guard: "Role-based JWT guards separate student check-in scopes from faculty admin APIs.",
      },
      {
        stage: "QR + 100m GPS + Face Guard",
        tech: "Haversine · face-api.js",
        detail: "Cross-checks token validity, classroom coordinates, and facial embedding distance.",
        guard: "100m Haversine geofence + 5 req/min rate limit + <=0.45 face threshold.",
      },
      {
        stage: "SQLite + Socket.IO Live Rooms",
        tech: "SQLite · Socket.IO · node:test",
        detail: "Stores normalized attendance state in 7 SQLite tables while pushing room-scoped updates.",
        guard: "5 end-to-end node:test integration tests verify auth and check-in rules in CI.",
      },
    ],
    verifiedMetrics: [
      "40 Express REST endpoints across 12 modular src/ files",
      "7 SQLite tables with JWT/bcrypt RBAC & 10-minute QR expiry",
      "100m Haversine geofence + 5 req/min limiter + <=0.45 face threshold",
      "5 node:test end-to-end integration tests passing in CI",
    ],
    stack: ["Node.js", "Express", "Socket.IO", "SQLite", "JWT", "face-api.js", "node:test"],
    repoUrl: "https://github.com/Krishnaraj-06/AttendIQ",
    theme: {
      bg: "linear-gradient(155deg, #ffd84d 0%, #f59e0b 100%)",
      fg: "#14140f",
      accent: "#92400e",
      muted: "#451a03",
      visualType: "qr",
    },
  },
  {
    id: "civicpulse",
    tag: "Spatial + Vector",
    year: "2026",
    name: "CivicPulse AI",
    tagline: "5-Signal Multilingual Geospatial Grievance Fusion",
    purpose:
      "Built for municipal teams buried in duplicate citizen reports—groups English, Hindi, and Hinglish complaints by real neighborhood distance and escalates urgent hazards first.",
    badgeText: "PostGIS · pgvector",
    period: "Sep 2026 – Present",
    role: "Backend & Spatial Intelligence",
    tone: "#f5a9cb",
    summary:
      "Aggregates citizen complaints across English, Hindi, and Hinglish into explainable infrastructure clusters using 5 weighted semantic, spatial, category, temporal, and entity signals.",
    challenge:
      "Text clustering merges separate neighborhoods while radius clustering mixes unrelated problems. Combined 384-d MiniLM embeddings in pgvector with PostGIS Haversine distances and HITL merge/split tools.",
    architectureFlow: [
      "Next.js 14 + MapLibre GL",
      "FastAPI + Severity Override",
      "PostGIS + pgvector (384-d)",
      "5-Signal Fusion Scorer",
    ],
    pipelineNodes: [
      {
        stage: "Next.js 14 + MapLibre GL",
        tech: "Next.js · MapLibre GL",
        detail: "Renders interactive spatial grievance clusters, severity overlays, and HITL merge/split controls.",
        guard: "Verified Next.js production build checks ensure strict type-safe client bundles.",
      },
      {
        stage: "FastAPI + Severity Override",
        tech: "FastAPI · Deterministic Gate",
        detail: "Validates incoming English, Hindi, and Hinglish citizen complaints and escalates urgent hazards.",
        guard: "Deterministic severity=5 override triggers automatically for life-safety reports.",
      },
      {
        stage: "PostGIS + pgvector (384-d)",
        tech: "PostgreSQL · SRID 4326",
        detail: "Indexes Geography(POINT, 4326) spatial coordinates alongside 384-dim multilingual embeddings.",
        guard: "Explicit `is not None` spatial checks prevent 0m co-located points from being skipped.",
      },
      {
        stage: "5-Signal Fusion Scorer",
        tech: "Semantic + Spatial + Temporal",
        detail: "Weights Semantic (0.40), Spatial (0.25), Category (0.15), Temporal (0.10), and Entity (0.10).",
        guard: "Surfaces explicit mismatch warnings and supports 7 pytest regression checks.",
      },
    ],
    verifiedMetrics: [
      "5 configurable fusion weights (Semantic 0.40, Spatial 0.25, Cat/Temp/Entity)",
      "384-dim multilingual embeddings + PostGIS Geography(POINT, 4326)",
      "Deterministic severity=5 override for life-safety reports",
      "7 pytest tests + Next.js production build verified in CI",
    ],
    stack: ["FastAPI", "PostgreSQL", "PostGIS", "pgvector", "Next.js", "MapLibre GL", "Docker"],
    repoUrl: "https://github.com/Krishnaraj-06/Grievances_AI",
    theme: {
      bg: "linear-gradient(155deg, #f5a9cb 0%, #ff7a45 100%)",
      fg: "#14140f",
      accent: "#7c2d12",
      muted: "#3f1d0b",
      visualType: "map",
    },
  },
  {
    id: "kisancare",
    tag: "Vision + RAG",
    year: "2026",
    name: "KisanCare AI",
    tagline: "Crop Disease Vision Ensemble & Mandi Intelligence",
    purpose:
      "Built for farmers needing fast, trustworthy crop guidance—detects leaf diseases with visual heatmaps and pairs them with verified ICAR remedies, weather, and Mandi market trends.",
    badgeText: "ConvNeXt + FAISS RAG",
    period: "Jan 2026 – May 2026",
    role: "Full-Stack & ML Engineering",
    tone: "#bfaef5",
    summary:
      "Agronomic advisory application combining Flask REST APIs, SQLite session auth, live Open-Meteo and data.gov.in Mandi forecasts, a ConvNeXt + Swin disease ensemble, and FAISS RAG grounding.",
    challenge:
      "Unconstrained LLM chat produces vague crop advice. Paired temperature-calibrated vision probabilities (0.70 confidence gate) and Grad-CAM heatmaps with FAISS cosine retrieval over ICAR pathology records.",
    architectureFlow: [
      "React + Vite Dashboard",
      "Flask API (12 Routes + SQLite)",
      "ConvNeXt + Swin + Grad-CAM",
      "FAISS IndexFlatIP + Mandi Forecasts",
    ],
    pipelineNodes: [
      {
        stage: "React + Vite Dashboard",
        tech: "React · Vite",
        detail: "Lets farmers upload crop leaf photos, inspect Grad-CAM overlays, and view local market forecasts.",
        guard: "Vite build + API contract checks validated continuously in CI.",
      },
      {
        stage: "Flask API (12 Routes + SQLite)",
        tech: "Python · Flask · Werkzeug",
        detail: "Handles 12 REST routes, session authentication, signed tokens, and local persistence.",
        guard: "Werkzeug password hashing + signed tokens + 5 pytest route/security tests.",
      },
      {
        stage: "ConvNeXt + Swin + Grad-CAM",
        tech: "PyTorch · Temperature Scaling",
        detail: "Blends 224x224 ConvNeXt + Swin predictions and renders Grad-CAM spatial attribution maps.",
        guard: "Strict 0.70 calibrated confidence gate blocks low-certainty disease advice.",
      },
      {
        stage: "FAISS IndexFlatIP + Mandi Forecasts",
        tech: "FAISS · Open-Meteo · data.gov.in",
        detail: "Retrieves top_k=5 ICAR pathology records across 8 crops paired with 7-day price trends.",
        guard: "Grounded retrieval restricts agronomic steps strictly to verified ICAR records.",
      },
    ],
    verifiedMetrics: [
      "12 Flask REST routes with Werkzeug hashing & signed tokens",
      "ConvNeXt + Swin 2-model ensemble (224x224, 0.70 confidence gate)",
      "FAISS top_k=5 retrieval across 21 ICAR records & 8 crop species",
      "7-day price trend & 4-day momentum + 5 pytest & Vite CI",
    ],
    stack: ["Python", "Flask", "SQLite", "React", "PyTorch", "FAISS", "Open-Meteo", "pytest"],
    repoUrl: "https://github.com/Krishnaraj-06/KisanCare-AI",
    theme: {
      bg: "linear-gradient(155deg, #bfaef5 0%, #6d28d9 100%)",
      fg: "#ffffff",
      accent: "#ede9fe",
      muted: "rgba(255,255,255,0.84)",
      visualType: "vision",
    },
  },
  {
    id: "udaanops",
    tag: "Data Pipelines",
    year: "2026",
    name: "UdaanOps",
    tagline: "CRM-Reconciled Marketing Automation & Guardrails",
    purpose:
      "Built for ops and finance teams tired of ad-spend spreadsheet mismatches—reconciles campaign data with real CRM revenue automatically while blocking risky budget shifts over 5%.",
    badgeText: "32/32 pytest · <=5% Cap",
    period: "2026",
    role: "Automation & Pipeline Engineering",
    tone: "#ff7a45",
    summary:
      "Campaign analytics pipeline reconciling ad spend against authoritative CRM revenue tables while enforcing strict <=5% budget variance guardrails and formula-preserving Excel audit logs.",
    challenge:
      "Pandas 3.x NAType coercion errors and unverified automated budget updates can distort reporting. Built null-safe ratio helpers, hard <=5% variance caps, and immutable diff logs.",
    architectureFlow: [
      "Ad Spend + CRM Exports",
      "Pandas NAType-Safe Engine",
      "Deterministic <=5% Guardrails",
      "Excel Formulas + HITL Log",
    ],
    pipelineNodes: [
      {
        stage: "Ad Spend + CRM Exports",
        tech: "CSV / Excel Ingestion",
        detail: "Reconciles fragmented campaign ad spend sheets against authoritative CRM revenue records.",
        guard: "Schema checks reject malformed campaign exports before ratio calculation.",
      },
      {
        stage: "Pandas NAType-Safe Engine",
        tech: "Python · pandas 3.x",
        detail: "Computes channel ROAS, attribution ratios, and margin deltas safely across sparse cohorts.",
        guard: "Null-safe division helpers eliminate pandas 3.x NAType coercion failures.",
      },
      {
        stage: "Deterministic <=5% Guardrails",
        tech: "Python Rules · pytest",
        detail: "Flags or caps budget reallocations exceeding permitted agency variance thresholds.",
        guard: "Hard <=5% variance cap enforced and verified across 32 pytest tests.",
      },
      {
        stage: "Excel Formulas + HITL Log",
        tech: "OpenPyXL · Audit Diffs",
        detail: "Outputs formula-preserving Excel workbooks alongside human review sign-off records.",
        guard: "Immutable diff tracking preserves exact formula auditability for finance review.",
      },
    ],
    verifiedMetrics: [
      "<=5% deterministic agency budget guardrail enforcement",
      "Null-safe pandas 3.x division & automated Excel formula output",
      "32 pytest unit and reconciliation tests verified in CI",
    ],
    stack: ["Python", "pandas", "pytest", "OpenPyXL", "GitHub Actions CI"],
    repoUrl: "https://github.com/Krishnaraj-06/udaanops-ai-marketing-automation",
    theme: {
      bg: "linear-gradient(155deg, #16a34a 0%, #064e3b 100%)",
      fg: "#ffffff",
      accent: "#86efac",
      muted: "rgba(255,255,255,0.85)",
      visualType: "guardrail",
    },
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    num: "01",
    title: "Backend APIs",
    description:
      "High-integrity REST and WebSocket services in FastAPI, Node.js, and Express with clean route boundaries, JWT RBAC, and rate limiting.",
    artifact: "FastAPI · Express · Socket.IO",
    tone: "#ffd84d",
    demoLines: [
      "POST /api/v1/projects/:id/sync -> 202 Accepted",
      "pg_advisory_xact_lock(id) acquired (0ms race)",
      "Socket.IO room faculty_42 emitted check-in",
    ],
  },
  {
    num: "02",
    title: "Data Systems",
    description:
      "Polyglot storage built for the query shape: PostgreSQL transactions, PostGIS spatial proximity, Neo4j dependency graphs, and Qdrant/FAISS vectors.",
    artifact: "PostgreSQL · PostGIS · Neo4j · Qdrant",
    tone: "#8db8ff",
    demoLines: [
      "PostgreSQL 16 -> 8 normalized ORM tables",
      "Neo4j batch MERGE -> 500 nodes / transaction",
      "pgvector <-> PostGIS Geography(POINT, 4326)",
    ],
  },
  {
    num: "03",
    title: "AI Guardrails",
    description:
      "Refusing fragile prompt wrappers. Pairing models with pure-Python rule checkers, 0.70 confidence gates, and auditable human sign-off logs.",
    artifact: "33 Rules · 0.70 Gate · HITL",
    tone: "#cdeb6a",
    demoLines: [
      "ipaddress.check_gateway() -> PASS [33/33]",
      "ConvNeXt + Swin calibrated confidence: 0.84 >= 0.70",
      "HITL ledger: Accepted / Edited / Rejected",
    ],
  },
  {
    num: "04",
    title: "Testing & CI",
    description:
      "Every flagship repository ships with automated pytest or node:test suites, ruff static linting, TypeScript checks, and branch-protected GitHub CI.",
    artifact: "pytest · node:test · GitHub CI",
    tone: "#f5a9cb",
    demoLines: [
      "NetSage AI: 12 pytest + 33 checker checks OK",
      "UdaanOps:   32/32 pytest pipeline tests OK",
      "AttendIQ:   5/5 node:test integration OK",
    ],
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: "STEP 01",
    tag: "INVARIANT",
    title: "Map failures first",
    detail: "Catch sync races, GPS spoofs, and invalid JSON before coding routes.",
    visualType: "race",
  },
  {
    step: "STEP 02",
    tag: "SCHEMA",
    title: "Pick the store",
    detail: "Split relational, graph, and vector queries cleanly per workload.",
    visualType: "polyglot",
  },
  {
    step: "STEP 03",
    tag: "GUARD",
    title: "Validate in code",
    detail: "Run deterministic rules outside prompts with strict schema gates.",
    visualType: "guard",
  },
  {
    step: "STEP 04",
    tag: "CI GATE",
    title: "Ship with proof",
    detail: "Gate every push behind pytest, node:test, ruff, and build CI.",
    visualType: "ship",
  },
];

export const PROOF_CARDS: ProofCardItem[] = [
  {
    id: "p1",
    tone: "#ffd84d",
    visualMetric: "3,423 → 12 Modules",
    flowPills: ["40 REST APIs", "7 SQLite Tables", "5 node:test CI"],
    quote:
      "Modularized AttendIQ into clean Express routes with geofenced, rate-limited QR sessions.",
    author: "AttendIQ Refactor",
    role: "Node.js · Express · Socket.IO · SQLite",
  },
  {
    id: "p2",
    tone: "#8db8ff",
    visualMetric: "33/33 IP Rules",
    flowPills: ["30 Cases", "8 Fault Domains", "15 HITL Traces"],
    quote:
      "Engineered NetSage AI at Cisco with deterministic Python validators gating LLM diagnostics.",
    author: "CISCO — AI Intern",
    role: "NetSage AI · Deterministic Guardrails",
  },
  {
    id: "p3",
    tone: "#cdeb6a",
    visualMetric: "500-Batch Neo4j",
    flowPills: ["pg_advisory_xact_lock", "Semaphore(10)", "Qdrant 1536d"],
    quote:
      "Eliminated concurrent commit graph races in AgentGraph-SE via Postgres advisory locks.",
    author: "AgentGraph-SE",
    role: "FastAPI · PostgreSQL · Neo4j · Qdrant",
  },
  {
    id: "p4",
    tone: "#f5a9cb",
    visualMetric: "32/32 Guardrail Tests",
    flowPills: ["<= 5% Variance", "CRM Reconciled", "HITL Audit"],
    quote:
      "Built deterministic spend-guardrail pipelines and formula Excel exports for UdaanOps.",
    author: "UdaanOps Pipeline",
    role: "Python · FastAPI · SQLite · Pandas",
  },
  {
    id: "p5",
    tone: "#bfaef5",
    visualMetric: "AWS Certified ×2",
    flowPills: ["Cloud Architecting", "Foundations '26", "Top 5 / 50+ Teams"],
    quote:
      "Paired AWS Cloud certifications with Top 5 hackathon recognition during B.E. CE ('27).",
    author: "Cloud & Recognition",
    role: "University of Mumbai · B.E. Class of 2027",
  },
];

export const EXPERIENCE_TIMELINE: TimelineItem[] = [
  {
    id: "cisco",
    period: "Jun 2026 – Aug 2026",
    role: "AI Intern",
    org: "Cisco",
    location: "Remote",
    accent: "#8db8ff",
    stat: "33 Rules · 12 pytest",
    pipeline: ["IOS Telemetry", "LLM JSON", "33 IP Rules", "15 HITL Queue"],
    link: "https://github.com/Krishnaraj-06/NetStage-AI",
    linkLabel: "Inspect NetSage AI",
    highlights: [
      "Built NetSage AI pairing deterministic pure-Python ipaddress checks with HITL engineer approval.",
    ],
  },
  {
    id: "elevate",
    period: "Sep 2025 – Oct 2025",
    role: "Web Developer Intern",
    org: "Elevate Labs",
    location: "Remote",
    accent: "#cdeb6a",
    stat: "4 Sprints · REST API",
    pipeline: ["HTML/CSS/JS", "4 CRUD Routes", "Git Branches"],
    link: "https://github.com/Krishnaraj-06/Elevate-Labs-Projects-",
    linkLabel: "View Sprint Repo",
    highlights: [
      "Shipped modular Express.js REST endpoints and responsive client interfaces across 4 sprints.",
    ],
  },
  {
    id: "icit",
    period: "Aug 2024 – Mar 2025",
    role: "Engineering Intern",
    org: "ICIT, Thane",
    location: "Mumbai, India",
    accent: "#ffd84d",
    stat: "50+ Students Mentored",
    pipeline: ["Responsive Web", "UI Debugging", "Git Workflows"],
    highlights: [
      "Built web interfaces and mentored 50+ students in frontend structure, debugging, and Git.",
    ],
  },
  {
    id: "university-of-mumbai",
    period: "Aug 2023 – May 2027",
    role: "B.E. in Computer Engineering",
    org: "University of Mumbai",
    location: "Mumbai, India",
    accent: "#bfaef5",
    stat: "Top 5 Hackathon · AWS ×2",
    pipeline: ["DSA & Systems", "DBMS & Networks", "AWS Architecting '26"],
    highlights: [
      "Top 5 / 50+ teams in college hackathon · AWS Cloud Architecting & Foundations Certified (2026).",
    ],
  },
];

export const FIELD_NOTES: FieldNote[] = [
  {
    id: "advisory-locks",
    date: "Dec 2026",
    title: "Advisory locks beat optimistic retries on concurrent GitHub syncs",
    topic: "Systems",
    readTime: "4 min",
    tone: "#ffd84d",
    excerpt:
      "When two ingestion requests hit the same repo concurrently, checking 'already synced' in Python loses to timing.",
    body: [
      "During early testing of AgentGraph-SE, triggering concurrent repository sync requests caused overlapping commit ingestion runs to race past application-level checks and attempt duplicate graph writes.",
      "Wrapping each project's sync transaction with PostgreSQL's `pg_advisory_xact_lock(project_id)` serializes concurrent syncs per repository directly inside the database without introducing external lock infrastructure like Redlock.",
      "Combined with commit-SHA deduplication, an `asyncio.Semaphore(10)` wrapper around GitHub REST pagination, and 500-record batched Neo4j `MERGE` queries, partial failures remain safely idempotent.",
    ],
    repoLabel: "Inspect AgentGraph-SE",
    repoUrl: "https://github.com/Krishnaraj-06/AgentGraph-SE",
  },
  {
    id: "deterministic-llm",
    date: "Aug 2026",
    title: "Never ask an LLM to parse subnet masks when stdlib ipaddress exists",
    topic: "Applied AI",
    readTime: "3 min",
    tone: "#8db8ff",
    excerpt:
      "Frontier models sound confident on Cisco IOS output—right until a CIDR boundary mismatch slips through silently.",
    body: [
      "While building NetSage AI at Cisco, asking an LLM to check whether a default gateway sits inside a host subnet worked on textbook inputs and failed unpredictably on overlapping VLSM prefixes.",
      "The fix was separating roles strictly: Python's standard-library `ipaddress` engine runs 33 deterministic checks (duplicate IPs, subnet masks, out-of-subnet gateways, broadcast conflicts, interface down states, longest-prefix routes) before any recommendation reaches an engineer.",
      "The LLM synthesizes cross-layer evidence into structured JSON with calibrated confidence tiers, and every suggestion still passes through an Accept / Edit / Reject human audit log.",
    ],
    repoLabel: "Inspect NetSage AI",
    repoUrl: "https://github.com/Krishnaraj-06/NetStage-AI",
  },
  {
    id: "multi-signal-fusion",
    date: "Oct 2026",
    title: "Why semantic cosine similarity clusters the wrong civic issues",
    topic: "Data Fusion",
    readTime: "5 min",
    tone: "#cdeb6a",
    excerpt:
      "Two citizens reporting 'waterlogging near station' 14 km apart hit 0.91 cosine similarity and zero real connection.",
    body: [
      "In CivicPulse AI, relying purely on `pgvector` cosine distance grouped identical-sounding complaints from completely different neighborhoods. Switching to pure PostGIS GPS radius grouped noise complaints and pothole complaints together at busy junctions.",
      "We built a transparent 5-signal weighted scorer combining Semantic (0.40), Spatial PostGIS Haversine (0.25), Category (0.15), Temporal Decay (0.10), and Entity Overlap (0.10) with explicit mismatch warnings.",
      "A subtle production bug caught in tests: treating `spatial_distance_m = 0` as falsy in Python skipped zero-distance co-located points—now explicitly checked with `is not None` and tested in `pytest`.",
    ],
    repoLabel: "Inspect CivicPulse AI",
    repoUrl: "https://github.com/Krishnaraj-06/Grievances_AI",
  },
];

export const STACK_VAULT: VaultDomain[] = [
  {
    id: "languages",
    index: "01",
    title: "Languages & Core CS",
    summary:
      "Strongly typed systems languages, graph algorithms, concurrency primitives & OOP foundations.",
    groups: [
      {
        purposeLabel: "Systems & Algorithmic Foundations",
        items: [
          {
            name: "C++",
            icon: "cpu",
            purpose: "Graph traversal, dynamic programming & algorithmic problem solving",
            projects: [{ label: "Core DSA & Problem Solving" }],
          },
          {
            name: "Python",
            icon: "terminal",
            purpose: "Async data pipelines, CLI diagnostic engines & ML orchestration",
            projects: [
              { label: "AgentGraph-SE", projectId: "agentgraph" },
              { label: "NetSage AI", projectId: "netsage" },
              { label: "KisanCare AI", projectId: "kisancare" },
              { label: "UdaanOps", projectId: "udaanops" },
            ],
          },
        ],
      },
      {
        purposeLabel: "Application & Typed Modules",
        items: [
          {
            name: "TypeScript & JS",
            icon: "code",
            purpose: "Strict end-to-end types, modular Node routes & interactive UI state",
            projects: [
              { label: "AgentGraph-SE", projectId: "agentgraph" },
              { label: "AttendIQ", projectId: "attendiq" },
              { label: "CivicPulse AI", projectId: "civicpulse" },
            ],
          },
          {
            name: "C# & .NET",
            icon: "layers",
            purpose: "Typed object-oriented application architecture & service boundaries",
            projects: [{ label: "Core Backend Foundations" }],
          },
        ],
      },
    ],
  },
  {
    id: "backend",
    index: "02",
    title: "Backend Engineering",
    summary:
      "Modular REST & real-time WebSocket architectures with RBAC, advisory locking & rate limits.",
    groups: [
      {
        purposeLabel: "API Frameworks & Boundaries",
        items: [
          {
            name: "FastAPI",
            icon: "server",
            purpose: "19+ async REST endpoints, Pydantic validation & lifespan orchestration",
            projects: [
              { label: "AgentGraph-SE", projectId: "agentgraph" },
              { label: "CivicPulse AI", projectId: "civicpulse" },
            ],
          },
          {
            name: "Node.js & Express",
            icon: "layers",
            purpose: "40 modular routes, JWT/bcrypt RBAC & 5 req/min rate limiting",
            projects: [
              { label: "AttendIQ", projectId: "attendiq" },
              { label: "Elevate Labs Intern" },
            ],
          },
          {
            name: "Flask",
            icon: "terminal",
            purpose: "12 REST endpoints with Werkzeug auth & signed session tokens",
            projects: [{ label: "KisanCare AI", projectId: "kisancare" }],
          },
        ],
      },
      {
        purposeLabel: "Real-Time Event Streams",
        items: [
          {
            name: "Socket.IO",
            icon: "radio",
            purpose: "Room-scoped bidirectional attendance telemetry & live session updates",
            projects: [{ label: "AttendIQ", projectId: "attendiq" }],
          },
        ],
      },
    ],
  },
  {
    id: "frontend",
    index: "03",
    title: "Frontend Engineering",
    summary:
      "App Router interfaces, geospatial complaint maps, Vite dashboards & engineer audit workbenches.",
    groups: [
      {
        purposeLabel: "Application Frameworks",
        items: [
          {
            name: "Next.js",
            icon: "globe",
            purpose: "App Router workflows, metadata generation & static production bundles",
            projects: [
              { label: "AgentGraph-SE", projectId: "agentgraph" },
              { label: "CivicPulse AI", projectId: "civicpulse" },
              { label: "Engineering Portfolio" },
            ],
          },
          {
            name: "React",
            icon: "layout",
            purpose: "Stateful Vite dashboards, accessible dialogs & interactive sandboxes",
            projects: [
              { label: "KisanCare AI", projectId: "kisancare" },
              { label: "Engineering Portfolio" },
            ],
          },
        ],
      },
      {
        purposeLabel: "Spatial & Inspection Surfaces",
        items: [
          {
            name: "MapLibre GL",
            icon: "map",
            purpose: "Geospatial civic grievance clustering & neighborhood severity overlays",
            projects: [{ label: "CivicPulse AI", projectId: "civicpulse" }],
          },
          {
            name: "Streamlit",
            icon: "table",
            purpose: "Human-in-the-loop network fault review & audit trail interface",
            projects: [{ label: "NetSage AI", projectId: "netsage" }],
          },
        ],
      },
    ],
  },
  {
    id: "ai",
    index: "04",
    title: "AI / Machine Learning",
    summary:
      "Calibrated vision ensembles, vector retrieval & deterministic guardrails outside raw prompts.",
    groups: [
      {
        purposeLabel: "Vision & Grounded Retrieval",
        items: [
          {
            name: "PyTorch",
            icon: "brain",
            purpose: "ConvNeXt + Swin 224x224 ensembles with 0.70 temperature-calibrated gate",
            projects: [{ label: "KisanCare AI", projectId: "kisancare" }],
          },
          {
            name: "FAISS RAG",
            icon: "search",
            purpose: "IndexFlatIP top_k=5 retrieval with MiniLM embeddings across 21 ICAR records",
            projects: [{ label: "KisanCare AI", projectId: "kisancare" }],
          },
          {
            name: "Grad-CAM",
            icon: "layout",
            purpose: "Spatial attribution heatmaps explaining leaf disease predictions",
            projects: [{ label: "KisanCare AI", projectId: "kisancare" }],
          },
        ],
      },
      {
        purposeLabel: "Deterministic Guardrails & Synthesis",
        items: [
          {
            name: "Deterministic Validators",
            icon: "shield",
            purpose: "33 pure-Python ipaddress checks & <=5% budget variance enforcement",
            projects: [
              { label: "NetSage AI", projectId: "netsage" },
              { label: "UdaanOps", projectId: "udaanops" },
            ],
          },
          {
            name: "OpenAI & Ollama",
            icon: "cpu",
            purpose: "Evidence-constrained JSON fault synthesis with --dry-run safety",
            projects: [{ label: "NetSage AI", projectId: "netsage" }],
          },
          {
            name: "pandas & OpenPyXL",
            icon: "table",
            purpose: "NAType-safe CRM spend reconciliation & formula-preserving Excel logs",
            projects: [{ label: "UdaanOps", projectId: "udaanops" }],
          },
        ],
      },
    ],
  },
  {
    id: "databases",
    index: "05",
    title: "Databases & Storage",
    summary:
      "Polyglot persistence pairing ACID transactions with spatial indexing, graph projections & vectors.",
    groups: [
      {
        purposeLabel: "Transactional & Geospatial",
        items: [
          {
            name: "PostgreSQL",
            icon: "database",
            purpose: "pg_advisory_xact_lock sync serialization, async SQLAlchemy & 8 ORM tables",
            projects: [
              { label: "AgentGraph-SE", projectId: "agentgraph" },
              { label: "CivicPulse AI", projectId: "civicpulse" },
            ],
          },
          {
            name: "PostGIS",
            icon: "map",
            purpose: "Geography(POINT, 4326) spatial indexing & Haversine proximity scoring",
            projects: [{ label: "CivicPulse AI", projectId: "civicpulse" }],
          },
          {
            name: "SQLite / MySQL",
            icon: "table",
            purpose: "Zero-overhead normalized relational persistence across 7 local tables",
            projects: [
              { label: "AttendIQ", projectId: "attendiq" },
              { label: "KisanCare AI", projectId: "kisancare" },
            ],
          },
        ],
      },
      {
        purposeLabel: "Knowledge Graph & Dense Vectors",
        items: [
          {
            name: "Neo4j",
            icon: "graph",
            purpose: "500-record batched idempotent MERGE queries across 6 entity/edge types",
            projects: [{ label: "AgentGraph-SE", projectId: "agentgraph" }],
          },
          {
            name: "Qdrant",
            icon: "search",
            purpose: "1536-dim repository code vector collection for semantic lookup",
            projects: [{ label: "AgentGraph-SE", projectId: "agentgraph" }],
          },
          {
            name: "pgvector",
            icon: "layers",
            purpose: "384-d multilingual semantic similarity indexing inside Postgres",
            projects: [{ label: "CivicPulse AI", projectId: "civicpulse" }],
          },
        ],
      },
    ],
  },
  {
    id: "infra",
    index: "06",
    title: "Infrastructure & Tools",
    summary:
      "Containerized multi-store environments, AWS foundations, automated CI gates & reversible migrations.",
    groups: [
      {
        purposeLabel: "Cloud & Container Orchestration",
        items: [
          {
            name: "AWS Cloud",
            icon: "cloud",
            purpose: "AWS Cloud Architecting & Cloud Foundations Certified ('26)",
            projects: [{ label: "AWS Certified x2 ('26)" }],
          },
          {
            name: "Docker Compose",
            icon: "box",
            purpose: "Reproducible local stacks wiring FastAPI, Postgres, Neo4j & Qdrant",
            projects: [
              { label: "AgentGraph-SE", projectId: "agentgraph" },
              { label: "CivicPulse AI", projectId: "civicpulse" },
            ],
          },
        ],
      },
      {
        purposeLabel: "Verification, Linting & Migrations",
        items: [
          {
            name: "GitHub Actions CI",
            icon: "git",
            purpose: "Automated lint, TypeScript, production build & test gates on every push",
            projects: [
              { label: "AgentGraph-SE", projectId: "agentgraph" },
              { label: "NetSage AI", projectId: "netsage" },
              { label: "AttendIQ", projectId: "attendiq" },
              { label: "CivicPulse AI", projectId: "civicpulse" },
              { label: "KisanCare AI", projectId: "kisancare" },
              { label: "UdaanOps", projectId: "udaanops" },
            ],
          },
          {
            name: "pytest & node:test",
            icon: "check",
            purpose: "Unit, security & API integration suites verified green with zero skips",
            projects: [
              { label: "AgentGraph-SE", projectId: "agentgraph" },
              { label: "NetSage AI", projectId: "netsage" },
              { label: "AttendIQ", projectId: "attendiq" },
              { label: "UdaanOps", projectId: "udaanops" },
            ],
          },
          {
            name: "ruff & Alembic",
            icon: "terminal",
            purpose: "Strict static Python linting & reversible PostgreSQL schema migrations",
            projects: [
              { label: "AgentGraph-SE", projectId: "agentgraph" },
              { label: "CivicPulse AI", projectId: "civicpulse" },
            ],
          },
        ],
      },
    ],
  },
];
