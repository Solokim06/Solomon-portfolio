"use client";

import React, { useEffect, useState } from "react";
import {
  Activity,
  Check,
  Code2,
  Copy,
  Cpu,
  Database,
  ExternalLink,
  GitBranch,
  Layers,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  ArchitectureNode,
  ProjectCaseStudy,
  ProjectCategoryFilter,
  ViewMode,
} from "@/data/portfolioData";

interface ArchitectureExplorerProps {
  projects: ProjectCaseStudy[];
  viewMode: ViewMode;
}

const FILTER_OPTIONS: { id: ProjectCategoryFilter; label: string }[] = [
  { id: "all", label: "All Systems" },
  { id: "fullstack-graph", label: "Full-Stack & Graph" },
  { id: "systems-infra", label: "Systems & Infra" },
  { id: "active-engineering", label: "Active Engineering" },
];

const LAYER_STYLES: Record<
  ArchitectureNode["layer"],
  {
    badge: string;
    stroke: string;
  }
> = {
  Client: {
    badge: "text-sky-300 border-sky-400/30 bg-sky-500/15",
    stroke: "#38bdf8",
  },
  Service: {
    badge: "text-violet-300 border-violet-400/30 bg-violet-500/15",
    stroke: "#a78bfa",
  },
  Storage: {
    badge: "text-emerald-300 border-emerald-400/30 bg-emerald-500/15",
    stroke: "#34d399",
  },
  Observability: {
    badge: "text-amber-300 border-amber-400/30 bg-amber-500/15",
    stroke: "#fbbf24",
  },
};

