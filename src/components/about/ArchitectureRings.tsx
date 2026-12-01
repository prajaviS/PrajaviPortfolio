"use client";

import { useState } from "react";
import { motion } from "framer-motion";

/** Concentric "Clean Architecture"-style rings that double as a map of where I work. */
const rings = [
  { id: "data", r: 168, label: "Data", detail: "PostgreSQL · Redis · Prisma · MongoDB" },
  { id: "logic", r: 122, label: "Logic", detail: "Node.js · Express · Kotlin · Coroutines · Flow" },
  { id: "ui", r: 76, label: "UI", detail: "React · Android SDK · Compose · HTML/CSS" },
  { id: "core", r: 32, label: "Me", detail: "Mobile · Web · Backend" },
];

export default function ArchitectureRings() {
  const [active, setActive] = useState("core");
  const current = rings.find((r) => r.id === active) ?? rings[3];

  return (
    <figure className="w-full max-w-[420px]">
      <svg
        viewBox="-190 -190 380 380"
        role="img"
        aria-label="Concentric diagram: Data around Logic around UI around me"
        className="w-full"
      >
        {rings.map((r, i) => {
          const on = active === r.id;
          return (
            <motion.circle
              key={r.id}
              cx={0}
              cy={0}
              r={r.r}
              fill={on ? "rgba(var(--accent-rgb),0.10)" : "rgba(255,255,255,0.015)"}
              stroke={on ? "var(--accent)" : "rgba(255,255,255,0.14)"}
              strokeWidth={on ? 1.6 : 1}
              strokeDasharray={r.id === "core" ? undefined : "3 5"}
              initial={{ scale: 0.6, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.12 * (3 - i), ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={() => setActive(r.id)}
              style={{ cursor: "pointer", transition: "fill .3s, stroke .3s" }}
            />
          );
        })}
        {rings.map((r) => (
          <text
            key={`t-${r.id}`}
            x={0}
            y={-r.r + (r.id === "core" ? 4 : 16)}
            textAnchor="middle"
            fontSize={r.id === "core" ? 11 : 10}
            letterSpacing="2"
            fill={active === r.id ? "var(--accent)" : "#8b93a1"}
            style={{ fontFamily: "var(--font-geist-mono), monospace", textTransform: "uppercase", pointerEvents: "none" }}
          >
            {r.label}
          </text>
        ))}
      </svg>

      <div role="tablist" aria-label="Architecture layers" className="mt-4 flex justify-center gap-2">
        {rings
          .slice()
          .reverse()
          .map((r) => (
            <button
              key={r.id}
              role="tab"
              type="button"
              aria-selected={active === r.id}
              onClick={() => setActive(r.id)}
              onFocus={() => setActive(r.id)}
              className={`rounded-full border px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                active === r.id
                  ? "border-[rgba(var(--accent-rgb),0.5)] bg-[rgba(var(--accent-rgb),0.12)] text-accent"
                  : "border-white/10 text-muted hover:text-fg"
              }`}
            >
              {r.label}
            </button>
          ))}
      </div>
      <figcaption className="mt-4 min-h-[2.5rem] text-center font-mono text-xs text-muted" aria-live="polite">
        {current.detail}
      </figcaption>
    </figure>
  );
}
