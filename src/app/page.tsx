import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { SkillPanels } from "@/components/sections/SkillPanels";
import { StatsMarquee } from "@/components/sections/StatsMarquee";
import { Experience } from "@/components/sections/Experience";
import { FeaturedCarousel } from "@/components/sections/FeaturedCarousel";
import { ExploreProjects } from "@/components/sections/ExploreProjects";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";
import { buildFacets, fetchFeaturedProjects, fetchProjects } from "@/features/projects";

// Revalidate the whole page hourly so freshly pushed GitHub projects show up.
export const revalidate = 3600;

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function HomePage() {
  // V2 — les projets vedettes alimentent à la fois l'anneau du hero et la section projets.
  const [featured, projects] = await Promise.all([fetchFeaturedProjects(6), fetchProjects()]);

  return (
    <>
      <Hero projects={featured} />
      <StatsMarquee />
      {/* V2 — les projets passent avant le parcours. */}
      <div id="projects" className="scroll-mt-16">
        <FeaturedCarousel projects={featured} />
        <ExploreProjects projects={projects} facets={buildFacets(projects)} />
      </div>
      <About />
      <SkillPanels />
      <Experience />
      <Faq />
      <Contact />
    </>
  );
}
