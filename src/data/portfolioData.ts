export type ViewMode = "executive" | "architect" | "cli";

export type ProjectCategoryFilter =
  | "all"
  | "fullstack-graph"
  | "systems-infra"
  | "active-engineering";

export interface ArchitectureNode {
  id: string;
  label: string;
  layer: "Client" | "Service" | "Storage" | "Observability";
  technology: string;
  summary: string;
  tradeOff: string;
  flowStepNote: string;
  x: number;
  y: number;
}

export interface ProjectCaseStudy {
  id: string;
  codeName: string;
  name: string;
  subtitle: string;
  status: "LIVE DEPLOYMENT" | "FIELD PILOT" | "ACTIVE ENGINEERING";
  categories: Exclude<ProjectCategoryFilter, "all">[];
  environment: string;
  liveUrl?: string;
  githubUrl: string;
  stack: string[];
  executiveOverview: string;
  architecturalDeepDive: string;
  keyDecisions: string[];
  nextMilestone: string;
  codeSpecimenTitle: string;
  codeSpecimen: string;
  nodes: ArchitectureNode[];
  edges: [string, string][];
}

export interface CapabilityPillar {
  id: string;
  title: string;
  badge: string;
  accent: "cyan" | "violet" | "emerald";
  description: string;
  items: {
    name: string;
    detail: string;
  }[];
}

export interface MilestoneEntry {
  period: string;
  title: string;
  organization: string;
  locationOrMode: string;
  summary: string;
}

export interface AnnotationAuditCase {
  id: string;
  tabLabel: string;
  domain: string;
  guidelineRule: string;
  observationNote: string;
  qualityCheckOutcome: string;
  bilingualNote: string;
}

export interface EngineeringPrinciple {
  number: string;
  title: string;
  summary: string;
  evidence: string;
}

export const ANNOTATION_AUDIT_CASES: AnnotationAuditCase[] = [
  {
    id: "video-scene",
    tabLabel: "Video & Scene Tagging",
    domain: "Visual & Auditory Observation",
    guidelineRule:
      "Tag discrete actions and environmental transitions only when visually or audibly unambiguous; avoid guessing occluded actions.",
    observationNote:
      "Segmented overlapping clips cleanly, noted timestamp boundaries accurately, and flagged ambiguous transitions instead of forcing speculative labels.",
    qualityCheckOutcome: "Passed QC • Zero unverified action tags",
    bilingualNote:
      "Clear written discrepancy notes in English or Kiswahili so reviewers can verify edge cases immediately.",
  },
  {
    id: "ai-pii-eval",
    tabLabel: "Model Rating & PII Audit",
    domain: "AI Content Evaluation",
    guidelineRule:
      "Evaluate helpfulness, accuracy, and adherence to constraints while checking for PII exposure and guideline drift.",
    observationNote:
      "Verified factual consistency against prompt instructions, checked for personal or sensitive identifiers, and documented exact rubric trade-offs.",
    qualityCheckOutcome: "Passed Audit • Consistent rubric scoring",
    bilingualNote:
      "Structured rationales explaining why a response succeeded, hallucinated, or missed subtle instructions.",
  },
  {
    id: "batch-qc",
    tabLabel: "Batch QC & Validation",
    domain: "Data & Media Annotation",
    guidelineRule:
      "Maintain repeatable batch consistency across multi-item passes with iterative validation before sign-off.",
    observationNote:
      "Applied standardized schema conventions across batches, caught formatting or boundary mismatches early, and kept deliverables clean.",
    qualityCheckOutcome: "Passed Validation • Repeatable batch accuracy",
    bilingualNote:
      "Reliable independent execution paired with clear written feedback when specifications contain ambiguities.",
  },
];

