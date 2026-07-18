"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search } from "lucide-react";
import type { Project } from "@/features/projects/types";
import { ProjectCard } from "./ProjectCard";
import { cn } from "@/lib/utils";
import { useApp } from "@/context/AppContext";
import { ui } from "@/i18n/ui";
import { pick } from "@/i18n/config";

interface Facets {
  tech: string[];
  domain: string[];
  type: string[];
}

type FilterKind = "tech" | "domain" | "type";
const ALL = "__all__";

export function ProjectGrid({
  projects,
  facets,
}: {
  projects: Project[];
  facets: Facets;
}) {
  const { locale } = useApp();
  const [kind, setKind] = useState<FilterKind>("tech");
  const [active, setActive] = useState<string>(ALL);
  const [query, setQuery] = useState("");

  const options = useMemo(() => [ALL, ...facets[kind]], [facets, kind]);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchesQuery =
        !query ||
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase());

      if (!matchesQuery) return false;
      if (active === ALL) return true;

      if (kind === "tech") return p.tech.includes(active as never);
      if (kind === "domain") return p.domain === active;
      return p.type === active;
    });
  }, [projects, query, active, kind]);

  const kindLabel: Record<FilterKind, string> = {
    tech: pick(ui.projects.technology, locale),
    domain: pick(ui.projects.domain, locale),
    type: pick(ui.projects.type, locale),
  };

  return (
    <div>
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-sm text-muted">{pick(ui.projects.filterBy, locale)}</span>
          {(["tech", "domain", "type"] as FilterKind[]).map((k) => (
            <button
              key={k}
              onClick={() => {
                setKind(k);
                setActive(ALL);
              }}
              className={cn(
                "rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                kind === k
                  ? "bg-accent text-white"
                  : "border border-border text-muted hover:text-fg"
              )}
            >
              {kindLabel[k]}
            </button>
          ))}

          <div className="relative ml-auto">
            <Search
              size={16}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
            />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={pick(ui.projects.search, locale)}
              className="w-56 rounded-lg border border-border bg-bg-soft py-2 pl-9 pr-3 text-sm text-fg outline-none focus:border-accent"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {options.map((opt) => (
            <button
              key={opt}
              onClick={() => setActive(opt)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                active === opt
                  ? "border-accent bg-accent/15 text-accent-glow"
                  : "border-border text-muted hover:border-accent/50 hover:text-fg"
              )}
            >
              {opt === ALL ? pick(ui.projects.all, locale) : opt}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-6 text-sm text-muted">
        {filtered.length}{" "}
        {filtered.length !== 1
          ? pick(ui.projects.countMany, locale)
          : pick(ui.projects.countOne, locale)}
      </p>

      <motion.div layout className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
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

      {filtered.length === 0 && (
        <div className="card mt-6 p-12 text-center text-muted">
          {pick(ui.projects.noMatch, locale)}
        </div>
      )}
    </div>
  );
}
