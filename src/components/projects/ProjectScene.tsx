"use client";

import { useState } from "react";
import { ExternalLink, Check } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import type { Project } from "@/data/projects";
import Tag from "@/components/ui/Tag";
import ArchDiagram from "./ArchDiagram";

export default function ProjectScene({ project }: { project: Project }) {
  const [exploded, setExploded] = useState(false);

  return (
    <article
      aria-labelledby={`proj-${project.id}`}
      onMouseEnter={() => setExploded(true)}
      onMouseLeave={() => setExploded(false)}
      onFocus={() => setExploded(true)}
      onBlur={() => setExploded(false)}
      className="glass relative flex h-full w-[86vw] max-w-[1040px] shrink-0 flex-col gap-8 overflow-hidden rounded-[2rem] p-6 sm:p-9 lg:grid lg:grid-cols-[1.05fr_0.95fr] lg:gap-10"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full blur-[90px]"
        style={{ background: `${project.accent}30` }}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-4 right-5 select-none font-mono text-[6rem] font-bold leading-none opacity-[0.045] sm:text-[8rem]"
      >
        {project.index}
      </span>

      <div className="relative flex flex-col">
        <p className="font-mono text-xs uppercase tracking-[0.2em]" style={{ color: project.accent }}>
          {project.index} · {project.kind}
        </p>
        <h3 id={`proj-${project.id}`} className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          {project.name}
        </h3>
        <p className="mt-4 text-base leading-relaxed text-muted">{project.overview}</p>

        <div className="mt-5 rounded-xl border border-white/10 bg-black/20 p-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-dim">Problem</p>
          <p className="mt-1.5 text-sm leading-relaxed">{project.problem}</p>
        </div>

        <ul className="mt-5 space-y-2 text-sm text-muted">
          {project.features.map((f) => (
            <li key={f} className="flex gap-2.5">
              <Check size={15} className="mt-0.5 shrink-0" style={{ color: project.accent }} aria-hidden />
              {f}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm hover:bg-white/[0.07]"
            >
              <GithubIcon size={15} /> Code
              <span className="sr-only"> for {project.name} (opens in new tab)</span>
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-black"
              style={{ background: project.accent }}
            >
              <ExternalLink size={15} /> Live demo
              <span className="sr-only"> of {project.name} (opens in new tab)</span>
            </a>
          )}
        </div>
      </div>

      <div className="relative flex flex-col gap-6">
        <div>
          <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-dim">Architecture</p>
          <ArchDiagram project={project} exploded={exploded} />
        </div>
        <div>
          <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-dim">Stack</p>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <Tag key={s}>{s}</Tag>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-dim">My contribution</p>
          <p className="text-sm">{project.contribution}</p>
        </div>
      </div>
    </article>
  );
}
