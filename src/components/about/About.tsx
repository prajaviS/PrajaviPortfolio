"use client";

import { GraduationCap, MapPin } from "lucide-react";
import { education, profile, stats } from "@/data/profile";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import CountUp from "@/components/ui/CountUp";
import Tag from "@/components/ui/Tag";
import ArchitectureRings from "./ArchitectureRings";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative px-5 py-28 sm:px-8 sm:py-36 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="about-title"
          index="01"
          eyebrow="About"
          title={
            <>
              One engineer, <span className="text-gradient">every layer</span> of the stack.
            </>
          }
        />

        <div className="grid gap-14 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
          <div className="space-y-6 text-lg leading-relaxed text-muted">
            <Reveal>
              <p>
                I&apos;m <span className="text-fg">{profile.name}</span>, a Software Application Engineer at{" "}
                {profile.company} since {profile.since}. My day job is a large-scale Android app that serves
                58M+ users, where speed, size and stability are measured in milliseconds and kilobytes.
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <p>
                Outside that, I build the rest of the stack myself: a payment gateway backend with idempotent
                APIs and Redis, a full-stack bookstore, and a native Android weather app. I like working
                wherever the problem is, from the layout of a checkout page to the database underneath a
                payment.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p>
                I also practise problem solving regularly, with 500+ DSA problems solved and a 1500+ LeetCode
                rating.
              </p>
            </Reveal>

            <Reveal delay={0.15} className="flex flex-wrap gap-2 pt-2">
              <Tag tone="accent">Web & Full Stack</Tag>
              <Tag>Android</Tag>
              <Tag>Backend</Tag>
              <Tag>System design</Tag>
              <Tag>DSA</Tag>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="glass mt-4 rounded-2xl p-5">
                <div className="flex items-start gap-4">
                  <span
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-xl"
                    style={{ background: "rgba(var(--accent-rgb),0.14)", color: "var(--accent)" }}
                  >
                    <GraduationCap size={20} />
                  </span>
                  <div>
                    <p className="text-base font-medium text-fg">{education.degree}</p>
                    <p className="text-sm">{education.school}</p>
                    <p className="mt-1 flex items-center gap-1.5 font-mono text-xs text-dim">
                      <MapPin size={12} /> {education.place} · {education.period}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="flex items-center justify-center">
            <ArchitectureRings />
          </Reveal>
        </div>

        <dl className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-[var(--color-surface)] p-6 sm:p-8">
              <dt className="order-2 mt-2 text-sm text-muted">{s.label}</dt>
              <dd className="text-4xl font-semibold tracking-tight text-fg sm:text-5xl">
                <CountUp to={s.value} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
