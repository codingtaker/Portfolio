"use client";

import { Star, GitFork, ExternalLink, Github } from "lucide-react";
import type { Project } from "@/features/projects/types";
import { timeAgo } from "@/lib/utils";
import { useApp } from "@/context/AppContext";
import { ui } from "@/i18n/ui";
import { pick } from "@/i18n/config";

export function ProjectCard({ project }: { project: Project }) {
  const { locale } = useApp();

  return (
    <article className="card group flex h-full flex-col p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-glow">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            {project.featured && (
              <span className="rounded-md bg-accent/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-accent-glow">
                {pick(ui.projects.featured, locale)}
              </span>
            )}
            <span className="chip">{project.type}</span>
          </div>
          <h3 className="mt-3 truncate text-lg font-semibold" title={project.title}>
            {project.title}
          </h3>
        </div>
      </div>

      <p className="mt-2 line-clamp-3 flex-1 text-sm text-muted">
        {project.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.tech.slice(0, 4).map((t) => (
          <span key={t} className="chip font-mono !text-[11px]">
            {t}
          </span>
        ))}
        <span className="chip !text-[11px] text-accent-glow">{project.domain}</span>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
        <div className="flex items-center gap-4 text-xs text-muted">
          <span className="flex items-center gap-1">
            <Star size={14} /> {project.stars}
          </span>
          <span className="flex items-center gap-1">
            <GitFork size={14} /> {project.forks}
          </span>
          <span className="hidden sm:inline">
            {pick(ui.projects.updated, locale)} {timeAgo(project.updatedAt, locale)}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} · GitHub`}
              className="rounded-lg border border-border p-2 text-muted transition-colors hover:border-accent hover:text-fg"
            >
              <Github size={16} />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} · demo`}
              className="rounded-lg border border-border p-2 text-muted transition-colors hover:border-accent hover:text-fg"
            >
              <ExternalLink size={16} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
