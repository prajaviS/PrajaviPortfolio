import Reveal from "./Reveal";

interface Props {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  id?: string;
  className?: string;
}

export default function SectionHeading({ index, eyebrow, title, id, className = "" }: Props) {
  return (
    <div className={`mb-12 sm:mb-16 ${className}`}>
      <Reveal>
        <p className="mb-5 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-muted">
          <span className="text-accent">{index}</span>
          <span className="h-px w-10 bg-white/15" />
          {eyebrow}
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2
          id={id}
          className="max-w-3xl text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
        >
          {title}
        </h2>
      </Reveal>
    </div>
  );
}
