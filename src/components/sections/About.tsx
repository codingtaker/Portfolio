"use client";

import { Code, Sparkles, Server, Palette, Cpu } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { useApp } from "@/context/AppContext";
import { ui } from "@/i18n/ui";
import { pick } from "@/i18n/config";

const icons: Record<string, LucideIcon> = {
  code: Code,
  sparkles: Sparkles,
  server: Server,
  palette: Palette,
  cpu: Cpu,
};

export function About() {
  const { locale } = useApp();

  return (
    <section id="about" className="container-page scroll-mt-24 py-24">
      <SectionHeading
        eyebrow={pick(ui.about.eyebrow, locale)}
        title={pick(profile.about.title, locale)}
      />

      <div className="mt-10 grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
        <SectionReveal className="space-y-4 text-lg leading-relaxed text-muted">
          {pick(profile.about.paragraphs, locale).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </SectionReveal>

        <SectionReveal delay={0.1} className="grid grid-cols-3 gap-4">
          {profile.about.stats.map((stat) => (
            <div key={pick(stat.label, "en")} className="card p-4 text-center">
              <div className="gradient-text text-2xl font-bold sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs text-muted">{pick(stat.label, locale)}</div>
            </div>
          ))}
        </SectionReveal>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {profile.services.map((service, i) => {
          const Icon = icons[service.icon] ?? Code;
          return (
            <SectionReveal key={pick(service.title, "en")} delay={i * 0.08}>
              <div className="card group h-full p-6 transition-colors hover:border-accent/60">
                <div className="inline-flex rounded-xl border border-border bg-bg-soft p-3 text-accent-glow transition-colors group-hover:border-accent">
                  <Icon size={22} />
                </div>
                <h3 className="mt-4 font-semibold">{pick(service.title, locale)}</h3>
                <p className="mt-2 text-sm text-muted">
                  {pick(service.description, locale)}
                </p>
              </div>
            </SectionReveal>
          );
        })}
      </div>
    </section>
  );
}
