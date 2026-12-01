"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useFinePointer, usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { ease } from "@/lib/motion";

interface Props {
  lines: string[];
}

/**
 * Display type whose letters swell in weight as the pointer approaches.
 * Uses direct DOM writes in a rAF loop so it never triggers React renders.
 */
export default function InteractiveName({ lines }: Props) {
  const wrapRef = useRef<HTMLHeadingElement>(null);
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (!fine || reduced) return;
    const wrap = wrapRef.current;
    if (!wrap) return;
    const letters = Array.from(wrap.querySelectorAll<HTMLElement>("[data-letter]"));
    let raf = 0;
    let px = -9999;
    let py = -9999;

    const paint = () => {
      raf = 0;
      for (const el of letters) {
        const r = el.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const d = Math.hypot(px - cx, py - cy);
        const t = Math.max(0, 1 - d / 220);
        el.style.fontWeight = String(Math.round(300 + t * 500));
        el.style.transform = `translateY(${(-t * 8).toFixed(1)}px)`;
        el.style.color = t > 0.55 ? "var(--accent)" : "";
      }
    };
    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      if (!raf) raf = requestAnimationFrame(paint);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [fine, reduced]);

  let count = 0;
  return (
    <h1
      ref={wrapRef}
      aria-label={lines.join(" ")}
      className="text-[clamp(3.6rem,13vw,9.5rem)] font-light leading-[0.9] tracking-[-0.045em]"
    >
      {lines.map((line, li) => (
        <span key={line} className="block overflow-hidden pb-[0.08em]" aria-hidden>
          {line.split("").map((ch) => {
            const i = count++;
            return (
              <motion.span
                key={`${li}-${i}`}
                data-letter
                className="inline-block will-change-transform"
                style={{ transition: "font-weight 0.25s, transform 0.25s, color 0.25s", fontWeight: 300 }}
                initial={{ y: "110%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.9, ease, delay: 0.25 + i * 0.035 }}
              >
                {ch === " " ? " " : ch}
              </motion.span>
            );
          })}
        </span>
      ))}
    </h1>
  );
}
