"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, ExternalLink, Github } from "lucide-react";
import { projectText } from "@/features/projects/text";
import type { Project } from "@/features/projects/types";
import { ProjectPreview } from "@/components/projects/ProjectPreview";
import { CutCard } from "@/components/ui/CutCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { useApp } from "@/context/AppContext";
import { cn } from "@/lib/utils";
import { domainLabels, typeLabels, ui } from "@/i18n/ui";
import { pick } from "@/i18n/config";

const SWIPE_THRESHOLD = 40;
/** Défilement automatique : une carte toutes les 3 secondes. */
const AUTOPLAY_MS = 3000;

/** Écart le plus court entre une carte et la carte active, en boucle. */
function loopOffset(index: number, active: number, count: number) {
  const raw = (index - active + count) % count;
  return raw > count / 2 ? raw - count : raw;
}

/** V2 : projets vedettes en carrousel, carte centrale agrandie et flèches. */
export function FeaturedCarousel({ projects }: { projects: Project[] }) {
  const { locale } = useApp();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const swipeStart = useRef<number | null>(null);
  const count = projects.length;
  const autoplay = count > 1 && !paused && !reducedMotion;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Repart de zéro à chaque changement de carte, y compris après un clic sur une flèche.
  useEffect(() => {
    if (!autoplay) return;
    const id = window.setTimeout(() => {
      if (!document.hidden) setActive((i) => (i + 1) % count);
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [autoplay, active, count]);

  const go = (step: number) => setActive((i) => (i + step + count) % count);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") go(-1);
    else if (e.key === "ArrowRight") go(1);
    else return;
    e.preventDefault();
  };

  // Balayage au doigt uniquement : à la souris, il entrerait en conflit avec les liens.
  const onPointerDown = (e: PointerEvent) => {
    swipeStart.current = e.pointerType === "mouse" ? null : e.clientX;
  };
  const onPointerUp = (e: PointerEvent) => {
    if (swipeStart.current === null) return;
    const delta = e.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(delta) > SWIPE_THRESHOLD) go(delta > 0 ? -1 : 1);
  };

  return (
    <section className="overflow-x-clip bg-bg-soft/40 py-24">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow={pick(ui.projects.featuredEyebrow, locale)}
            title={pick(ui.projects.featuredTitle, locale)}
          />
          <Link href="/projects" className="btn-ghost shrink-0 !py-2.5">
            {pick(ui.projects.allProjects, locale)} <ArrowRight size={16} />
          </Link>
        </div>

        {count === 0 ? (
          <SectionReveal>
            <div className="card mt-10 flex flex-col items-center gap-3 p-12 text-center">
              <Github className="text-accent-glow" />
              <p className="font-medium">{pick(ui.projects.empty, locale)}</p>
              <p className="max-w-md text-sm text-muted">{pick(ui.projects.emptyHint, locale)}</p>
            </div>
          </SectionReveal>
        ) : (
          <SectionReveal>
            <div
              role="region"
              aria-roledescription={pick(ui.projects.carousel, locale)}
              aria-label={pick(ui.projects.featuredTitle, locale)}
              onKeyDown={onKeyDown}
              // Pause pendant le survol ou quand le clavier est dans le carrousel.
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onFocus={() => setPaused(true)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false);
              }}
              className="mt-12"
            >
              {/* Toutes les cartes partagent la même cellule : la plus haute fixe la hauteur. */}
              <div
                className="grid touch-pan-y justify-items-center"
                onPointerDown={onPointerDown}
                onPointerUp={onPointerUp}
                onPointerCancel={() => (swipeStart.current = null)}
              >
                {projects.map((project, i) => (
                  <Slide
                    key={project.id}
                    project={project}
                    offset={loopOffset(i, active, count)}
                    onSelect={() => setActive(i)}
                  />
                ))}
              </div>

              {count > 1 && (
                <div className="mt-8 flex items-center justify-center gap-5">
                  <ArrowButton label={pick(ui.projects.previous, locale)} onClick={() => go(-1)}>
                    <ChevronLeft size={20} />
                  </ArrowButton>
                  <p aria-live={autoplay ? "off" : "polite"} className="min-w-16 text-center font-mono text-sm text-muted">
                    <span className="font-semibold text-ember">{active + 1}</span> / {count}
                    <span className="sr-only"> {projectText(projects[active], locale).title}</span>
                  </p>
                  <ArrowButton label={pick(ui.projects.next, locale)} onClick={() => go(1)}>
                    <ChevronRight size={20} />
                  </ArrowButton>
                </div>
              )}
            </div>
          </SectionReveal>
        )}
      </div>
    </section>
  );
}

function ArrowButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid h-12 w-12 place-items-center rounded-full border border-ember/60 text-ember transition-colors hover:bg-ember hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
    >
      {children}
    </button>
  );
}

function Slide({
  project,
  offset,
  onSelect,
}: {
  project: Project;
  offset: number;
  onSelect: () => void;
}) {
  const { locale } = useApp();
  const isActive = offset === 0;
  const isNeighbour = Math.abs(offset) === 1;
  const tabIndex = isActive ? undefined : -1;

  return (
    <div
      aria-hidden={!isActive}
      className={cn(
        "group relative w-[88%] min-w-0 max-w-[600px] transition-[transform,opacity] duration-500 ease-out [--step:97%] [grid-area:1/1] md:[--step:66%]",
        isActive && "z-20 drop-shadow-[0_0_28px_rgba(255,107,26,0.28)]",
        isNeighbour && "z-10",
        !isActive && !isNeighbour && "pointer-events-none opacity-0"
      )}
      style={{
        transform: `translateX(calc(${offset} * var(--step))) scale(${isActive ? 1 : 0.84})`,
      }}
    >
      <CutCard
        className={cn("h-full", isActive && "bg-ember/70")}
        innerClassName="flex flex-col"
      >
        <ProjectPreview project={project} sizes="(max-width: 700px) 88vw, 600px" />

        <div className="flex flex-1 flex-col p-5 sm:p-7">
          <p className="font-mono text-xs uppercase tracking-wider text-ember">
            {pick(typeLabels[project.type], locale)} · {pick(domainLabels[project.domain], locale)}
          </p>
          <h3 className="mt-2 text-xl font-bold leading-snug sm:text-2xl">{projectText(project, locale).title}</h3>
          <div className="mt-3 flex-1">
            <p className="line-clamp-4 text-sm leading-relaxed text-muted sm:line-clamp-3">
              {projectText(project, locale).description}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tech.slice(0, 5).map((t) => (
              <span key={t} className="chip font-mono !text-[11px]">
                {t}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={tabIndex}
                className="btn-primary !py-2.5"
              >
                {pick(ui.projects.demo, locale)} <ExternalLink size={16} />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={tabIndex}
                className="btn-ghost !py-2.5"
              >
                <Github size={16} /> {pick(ui.projects.code, locale)}
              </a>
            )}
          </div>
        </div>
      </CutCard>

      {/* Voile sur les cartes latérales : elles restent opaques quand elles se croisent. */}
      <div
        aria-hidden="true"
        className={cn(
          "cut-card pointer-events-none absolute inset-0 bg-bg transition-opacity duration-500",
          isActive ? "opacity-0" : "opacity-60 group-hover:opacity-40"
        )}
      />

      {/* Raccourci souris : cliquer une carte latérale la ramène au centre. */}
      {isNeighbour && (
        <button
          type="button"
          tabIndex={-1}
          aria-label={projectText(project, locale).title}
          onClick={onSelect}
          className="absolute inset-0 cursor-pointer"
        />
      )}
    </div>
  );
}
