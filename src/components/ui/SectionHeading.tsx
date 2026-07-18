import { SectionReveal } from "./SectionReveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = false,
}: SectionHeadingProps) {
  return (
    <SectionReveal className={center ? "text-center" : ""}>
      {eyebrow && (
        <span className="font-mono text-sm font-medium uppercase tracking-widest text-accent-glow">
          {eyebrow}
        </span>
      )}
      <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
        <span className="gradient-text">{title}</span>
      </h2>
      {subtitle && (
        <p className={`mt-3 max-w-2xl text-muted ${center ? "mx-auto" : ""}`}>
          {subtitle}
        </p>
      )}
    </SectionReveal>
  );
}
