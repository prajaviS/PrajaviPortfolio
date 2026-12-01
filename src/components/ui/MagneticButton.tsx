"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useFinePointer, usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

interface Props {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "ghost";
  external?: boolean;
  download?: boolean;
  className?: string;
  ariaLabel?: string;
}

/** A button/link that leans toward the pointer. Plain on touch and reduced-motion. */
export default function MagneticButton({
  children,
  href,
  onClick,
  variant = "primary",
  external,
  download,
  className,
  ariaLabel,
}: Props) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();
  const enabled = fine && !reduced;

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 220, damping: 16, mass: 0.4 });
  const y = useSpring(my, { stiffness: 220, damping: 16, mass: 0.4 });

  const onMove = (e: React.PointerEvent) => {
    if (!enabled || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - (r.left + r.width / 2)) * 0.28);
    my.set((e.clientY - (r.top + r.height / 2)) * 0.34);
  };
  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  const styles = cn(
    "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3.5 text-sm font-medium tracking-tight transition-colors",
    variant === "primary"
      ? "text-black"
      : "border border-white/15 bg-white/[0.03] text-fg hover:border-white/30 hover:bg-white/[0.07]",
    className,
  );
  const style =
    variant === "primary"
      ? { x, y, background: "var(--accent)", boxShadow: "0 10px 40px -10px rgba(var(--accent-rgb),0.7)" }
      : { x, y };

  const common = {
    ref,
    className: styles,
    style,
    onPointerMove: onMove,
    onPointerLeave: reset,
    "aria-label": ariaLabel,
  };

  if (href) {
    return (
      <motion.a
        {...common}
        href={href}
        download={download ? "" : undefined}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {children}
      </motion.a>
    );
  }
  return (
    <motion.button {...common} type="button" onClick={onClick}>
      {children}
    </motion.button>
  );
}
