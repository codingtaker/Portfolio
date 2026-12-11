"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Search } from "lucide-react";
import type { Project, ProjectFacets } from "@/features/projects/types";
import { ProjectCard } from "./ProjectCard";
import { cn } from "@/lib/utils";
import { useApp } from "@/context/AppContext";
import { domainLabels, typeLabels, ui } from "@/i18n/ui";
import { pick } from "@/i18n/config";

type FilterKind = keyof ProjectFacets;
const KINDS: FilterKind[] = ["tech", "domain", "type"];
const ALL = "__all__";

/** Valeurs d'un projet pour un type de filtre donné. */
function valuesOf(project: Project, kind: FilterKind): string[] {
  return kind === "tech" ? project.tech : [project[kind]];
}

interface ProjectGridProps {
  projects: Project[];
  facets: ProjectFacets;
  /** Nombre de cartes avant « Afficher plus ». Sans valeur, tout est affiché. */
  initialCount?: number;
}

export function ProjectGrid({ projects, facets, initialCount }: ProjectGridProps) {
  const { locale } = useApp();
  const [kind, setKind] = useState<FilterKind>("tech");
  const [active, setActive] = useState<string>(ALL);
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter(
      (p) =>
        (!q || p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)) &&
        (active === ALL || valuesOf(p, kind).includes(active))
    );
  }, [projects, query, active, kind]);

  const visible = expanded || !initialCount ? filtered : filtered.slice(0, initialCount);
  const hiddenCount = filtered.length - visible.length;

  const kindLabel: Record<FilterKind, string> = {
    tech: pick(ui.projects.technology, locale),
    domain: pick(ui.projects.domain, locale),
    type: pick(ui.projects.type, locale),
  };

  const optionLabel = (opt: string) => {
    if (opt === ALL) return pick(ui.projects.all, locale);
    if (kind === "domain") return pick(domainLabels[opt as Project["domain"]], locale);
    if (kind === "type") return pick(typeLabels[opt as Project["type"]], locale);
    return opt;
  };

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {/* Onglets : sur quel critère filtrer */}
        <div
          role="group"
          aria-label={pick(ui.projects.filterBy, locale)}
          className="glass flex rounded-full p-1.5 sm:inline-flex"
        >
          {KINDS.map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={kind === k}
              onClick={() => {
                setKind(k);
                setActive(ALL);
              }}
              className={cn(
                "flex-1 rounded-full px-4 py-2 text-sm font-medium transition-colors",
                kind === k ? "bg-ember text-white" : "text-muted hover:text-fg"
              )}
            >
              {kindLabel[k]}
            </button>
          ))}
        </div>

        <div className="relative">
          <Search
            size={16}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={pick(ui.projects.search, locale)}
            aria-label={pick(ui.projects.search, locale)}
            className="w-full rounded-full border border-border bg-bg-soft py-2.5 pl-10 pr-4 text-base text-fg outline-none focus:border-ember sm:w-64 sm:text-sm"
          />
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {[ALL, ...facets[kind]].map((opt) => (
          <button
            key={opt}
            type="button"
            aria-pressed={active === opt}
            onClick={() => setActive(opt)}
            className={cn(
              "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
              active === opt
                ? "border-ember bg-ember/15 text-ember"
                : "border-border text-muted hover:border-ember/50 hover:text-fg"
            )}
          >
            {optionLabel(opt)}
          </button>
        ))}
      </div>

      <p aria-live="polite" className="mt-6 text-sm text-muted">
        {filtered.length}{" "}
        {filtered.length !== 1
          ? pick(ui.projects.countMany, locale)
          : pick(ui.projects.countOne, locale)}
      </p>

      {/* grid-cols-1 = minmax(0, 1fr) : empêche un titre long d'élargir la page sur mobile. */}
      <motion.div layout className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {hiddenCount > 0 && (
        <div className="mt-10 text-center">
          <button type="button" onClick={() => setExpanded(true)} className="btn-ghost">
            {pick(ui.projects.showMore, locale)} ({hiddenCount}) <ChevronDown size={16} />
          </button>
        </div>
      )}

      {filtered.length === 0 && (
        <div className="card mt-6 p-12 text-center text-muted">
          {pick(ui.projects.noMatch, locale)}
        </div>
      )}
    </div>
  );
}
