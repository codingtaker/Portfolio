import type { Metadata } from "next";
import { fetchProjects, buildFacets } from "@/features/projects";
import { ProjectsView } from "@/components/projects/ProjectsView";

export const revalidate = 3600;

export const metadata: Metadata = {
  alternates: { canonical: "/projects" },
  title: "Projets / Projects",
  description:
    "Une vitrine catégorisée et filtrable de mes projets, synchronisée automatiquement depuis GitHub.",
};

export default async function ProjectsPage() {
  const projects = await fetchProjects();
  const facets = buildFacets(projects);

  return <ProjectsView projects={projects} facets={facets} />;
}
