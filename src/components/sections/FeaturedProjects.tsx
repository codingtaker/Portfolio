"use client";

import Link from "next/link";
import { ArrowRight, Github } from "lucide-react";
import type { Project } from "@/features/projects/types";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { useApp } from "@/context/AppContext";
import { ui } from "@/i18n/ui";
import { pick } from "@/i18n/config";

export function FeaturedProjects({ projects }: { projects: Project[] }) {
  const { locale } = useApp();

  return (
    <section id="projects" className="scroll-mt-24 bg-bg-soft/40 py-24">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow={pick(ui.projects.featuredEyebrow, locale)}
            title={pick(ui.projects.featuredTitle, locale)}
            subtitle={pick(ui.projects.featuredSubtitle, locale)}
          />
          <Link href="/projects" className="btn-ghost shrink-0 !py-2.5">
            {pick(ui.projects.allProjects, locale)} <ArrowRight size={16} />
          </Link>
        </div>

        {projects.length > 0 ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, i) => (
              <SectionReveal key={project.id} delay={i * 0.06}>
                <ProjectCard project={project} />
              </SectionReveal>
            ))}
          </div>
        ) : (
          <SectionReveal>
            <div className="card mt-10 flex flex-col items-center gap-3 p-12 text-center">
              <Github className="text-accent-glow" />
              <p className="font-medium">{pick(ui.projects.empty, locale)}</p>
              <p className="max-w-md text-sm text-muted">
                {pick(ui.projects.emptyHint, locale)}
              </p>
            </div>
          </SectionReveal>
        )}
      </div>
    </section>
  );
}
