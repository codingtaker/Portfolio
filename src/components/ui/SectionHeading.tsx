import { SectionReveal } from "./SectionReveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
  /** "h1" quand ce titre est celui de la page entière. */
  as?: "h1" | "h2";
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = false,
  as: Heading = "h2",
}: SectionHeadingProps) {
  return (
    <SectionReveal className={center ? "text-center" : ""}>
      {eyebrow && (
        <span className="eyebrow">{eyebrow}</span>
      )}
      <Heading className="title-display mt-3 text-4xl !leading-[1.2] sm:text-5xl">
        <span className="gradient-text">{title}</span>
      </Heading>
      {subtitle && (
        <p className={`mt-3 max-w-2xl text-muted ${center ? "mx-auto" : ""}`}>
          {subtitle}
        </p>
      )}
    </SectionReveal>
  );
}
