"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Check, Copy, ExternalLink, FileText, Printer, X } from "lucide-react";
import { CV_DOSSIER } from "@/data/portfolioData";

export function DossierModal() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const buildPlainTextCv = () => {
    const lines: string[] = [
      CV_DOSSIER.fullName.toUpperCase(),
      CV_DOSSIER.roleTitle,
      `${CV_DOSSIER.contact.email} | ${CV_DOSSIER.contact.phone} | ${CV_DOSSIER.contact.location} | ${CV_DOSSIER.contact.githubLabel} | ${CV_DOSSIER.contact.portfolioLabel}`,
      "",
      "PROFESSIONAL PROFILE",
      CV_DOSSIER.professionalProfile,
      "",
      "KEY SKILLS",
      ...CV_DOSSIER.keySkills.map((s) => `- ${s.category}: ${s.skills}`),
      "",
      "FEATURED PROJECTS",
      ...CV_DOSSIER.featuredProjects.flatMap((p) => [
        `${p.name} (${p.urlLabel})`,
        ...p.bullets.map((b) => `  • ${b}`),
      ]),
      "",
      "EDUCATION & CERTIFICATIONS",
      ...CV_DOSSIER.educationAndCertifications.flatMap((e) => [
        `${e.title} (${e.period}) — ${e.subtitle}`,
        ...(e.detail ? [`  ${e.detail}`] : []),
      ]),
      "",
      "ADDITIONAL STRENGTHS & LANGUAGES",
      ...CV_DOSSIER.strengthsAndLanguages.map((item) => `- ${item.label}: ${item.text}`),
      "",
      CV_DOSSIER.declaration,
      CV_DOSSIER.footerNote,
    ];
    return lines.join("\n");
  };

  const handleCopyCv = async () => {
    try {
      await navigator.clipboard.writeText(buildPlainTextCv());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="liquid-pill inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium text-slate-100 cursor-pointer"
      >
        <FileText className="h-3.5 w-3.5 text-sky-300" />
        <span>CV Dossier</span>
      </button>

      {open &&
        createPortal(
          <div
            id="cv-print-portal"
            className="cv-print-backdrop fixed inset-0 z-50 flex items-start justify-center bg-slate-950/80 backdrop-blur-xl p-4 py-6 sm:py-10 overflow-y-auto"
          >
            <div className="cv-print-sheet liquid-glass-elevated w-full max-w-3xl rounded-3xl p-6 sm:p-8 space-y-6 my-auto">
              <div className="no-print sticky top-0 z-10 -mx-6 -mt-6 sm:-mx-8 sm:-mt-8 px-6 pt-6 pb-4 sm:px-8 sm:pt-8 bg-slate-950/90 backdrop-blur-xl rounded-t-3xl flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/60">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-sky-300">
                    CURRICULUM VITAE DOSSIER
                  </span>
                  <h3 className="text-lg font-bold text-white">{CV_DOSSIER.fullName}</h3>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyCv}
                    className="liquid-pill inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium text-slate-100 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Copied CV</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-sky-300" />
                        <span>Copy CV Text</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handlePrint}
                    className="liquid-pill inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium text-slate-100 cursor-pointer"
                  >
                    <Printer className="h-3.5 w-3.5 text-violet-300" />
                    <span>Print / Save PDF</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="liquid-pill rounded-xl p-2 text-slate-300 hover:text-white cursor-pointer"
                    aria-label="Close CV Dossier"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Header Block */}
              <div className="border-b border-slate-700/60 pb-5 space-y-2">
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                  {CV_DOSSIER.fullName}
                </h1>
                <p className="font-mono text-xs uppercase tracking-wider text-sky-300">
                  {CV_DOSSIER.roleTitle}
                </p>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-300 pt-1">
                  <span>{CV_DOSSIER.contact.email}</span>
                  <span>•</span>
                  <span>{CV_DOSSIER.contact.phone}</span>
                  <span>•</span>
                  <span>{CV_DOSSIER.contact.location}</span>
                  <span>•</span>
                  <a
                    href={CV_DOSSIER.contact.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sky-300 underline underline-offset-2"
                  >
                    {CV_DOSSIER.contact.githubLabel}
                  </a>
                </div>
              </div>

              {/* Professional Profile */}
              <div className="space-y-2">
                <h2 className="font-mono text-xs uppercase tracking-widest text-sky-300">
                  Professional Profile
                </h2>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {CV_DOSSIER.professionalProfile}
                </p>
                <p className="text-xs text-slate-300">
                  <span className="font-semibold text-white">Portfolio Repository: </span>
                  <a
                    href={CV_DOSSIER.contact.portfolioUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sky-300 underline underline-offset-2"
                  >
                    {CV_DOSSIER.contact.portfolioLabel}
                  </a>
                </p>
              </div>

              {/* Key Skills */}
              <div className="space-y-3">
                <h2 className="font-mono text-xs uppercase tracking-widest text-sky-300">
                  Key Skills
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {CV_DOSSIER.keySkills.map((skill) => (
                    <div
                      key={skill.category}
                      className="rounded-2xl bg-slate-950/60 border border-slate-800 p-3.5 text-xs"
                    >
                      <div className="font-semibold text-white">{skill.category}</div>
                      <div className="text-slate-300 mt-1">{skill.skills}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Featured Projects */}
              <div className="space-y-3">
                <h2 className="font-mono text-xs uppercase tracking-widest text-sky-300">
                  Featured Projects
                </h2>
                {CV_DOSSIER.featuredProjects.map((proj) => (
                  <div
                    key={proj.name}
                    className="rounded-2xl bg-slate-950/60 border border-slate-800 p-4 space-y-2 text-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-bold text-white text-sm">{proj.name}</span>
                      <a
                        href={proj.url}
                        target="_blank"
                        rel="noreferrer"
                        className="font-mono text-sky-300 inline-flex items-center gap-1"
                      >
                        <span>{proj.urlLabel}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                    <ul className="list-disc pl-4 space-y-1 text-slate-200">
                      {proj.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Education & Certifications */}
              <div className="space-y-3">
                <h2 className="font-mono text-xs uppercase tracking-widest text-sky-300">
                  Education &amp; Certifications
                </h2>
                <div className="space-y-2.5">
                  {CV_DOSSIER.educationAndCertifications.map((edu) => (
                    <div
                      key={edu.title}
                      className="rounded-2xl bg-slate-950/60 border border-slate-800 p-4 text-xs space-y-1"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-bold text-white">{edu.title}</span>
                        <span className="font-mono text-emerald-300">{edu.period}</span>
                      </div>
                      <div className="text-sky-300">{edu.subtitle}</div>
                      {edu.detail && <p className="text-slate-300 pt-1">{edu.detail}</p>}
                    </div>
                  ))}
                </div>
              </div>

              {/* Strengths & Languages */}
              <div className="space-y-3">
                <h2 className="font-mono text-xs uppercase tracking-widest text-sky-300">
                  Additional Strengths &amp; Languages
                </h2>
                <div className="space-y-2 text-xs">
                  {CV_DOSSIER.strengthsAndLanguages.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl bg-slate-950/50 border border-slate-800/80 p-3"
                    >
                      <span className="font-semibold text-white">{item.label}: </span>
                      <span className="text-slate-200">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Declaration & Footer */}
              <div className="cv-print-footer border-t border-slate-700/60 pt-4 text-xs text-slate-300 flex flex-wrap items-center justify-between gap-2">
                <p className="italic">{CV_DOSSIER.declaration}</p>
                <span className="font-mono text-[11px] text-slate-400">
                  {CV_DOSSIER.footerNote}
                </span>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