export const ENGINEERING_PRINCIPLES: EngineeringPrinciple[] = [
  {
    number: "01",
    title: "Real Workflows Before Overbuilding",
    summary:
      "Start with usable interfaces and real problem constraints rather than speculative complexity.",
    evidence:
      "Tradenix AI started with the Next.js frontend and five-shop discovery across Machakos and Nairobi.",
  },
  {
    number: "02",
    title: "Explicit Storage & Integrity Trade-Offs",
    summary:
      "Choose data models and integrity guarantees that match how information is queried and verified.",
    evidence:
      "Cortex pairs relational + graph storage; LedgerGuard chains records with SHA-256 digests.",
  },
  {
    number: "03",
    title: "Guideline Discipline & Honest Status",
    summary:
      "Follow specs carefully, document edge cases clearly, and represent project maturity accurately.",
    evidence:
      "Backed by Forage Academy Data Labeling training, GDG participation, and clear build statuses.",
  },
];

export const CV_DOSSIER = {
  fullName: "SOLOMON KIMANI KAMAU",
  roleTitle: "JUNIOR FULL-STACK DEVELOPER & VIDEO/AUDIO AI DATA REVIEWER",
  contact: {
    email: "kamausolomon202@gmail.com",
    phone: "0113675643",
    location: "Kenya",
    githubLabel: "GitHub: github.com/Solokim06",
    githubUrl: "https://github.com/Solokim06",
    portfolioUrl: "https://github.com/Solokim06/Solomon-portfolio",
    portfolioLabel: "Portfolio: github.com/Solokim06/Solomon-portfolio",
  avatarUrl: "/profile.jpg",
  },
  professionalProfile:
    "Detail-oriented Computer Science student and Junior Full-Stack Developer with strong technical communication and analytical capabilities. Experienced in web development (Python, TypeScript, React, Next.js) alongside hands-on background in Data and Video Annotation. Adept at carefully following guideline documentation, evaluating AI model responses, identifying context nuances in visual and auditory data, and maintaining strict quality control and data confidentiality.",
  keySkills: [
    {
      category: "Programming & Web Dev",
      skills: "Python, TypeScript, React, Next.js, HTML, CSS, JavaScript",
    },
    {
      category: "AI Content Evaluation",
      skills: "Guidelines compliance, PII awareness, model response rating",
    },
    {
      category: "English & Kiswahili Communication",
      skills: "Fluent in both; clear technical writing & feedback",
    },
    {
      category: "Reliability & Integrity",
      skills: "Independent task completion, protocol compliance, remote collaboration",
    },
    {
      category: "Data & Media Annotation",
      skills: "Video Annotation, Data Annotation, Batch Labeling, Quality Control",
    },
    {
      category: "Visual & Auditory Observation",
      skills: "Context interpretation, scene details, action tagging",
    },
    {
      category: "Critical Thinking & Problem-Solving",
      skills: "Logical evaluation, active listening, detail verification",
    },
  ],
  featuredProjects: [
    {
      name: "Cortex - Personal Knowledge & Intelligence System",
      url: "https://cortex-beta-neon.vercel.app",
      urlLabel: "cortex-beta-neon.vercel.app",
      bullets: [
        "Full-stack knowledge graph and external memory engine deployed as a monorepo (Next.js/Vercel, FastAPI/Render, Supabase Postgres, Neo4j Aura Graph).",
        "Integrates concept extraction via vector embeddings, decision-drift detection, and automated LLM profile personalization.",
      ],
    },
  ],
  educationAndCertifications: [
    {
      period: "Expected 2028",
      title: "Bachelor of Science in Computer Science",
      subtitle: "Machakos University, Kenya",
      detail: "",
    },
    {
      period: "2025 - Present",
      title: "Member of Google Developer Groups",
      subtitle: "Google Developer Groups",
      detail: "",
    },
    {
      period: "2026",
      title: "Certificate in Data Labeling: Data Annotation",
      subtitle: "Forage Academy - Remote",
      detail:
        "Studied practical data labeling techniques: batch labeling, PII awareness, data review, quality control, and iterative validation.",
    },
  ],
  strengthsAndLanguages: [
    {
      label: "Languages",
      text: "English (Fluent), Kiswahili (Fluent).",
    },
    {
      label: "Annotation & Review Quality",
      text: "Highly observant of detail; willing to follow strict project rules and provide clear written feedback on audio/video discrepancies.",
    },
    {
      label: "Remote Work Readiness",
      text: "Self-motivated, comfortable using modern digital workflows, and focused on accurate, repeatable work.",
    },
  ],
  declaration:
    "I declare that the information provided in this curriculum vitae is accurate to the best of my knowledge.",
  footerNote: "Solomon Kimani Kamau - Curriculum Vitae • Page 1 of 1",
};

