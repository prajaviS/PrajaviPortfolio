"use client";

import { useEffect, useState } from "react";
import { motion, useSpring, useTransform, type MotionValue } from "framer-motion";
import { usePrefersReducedMotion, useFinePointer } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

const layers = [
  {
    id: "ui",
    label: "UI",
    tagline: "Pixels people touch",
    stack: "React · Android SDK · Material · HTML/CSS",
    story: "Flipkart's checkout revamp, a native Android weather app and the MyRead.com front end.",
  },
  {
    id: "logic",
    label: "Logic",
    tagline: "Where behaviour lives",
    stack: "Node.js · Express.js · Kotlin",
    story: "Idempotent payment APIs, refund workflows and the services behind them.",
  },
  {
    id: "data",
    label: "Data",
    tagline: "Where truth is stored",
    stack: "PostgreSQL · Redis · Prisma",
    story: "PostgreSQL through Prisma, with Redis caching and rate limiting.",
  },
] as const;

interface Props {
  /** Pointer position within the hero, normalised to -0.5..0.5 */
  px: MotionValue<number>;
  py: MotionValue<number>;
}

export default function LayerStack({ px, py }: Props) {
  const [active, setActive] = useState<(typeof layers)[number]["id"]>("ui");
  const reduced = usePrefersReducedMotion();
  const fine = useFinePointer();

  const sx = useSpring(px, { stiffness: 80, damping: 18 });
  const sy = useSpring(py, { stiffness: 80, damping: 18 });
  const rotY = useTransform(sx, [-0.5, 0.5], [-16, 16]);
  const rotX = useTransform(sy, [-0.5, 0.5], [12, -12]);

  // On touch devices, tilt the stack with the phone where the browser allows it.
  useEffect(() => {
    if (fine || reduced) return;
    const onTilt = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      px.set(Math.max(-0.5, Math.min(0.5, e.gamma / 60)));
      py.set(Math.max(-0.5, Math.min(0.5, (e.beta - 45) / 90)));
    };
    window.addEventListener("deviceorientation", onTilt);
    return () => window.removeEventListener("deviceorientation", onTilt);
  }, [fine, reduced, px, py]);

  const current = layers.find((l) => l.id === active) ?? layers[0];

  return (
    <div className="w-full max-w-[440px]">
      <div className="relative mx-auto h-[330px] w-full sm:h-[400px]" style={{ perspective: 1100 }}>
        <motion.div
          className="relative h-full w-full"
          style={{
            transformStyle: "preserve-3d",
            rotateY: reduced ? 0 : rotY,
            rotateX: reduced ? 0 : rotX,
          }}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.5 }}
        >
          <StackTilt>
            {layers.map((l, i) => {
              const isActive = active === l.id;
              return (
                <motion.button
                  key={l.id}
                  type="button"
                  aria-pressed={isActive}
                  aria-label={`${l.label} layer: ${l.tagline}`}
                  onMouseEnter={() => setActive(l.id)}
                  onFocus={() => setActive(l.id)}
                  onClick={() => setActive(l.id)}
                  className={cn(
                    "glass absolute left-0 right-0 mx-auto flex h-[104px] w-[88%] flex-col justify-between rounded-2xl p-4 text-left sm:h-[118px] sm:p-5",
                    isActive && "glow",
                  )}
                  style={{
                    top: `${i * 31}%`,
                    transformStyle: "preserve-3d",
                    background: isActive
                      ? "linear-gradient(145deg, rgba(var(--accent-rgb),0.16), rgba(255,255,255,0.03))"
                      : undefined,
                  }}
                  animate={{ z: isActive ? 60 - i * 40 + 40 : 60 - i * 40 }}
                  transition={{ type: "spring", stiffness: 160, damping: 20 }}
                >
                  <span className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                      0{i + 1} / {l.label}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: isActive ? "var(--accent)" : "#3a3f4a" }} />
                  </span>
                  <span>
                    <span className="block text-lg font-medium tracking-tight sm:text-xl">{l.tagline}</span>
                    <span className="mt-1 block font-mono text-[11px] text-muted">{l.stack}</span>
                  </span>
                </motion.button>
              );
            })}
          </StackTilt>
        </motion.div>
      </div>

      <p
        className="mt-6 min-h-[3.2rem] text-center text-sm leading-relaxed text-muted"
        aria-live="polite"
      >
        <span className="font-mono text-xs text-accent">{current.label} →</span> {current.story}
      </p>
    </div>
  );
}

/** Applies the base isometric offset to the stack so the layers read as depth. */
function StackTilt({ children }: { children: React.ReactNode }) {
  return (
    <div className="absolute inset-0" style={{ transformStyle: "preserve-3d", transform: "rotateX(12deg) rotateY(-16deg)" }}>
      {children}
    </div>
  );
}
