export interface ProjectCardItem {
  id: string;
  tag: string;
  year: string;
  name: string;
  tagline: string;
  badgeText: string;
  period: string;
  role: string;
  tone: string;
  summary: string;
  challenge: string;
  architectureFlow: string[];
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

export interface SkillItem {
  name: string;
  category: Exclude<SkillGroup["id"], "all">;
  signal: string;
  usedIn: string;
  note: string;
}

export interface SkillGroup {
  id: "all" | "backend" | "data" | "ai" | "infra";
  label: string;
  tone: string;
  items: SkillItem[];
}

export const PROFILE = {
  name: "Krishnaraj Singh",
  firstName: "Krishnaraj",
  handle: "Krishnaraj-06",
  headlineRole: "Software Development Engineer · Backend Engineer · AI/ML Enthusiast",
  location: "Mumbai, India",
  university: "B.E. Computer Engineering '27 · AP Shah Institute of Technology (University of Mumbai)",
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
    id: "apshah",
    period: "Aug 2023 – May 2027",
    role: "B.E. in Computer Engineering",
    org: "A. P. Shah Institute of Technology",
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

export const SKILL_GROUPS: SkillGroup[] = [
  { id: "all", label: "All Skills", tone: "#14140f", items: [] },
  {
    id: "backend",
    label: "Languages & Backend",
    tone: "#8db8ff",
    items: [
      { name: "Python", category: "backend", signal: "Async", usedIn: "AgentGraph · NetSage · KisanCare", note: "FastAPI, Flask, asyncio pipelines" },
      { name: "C++", category: "backend", signal: "O(V+E)", usedIn: "Core DSA & Systems", note: "Graphs, DP, algorithmic problem solving" },
      { name: "TypeScript & JS", category: "backend", signal: "Strict", usedIn: "AgentGraph · AttendIQ · Portfolio", note: "Node.js, Express, Next.js typed modules" },
      { name: "FastAPI", category: "backend", signal: "19 APIs", usedIn: "AgentGraph-SE · CivicPulse AI", note: "Async REST APIs, Pydantic validation" },
      { name: "Node.js & Express", category: "backend", signal: "40 APIs", usedIn: "AttendIQ", note: "Modular routes, JWT RBAC, rate limiters" },
      { name: "Socket.IO", category: "backend", signal: "Live WS", usedIn: "AttendIQ", note: "Room-scoped attendance streams" },
      { name: "Next.js & React", category: "backend", signal: "RSC + UI", usedIn: "AgentGraph · CivicPulse · Portfolio", note: "App Router dashboards, MapLibre & interactive states" },
      { name: "C# & .NET", category: "backend", signal: "OOP", usedIn: "Backend Foundations", note: "Typed application & service structures" },
    ],
  },
  {
    id: "data",
    label: "Databases & Vector",
    tone: "#cdeb6a",
    items: [
      { name: "PostgreSQL", category: "data", signal: "0ms Lock", usedIn: "AgentGraph-SE · CivicPulse AI", note: "Advisory locks, async SQLAlchemy, Alembic" },
      { name: "PostGIS", category: "data", signal: "SRID 4326", usedIn: "CivicPulse AI", note: "Geography(POINT) & Haversine proximity" },
      { name: "pgvector", category: "data", signal: "384-d", usedIn: "CivicPulse AI", note: "Multilingual cosine similarity indexing" },
      { name: "Neo4j", category: "data", signal: "500-Batch", usedIn: "AgentGraph-SE", note: "Batched knowledge graph projections" },
      { name: "Qdrant", category: "data", signal: "1536-d", usedIn: "AgentGraph-SE", note: "Semantic repository vector search" },
      { name: "SQLite / MySQL", category: "data", signal: "ACID", usedIn: "AttendIQ · KisanCare AI", note: "Zero-overhead transactional schemas" },
    ],
  },
  {
    id: "ai",
    label: "AI / ML & Guardrails",
    tone: "#bfaef5",
    items: [
      { name: "PyTorch", category: "ai", signal: "0.70 Gate", usedIn: "KisanCare AI", note: "ConvNeXt + Swin calibrated ensembles" },
      { name: "FAISS RAG", category: "ai", signal: "Top-5", usedIn: "KisanCare AI", note: "IndexFlatIP retrieval + MiniLM embeddings" },
      { name: "Deterministic Validators", category: "ai", signal: "33 Rules", usedIn: "NetSage AI · UdaanOps", note: "Pure-Python gates, confidence caps & HITL" },
      { name: "Grad-CAM", category: "ai", signal: "Heatmap", usedIn: "KisanCare AI", note: "Spatial attribution for crop disease models" },
      { name: "pandas & OpenPyXL", category: "ai", signal: "<=5% Cap", usedIn: "UdaanOps", note: "NAType-safe reconciliation & formula logs" },
    ],
  },
  {
    id: "infra",
    label: "Cloud & Testing",
    tone: "#ffd84d",
    items: [
      { name: "AWS Cloud", category: "infra", signal: "2x Cert", usedIn: "Cloud Architecting & Foundations", note: "VPCs, IAM boundaries & scalable workloads" },
      { name: "Docker Compose", category: "infra", signal: "4-Svc", usedIn: "AgentGraph-SE · CivicPulse AI", note: "Multi-service API, Postgres, Neo4j, Qdrant" },
      { name: "GitHub Actions CI", category: "infra", signal: "CI Gate", usedIn: "All 6 Flagships", note: "Automated lint, typecheck, build & test runs" },
      { name: "pytest & node:test", category: "infra", signal: "0-Skip", usedIn: "AgentGraph · AttendIQ · UdaanOps", note: "Unit, security & API integration suites" },
      { name: "ruff & Alembic", category: "infra", signal: "Strict", usedIn: "AgentGraph-SE · CivicPulse AI", note: "Static linting & reversible DB migrations" },
    ],
  },
];

export const ALL_SKILLS = SKILL_GROUPS.flatMap((g) => g.items);