export const DEVELOPER_PROFILE = {
  fullName: "Solomon Kimani Kamau",
  displayName: "Solomon Kimani",
  handle: "Solokim06",
  githubUrl: "https://github.com/Solokim06",
  headline: "Junior Full-Stack Developer & Video/Audio AI Data Reviewer",
  subheadline:
    "Computer Science student and Junior Full-Stack Developer building modern web applications with Python, TypeScript, React, and Next.js alongside data/video annotation and AI content evaluation.",
  languages: ["English", "Kiswahili"],
  primaryWorkspace: "VS Code • TypeScript / Python • Next.js & FastAPI",
  education: {
    degree: "Bachelor of Science in Computer Science",
    institution: "Machakos University, Kenya",
    expectedCompletion: "Expected 2028",
  },
  highlights: [
    {
      label: "Core Stack",
      value: "Python, TypeScript, React, Next.js, FastAPI",
    },
    {
      label: "Data & Graph",
      value: "Supabase Postgres, Neo4j Aura Graph, Vector Embeddings",
    },
    {
      label: "AI Data & Review",
      value: "Video & Data Annotation, PII Awareness, QC",
    },
    {
      label: "Languages",
      value: "English (Fluent) & Kiswahili (Fluent)",
    },
  ],
};

export const PROJECT_CASE_STUDIES: ProjectCaseStudy[] = [
  {
    id: "cortex",
    codeName: "SYS-01",
    name: "Cortex",
    subtitle: "Personal knowledge & intelligence system with relational + graph storage",
    status: "LIVE DEPLOYMENT",
    categories: ["fullstack-graph"],
    environment: "Next.js/Vercel • FastAPI/Render • Supabase Postgres • Neo4j Aura Graph",
    liveUrl: "https://cortex-beta-neon.vercel.app",
    githubUrl: "https://github.com/Solokim06",
    stack: [
      "Next.js",
      "TypeScript",
      "Python",
      "FastAPI",
      "Supabase Postgres",
      "Neo4j Aura Graph",
      "Vector Embeddings",
      "Vercel",
      "Render",
    ],
    executiveOverview:
      "Full-stack knowledge graph and external memory engine deployed as a monorepo (Next.js/Vercel, FastAPI/Render, Supabase Postgres, Neo4j Aura Graph), integrating concept extraction via vector embeddings, decision-drift detection, and automated LLM profile personalization.",
    architecturalDeepDive:
      "Pairs relational persistence in Supabase Postgres with graph relationships in Neo4j Aura, concept extraction via vector embeddings, decision-drift detection, and automated LLM profile personalization across Next.js on Vercel and FastAPI on Render.",
    keyDecisions: [
      "Deployed as a monorepo across Next.js/Vercel and FastAPI/Render with Supabase Postgres and Neo4j Aura Graph.",
      "Integrated concept extraction via vector embeddings alongside decision-drift detection.",
      "Added automated LLM profile personalization to adapt knowledge retrieval and context.",
    ],
    nextMilestone: "Refining concept extraction, decision-drift alerts, and LLM profile personalization across Vercel + Render.",
    codeSpecimenTitle: "Neo4j Aura Concept Neighborhood Traversal",
    codeSpecimen: `MATCH (origin:Concept {id: $concept_id})-[rel:LINKS_TO*1..2]-(neighbor:Concept)
OPTIONAL MATCH (neighbor)-[out_rel:LINKS_TO]->(target:Concept)
RETURN origin, rel, neighbor, collect(DISTINCT target.title) AS related_topics
ORDER BY neighbor.updated_at DESC
LIMIT 30;`,
    nodes: [
      {
        id: "cortex-ui",
        label: "Next.js Client",
        layer: "Client",
        technology: "Vercel / TypeScript",
        summary: "Interactive knowledge graph and external memory workspace.",
        tradeOff: "Delivers fast initial rendering and smooth client state without coupling UI deploys to backend changes.",
        flowStepNote: "Step 1: User triggers a query or note capture from the Next.js interface on Vercel.",
        x: 75,
        y: 115,
      },
      {
        id: "cortex-api",
        label: "FastAPI Service",
        layer: "Service",
        technology: "Render / Python",
        summary: "Handles concept extraction, decision-drift detection, and LLM profile personalization.",
        tradeOff: "Provides fast typed Python endpoints and clean separation between client requests and storage layers.",
        flowStepNote: "Step 2: FastAPI runs concept extraction, drift checks, and profile personalization logic.",
        x: 245,
        y: 115,
      },
      {
        id: "cortex-pg",
        label: "Supabase PG",
        layer: "Storage",
        technology: "Postgres",
        summary: "Stores structured entities, records, and indexed tabular fields.",
        tradeOff: "Offers strong relational integrity and SQL querying alongside managed cloud hosting.",
        flowStepNote: "Step 3A: Structured records and metadata are persisted or queried in Supabase Postgres.",
        x: 430,
        y: 58,
      },
      {
        id: "cortex-neo",
        label: "Neo4j Aura",
        layer: "Storage",
        technology: "Graph Database",
        summary: "Captures knowledge graph relationships across connected concepts.",
        tradeOff: "Avoids complex recursive join sprawl when exploring interconnected thought graphs.",
        flowStepNote: "Step 3B: Connected concept relationships and graph paths are resolved in Neo4j Aura.",
        x: 430,
        y: 172,
      },
    ],
    edges: [
      ["cortex-ui", "cortex-api"],
      ["cortex-api", "cortex-pg"],
      ["cortex-api", "cortex-neo"],
    ],
  },
  {
    id: "driveoptima",
    codeName: "SYS-02",
    name: "DriveOptima",
    subtitle: "Monorepo fleet telematics, VRP routing, biometrics & AI assistant",
    status: "ACTIVE ENGINEERING",
    categories: ["systems-infra", "active-engineering"],
    environment: "Monorepo • Docker • Kubernetes • Terraform • MQTT",
    githubUrl: "https://github.com/Solokim06",
    stack: [
      "Monorepo",
      "TypeScript",
      "Python",
      "Docker",
      "Kubernetes",
      "Terraform",
      "Mosquitto MQTT",
      "Nginx",
      "Prometheus",
      "Grafana",
      "OpenTelemetry",
    ],
    executiveOverview:
      "DriveOptima is a structured monorepo platform uniting fleet telematics, Vehicle Routing Problem (VRP) workflows, driver biometrics, and an operational AI assistant.",
    architecturalDeepDive:
      "Organized into clean workspace boundaries—docs/, infra/ (Docker, Kubernetes, Terraform, Mosquitto MQTT, Nginx, Prometheus, Grafana, OpenTelemetry), and packages/ (map-sdk, shared-types, ui-kit).",
    keyDecisions: [
      "Centralized shared contracts and map/UI primitives inside packages/ (map-sdk, shared-types, ui-kit).",
      "Used Mosquitto MQTT for lightweight telemetry streaming and Nginx for ingress routing.",
      "Baked OpenTelemetry, Prometheus, and Grafana into infra/ for end-to-end metrics and observability.",
    ],
    nextMilestone: "Expanding VRP routing, biometrics integration, and end-to-end Kubernetes/Grafana observability.",
    codeSpecimenTitle: "Monorepo Workspace & Telemetry Topology",
    codeSpecimen: `driveoptima/
├── docs/                 # System design, VRP & biometrics specifications
├── infra/                # Docker, Kubernetes, Terraform, Mosquitto MQTT, Nginx
│                         # + OpenTelemetry, Prometheus & Grafana observability
└── packages/
    ├── map-sdk/          # Routing & geospatial visualization utilities
    ├── shared-types/     # Cross-service schemas & telemetry contracts
    └── ui-kit/           # Shared glass/dashboard UI components`,
    nodes: [
      {
        id: "drive-pkgs",
        label: "packages/*",
        layer: "Client",
        technology: "map-sdk • ui-kit • types",
        summary: "Shared TypeScript types, UI components, and mapping SDK modules.",
        tradeOff: "Prevents schema drift across routing, telematics, and AI assistant surfaces.",
        flowStepNote: "Step 1: Shared types and map/UI modules format route and telematics payloads.",
        x: 75,
        y: 115,
      },
      {
        id: "drive-mqtt",
        label: "MQTT & Nginx",
        layer: "Service",
        technology: "Mosquitto • Ingress",
        summary: "Ingests telemetry messages and routes traffic cleanly across services.",
        tradeOff: "Lightweight pub/sub messaging fits frequent telemetry updates better than heavy polling.",
        flowStepNote: "Step 2: Mosquitto MQTT streams live telemetry while Nginx handles service ingress.",
        x: 245,
        y: 115,
      },
      {
        id: "drive-k8s",
        label: "Docker / K8s",
        layer: "Storage",
        technology: "Terraform IaC",
        summary: "Declarative infrastructure provisioning and containerized workload orchestration.",
        tradeOff: "Higher initial setup overhead, but repeatable environments across local and cloud targets.",
        flowStepNote: "Step 3A: Containerized services run under Kubernetes with Terraform-managed infra.",
        x: 430,
        y: 58,
      },
      {
        id: "drive-obs",
        label: "OTel + Grafana",
        layer: "Observability",
        technology: "Prometheus",
        summary: "Collects traces, service metrics, and visual dashboards for fleet operations.",
        tradeOff: "Adds instrumentation effort upfront to gain real visibility into latency and bottlenecks.",
        flowStepNote: "Step 3B: OpenTelemetry & Prometheus export health metrics into Grafana dashboards.",
        x: 430,
        y: 172,
      },
    ],
    edges: [
      ["drive-pkgs", "drive-mqtt"],
      ["drive-mqtt", "drive-k8s"],
      ["drive-mqtt", "drive-obs"],
    ],
  },
  {
    id: "tradenix-ai",
    codeName: "SYS-03",
    name: "Tradenix AI",
    subtitle: "AI-assisted bookkeeping & inventory platform for small Kenyan shopkeepers",
    status: "ACTIVE ENGINEERING",
    categories: ["fullstack-graph", "active-engineering"],
    environment: "Next.js Frontend • Machakos & Nairobi Shop Discovery",
    githubUrl: "https://github.com/Solokim06",
    stack: ["Next.js", "React", "TypeScript", "Retail Bookkeeping", "Inventory Workflows"],
    executiveOverview:
      "Tradenix AI is an AI-assisted bookkeeping and inventory management platform currently in active engineering for small retail shopkeepers, starting with the Next.js frontend and informed by workflow discovery across five shops in Machakos and Nairobi.",
    architecturalDeepDive:
      "Prioritizes fast, intuitive counter and stock-tracking workflows grounded in real retail observation across five local shops in Machakos and Nairobi before expanding deeper automation.",
    keyDecisions: [
      "Started directly with the Next.js frontend to validate core bookkeeping and inventory screens quickly.",
      "Anchored product discovery in five real shops across Machakos and Nairobi rather than guessing edge cases.",
      "Focused on clear stock balances, item tracking, and everyday shopkeeper usability.",
    ],
    nextMilestone: "Building core Next.js bookkeeping & inventory views while incorporating feedback from 5 shops in Machakos & Nairobi.",
    codeSpecimenTitle: "Inventory & Ledger State Contract (TypeScript)",
    codeSpecimen: `export type PilotHub = "Machakos" | "Nairobi";

export interface ShopInventoryRecord {
  sku: string;
  itemName: string;
  hub: PilotHub;
  stockOnHand: number;
  reorderThreshold: number;
  lastUpdatedIso: string;
}

export function needsRestock(record: ShopInventoryRecord): boolean {
  return record.stockOnHand <= record.reorderThreshold;
}`,
    nodes: [
      {
        id: "trade-ui",
        label: "Next.js Frontend",
        layer: "Client",
        technology: "React / TypeScript",
        summary: "Bookkeeping and inventory UI built for fast daily shop counter usage.",
        tradeOff: "Keeps UI interactions simple and responsive even on modest devices.",
        flowStepNote: "Step 1: Shopkeeper logs a sale, restock item, or stock check in the Next.js UI.",
        x: 85,
        y: 115,
      },
      {
        id: "trade-inv",
        label: "Bookkeeping Core",
        layer: "Service",
        technology: "Stock & Ledger Logic",
        summary: "Tracks inventory movement, sales entries, and restock thresholds.",
        tradeOff: "Focused on essential shop accounting first rather than over-engineering complex ERP modules.",
        flowStepNote: "Step 2: Bookkeeping logic updates item quantities and flags low-stock thresholds.",
        x: 265,
        y: 115,
      },
      {
        id: "trade-pilot",
        label: "5-Shop Discovery",
        layer: "Storage",
        technology: "Machakos & Nairobi",
        summary: "Workflow validation with five retail shops across Machakos and Nairobi.",
        tradeOff: "Requires hands-on coordination, but grounds every feature in actual shop needs.",
        flowStepNote: "Step 3: Real shop feedback in Machakos and Nairobi shapes upcoming workflow screens.",
        x: 440,
        y: 115,
      },
    ],
    edges: [
      ["trade-ui", "trade-inv"],
      ["trade-inv", "trade-pilot"],
    ],
  },
];

