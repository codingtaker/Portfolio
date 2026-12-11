"use client";

import { Layout, Server, Smartphone, PenTool, BrainCircuit } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { skillGroups } from "@/data/skills";
import { CutCard } from "@/components/ui/CutCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { useApp } from "@/context/AppContext";
import { ui } from "@/i18n/ui";
import { pick } from "@/i18n/config";

const icons: Record<string, LucideIcon> = {
  brain: BrainCircuit,
  layout: Layout,
  server: Server,
  smartphone: Smartphone,
  "pen-tool": PenTool,
};

/** V2 : compétences en panneaux verticaux numérotés, façon planche de manga. */
export function SkillPanels() {
  const { locale } = useApp();

  return (
    <section id="skills" className="scroll-mt-16 bg-bg-soft/40 py-24">
      <div className="container-page">
        <SectionHeading
          eyebrow={pick(ui.skills.eyebrow, locale)}
          title={pick(ui.skills.title, locale)}
          subtitle={pick(ui.skills.subtitle, locale)}
        />

        <ol className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {skillGroups.map((group, i) => {
            const Icon = icons[group.icon] ?? Layout;
            return (
              <li key={group.category.en} className="sm:last:col-span-2 lg:last:col-span-1">
                <SectionReveal delay={i * 0.07} className="group h-full">
                  <CutCard
                    className="h-full group-hover:bg-ember/70"
                    innerClassName="relative flex flex-col overflow-hidden p-5"
                  >
                    <div className="halftone absolute inset-x-0 top-0 h-32 [mask-image:linear-gradient(#000,transparent)]" />
                    <div className="relative flex items-start justify-between">
                      <span
                        aria-hidden="true"
                        className="title-display text-6xl text-fg/15 transition-colors duration-300 group-hover:text-ember lg:text-7xl"
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <Icon size={24} className="mt-1 text-ember" />
                    </div>

                    <h3 className="title-display relative mt-5 text-2xl !leading-[1.2] lg:mt-14">
                      {pick(group.category, locale)}
                    </h3>
                    <ul className="relative mt-3 divide-y divide-border border-t border-border text-sm text-muted">
                      {pick(group.skills, locale).map((skill) => (
                        <li key={skill} className="py-2">
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </CutCard>
                </SectionReveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