export function ArchitectureExplorer({
  projects,
  viewMode,
}: ArchitectureExplorerProps) {
  const [categoryFilter, setCategoryFilter] =
    useState<ProjectCategoryFilter>("all");

  const filteredProjects =
    categoryFilter === "all"
      ? projects
      : projects.filter((p) => p.categories.includes(categoryFilter));

  const visibleList =
    filteredProjects.length > 0 ? filteredProjects : projects;

  const [selectedProjectId, setSelectedProjectId] = useState<string>(
    projects[0]?.id ?? "cortex"
  );

  const activeProject =
    visibleList.find((p) => p.id === selectedProjectId) ?? visibleList[0];

  const [selectedNodeId, setSelectedNodeId] = useState<string>(
    activeProject.nodes[0]?.id ?? ""
  );
  const [copiedSpecimen, setCopiedSpecimen] = useState(false);
  const [simulatingFlow, setSimulatingFlow] = useState(false);

  const selectedNode =
    activeProject.nodes.find((n) => n.id === selectedNodeId) ??
    activeProject.nodes[0];

  useEffect(() => {
    if (!simulatingFlow) return;
    const nodes = activeProject.nodes;
    if (nodes.length === 0) return;

    let stepIndex = 0;
    setSelectedNodeId(nodes[0].id);

    const interval = window.setInterval(() => {
      stepIndex += 1;
      if (stepIndex >= nodes.length) {
        setSimulatingFlow(false);
        window.clearInterval(interval);
        return;
      }
      setSelectedNodeId(nodes[stepIndex].id);
    }, 1100);

    return () => window.clearInterval(interval);
  }, [simulatingFlow, activeProject]);

  const handleProjectSwitch = (project: ProjectCaseStudy) => {
    setSimulatingFlow(false);
    setSelectedProjectId(project.id);
    setSelectedNodeId(project.nodes[0]?.id ?? "");
    setCopiedSpecimen(false);
  };

  const handleFilterChange = (nextFilter: ProjectCategoryFilter) => {
    setSimulatingFlow(false);
    setCategoryFilter(nextFilter);
    const nextList =
      nextFilter === "all"
        ? projects
        : projects.filter((p) => p.categories.includes(nextFilter));
    const firstProject = nextList[0] ?? projects[0];
    if (firstProject) {
      setSelectedProjectId(firstProject.id);
      setSelectedNodeId(firstProject.nodes[0]?.id ?? "");
    }
  };

  const handleCopySpecimen = async () => {
    try {
      await navigator.clipboard.writeText(activeProject.codeSpecimen);
      setCopiedSpecimen(true);
      setTimeout(() => setCopiedSpecimen(false), 1800);
    } catch {
      setCopiedSpecimen(false);
    }
  };

  const getNode = (id: string) =>
    activeProject.nodes.find((node) => node.id === id);

  return (
    <section id="systems" className="space-y-5">
      {/* Section Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-sky-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>02 // Interactive Systems &amp; Architecture Lab</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Engineering Builds &amp; Topology Explorer
          </h2>
        </div>

        <div className="liquid-pill rounded-full px-3.5 py-1.5 text-xs font-mono text-slate-200 flex items-center gap-2">
          <Activity className="h-3.5 w-3.5 text-emerald-400" />
          <span>Click any node or simulate data flow</span>
        </div>
      </div>

      {/* Category Filter Bar */}
      <div className="flex flex-wrap items-center gap-2">
        {FILTER_OPTIONS.map((opt) => {
          const active = categoryFilter === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleFilterChange(opt.id)}
              className={`rounded-xl px-3.5 py-1.5 font-mono text-xs transition cursor-pointer ${
                active
                  ? "bg-gradient-to-r from-sky-400/25 to-indigo-400/25 text-white border border-sky-300/45 shadow-sm"
                  : "liquid-pill text-slate-300 hover:text-white"
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        {/* Left Rail: Project Selector Cards */}
        <div className="space-y-3 lg:col-span-4">
          {visibleList.map((project) => {
            const isSelected = project.id === activeProject.id;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => handleProjectSwitch(project)}
                className={`w-full text-left rounded-2xl p-4 sm:p-5 transition-all liquid-glass cursor-pointer ${
                  isSelected
                    ? "liquid-glass-elevated border-sky-300/50 ring-1 ring-sky-400/35"
                    : "opacity-85 hover:opacity-100"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-sky-300/90">
                    {project.codeName}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium border ${
                      project.status === "LIVE DEPLOYMENT"
                        ? "bg-sky-500/15 border-sky-400/35 text-sky-300"
                        : "bg-emerald-500/15 border-emerald-400/30 text-emerald-300"
                    }`}
                  >
                    {project.status}
                  </span>
                </div>

                <div className="mt-1.5 flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-white">
                    {project.name}
                  </h3>
                </div>

                <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                  {project.subtitle}
                </p>

                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg bg-slate-950/65 border border-slate-700/60 px-2 py-0.5 font-mono text-[10.5px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.stack.length > 4 && (
                    <span className="rounded-lg bg-slate-950/65 border border-slate-700/60 px-2 py-0.5 font-mono text-[10.5px] text-sky-300">
                      +{project.stack.length - 4}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Workspace: Interactive Diagram + Deep Dive */}
        <div className="liquid-glass rounded-3xl p-5 sm:p-7 space-y-5 lg:col-span-8">
          {/* Project Top Header */}
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-700/50 pb-4">
            <div className="space-y-1.5 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-xs text-sky-300">
                  {activeProject.codeName}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  {activeProject.name}
                </h3>
                <span className="liquid-pill rounded-full px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
                  {activeProject.environment}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {viewMode === "executive"
                  ? activeProject.executiveOverview
                  : activeProject.architecturalDeepDive}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {activeProject.liveUrl && (
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="liquid-pill inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium text-sky-300 hover:text-white"
                >
                  <span>Live App</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              <a
                href={activeProject.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="liquid-pill inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium text-slate-200 hover:text-white"
              >
                <GitBranch className="h-3.5 w-3.5 text-violet-300" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Interactive SVG System Graph */}
          <div className="rounded-2xl bg-slate-950/75 border border-sky-200/10 p-3 sm:p-4 shadow-inner space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-400 px-1">
              <span className="flex items-center gap-1.5">
                <Layers className="h-3.5 w-3.5 text-sky-400" />
                SYSTEM DATA-FLOW TOPOLOGY
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSimulatingFlow((prev) => !prev)}
                  className="liquid-pill inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] text-emerald-300 hover:text-white cursor-pointer"
                >
                  {simulatingFlow ? (
                    <>
                      <RotateCcw className="h-3 w-3" />
                      <span>Stop Flow</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3 w-3" />
                      <span>Simulate Flow</span>
                    </>
                  )}
                </button>
                <span className="hidden sm:inline">
                  {activeProject.nodes.length} NODES
                </span>
              </div>
            </div>

            <div className="overflow-x-auto liquid-scroll">
              <svg
                viewBox="0 0 540 230"
                className="w-full min-w-[480px] h-52 select-none"
                role="img"
                aria-label={`${activeProject.name} interactive system topology`}
              >
                <defs>
                  <marker
                    id="liquidArrow"
                    markerWidth="8"
                    markerHeight="8"
                    refX="6"
                    refY="3"
                    orient="auto"
                  >
                    <path d="M0,0 L0,6 L7,3 z" fill="rgba(125, 211, 252, 0.7)" />
                  </marker>
                </defs>

                {/* Edges */}
                {activeProject.edges.map(([sourceId, targetId]) => {
                  const source = getNode(sourceId);
                  const target = getNode(targetId);
                  if (!source || !target) return null;
                  return (
                    <g key={`${sourceId}-${targetId}`}>
                      <line
                        x1={source.x + 52}
                        y1={source.y}
                        x2={target.x - 55}
                        y2={target.y}
                        stroke="rgba(56, 189, 248, 0.42)"
                        strokeWidth="2"
                        strokeDasharray="5 4"
                        markerEnd="url(#liquidArrow)"
                      />
                    </g>
                  );
                })}

                {/* Nodes */}
                {activeProject.nodes.map((node) => {
                  const isActive = selectedNode?.id === node.id;
                  const style = LAYER_STYLES[node.layer];
                  return (
                    <g
                      key={node.id}
                      onClick={() => {
                        setSimulatingFlow(false);
                        setSelectedNodeId(node.id);
                      }}
                      className="cursor-pointer transition-transform"
                    >
                      {isActive && (
                        <rect
                          x={node.x - 56}
                          y={node.y - 31}
                          width="112"
                          height="62"
                          rx="15"
                          fill="none"
                          stroke={style.stroke}
                          strokeOpacity="0.5"
                          strokeWidth="3"
                        />
                      )}
                      <rect
                        x={node.x - 52}
                        y={node.y - 27}
                        width="104"
                        height="54"
                        rx="12"
                        fill={
                          isActive
                            ? "rgba(23, 37, 68, 0.96)"
                            : "rgba(12, 19, 36, 0.92)"
                        }
                        stroke={
                          isActive ? style.stroke : "rgba(186, 230, 253, 0.24)"
                        }
                        strokeWidth={isActive ? "2" : "1.2"}
                      />
                      <text
                        x={node.x}
                        y={node.y - 5}
                        textAnchor="middle"
                        fill="#f8fafc"
                        fontSize="11"
                        fontWeight="600"
                      >
                        {node.label}
                      </text>
                      <text
                        x={node.x}
                        y={node.y + 12}
                        textAnchor="middle"
                        fill="#94a3b8"
                        fontSize="8.8"
                      >
                        {node.technology}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Selected Node Inspector Panel */}
          {selectedNode && (
            <div className="rounded-2xl bg-slate-900/70 border border-sky-200/15 p-4 sm:p-5 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <Database className="h-4 w-4 text-sky-400" />
                  <span className="font-mono text-sm font-semibold text-white">
                    {selectedNode.label}
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] ${
                      LAYER_STYLES[selectedNode.layer].badge
                    }`}
                  >
                    {selectedNode.layer} • {selectedNode.technology}
                  </span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {selectedNode.summary}
              </p>

              <div className="rounded-xl bg-sky-950/40 border border-sky-400/20 px-3.5 py-2 text-xs text-sky-200 font-mono">
                {selectedNode.flowStepNote}
              </div>

              <div className="rounded-xl bg-slate-950/75 border border-slate-800 px-3.5 py-2.5 text-xs text-slate-300 flex items-start gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-slate-100 font-medium">
                    Design Rationale &amp; Trade-Off:
                  </strong>{" "}
                  {selectedNode.tradeOff}
                </span>
              </div>
            </div>
          )}

          {/* Next Engineering Milestone */}
          <div className="rounded-2xl bg-sky-950/35 border border-sky-400/25 px-4 py-3 text-xs text-sky-100 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-sky-300">
              Next Milestone
            </span>
            <span className="text-slate-200">{activeProject.nextMilestone}</span>
          </div>

          {/* Key Architectural Decisions */}
          <div className="space-y-2">
            <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
              Key Engineering Decisions
            </h4>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {activeProject.keyDecisions.map((decision, idx) => (
                <div
                  key={idx}
                  className="rounded-xl bg-slate-950/55 border border-slate-800/90 p-3 text-xs text-slate-300 leading-relaxed"
                >
                  <span className="font-mono text-[11px] text-sky-400 block mb-1">
                    0{idx + 1}
                  </span>
                  {decision}
                </div>
              ))}
            </div>
          </div>

          {/* Architect Mode Code / Query Specimen */}
          {viewMode === "architect" && (
            <div className="rounded-2xl bg-slate-950/90 border border-violet-400/30 p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono text-xs text-violet-300">
                  <Cpu className="h-4 w-4" />
                  <span>{activeProject.codeSpecimenTitle}</span>
                </div>
                <button
                  type="button"
                  onClick={handleCopySpecimen}
                  className="liquid-pill inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-[11px] text-slate-200 hover:text-white cursor-pointer"
                >
                  {copiedSpecimen ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="overflow-x-auto liquid-scroll text-xs font-mono text-slate-200 leading-relaxed p-1">
                <code>{activeProject.codeSpecimen}</code>
              </pre>
            </div>
          )}

          {/* Full Stack Pills */}
          <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-slate-800/80">
            <Code2 className="h-3.5 w-3.5 text-slate-400 mr-1" />
            {activeProject.stack.map((item) => (
              <span
                key={item}
                className="liquid-pill rounded-lg px-2.5 py-1 font-mono text-[11px] text-slate-200"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
