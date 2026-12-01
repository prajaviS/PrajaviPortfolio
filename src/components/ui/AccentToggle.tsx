"use client";

import { useEffect, useState } from "react";

const accents = [
  { id: "indigo", label: "Indigo", color: "#7c9cff" },
  { id: "mint", label: "Mint", color: "#5ee0c1" },
  { id: "amber", label: "Amber", color: "#ffb86b" },
  { id: "rose", label: "Rose", color: "#ff7a9c" },
] as const;

export default function AccentToggle() {
  const [current, setCurrent] = useState<string>("indigo");

  useEffect(() => {
    const saved = document.documentElement.getAttribute("data-accent");
    if (saved) setCurrent(saved);
  }, []);

  const choose = (id: string) => {
    setCurrent(id);
    if (id === "indigo") document.documentElement.removeAttribute("data-accent");
    else document.documentElement.setAttribute("data-accent", id);
    try {
      if (id === "indigo") localStorage.removeItem("accent");
      else localStorage.setItem("accent", id);
    } catch {
      /* storage may be unavailable; the choice still applies for this visit */
    }
  };

  return (
    <div role="radiogroup" aria-label="Accent colour" className="flex items-center gap-1.5">
      {accents.map((a) => (
        <button
          key={a.id}
          type="button"
          role="radio"
          aria-checked={current === a.id}
          aria-label={a.label}
          title={a.label}
          onClick={() => choose(a.id)}
          className="grid h-5 w-5 place-items-center rounded-full border border-white/10 transition-transform hover:scale-110"
          style={{ outlineColor: a.color }}
        >
          <span
            className="block h-3 w-3 rounded-full transition-all"
            style={{
              background: a.color,
              boxShadow: current === a.id ? `0 0 0 2px #0a0b0d, 0 0 0 3.5px ${a.color}` : "none",
            }}
          />
        </button>
      ))}
    </div>
  );
}
