import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Experience } from "@/components/sections/Experience";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Contact } from "@/components/sections/Contact";
import { fetchFeaturedProjects } from "@/features/projects";

// Revalidate the whole page hourly so freshly pushed GitHub projects show up.
export const revalidate = 3600;

export default async function HomePage() {
  // V2 — les projets vedettes alimentent à la fois l'anneau du hero et la section projets.
  const featured = await fetchFeaturedProjects(8);

  return (
    <>
      <Hero projects={featured} />
      {/* V2 — les projets passent avant le parcours. */}
      <FeaturedProjects projects={featured.slice(0, 6)} />
      <About />
      <Skills />
      <Experience />
      <Contact />
    </>
  );
}
