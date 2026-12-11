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
      <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-12">
        <SectionHeading
          eyebrow={pick(ui.about.eyebrow, locale)}
          title={pick(profile.about.title, locale)}
        />
        <SectionReveal className="space-y-4 text-lg leading-relaxed text-muted">
          {pick(profile.about.paragraphs, locale).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </SectionReveal>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {profile.services.map((service, i) => {
          const Icon = icons[service.icon] ?? Code;
          return (
            <SectionReveal key={pick(service.title, "en")} delay={i * 0.08}>
              <div className="card group h-full p-6 transition-colors hover:border-ember/60">
                <div className="inline-flex rounded-xl border border-border bg-bg-soft p-3 text-ember transition-colors group-hover:border-ember">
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
