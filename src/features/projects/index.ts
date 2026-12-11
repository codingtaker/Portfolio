export * from "./types";
export { fetchProjects, fetchFeaturedProjects } from "./github";

import type { Project, ProjectFacets } from "./types";

/** Build the unique, sorted lists of filter values present in the data set. */
export function buildFacets(projects: Project[]): ProjectFacets {
  const tech = new Set<string>();
  const domain = new Set<string>();
  const type = new Set<string>();

  for (const p of projects) {
    p.tech.forEach((t) => tech.add(t));
    domain.add(p.domain);
    type.add(p.type);
  }

  return {
    tech: Array.from(tech).sort(),
    domain: Array.from(domain).sort(),
    type: Array.from(type).sort(),
  };
}
