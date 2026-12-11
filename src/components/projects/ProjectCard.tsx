"use client";

import { Star, GitFork, ExternalLink, Github } from "lucide-react";
import { projectText } from "@/features/projects/text";
import type { Project } from "@/features/projects/types";
import { CutCard } from "@/components/ui/CutCard";
import { ProjectPreview } from "./ProjectPreview";
import { timeAgo } from "@/lib/utils";
import { useApp } from "@/context/AppContext";
import { domainLabels, typeLabels, ui } from "@/i18n/ui";
import { pick } from "@/i18n/config";

const ICON_LINK =
  "rounded-full border border-border p-2 text-muted transition-colors hover:border-ember hover:text-ember";

interface ProjectCardProps {
  project: Project;
  /** Charge l'aperçu sans attendre (carte visible dès l'arrivée). */
  priority?: boolean;
  /** Niveau du titre, selon la hiérarchie de la page. */
  as?: "h2" | "h3";
}

export function ProjectCard({ project, priority, as: Heading = "h3" }: ProjectCardProps) {
  const { locale } = useApp();
  const { title, description } = projectText(project, locale);

  return (
    <article className="group h-full transition-transform duration-300 hover:-translate-y-1">
      <CutCard className="h-full group-hover:bg-ember/70" innerClassName="flex flex-col">
        <ProjectPreview
          project={project}
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
        />

        <div className="flex flex-1 flex-col p-5">
          <p className="truncate font-mono text-[11px] uppercase tracking-wider text-ember">
            {pick(typeLabels[project.type], locale)} · {pick(domainLabels[project.domain], locale)}
          </p>
          <Heading className="mt-2 line-clamp-2 text-lg font-semibold leading-snug" title={title}>
            {title}
          </Heading>
          <div className="mt-2 flex-1">
            <p className="line-clamp-3 text-sm text-muted">{description}</p>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tech.slice(0, 4).map((t) => (
              <span key={t} className="chip font-mono !text-[11px]">
                {t}
              </span>
            ))}
          </div>

          <div className="mt-5 flex min-h-9 items-center justify-between gap-3 border-t border-border pt-4">
            <div className="flex items-center gap-3 text-xs text-muted">
              {project.stars > 0 && (
                <span className="flex items-center gap-1">
                  <Star size={14} /> {project.stars}
                </span>
              )}
              {project.forks > 0 && (
                <span className="flex items-center gap-1">
                  <GitFork size={14} /> {project.forks}
                </span>
              )}
              {/* Les projets hors GitHub n'ont pas de vraie date de mise à jour. */}
              {project.repoUrl && (
                <span suppressHydrationWarning>
                  {pick(ui.projects.updated, locale)} {timeAgo(project.updatedAt, locale)}
                </span>
              )}
            </div>
            <div className="flex shrink-0 items-center gap-2">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${title} · GitHub`}
                  className={ICON_LINK}
                >
                  <Github size={16} />
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${title} · ${pick(ui.projects.demo, locale)}`}
                  className={ICON_LINK}
                >
                  <ExternalLink size={16} />
                </a>
              )}
            </div>
          </div>
        </div>
      </CutCard>
    </article>
  );
}
