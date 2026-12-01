"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { experience, type ExperienceTag } from "@/data/experience";
import { profile } from "@/data/profile";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Tag from "@/components/ui/Tag";
import DynamicIconDemo from "./DynamicIconDemo";
import { cn } from "@/lib/utils";

const filters: Array<"All" | ExperienceTag> = ["All", "Mobile", "Web", "Release", "Reliability"];

export default function Experience() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [open, setOpen] = useState<string | null>("performance");
  const listRef = useRef<HTMLOListElement>(null);

  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 70%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  const items = experience.filter((e) => filter === "All" || e.tag === filter);

  // If the open item gets filtered out, collapse it.
  useEffect(() => {
    if (open && !items.some((i) => i.id === open)) setOpen(null);
  }, [items, open]);

  return (
    <section id="experience" aria-labelledby="exp-title" className="relative px-5 py-28 sm:px-8 sm:py-36 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="exp-title"
          index="02"
          eyebrow="Experience"
          title={
            <>
              Shipping at <span className="text-gradient">58M+ users</span> scale.
            </>
          }
        />

        <Reveal className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xl font-medium">{profile.role}</p>
            <p className="font-mono text-sm text-muted">
              {profile.company} · {profile.since} – Present · {profile.location}
            </p>
          </div>
          <div role="group" aria-label="Filter experience by area" className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors",
                  filter === f
                    ? "border-[rgba(var(--accent-rgb),0.5)] bg-[rgba(var(--accent-rgb),0.12)] text-accent"
                    : "border-white/10 text-muted hover:text-fg",
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="relative">
          {/* Timeline rail */}
          <div aria-hidden className="absolute bottom-0 left-[11px] top-2 w-px bg-white/10 sm:left-[15px]">
            <motion.div
              className="h-full w-px origin-top"
              style={{ scaleY: progress, background: "var(--accent)", boxShadow: "0 0 14px var(--accent)" }}
            />
          </div>

          <ol ref={listRef} className="space-y-5">
            <AnimatePresence initial={false}>
              {items.map((item) => {
                const isOpen = open === item.id;
                const panelId = `exp-${item.id}`;
                return (
                  <motion.li
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="relative pl-9 sm:pl-12"
                  >
                    <span
                      aria-hidden
                      className="absolute left-0 top-6 grid h-6 w-6 place-items-center rounded-full border bg-[var(--color-ink)] sm:left-1 sm:h-5 sm:w-5"
                      style={{ borderColor: isOpen ? "var(--accent)" : "rgba(255,255,255,0.2)" }}
                    >
                      <span
                        className="h-2 w-2 rounded-full transition-colors"
                        style={{ background: isOpen ? "var(--accent)" : "rgba(255,255,255,0.25)" }}
                      />
                    </span>

                    <div className={cn("glass rounded-2xl transition-shadow", isOpen && "glow")}>
                      <h3>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => setOpen(isOpen ? null : item.id)}
                          className="flex w-full items-start justify-between gap-4 p-5 text-left sm:p-6"
                        >
                          <span>
                            <span className="mb-2 flex flex-wrap items-center gap-2">
                              <Tag tone="accent">{item.tag}</Tag>
                            </span>
                            <span className="block text-xl font-medium tracking-tight sm:text-2xl">{item.title}</span>
                            <span className="mt-1.5 block text-sm leading-relaxed text-muted sm:text-base">
                              {item.summary}
                            </span>
                          </span>
                          <ChevronDown
                            size={20}
                            className={cn("mt-1 shrink-0 text-muted transition-transform duration-300", isOpen && "rotate-180")}
                            aria-hidden
                          />
                        </button>
                      </h3>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={panelId}
                            role="region"
                            aria-label={item.title}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="space-y-5 px-5 pb-6 sm:px-6">
                              <ul className="space-y-2 text-sm leading-relaxed text-muted sm:text-base">
                                {item.details.map((d) => (
                                  <li key={d} className="flex gap-3">
                                    <span aria-hidden className="mt-2.5 h-px w-4 shrink-0 bg-white/30" />
                                    {d}
                                  </li>
                                ))}
                              </ul>

                              {item.outcome && (
                                <p className="rounded-xl border border-[rgba(var(--accent-rgb),0.3)] bg-[rgba(var(--accent-rgb),0.07)] px-4 py-3 font-mono text-xs text-accent sm:text-sm">
                                  Outcome → {item.outcome}
                                </p>
                              )}

                              {item.demo === "dynamic-icon" && <DynamicIconDemo />}

                              <div className="flex flex-wrap gap-2">
                                {item.tech.map((t) => (
                                  <Tag key={t}>{t}</Tag>
                                ))}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ol>

          {items.length === 0 && <p className="pl-12 text-muted">Nothing under this filter.</p>}
        </div>
      </div>
    </section>
  );
}
