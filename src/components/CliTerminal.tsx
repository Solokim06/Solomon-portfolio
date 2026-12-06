"use client";

import React, { useEffect, useRef, useState } from "react";
import { Terminal } from "lucide-react";
import {
  CREDENTIAL_TIMELINE,
  DEVELOPER_PROFILE,
  PROJECT_CASE_STUDIES,
} from "@/data/portfolioData";

interface TerminalLine {
  id: number;
  command: string;
  output: string;
}

const QUICK_COMMANDS = [
  "whoami",
  "ls projects",
  "cat cortex",
  "stack",
  "credentials",
  "clear",
];

export function CliTerminal() {
  const [input, setInput] = useState("");
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      id: 1,
      command: "boot --session solomon-os",
      output:
        "SOLOMON.OS Liquid Glass Shell ready.\nType 'help' or click a quick command chip below to inspect projects, stack, and credentials.",
    },
  ]);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop =
        scrollContainerRef.current.scrollHeight;
    }
  }, [lines]);

  const executeCommand = (rawCommand: string) => {
    const trimmed = rawCommand.trim();
    if (!trimmed) return;

    const normalized = trimmed.toLowerCase();

    if (normalized === "clear") {
      setLines([]);
      setInput("");
      return;
    }

    let output = `bash: ${trimmed}: command not found. Run 'help' to list available commands.`;

    if (normalized === "help") {
      output = [
        "Available commands:",
        "  whoami              -> Developer identity, education, and spoken languages",
        "  ls projects         -> List flagship engineering builds and statuses",
        "  cat <project-id>    -> Inspect project details (cortex | driveoptima | tradenix-ai)",
        "  stack               -> Full-stack, database, infrastructure, and AI data capabilities",
        "  credentials         -> Education, Data Labeling certification, and GDG membership",
        "  clear               -> Clear terminal buffer",
      ].join("\n");
    } else if (normalized === "whoami") {
      output = [
        `Name:      ${DEVELOPER_PROFILE.fullName} (@${DEVELOPER_PROFILE.handle})`,
        `Role:      ${DEVELOPER_PROFILE.headline}`,
        `Education: ${DEVELOPER_PROFILE.education.degree} — ${DEVELOPER_PROFILE.education.institution} (${DEVELOPER_PROFILE.education.expectedCompletion})`,
        `Languages: ${DEVELOPER_PROFILE.languages.join(", ")}`,
        `GitHub:    ${DEVELOPER_PROFILE.githubUrl}`,
      ].join("\n");
    } else if (normalized === "ls" || normalized === "ls projects" || normalized === "projects") {
      output = PROJECT_CASE_STUDIES.map(
        (p) =>
          `${p.codeName}  [${p.status.padEnd(18)}]  ${p.id.padEnd(13)} -> ${p.subtitle}`
      ).join("\n");
    } else if (normalized === "stack") {
      output = DEVELOPER_PROFILE.highlights
        .map((h) => `${h.label.padEnd(14)}: ${h.value}`)
        .join("\n");
    } else if (normalized === "credentials") {
      output = CREDENTIAL_TIMELINE.map(
        (c) => `[${c.period}] ${c.title} — ${c.organization} (${c.locationOrMode})`
      ).join("\n");
    } else if (normalized.startsWith("cat ")) {
      const slug = normalized.replace("cat ", "").trim();
      const match = PROJECT_CASE_STUDIES.find(
        (p) => p.id === slug || p.name.toLowerCase() === slug
      );
      if (match) {
        output = [
          `=== ${match.name} (${match.codeName}) ===`,
          `Status:      ${match.status}`,
          `Environment: ${match.environment}`,
          match.liveUrl ? `Live URL:    ${match.liveUrl}` : null,
          `Overview:    ${match.executiveOverview}`,
          `Stack:       ${match.stack.join(", ")}`,
        ]
          .filter(Boolean)
          .join("\n");
      } else {
        output = `cat: ${slug}: No such project. Try: cortex, driveoptima, or tradenix-ai.`;
      }
    }

    setLines((prev) => [
      ...prev,
      {
        id: Date.now() + Math.random(),
        command: trimmed,
        output,
      },
    ]);
    setInput("");
  };

  return (
    <div className="liquid-glass-elevated rounded-3xl p-5 font-mono text-xs space-y-3.5">
      {/* Window Chrome */}
      <div className="flex items-center justify-between border-b border-slate-700/60 pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          <span className="ml-2 flex items-center gap-1.5 text-sky-300 font-semibold">
            <Terminal className="h-3.5 w-3.5" />
            solomon@solokim06:~/portfolio
          </span>
        </div>
        <span className="rounded-md bg-emerald-500/15 border border-emerald-400/30 px-2 py-0.5 text-[10px] text-emerald-300">
          TTY READY
        </span>
      </div>

      {/* Quick Command Chips */}
      <div className="flex flex-wrap gap-1.5">
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => executeCommand(cmd)}
            className="liquid-pill rounded-lg px-2.5 py-1 text-[11px] text-slate-300 hover:text-white"
          >
            $ {cmd}
          </button>
        ))}
      </div>

      {/* Terminal Output Buffer */}
      <div
        ref={scrollContainerRef}
        className="h-56 overflow-y-auto liquid-scroll rounded-2xl bg-slate-950/80 border border-slate-800/90 p-3.5 space-y-3"
      >
        {lines.map((line) => (
          <div key={line.id} className="space-y-1">
            <div className="text-sky-300">
              <span className="text-emerald-400">solomon@os</span>:~$ {line.command}
            </div>
            <pre className="whitespace-pre-wrap text-slate-200 leading-relaxed">
              {line.output}
            </pre>
          </div>
        ))}
      </div>

      {/* Command Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          executeCommand(input);
        }}
        className="flex items-center gap-2 rounded-xl bg-slate-950/75 border border-slate-700/70 px-3 py-2 focus-within:border-sky-400/60"
      >
        <span className="text-emerald-400 font-semibold">$</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter command (help, whoami, ls projects, cat cortex)..."
          className="w-full bg-transparent text-slate-100 placeholder:text-slate-500 focus:outline-none"
        />
      </form>
    </div>
  );
}
