"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Command,
  MessageSquareCode,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import {
  CAPABILITY_PILLARS,
  CREDENTIAL_TIMELINE,
  DEVELOPER_PROFILE,
  PROJECT_CASE_STUDIES,
} from "@/data/portfolioData";

interface QueryResponse {
  askedQuestion: string;
  title: string;
  answer: string;
  highlights?: string[];
  tags: string[];
  link?: {
    label: string;
    url: string;
  };
  timestamp: string;
}

const INTERVIEW_STARTERS = [
  "Who is Solomon Kimani?",
  "Walk me through Cortex's dual-database architecture",
  "How is DriveOptima structured as a monorepo?",
  "Tell me about Tradenix AI",
  "What is Solomon's full-stack & AI data stack?",
];

function buildSmartAnswer(rawQuery: string): QueryResponse {
  const cleaned = rawQuery.trim();
  const q = cleaned.toLowerCase();
  const now = new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  // 1. Identity / Who am I / About Solomon
  if (
    q.includes("who") ||
    q.includes("about") ||
    q.includes("intro") ||
    q.includes("yourself") ||
    q.includes("solomon") ||
    q.includes("kimani") ||
    q.includes("github") ||
    q.includes("hire")
  ) {
    return {
      askedQuestion: cleaned,
      title: `${DEVELOPER_PROFILE.fullName} (@${DEVELOPER_PROFILE.handle})`,
      answer: `${DEVELOPER_PROFILE.fullName} is a ${DEVELOPER_PROFILE.headline} pursuing a ${DEVELOPER_PROFILE.education.degree} at ${DEVELOPER_PROFILE.education.institution} (${DEVELOPER_PROFILE.education.expectedCompletion}). He builds full-stack web applications, data-intensive backends, and AI data/annotation workflows, and is fluent in ${DEVELOPER_PROFILE.languages.join(" and ")}.`,
      highlights: [
        `Education: ${DEVELOPER_PROFILE.education.degree} — ${DEVELOPER_PROFILE.education.institution} (${DEVELOPER_PROFILE.education.expectedCompletion})`,
        "Certification: Certificate in Data Labeling — Data Annotation Forage Academy (2026)",
        "Community: Member of Google Developer Groups (2025–Present)",
      ],
      tags: ["Full-Stack Developer", "AI Data Specialist", "English & Kiswahili", "@Solokim06"],
      link: {
        label: "View GitHub Profile (@Solokim06)",
        url: DEVELOPER_PROFILE.githubUrl,
      },
      timestamp: now,
    };
  }

  // 2. Cortex
  if (q.includes("cortex") || q.includes("neo4j") || q.includes("graph") || q.includes("supabase")) {
    const cortex = PROJECT_CASE_STUDIES[0];
    return {
      askedQuestion: cleaned,
      title: "Cortex — Hybrid Relational + Graph Knowledge System",
      answer:
        "Cortex is a deployed personal knowledge and thinking system featuring a Next.js/TypeScript frontend on Vercel and a Python FastAPI backend on Render. It uses Supabase PostgreSQL for structured records and Neo4j Aura to model and traverse multi-hop concept graphs.",
      highlights: cortex.keyDecisions,
      tags: cortex.stack,
      link: {
        label: "Open Cortex Live App",
        url: "https://cortex-beta-neon.vercel.app",
      },
      timestamp: now,
    };
  }

  // 3. DriveOptima
  if (
    q.includes("driveoptima") ||
    q.includes("drive") ||
    q.includes("monorepo") ||
    q.includes("mqtt") ||
    q.includes("kubernetes") ||
    q.includes("terraform") ||
    q.includes("grafana")
  ) {
    const drive = PROJECT_CASE_STUDIES[1];
    return {
      askedQuestion: cleaned,
      title: "DriveOptima — Fleet Telematics, VRP & Observability Monorepo",
      answer:
        "DriveOptima is a modular monorepo combining fleet telematics, Vehicle Routing Problem (VRP) logic, biometrics, and an AI assistant across docs/, infra/ (Docker, Kubernetes, Terraform, Mosquitto MQTT, Nginx, OpenTelemetry, Prometheus, Grafana), and packages/ (map-sdk, shared-types, ui-kit).",
      highlights: drive.keyDecisions,
      tags: drive.stack,
      timestamp: now,
    };
  }

  // 4. Tradenix AI
  if (
    q.includes("tradenix") ||
    q.includes("shop") ||
    q.includes("bookkeeping") ||
    q.includes("inventory") ||
    q.includes("nairobi")
  ) {
    const tradenix = PROJECT_CASE_STUDIES[2];
    return {
      askedQuestion: cleaned,
      title: "Tradenix AI — Retail Bookkeeping & Inventory Platform (Active Engineering)",
      answer:
        "Tradenix AI is an AI-assisted bookkeeping and inventory platform currently in active engineering for small Kenyan shopkeepers. Development began with the Next.js frontend and is informed by workflow discovery across five retail shops in Machakos and Nairobi.",
      highlights: tradenix.keyDecisions,
      tags: tradenix.stack,
      timestamp: now,
    };
  }

  // 6. Projects overview
  if (q.includes("project") || q.includes("build") || q.includes("built") || q.includes("work") || q.includes("portfolio")) {
    return {
      askedQuestion: cleaned,
      title: `Flagship Engineering Systems (${PROJECT_CASE_STUDIES.length} Core Builds)`,
      answer:
        "Solomon's core engineering portfolio spans four systems: Cortex (deployed Next.js + FastAPI + Supabase + Neo4j knowledge platform), DriveOptima (fleet telematics & VRP monorepo), Tradenix AI (retail bookkeeping & inventory platform in active engineering), and Tradenix AI (retail bookkeeping & inventory platform in active engineering).",
      highlights: PROJECT_CASE_STUDIES.map(
        (p) => `${p.name} [${p.status}]: ${p.subtitle}`
      ),
      tags: ["Cortex", "DriveOptima", "Tradenix AI"],
      timestamp: now,
    };
  }

  // 7. Education, Certifications, GDG, Languages
  if (
    q.includes("education") ||
    q.includes("university") ||
    q.includes("machakos") ||
    q.includes("degree") ||
    q.includes("cert") ||
    q.includes("credential") ||
    q.includes("gdg") ||
    q.includes("language") ||
    q.includes("swahili") ||
    q.includes("kiswahili")
  ) {
    return {
      askedQuestion: cleaned,
      title: "Education, Certifications & Developer Community",
      answer: `${DEVELOPER_PROFILE.fullName} is pursuing a ${DEVELOPER_PROFILE.education.degree} at ${DEVELOPER_PROFILE.education.institution} (${DEVELOPER_PROFILE.education.expectedCompletion}). He earned a remote Certificate in Data Labeling from Data Annotation Forage Academy (2026), is a member of Google Developer Groups (2025–Present), and speaks English and Kiswahili fluently.`,
      highlights: CREDENTIAL_TIMELINE.map(
        (c) => `${c.period} — ${c.title} (${c.organization})`
      ),
      tags: ["BSc Computer Science", "Data Labeling Cert", "GDG Member", "English & Kiswahili"],
      timestamp: now,
    };
  }

  // 8. Stack / Skills / Python / Next.js / AI Data
  if (
    q.includes("stack") ||
    q.includes("skill") ||
    q.includes("tech") ||
    q.includes("python") ||
    q.includes("next") ||
    q.includes("react") ||
    q.includes("typescript") ||
    q.includes("fastapi") ||
    q.includes("annotation") ||
    q.includes("data")
  ) {
    return {
      askedQuestion: cleaned,
      title: "Full-Stack Engineering & AI Data Capabilities",
      answer:
        "Solomon works across modern web frontends (Next.js, React, TypeScript), Python backend services (FastAPI), relational and graph databases (PostgreSQL, Supabase, Neo4j Aura, Redis, MongoDB Atlas), containerized infrastructure (Docker, Kubernetes, Terraform), and data/video annotation workflows.",
      highlights: CAPABILITY_PILLARS.map(
        (pillar) =>
          `${pillar.title}: ${pillar.items.map((i) => i.detail).join(" | ")}`
      ),
      tags: ["Next.js", "TypeScript", "Python", "FastAPI", "PostgreSQL", "Neo4j Aura", "Data & Video Annotation"],
      timestamp: now,
    };
  }

  // 9. Dynamic keyword search across all portfolio records for any custom question
  const tokens = q.split(/\s+/).filter((t) => t.length > 2);
  const scoredProjects = PROJECT_CASE_STUDIES.map((proj) => {
    const haystack = `${proj.name} ${proj.subtitle} ${proj.executiveOverview} ${proj.architecturalDeepDive} ${proj.stack.join(" ")}`.toLowerCase();
    const score = tokens.reduce(
      (acc, token) => (haystack.includes(token) ? acc + 1 : acc),
      0
    );
    return { proj, score };
  }).sort((a, b) => b.score - a.score);

  if (scoredProjects[0] && scoredProjects[0].score > 0) {
    const best = scoredProjects[0].proj;
    return {
      askedQuestion: cleaned,
      title: `Matched System: ${best.name} (${best.status})`,
      answer: `${best.executiveOverview} ${best.architecturalDeepDive}`,
      highlights: best.keyDecisions,
      tags: best.stack,
      link: best.liveUrl
        ? { label: `Open ${best.name} Live`, url: best.liveUrl }
        : undefined,
      timestamp: now,
    };
  }

  return {
    askedQuestion: cleaned,
    title: `Portfolio Summary for "${cleaned}"`,
    answer: `${DEVELOPER_PROFILE.fullName} (@${DEVELOPER_PROFILE.handle}) is a ${DEVELOPER_PROFILE.headline} studying Computer Science at ${DEVELOPER_PROFILE.education.institution} (${DEVELOPER_PROFILE.education.expectedCompletion}). Ask specifically about Cortex, DriveOptima, Tradenix AI, his tech stack, or his AI data labeling credentials for deeper technical details.`,
    highlights: [
      "Flagship Builds: Cortex, DriveOptima, Tradenix AI, LedgerGuard",
      "Core Stack: Next.js, React, TypeScript, Python, FastAPI, PostgreSQL, Neo4j Aura",
      "AI Data & Languages: Data & Video Annotation (Forage Academy Certified), English & Kiswahili",
    ],
    tags: ["Cortex", "DriveOptima", "Tradenix AI", "LedgerGuard", "Full-Stack & AI Data"],
    timestamp: now,
  };
}

