"use client";

import { motion } from "framer-motion";
import type { Project } from "@/data/projects";

/** Stacked layers with an "exploded" spacing on hover/focus of the parent group. */
export default function ArchDiagram({ project, exploded }: { project: Project; exploded: boolean }) {
  const main = project.architecture;
  return (
    <figure aria-label={`${project.name} architecture`} className="w-full">
      <div className="flex gap-3">
        <ol className="flex-1">
          {main.map((l, i) => (
            <motion.li
              key={l.label}
              animate={{ marginBottom: exploded ? 16 : 6 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="relative"
            >
              <div
                className="glass flex items-center justify-between gap-3 rounded-xl px-4 py-3"
                style={{ borderColor: `${project.accent}40` }}
              >
                <span className="text-sm font-medium">{l.label}</span>
                {l.note && <span className="text-right font-mono text-[10px] text-muted">{l.note}</span>}
              </div>
              {i < main.length - 1 && (
                <span
                  aria-hidden
                  className="absolute left-1/2 top-full h-3 w-px -translate-x-1/2"
                  style={{ background: project.accent, opacity: exploded ? 0.9 : 0.3 }}
                />
              )}
            </motion.li>
          ))}
        </ol>

        {project.sideLayers && (
          <ul className="flex w-[34%] flex-col justify-center gap-2" aria-label="Supporting components">
            {project.sideLayers.map((l) => (
              <li
                key={l.label}
                className="rounded-xl border border-dashed px-3 py-2.5"
                style={{ borderColor: `${project.accent}70` }}
              >
                <span className="block text-xs font-medium">{l.label}</span>
                {l.note && <span className="block font-mono text-[10px] text-muted">{l.note}</span>}
              </li>
            ))}
          </ul>
        )}
      </div>
    </figure>
  );
}
