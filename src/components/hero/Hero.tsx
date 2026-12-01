"use client";

import { useRef } from "react";
import { motion, useMotionValue } from "framer-motion";
import { ArrowDownRight, FileText } from "lucide-react";
import { profile } from "@/data/profile";
import { ease } from "@/lib/motion";
import MagneticButton from "@/components/ui/MagneticButton";
import InteractiveName from "./InteractiveName";
import LayerStack from "./LayerStack";
import ParticleField from "./ParticleField";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType === "touch") return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section
      id="top"
      ref={ref}
      onPointerMove={onMove}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden px-5 pb-16 pt-32 sm:px-8 lg:px-12"
    >
      {/* Ambient background */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0" />
        <div
          className="absolute -left-40 top-10 h-[520px] w-[520px] rounded-full blur-[120px]"
          style={{ background: "rgba(var(--accent-rgb),0.16)" }}
        />
        <div className="absolute -right-32 bottom-0 h-[460px] w-[460px] rounded-full bg-fuchsia-500/10 blur-[130px]" />
        <ParticleField />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[var(--color-ink)] to-transparent" />
      </div>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1.25fr_0.75fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.1 }}
            className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 font-mono text-xs text-muted"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60" style={{ background: "var(--accent)" }} />
              <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: "var(--accent)" }} />
            </span>
            {profile.role} · {profile.company} · {profile.location}
          </motion.p>

          <span id="hero-title" className="sr-only">
            {profile.name} — {profile.headline}
          </span>
          <InteractiveName lines={["Prajavi", "Sharma"]} />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.95 }}
            className="mt-8 max-w-2xl text-balance text-2xl font-medium leading-snug tracking-tight sm:text-3xl"
          >
            <span className="text-gradient">{profile.headline}</span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 1.05 }}
            className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg"
          >
            {profile.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 1.2 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <MagneticButton href="#projects">
              Explore projects <ArrowDownRight size={17} />
            </MagneticButton>
            <MagneticButton href={profile.resume} variant="ghost" external>
              <FileText size={16} /> View resume
            </MagneticButton>
          </motion.div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <LayerStack px={px} py={py} />
        </div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-dim sm:flex"
      >
        scroll
        <span className="block h-8 w-px overflow-hidden bg-white/10">
          <motion.span
            className="block h-3 w-px"
            style={{ background: "var(--accent)" }}
            animate={{ y: [-12, 32] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.a>
    </section>
  );
}
