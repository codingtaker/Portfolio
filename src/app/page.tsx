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
  const featured = await fetchFeaturedProjects(6);

  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Experience />
      <FeaturedProjects projects={featured} />
      <Contact />
    </>
  );
}
