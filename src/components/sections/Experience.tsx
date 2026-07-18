"use client";

import { Briefcase, GraduationCap } from "lucide-react";
import { experience, education, type TimelineItem } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { useApp } from "@/context/AppContext";
import { ui } from "@/i18n/ui";
import { pick, type Locale } from "@/i18n/config";

function Timeline({ items, locale }: { items: TimelineItem[]; locale: Locale }) {
  return (
    <div className="relative space-y-8 border-l border-border pl-8">
      {items.map((item, i) => (
        <SectionReveal key={`${pick(item.title, "en")}-${i}`} delay={i * 0.06}>
          <div className="relative">
            <span className="absolute -left-[41px] top-1 h-4 w-4 rounded-full border-2 border-accent bg-bg" />
            <span className="font-mono text-xs text-accent-glow">
              {pick(item.period, locale)}
            </span>
            <h4 className="mt-1 text-lg font-semibold">{pick(item.title, locale)}</h4>
            <p className="text-sm text-muted">{item.organization}</p>
            <p className="mt-2 text-sm text-muted">{pick(item.description, locale)}</p>
            {item.tags && (
              <div className="mt-3 flex flex-wrap gap-2">
                {pick(item.tags, locale).map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </div>
            )}
          </div>
        </SectionReveal>
      ))}
    </div>
  );
}

export function Experience() {
  const { locale } = useApp();

  return (
    <section id="experience" className="container-page scroll-mt-24 py-24">
      <SectionHeading
        eyebrow={pick(ui.experience.eyebrow, locale)}
        title={pick(ui.experience.title, locale)}
        subtitle={pick(ui.experience.subtitle, locale)}
      />

      <div className="mt-12 grid gap-12 lg:grid-cols-2">
        <div>
          <div className="mb-6 flex items-center gap-2 text-accent-glow">
            <Briefcase size={18} />
            <h3 className="font-semibold">{pick(ui.experience.experienceCol, locale)}</h3>
          </div>
          <Timeline items={experience} locale={locale} />
        </div>
        <div>
          <div className="mb-6 flex items-center gap-2 text-accent-glow">
            <GraduationCap size={18} />
            <h3 className="font-semibold">{pick(ui.experience.educationCol, locale)}</h3>
          </div>
          <Timeline items={education} locale={locale} />
        </div>
      </div>
    </section>
  );
}
