"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Cloud, Sparkles, Tag as TagIcon, Zap } from "lucide-react";

const themes = [
  { id: "default", label: "Default", Icon: Cloud, from: "#4f6bff", to: "#2a2f6b" },
  { id: "festival", label: "Festival", Icon: Sparkles, from: "#ffb347", to: "#c2410c" },
  { id: "sale", label: "Sale day", Icon: TagIcon, from: "#ff5d8f", to: "#9d174d" },
] as const;

const placeholders = ["Mail", "Maps", "Notes", "Clock", "Camera", "Music", "Files"];

/**
 * An illustrative demo of the activity-alias idea: the launcher shows a different
 * icon for the same app, then reverts. It is a demonstration, not an app screenshot.
 */
export default function DynamicIconDemo() {
  const [idx, setIdx] = useState(0);
  const theme = themes[idx];

  return (
    <div className="rounded-2xl border border-white/10 bg-black/30 p-4 sm:p-5">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
        <div
          className="mx-auto w-[210px] shrink-0 rounded-[28px] border border-white/10 p-3"
          style={{ background: "linear-gradient(160deg,#14171d,#0c0e12)" }}
          aria-hidden
        >
          <div className="grid grid-cols-4 gap-x-2 gap-y-3">
            <div className="flex flex-col items-center gap-1">
              <div className="relative h-11 w-11">
                <AnimatePresence mode="popLayout">
                  <motion.div
                    key={theme.id}
                    initial={{ scale: 0.4, rotate: -25, opacity: 0 }}
                    animate={{ scale: 1, rotate: 0, opacity: 1 }}
                    exit={{ scale: 0.4, rotate: 25, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="absolute inset-0 grid place-items-center rounded-[14px] text-white shadow-lg"
                    style={{ background: `linear-gradient(145deg, ${theme.from}, ${theme.to})` }}
                  >
                    <theme.Icon size={20} />
                  </motion.div>
                </AnimatePresence>
              </div>
              <span className="font-mono text-[8px] text-muted">Shop</span>
            </div>
            {placeholders.map((p) => (
              <div key={p} className="flex flex-col items-center gap-1">
                <div className="h-11 w-11 rounded-[14px] bg-white/[0.07]" />
                <span className="font-mono text-[8px] text-dim">{p}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">Illustrative demo</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            One app, several launcher entries. Enabling one activity-alias and disabling the others through{" "}
            <code className="font-mono text-fg">PackageManager</code> swaps the icon with no app update, and
            switching back restores the default. This mock home screen is not a Flipkart screenshot.
          </p>
          <div role="radiogroup" aria-label="Icon theme" className="mt-4 flex flex-wrap gap-2">
            {themes.map((t, i) => (
              <button
                key={t.id}
                type="button"
                role="radio"
                aria-checked={idx === i}
                onClick={() => setIdx(i)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs transition-colors ${
                  idx === i
                    ? "border-[rgba(var(--accent-rgb),0.5)] bg-[rgba(var(--accent-rgb),0.12)] text-accent"
                    : "border-white/10 text-muted hover:text-fg"
                }`}
              >
                {i === 0 ? <Zap size={12} /> : <t.Icon size={12} />}
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
