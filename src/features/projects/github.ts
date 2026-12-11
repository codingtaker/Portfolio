import { projectOverrides } from "@/data/projects-overrides";
import { manualProjects } from "@/data/manual-projects";
import { deriveDomain, deriveTech, deriveType } from "./categorize";
import type { GitHubRepo, Project } from "./types";

const GITHUB_API = "https://api.github.com";
const USERNAME = process.env.NEXT_PUBLIC_GITHUB_USERNAME ?? "";
const TOKEN = process.env.GITHUB_TOKEN ?? "";

// Revalidate the GitHub data every hour (ISR). Combined with Vercel's
// redeploy-on-push and the /api/revalidate webhook, new projects appear
// automatically without any manual editing.
const REVALIDATE_SECONDS = 3600;

function headers(): HeadersInit {
  const h: HeadersInit = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (TOKEN) h.Authorization = `Bearer ${TOKEN}`;
  return h;
}

function toTitle(name: string): string {
  return name
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim();
}

function normalize(repo: GitHubRepo): Project {
  const override = projectOverrides[repo.name] ?? {};
  const tech = new Set(deriveTech(repo));
  override.extraTech?.forEach((t) => tech.add(t));

  const homepage =
    override.liveUrl ??
    (repo.homepage && repo.homepage.startsWith("http") ? repo.homepage : null);

  return {
    id: repo.id,
    name: repo.name,
    title: override.title ?? toTitle(repo.name),
    description:
      override.description ??
      repo.description ??
      "No description provided yet, add one on GitHub.",
    repoUrl: repo.html_url,
    liveUrl: homepage,
    // Le segment daté change à chaque push : l'aperçu se rafraîchit tout seul.
    previewUrl:
      override.previewUrl ??
      `https://opengraph.githubassets.com/${Date.parse(repo.pushed_at)}/${repo.full_name}`,
    language: repo.language,
    topics: repo.topics ?? [],
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    updatedAt: repo.pushed_at,
    createdAt: repo.created_at,
    featured: override.featured ?? repo.stargazers_count >= 3,
    order: override.order ?? 999,
    excludeFromFeatured: override.excludeFromFeatured ?? false,
    en: override.en,
    tech: Array.from(tech),
    domain: override.domain ?? deriveDomain(repo),
    type: override.type ?? deriveType(repo),
  };
}

/** Du plus récent au plus ancien, selon la date de création. */
function sortProjects(projects: Project[]): Project[] {
  return projects.sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
}

/**
 * Fetch and normalize all public repositories for the configured user, then
 * merge in the manual projects (see src/data/manual-projects.ts). Always
 * returns the manual projects even if the GitHub API is unavailable, so the
 * site never breaks.
 */
export async function fetchProjects(): Promise<Project[]> {
  const manual = [...manualProjects];

  if (!USERNAME || USERNAME === "your-github-username") {
    return sortProjects(manual);
  }

  try {
    const res = await fetch(
      `${GITHUB_API}/users/${USERNAME}/repos?per_page=100&sort=updated`,
      { headers: headers(), next: { revalidate: REVALIDATE_SECONDS } }
    );

    if (!res.ok) {
      console.error(`GitHub API error: ${res.status} ${res.statusText}`);
      return sortProjects(manual);
    }

    const repos = (await res.json()) as GitHubRepo[];

    const fromGitHub = repos
      .filter((r) => !r.fork && !r.archived)
      .filter((r) => !(projectOverrides[r.name]?.hidden ?? false))
      .map(normalize);

    return sortProjects([...fromGitHub, ...manual]);
  } catch (error) {
    console.error("Failed to fetch GitHub projects:", error);
    return sortProjects(manual);
  }
}

/** Vedettes : les dépôts GitHub les plus récents (les projets manuels n'ont pas de dépôt). */
export async function fetchFeaturedProjects(limit = 6): Promise<Project[]> {
  const all = await fetchProjects();
  const fromGitHub = all.filter((p) => p.repoUrl && !p.excludeFromFeatured);
  return (fromGitHub.length > 0 ? fromGitHub : all).slice(0, limit);
}