export function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [response, setResponse] = useState<QueryResponse>(() =>
    buildSmartAnswer("Who is Solomon Kimani?")
  );

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (event.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleRunQuery = (promptText: string) => {
    if (!promptText.trim()) return;
    setQuery(promptText);
    setResponse(buildSmartAnswer(promptText));
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="liquid-pill inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium text-slate-100"
      >
        <Command className="h-3.5 w-3.5 text-sky-400" />
        <span>Ask Portfolio</span>
        <kbd className="rounded-md bg-slate-950/85 border border-slate-700/80 px-1.5 py-0.5 font-mono text-[10px] text-slate-300">
          ⌘K
        </kbd>
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/80 backdrop-blur-xl p-4 pt-12 sm:pt-20 overflow-y-auto"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="liquid-glass-elevated w-full max-w-2xl rounded-3xl p-5 sm:p-6 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-700/60 pb-3.5">
              <div className="flex items-center gap-2.5">
                <div className="rounded-xl bg-sky-500/15 border border-sky-400/30 p-2">
                  <MessageSquareCode className="h-4 w-4 text-sky-300" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    Interview Context Copilot
                  </h3>
                  <p className="text-[11px] font-mono text-slate-400">
                    Grounded on Solomon Kimani&apos;s systems, stack &amp; credentials
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="liquid-pill rounded-xl p-1.5 text-slate-300 hover:text-white"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Search Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleRunQuery(query);
              }}
              className="flex flex-col sm:flex-row gap-2.5"
            >
              <div className="relative flex-1">
                <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Ask anything: e.g. 'Who am I?', 'Cortex', 'Python stack', 'Tradenix AI'..."
                  className="w-full rounded-2xl bg-slate-950/85 border border-sky-200/20 pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                  autoFocus
                />
              </div>
              <button
                type="submit"
                className="rounded-2xl bg-gradient-to-r from-sky-400 to-indigo-400 px-5 py-2.5 text-xs font-semibold text-slate-950 hover:opacity-95 transition cursor-pointer"
              >
                Query Context
              </button>
            </form>

            {/* Starter Prompt Chips */}
            <div className="space-y-2">
              <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                <Sparkles className="h-3 w-3 text-sky-400" />
                <span>QUICK INTERVIEW PROMPTS</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {INTERVIEW_STARTERS.map((starter) => (
                  <button
                    key={starter}
                    type="button"
                    onClick={() => handleRunQuery(starter)}
                    className="liquid-pill rounded-xl px-3 py-1.5 text-left text-[11.5px] text-slate-200 hover:text-white cursor-pointer"
                  >
                    {starter}
                  </button>
                ))}
              </div>
            </div>

            {/* Grounded Answer Card */}
            <div className="rounded-2xl bg-slate-950/85 border border-sky-300/25 p-4 sm:p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2 text-[11px] font-mono text-slate-400">
                <span className="flex items-center gap-1.5 text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Query: &ldquo;{response.askedQuestion}&rdquo;
                </span>
                <span>{response.timestamp}</span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-sm font-semibold text-sky-300">
                  {response.title}
                </h4>
                {response.link && (
                  <a
                    href={response.link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-emerald-300 hover:underline"
                  >
                    <span>{response.link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {response.answer}
              </p>

              {response.highlights && response.highlights.length > 0 && (
                <ul className="space-y-1.5 rounded-xl bg-slate-900/75 border border-slate-800/90 p-3 text-xs text-slate-300">
                  {response.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="font-mono text-sky-400">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="flex flex-wrap gap-1.5 pt-1">
                {response.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg bg-slate-900 border border-slate-700/80 px-2 py-0.5 font-mono text-[10.5px] text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
