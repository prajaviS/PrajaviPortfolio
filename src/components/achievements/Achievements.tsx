"use client";

import { Award, ExternalLink, GitPullRequest, Mic, Trophy } from "lucide-react";
import { certifications, dsa, openSource, production, workshops } from "@/data/achievements";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import CountUp from "@/components/ui/CountUp";
import Tag from "@/components/ui/Tag";

export default function Achievements() {
  return (
    <section id="engineering" aria-labelledby="eng-title" className="relative px-5 py-28 sm:px-8 sm:py-36 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="eng-title"
          index="05"
          eyebrow="Engineering & achievements"
          title={
            <>
              Rigour in <span className="text-gradient">practice</span> and in production.
            </>
          }
        />

        <div className="grid gap-4 lg:grid-cols-3">
          {/* DSA */}
          <Reveal className="glass relative overflow-hidden rounded-3xl p-6 sm:p-8 lg:col-span-2">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full blur-[80px]"
              style={{ background: "rgba(var(--accent-rgb),0.2)" }}
            />
            <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-accent">
              <Trophy size={14} /> Problem solving
            </p>
            <div className="mt-6 grid grid-cols-2 gap-6 sm:gap-10">
              <div>
                <p className="text-5xl font-semibold tracking-tight sm:text-6xl">
                  <CountUp to={dsa.solved} suffix="+" />
                </p>
                <p className="mt-2 text-sm text-muted">DSA problems solved</p>
              </div>
              <div>
                <p className="text-5xl font-semibold tracking-tight sm:text-6xl">
                  <CountUp to={dsa.rating} suffix="+" />
                </p>
                <p className="mt-2 text-sm text-muted">LeetCode rating</p>
              </div>
            </div>
            <p className="mt-6 text-sm text-muted">{dsa.contestNote}</p>
            <a
              href={dsa.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm hover:bg-white/[0.07]"
            >
              LeetCode profile <ExternalLink size={14} aria-hidden />
              <span className="sr-only">(opens in new tab)</span>
            </a>
          </Reveal>

          {/* Open source */}
          <Reveal delay={0.08} className="glass rounded-3xl p-6 sm:p-8">
            <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-accent">
              <GitPullRequest size={14} /> Open source
            </p>
            <ul className="mt-5 space-y-3">
              {openSource.map((o) => (
                <li key={o.name} className="text-lg font-medium tracking-tight">
                  {o.link ? (
                    <a href={o.link} target="_blank" rel="noopener noreferrer" className="underline decoration-white/20 underline-offset-4 hover:decoration-[var(--accent)]">
                      {o.name}
                    </a>
                  ) : (
                    o.name
                  )}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-muted">Contributions to community open-source programmes.</p>
          </Reveal>

          {/* Production engineering */}
          <Reveal delay={0.05} className="glass rounded-3xl p-6 sm:p-8 lg:col-span-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Production engineering</p>
            <ul className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
              {production.map((p) => (
                <li key={p.title} className="border-t border-white/10 pt-4">
                  <p className="font-medium">{p.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{p.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Certifications */}
          <Reveal delay={0.05} className="glass rounded-3xl p-6 sm:p-8 lg:col-span-2">
            <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-accent">
              <Award size={14} /> Certifications
            </p>
            <ul className="mt-5 space-y-3">
              {certifications.map((c) => (
                <li key={c.name} className="flex flex-wrap items-center justify-between gap-2 border-b border-white/5 pb-3 last:border-0">
                  <span>
                    {c.link ? (
                      <a href={c.link} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 decoration-white/20 hover:decoration-[var(--accent)]">
                        {c.name}
                      </a>
                    ) : (
                      c.name
                    )}
                  </span>
                  <Tag>{c.issuer}</Tag>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Workshops */}
          <Reveal delay={0.1} className="glass rounded-3xl p-6 sm:p-8">
            <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-accent">
              <Mic size={14} /> Workshops
            </p>
            <ul className="mt-5 space-y-3 text-sm text-muted">
              {workshops.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
