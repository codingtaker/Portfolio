"use client";

import type { Project, ProjectFacets } from "@/features/projects/types";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useApp } from "@/context/AppContext";
import { ui } from "@/i18n/ui";
import { pick } from "@/i18n/config";

/** V2 : tous les projets, filtrables, directement sur la page d'accueil. */
export function ExploreProjects({
  projects,
  facets,
}: {
  projects: Project[];
  facets: ProjectFacets;
}) {
  const { locale } = useApp();
  if (projects.length === 0) return null;

  return (
    <section className="container-page py-24">
      <SectionHeading
        eyebrow={pick(ui.projects.exploreEyebrow, locale)}
        title={pick(ui.projects.exploreTitle, locale)}
        subtitle={pick(ui.projects.pageSubtitle, locale)}
      />
      <div className="mt-10">
        <ProjectGrid projects={projects} facets={facets} initialCount={6} />
      </div>
    </section>
  );
}
