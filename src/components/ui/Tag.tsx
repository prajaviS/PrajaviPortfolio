import { cn } from "@/lib/utils";

export default function Tag({
  children,
  className,
  tone = "default",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "default" | "accent";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[11px] leading-none tracking-wide",
        tone === "accent"
          ? "border-[rgba(var(--accent-rgb),0.4)] bg-[rgba(var(--accent-rgb),0.1)] text-accent"
          : "border-white/10 bg-white/[0.03] text-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}
