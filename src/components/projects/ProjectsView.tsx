"use client";

import type { Project } from "@/features/projects/types";
import { ProjectGrid } from "./ProjectGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useApp } from "@/context/AppContext";
import { ui } from "@/i18n/ui";
import { pick } from "@/i18n/config";

interface Facets {
  tech: string[];
  domain: string[];
  type: string[];
}

export function ProjectsView({
  projects,
  facets,
}: {
  projects: Project[];
  facets: Facets;
}) {
  const { locale } = useApp();

  return (
    <div className="container-page min-h-screen scroll-mt-24 pb-24 pt-32">
      <SectionHeading
        eyebrow={pick(ui.projects.pageEyebrow, locale)}
        title={pick(ui.projects.pageTitle, locale)}
        subtitle={pick(ui.projects.pageSubtitle, locale)}
      />

      <div className="mt-10">
        {projects.length > 0 ? (
          <ProjectGrid projects={projects} facets={facets} />
        ) : (
          <div className="card p-12 text-center text-muted">
            <p className="font-medium text-fg">{pick(ui.projects.empty, locale)}</p>
            <p className="mx-auto mt-2 max-w-md text-sm">
              {pick(ui.projects.emptyHint, locale)}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