export const CAPABILITY_PILLARS: CapabilityPillar[] = [
  {
    id: "fullstack",
    title: "Programming & Web Engineering",
    badge: "FULL-STACK & WEB",
    accent: "cyan",
    description:
      "Building web applications and backend services with Python, TypeScript, React, Next.js, HTML, CSS, and JavaScript.",
    items: [
      { name: "Frontend & Web", detail: "Next.js, React, TypeScript, JavaScript, HTML, CSS" },
      { name: "Backend & Knowledge Systems", detail: "Python, FastAPI, Supabase Postgres, Neo4j Aura Graph" },
      { name: "Collaboration & Reliability", detail: "Independent task completion, protocol compliance, remote work" },
    ],
  },
  {
    id: "ai-data",
    title: "Data, Video & Audio AI Review",
    badge: "ANNOTATION & EVALUATION",
    accent: "emerald",
    description:
      "Structured data and video annotation, AI model response evaluation, and strict guideline & PII compliance.",
    items: [
      { name: "Data & Media Annotation", detail: "Video Annotation, Data Annotation, Batch Labeling, Quality Control" },
      { name: "AI Content Evaluation", detail: "Guidelines compliance, PII awareness, model response rating" },
      { name: "Visual & Auditory Observation", detail: "Context interpretation, scene details, action tagging, discrepancy notes" },
    ],
  },
  {
    id: "communication",
    title: "Bilingual & Analytical Strengths",
    badge: "ENGLISH • KISWAHILI",
    accent: "violet",
    description:
      "Fluent in English and Kiswahili with strong critical thinking, active listening, and detail verification.",
    items: [
      { name: "Languages", detail: "English (Fluent), Kiswahili (Fluent)" },
      { name: "Technical Communication", detail: "Clear written feedback on audio/video discrepancies and documentation" },
      { name: "Critical Thinking", detail: "Logical evaluation, active listening, detail verification" },
    ],
  },
];

export const CREDENTIAL_TIMELINE: MilestoneEntry[] = [
  {
    period: "Expected 2028",
    title: "Bachelor of Science in Computer Science",
    organization: "Machakos University, Kenya",
    locationOrMode: "Degree Program",
    summary:
      "Pursuing a BSc in Computer Science alongside hands-on full-stack software engineering and data/media evaluation.",
  },
  {
    period: "2025 - Present",
    title: "Member of Google Developer Groups",
    organization: "Google Developer Groups",
    locationOrMode: "Developer Community",
    summary:
      "Active community member engaging with modern software development practices and technical collaboration.",
  },
  {
    period: "2026",
    title: "Certificate in Data Labeling: Data Annotation",
    organization: "Forage Academy - Remote",
    locationOrMode: "Remote Certification",
    summary:
      "Studied practical data labeling techniques: batch labeling, PII awareness, data review, quality control, and iterative validation.",
  },
];
