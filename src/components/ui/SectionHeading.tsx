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
        <span className="eyebrow">{eyebrow}</span>
      )}
      <h2 className="title-display mt-3 text-4xl !leading-[1.2] sm:text-5xl">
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
