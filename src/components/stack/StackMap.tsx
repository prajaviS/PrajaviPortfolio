"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { layers, skills, usageKeys } from "@/data/skills";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export default function StackMap() {
  const [focus, setFocus] = useState<string | null>(null);

  // A skill is "lit" when no filter is active, or when it was used in the focused context.
  const lit = (usedIn: string[]) => !focus || usedIn.includes(focus);

  return (
    <section id="stack" aria-labelledby="stack-title" className="relative px-5 py-28 sm:px-8 sm:py-36 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="stack-title"
          index="03"
          eyebrow="Tech stack"
          title={
            <>
              A stack with <span className="text-gradient">shared foundations</span>.
            </>
          }
        />

        <Reveal className="mb-10">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-muted">
            Highlight where I&apos;ve used it
          </p>
          <div role="group" aria-label="Highlight skills by where they were used" className="flex flex-wrap gap-2">
            <button
              type="button"
              aria-pressed={focus === null}
              onClick={() => setFocus(null)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors",
                focus === null
                  ? "border-[rgba(var(--accent-rgb),0.5)] bg-[rgba(var(--accent-rgb),0.12)] text-accent"
                  : "border-white/10 text-muted hover:text-fg",
              )}
            >
              Everything
            </button>
            {usageKeys.map((k) => (
              <button
                key={k}
                type="button"
                aria-pressed={focus === k}
                onClick={() => setFocus(focus === k ? null : k)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors",
                  focus === k
                    ? "border-[rgba(var(--accent-rgb),0.5)] bg-[rgba(var(--accent-rgb),0.12)] text-accent"
                    : "border-white/10 text-muted hover:text-fg",
                )}
              >
                {k}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="space-y-3">
          {layers.map((layer, li) => {
            const items = skills.filter((s) => s.layer === layer.id);
            return (
              <Reveal key={layer.id} delay={li * 0.05}>
                <div className="glass grid gap-4 rounded-2xl p-5 sm:grid-cols-[180px_1fr] sm:items-center sm:p-6">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                      0{li + 1} / {layer.id}
                    </p>
                    <p className="mt-1 text-sm text-muted">{layer.blurb}</p>
                  </div>
                  <ul className="flex flex-wrap gap-2">
                    {items.map((s) => {
                      const on = lit(s.usedIn);
                      return (
                        <motion.li
                          key={s.name}
                          animate={{ opacity: on ? 1 : 0.25, scale: on && focus ? 1.04 : 1 }}
                          transition={{ duration: 0.25 }}
                        >
                           <span
                            title={s.usedIn.length ? `Used in: ${s.usedIn.join(", ")}` : "Part of my toolkit"}
                            className={cn(
                              "inline-block rounded-xl border px-3.5 py-2 text-sm transition-colors",
                              on && focus
                                ? "border-[rgba(var(--accent-rgb),0.55)] bg-[rgba(var(--accent-rgb),0.12)] text-fg"
                                : "border-white/10 bg-white/[0.03] text-fg/90 hover:border-white/25",
                            )}
                          >
                            {s.name}
                            {s.usedIn.length > 0 && (
                              <span className="sr-only"> — used in {s.usedIn.join(", ")}</span>
                            )}
                          </span>
                        </motion.li>
                      );
                    })}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal>
          <p className="mt-6 font-mono text-xs text-dim">
            Skills without a highlight come from my broader toolkit rather than a specific project listed here.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
