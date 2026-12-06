"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Award,
  Camera,
  CheckCircle2,
  Code2,
  Copy,
  Cpu,
  Database,
  GitBranch,
  Globe,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Terminal,
} from "lucide-react";
import { ArchitectureExplorer } from "@/components/ArchitectureExplorer";
import { CliTerminal } from "@/components/CliTerminal";
import { CommandPalette } from "@/components/CommandPalette";
import { DossierModal } from "@/components/DossierModal";
import {
  ANNOTATION_AUDIT_CASES,
  CAPABILITY_PILLARS,
  CREDENTIAL_TIMELINE,
  DEVELOPER_PROFILE,
  ENGINEERING_PRINCIPLES,
  PROJECT_CASE_STUDIES,
  ViewMode,
} from "@/data/portfolioData";

const PILLAR_ICONS = {
  cyan: Code2,
  violet: Database,
  emerald: Cpu,
};

const PILLAR_ACCENTS = {
  cyan: "text-sky-300 border-sky-400/30 bg-sky-500/15",
  violet: "text-violet-300 border-violet-400/30 bg-violet-500/15",
  emerald: "text-emerald-300 border-emerald-400/30 bg-emerald-500/15",
};

export default function HomePage() {
  const [viewMode, setViewMode] = useState<ViewMode>("executive");
  const [selectedAuditId, setSelectedAuditId] = useState<string>(
    ANNOTATION_AUDIT_CASES[0].id
  );
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [uploadedPhotoUrl, setUploadedPhotoUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem("solomon_os_avatar");
    if (saved) {
      setUploadedPhotoUrl(saved);
      return;
    }
    const probe = new Image();
    probe.onload = () => setUploadedPhotoUrl("/profile.jpg");
    probe.src = "/profile.jpg";
  }, []);

  const activeAudit =
    ANNOTATION_AUDIT_CASES.find((c) => c.id === selectedAuditId) ??
    ANNOTATION_AUDIT_CASES[0];

  const handleCopyValue = async (key: string, val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedField(key);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      setCopiedField(null);
    }
  };

  const handleAvatarUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setUploadedPhotoUrl(reader.result);
        try {
          window.localStorage.setItem("solomon_os_avatar", reader.result);
        } catch {
          // Ignore storage quota limits for very large images
        }
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="portfolio-page-shell relative min-h-screen overflow-hidden">
      {/* Ambient Liquid Glass Light Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-28 -left-24 h-96 w-96 rounded-full bg-sky-500/20 blur-3xl liquid-orb-cyan"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-1/3 -right-28 h-[28rem] w-[28rem] rounded-full bg-violet-500/20 blur-3xl liquid-orb-violet"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -bottom-32 left-1/3 h-96 w-96 rounded-full bg-emerald-500/15 blur-3xl liquid-orb-cyan"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 space-y-12">
        {/* Sticky Liquid Glass Navigation & Hybrid Mode Bar */}
        <header className="no-print liquid-glass-elevated sticky top-4 z-40 flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-3">
          <div className="flex items-center gap-3">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
            </span>
            <span className="font-mono text-xs font-semibold tracking-wider text-white">
              SOLOMON.OS
            </span>
            <span className="hidden sm:inline-block font-mono text-[11px] text-slate-400">
              // @{DEVELOPER_PROFILE.handle}
            </span>
          </div>

          {/* Hybrid Mode Switcher */}
          <div className="flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label="Portfolio inspection mode"
              className="liquid-pill flex items-center rounded-xl p-1 text-xs"
            >
              {(
                [
                  { id: "executive", label: "Executive" },
                  { id: "architect", label: "Architect" },
                  { id: "cli", label: "CLI Shell" },
                ] as const
              ).map((tab) => {
                const active = viewMode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setViewMode(tab.id)}
                    className={`rounded-lg px-3 py-1.5 font-medium transition cursor-pointer ${
                      active
                        ? "bg-gradient-to-r from-sky-400/25 to-indigo-400/25 text-white border border-sky-300/35 shadow-sm"
                        : "text-slate-400 hover:text-slate-100"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <CommandPalette />
            <DossierModal />

            <a
              href={DEVELOPER_PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="liquid-pill inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium text-slate-100"
            >
              <GitBranch className="h-3.5 w-3.5 text-sky-300" />
              <span className="hidden md:inline">GitHub</span>
            </a>
          </div>
        </header>

        {/* Section 01: Hero & Hybrid Identity Workspace */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
          {/* Primary Liquid Glass Hero Card */}
          <div className="liquid-glass rounded-3xl p-6 sm:p-9 flex flex-col justify-between space-y-6 lg:col-span-7">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="liquid-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 font-mono text-[11px] text-sky-300">
                  <Sparkles className="h-3 w-3" />
                  01 // {DEVELOPER_PROFILE.headline}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-6 pt-1">
                {/* Liquid Glass Profile Portrait Slot */}
                <div className="relative shrink-0 self-start">
                  <div
                    onClick={() => {
                      if (!uploadedPhotoUrl) fileInputRef.current?.click();
                    }}
                    role={!uploadedPhotoUrl ? "button" : undefined}
                    tabIndex={!uploadedPhotoUrl ? 0 : undefined}
                    onKeyDown={(e) => {
                      if (!uploadedPhotoUrl && (e.key === "Enter" || e.key === " ")) {
                        e.preventDefault();
                        fileInputRef.current?.click();
                      }
                    }}
                    className={`h-24 w-24 sm:h-28 sm:w-28 rounded-3xl p-1 bg-gradient-to-br from-sky-400/60 via-indigo-400/40 to-emerald-400/60 shadow-lg shadow-sky-500/20 ${
                      !uploadedPhotoUrl ? "cursor-pointer transition-transform hover:scale-[1.02]" : ""
                    }`}
                  >
                    <div className="relative h-full w-full overflow-hidden rounded-[20px] bg-slate-950/90 border border-white/15">
                      {uploadedPhotoUrl && (
                        <img
                          src={uploadedPhotoUrl}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      )}
                    </div>
                  </div>

                  {!uploadedPhotoUrl && (
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="liquid-pill absolute -bottom-2.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[10px] text-sky-200 hover:text-white shadow-md whitespace-nowrap cursor-pointer"
                    >
                      <Camera className="h-2.5 w-2.5 text-sky-300" />
                      <span>Upload</span>
                    </button>
                  )}

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarUpload}
                    className="hidden"
                  />
                </div>

                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.12]">
                  {DEVELOPER_PROFILE.fullName}
                </h1>
              </div>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                {DEVELOPER_PROFILE.subheadline}
              </p>
            </div>

            {/* Key Matrix Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {DEVELOPER_PROFILE.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl bg-slate-950/55 border border-sky-200/12 p-3.5"
                >
                  <div className="font-mono text-[10.5px] uppercase tracking-wider text-sky-300/90">
                    {item.label}
                  </div>
                  <div className="mt-1 text-xs sm:text-sm font-medium text-slate-100">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Action Bar */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#systems"
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-sky-400 to-indigo-400 px-5 py-2.5 text-xs sm:text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/20 hover:opacity-95 transition"
              >
                <Layers className="h-4 w-4" />
                <span>Explore System Topologies</span>
              </a>

              <a
                href="https://cortex-beta-neon.vercel.app"
                target="_blank"
                rel="noreferrer"
                className="liquid-pill inline-flex items-center gap-1.5 rounded-2xl px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-100"
              >
                <Globe className="h-4 w-4 text-emerald-400" />
                <span>Live Cortex Build</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
              </a>
            </div>
          </div>

          {/* Right Hero Panel: Distinct view for Executive, Architect, and CLI Shell */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            {viewMode === "cli" ? (
              <CliTerminal />
            ) : viewMode === "architect" ? (
              <div className="liquid-glass-elevated rounded-3xl p-6 sm:p-7 h-full flex flex-col justify-between space-y-5 border-violet-400/35">
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-700/60 pb-3">
                    <span className="font-mono text-xs uppercase tracking-wider text-violet-300">
                      Architect Blueprint // Topology &amp; Code
                    </span>
                    <button
                      type="button"
                      onClick={() => setViewMode("cli")}
                      className="liquid-pill inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-[11px] text-emerald-300 cursor-pointer"
                    >
                      <Terminal className="h-3 w-3" />
                      <span>Open Shell</span>
                    </button>
                  </div>

                  {/* Storage & Compute Topology */}
                  <div className="rounded-2xl bg-slate-950/65 border border-violet-400/25 p-4 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-mono text-violet-300">
                      <Cpu className="h-4 w-4" />
                      <span>SYSTEMS &amp; STORAGE TOPOLOGY</span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Dual relational + graph persistence (Supabase Postgres + Neo4j Aura), containerized MQTT/K8s/Terraform infra, and typed Next.js/FastAPI service boundaries.
                    </p>
                  </div>

                  {/* Architectural Spec Highlights */}
                  <div className="space-y-2">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Active Blueprints
                    </div>
                    <div className="space-y-2 text-xs">
                      <div className="rounded-xl bg-slate-950/55 border border-slate-800/90 px-3.5 py-2.5 flex items-center justify-between">
                        <span className="text-slate-100 font-medium">Cortex Graph Engine</span>
                        <span className="font-mono text-[10.5px] text-sky-300">Cypher + Vector</span>
                      </div>
                      <div className="rounded-xl bg-slate-950/55 border border-slate-800/90 px-3.5 py-2.5 flex items-center justify-between">
                        <span className="text-slate-100 font-medium">DriveOptima Infra</span>
                        <span className="font-mono text-[10.5px] text-violet-300">K8s • MQTT • OTel</span>
                      </div>
                      <div className="rounded-xl bg-slate-950/55 border border-slate-800/90 px-3.5 py-2.5 flex items-center justify-between">
                        <span className="text-slate-100 font-medium">Tradenix AI UI</span>
                        <span className="font-mono text-[10.5px] text-emerald-300">Next.js • TS Contracts</span>
                      </div>
                    </div>
                  </div>
                </div>

                <a
                  href="#systems"
                  className="rounded-xl bg-violet-500/20 border border-violet-400/35 px-3.5 py-2.5 font-mono text-[11px] text-violet-200 hover:text-white flex items-center justify-between transition"
                >
                  <span>Inspect Code &amp; Query Specimens Below</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            ) : (
              <div className="liquid-glass-elevated rounded-3xl p-6 sm:p-7 h-full flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-700/60 pb-3">
                    <span className="font-mono text-xs uppercase tracking-wider text-sky-300">
                      Engineering Telemetry
                    </span>
                    <button
                      type="button"
                      onClick={() => setViewMode("cli")}
                      className="liquid-pill inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-[11px] text-emerald-300 cursor-pointer"
                    >
                      <Terminal className="h-3 w-3" />
                      <span>Open Shell</span>
                    </button>
                  </div>

                  {/* Education Highlight */}
                  <div className="rounded-2xl bg-slate-950/65 border border-sky-200/15 p-4 space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-mono text-sky-300">
                      <GraduationCap className="h-4 w-4" />
                      <span>{DEVELOPER_PROFILE.education.expectedCompletion}</span>
                    </div>
                    <div className="text-sm font-semibold text-white">
                      {DEVELOPER_PROFILE.education.degree}
                    </div>
                    <div className="text-xs text-slate-300">
                      {DEVELOPER_PROFILE.education.institution}
                    </div>
                  </div>

                  {/* Active Systems Snapshot */}
                  <div className="space-y-2">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Core Engineering Systems
                    </div>
                    <div className="space-y-2">
                      {PROJECT_CASE_STUDIES.map((proj) => (
                        <div
                          key={proj.id}
                          className="flex items-center justify-between rounded-xl bg-slate-950/55 border border-slate-800/90 px-3.5 py-2.5 text-xs"
                        >
                          <span className="font-medium text-slate-100">
                            {proj.name}
                          </span>
                          <span className="font-mono text-[10.5px] text-emerald-300">
                            {proj.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="rounded-xl bg-slate-950/60 border border-slate-800 px-3.5 py-2.5 font-mono text-[11px] text-slate-300 flex items-center justify-between">
                  <span>Bilingual Fluency</span>
                  <span className="text-sky-300">
                    {DEVELOPER_PROFILE.languages.join(" • ")}
                  </span>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Section 02: Interactive System Topology Explorer */}
        <ArchitectureExplorer
          projects={PROJECT_CASE_STUDIES}
          viewMode={viewMode}
        />

        {/* Section 03: Technical & AI Data Capabilities Matrix */}
        <section id="capabilities" className="space-y-5">
          <div className="space-y-1">
            <p className="font-mono text-xs uppercase tracking-widest text-violet-300">
              03 // Multi-Disciplinary Stack
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Full-Stack Systems &amp; AI Data Matrix
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {CAPABILITY_PILLARS.map((pillar) => {
              const IconComponent = PILLAR_ICONS[pillar.accent];
              return (
                <div
                  key={pillar.id}
                  className="liquid-glass rounded-3xl p-6 space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={`rounded-xl border p-2.5 ${
                          PILLAR_ACCENTS[pillar.accent]
                        }`}
                      >
                        <IconComponent className="h-4 w-4" />
                      </div>
                      <span className="font-mono text-[10.5px] tracking-wider text-slate-400">
                        {pillar.badge}
                      </span>
                    </div>

                    <h3 className="text-lg font-semibold text-white">
                      {pillar.title}
                    </h3>

                    <p className="text-xs text-slate-300 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-2 border-t border-slate-800/80">
                    {pillar.items.map((entry) => (
                      <div
                        key={entry.name}
                        className="rounded-xl bg-slate-950/55 border border-slate-800/90 p-3 text-xs"
                      >
                        <div className="font-semibold text-slate-100">
                          {entry.name}
                        </div>
                        <div className="mt-0.5 text-slate-400">
                          {entry.detail}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive AI Data & Annotation Audit Inspector */}
          <div className="liquid-glass-elevated rounded-3xl p-5 sm:p-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/60 pb-4">
              <div className="space-y-0.5">
                <span className="font-mono text-[11px] uppercase tracking-widest text-emerald-300">
                  AI Data &amp; Annotation Workflow Inspector
                </span>
                <h3 className="text-lg font-bold text-white">
                  Guideline Compliance, PII Awareness &amp; Quality Control
                </h3>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {ANNOTATION_AUDIT_CASES.map((audit) => {
                  const active = audit.id === activeAudit.id;
                  return (
                    <button
                      key={audit.id}
                      type="button"
                      onClick={() => setSelectedAuditId(audit.id)}
                      className={`rounded-xl px-3 py-1.5 font-mono text-xs transition cursor-pointer ${
                        active
                          ? "bg-emerald-500/20 text-emerald-200 border border-emerald-400/40"
                          : "liquid-pill text-slate-300 hover:text-white"
                      }`}
                    >
                      {audit.tabLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="rounded-2xl bg-slate-950/65 border border-slate-800 p-4 space-y-1.5">
                <div className="font-mono text-[11px] uppercase text-sky-300">
                  Guideline &amp; Rubric Rule
                </div>
                <p className="text-slate-200 leading-relaxed">
                  {activeAudit.guidelineRule}
                </p>
              </div>

              <div className="rounded-2xl bg-slate-950/65 border border-slate-800 p-4 space-y-1.5">
                <div className="font-mono text-[11px] uppercase text-violet-300">
                  Review &amp; Audit Execution
                </div>
                <p className="text-slate-200 leading-relaxed">
                  {activeAudit.observationNote}
                </p>
              </div>

              <div className="rounded-2xl bg-slate-950/65 border border-slate-800 p-4 space-y-2">
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  <span>{activeAudit.qualityCheckOutcome}</span>
                </div>
                <p className="text-slate-300 leading-relaxed">
                  {activeAudit.bilingualNote}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 04: How I Build & Ship */}
        <section id="principles" className="space-y-5">
          <div className="space-y-1">
            <p className="font-mono text-xs uppercase tracking-widest text-sky-300">
              04 // Engineering Operating Principles
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              How I Build, Verify &amp; Ship
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {ENGINEERING_PRINCIPLES.map((item) => (
              <div
                key={item.number}
                className="liquid-glass rounded-3xl p-6 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-sky-400">
                    PRINCIPLE // {item.number}
                  </span>
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                </div>
                <h3 className="text-base font-bold text-white">{item.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {item.summary}
                </p>
                <div className="rounded-xl bg-slate-950/60 border border-slate-800/80 p-3 font-mono text-[11px] text-slate-300">
                  {item.evidence}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 05: Credentials, Education & Community */}
        <section id="credentials" className="space-y-5">
          <div className="space-y-1">
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-300">
              05 // Verification &amp; Milestones
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Education, Certification &amp; Developer Community
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {CREDENTIAL_TIMELINE.map((milestone) => (
              <div
                key={milestone.title}
                className="liquid-glass rounded-3xl p-6 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="liquid-pill rounded-full px-3 py-1 font-mono text-[11px] text-emerald-300">
                    {milestone.period}
                  </span>
                  <Award className="h-4 w-4 text-sky-400" />
                </div>

                <div>
                  <h3 className="text-base font-bold text-white">
                    {milestone.title}
                  </h3>
                  <p className="text-xs font-medium text-sky-300 mt-0.5">
                    {milestone.organization} • {milestone.locationOrMode}
                  </p>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {milestone.summary}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 06: Direct Contact & Collaboration */}
        <section
          id="contact"
          className="liquid-glass-elevated rounded-3xl p-6 sm:p-8 space-y-5"
        >
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-700/60 pb-4">
            <div className="space-y-1">
              <p className="font-mono text-xs uppercase tracking-widest text-sky-300">
                06 // Direct Contact &amp; Roles
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-white">
                Open to Junior Full-Stack &amp; AI Data / Review Roles
              </h2>
            </div>
            <span className="liquid-pill rounded-full px-3.5 py-1 font-mono text-[11px] text-emerald-300">
              English &amp; Kiswahili • Remote &amp; Hybrid Ready
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="rounded-2xl bg-slate-950/65 border border-slate-800 p-4 flex items-center justify-between gap-3">
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-sky-300">
                  <Mail className="h-3.5 w-3.5" />
                  <span>EMAIL</span>
                </div>
                <div className="font-medium text-white truncate">
                  kamausolomon202@gmail.com
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleCopyValue("email", "kamausolomon202@gmail.com")
                }
                className="liquid-pill rounded-xl p-2 text-slate-200 hover:text-white shrink-0 cursor-pointer"
                aria-label="Copy email"
              >
                {copiedField === "email" ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            <div className="rounded-2xl bg-slate-950/65 border border-slate-800 p-4 flex items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-emerald-300">
                  <Phone className="h-3.5 w-3.5" />
                  <span>PHONE</span>
                </div>
                <div className="font-medium text-white">0113675643</div>
              </div>
              <button
                type="button"
                onClick={() => handleCopyValue("phone", "0113675643")}
                className="liquid-pill rounded-xl p-2 text-slate-200 hover:text-white shrink-0 cursor-pointer"
                aria-label="Copy phone number"
              >
                {copiedField === "phone" ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            <div className="rounded-2xl bg-slate-950/65 border border-slate-800 p-4 flex items-center justify-between gap-3">
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-violet-300">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>LOCATION &amp; GITHUB</span>
                </div>
                <div className="font-medium text-white truncate">
                  Kenya • github.com/Solokim06
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleCopyValue("github", "https://github.com/Solokim06")
                }
                className="liquid-pill rounded-xl p-2 text-slate-200 hover:text-white shrink-0 cursor-pointer"
                aria-label="Copy GitHub URL"
              >
                {copiedField === "github" ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="liquid-glass rounded-3xl p-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-300">
          <div className="space-y-1">
            <div className="font-semibold text-white">
              {DEVELOPER_PROFILE.fullName} (@{DEVELOPER_PROFILE.handle})
            </div>
            <div className="text-slate-400">
              Next.js • TypeScript • Tailwind CSS • Liquid Glass Engineering OS
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={DEVELOPER_PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="liquid-pill inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs text-slate-100"
            >
              <GitBranch className="h-3.5 w-3.5 text-sky-400" />
              <span>github.com/{DEVELOPER_PROFILE.handle}</span>
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}
