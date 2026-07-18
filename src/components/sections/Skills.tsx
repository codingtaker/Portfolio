"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Layout, Server, Smartphone, PenTool, BrainCircuit } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { skillGroups } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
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

export function Skills() {
  const { locale } = useApp();
  const reduce = useReducedMotion();

  return (
    <section id="skills" className="scroll-mt-24 bg-bg-soft/40 py-24">
      <div className="container-page">
        <SectionHeading
          eyebrow={pick(ui.skills.eyebrow, locale)}
          title={pick(ui.skills.title, locale)}
          subtitle={pick(ui.skills.subtitle, locale)}
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {skillGroups.map((group, gi) => {
            const Icon = icons[group.icon] ?? Layout;
            const skills = pick(group.skills, locale);
            return (
              <motion.div
                key={pick(group.category, "en")}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: gi * 0.06 }}
                className="card group p-6 transition-colors hover:border-accent/50"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex rounded-xl border border-border bg-bg-soft p-2.5 text-accent-glow transition-colors group-hover:border-accent">
                    <Icon size={20} />
                  </span>
                  <h3 className="font-semibold">{pick(group.category, locale)}</h3>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-border bg-bg px-3 py-1.5 text-sm font-medium text-fg/90 transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent-glow"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
