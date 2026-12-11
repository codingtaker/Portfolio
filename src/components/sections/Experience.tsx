"use client";

import { useEffect, useRef } from "react";
import { Briefcase, GraduationCap } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { experience, education, type TimelineItem } from "@/data/experience";
import { CutCard } from "@/components/ui/CutCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { useApp } from "@/context/AppContext";
import { ui } from "@/i18n/ui";
import { pick } from "@/i18n/config";

/** V2 : parcours en timeline, dates à gauche, rail qui se remplit au défilement. */
export function Experience() {
  const { locale } = useApp();

  return (
    <section id="experience" className="container-page scroll-mt-16 py-24">
      <SectionHeading
        eyebrow={pick(ui.experience.eyebrow, locale)}
        title={pick(ui.experience.title, locale)}
        subtitle={pick(ui.experience.subtitle, locale)}
      />

      <Timeline
        icon={Briefcase}
        title={pick(ui.experience.experienceCol, locale)}
        items={experience}
      />
      <Timeline
        icon={GraduationCap}
        title={pick(ui.experience.educationCol, locale)}
        items={education}
      />
    </section>
  );
}

function Timeline({
  icon: Icon,
  title,
  items,
}: {
  icon: LucideIcon;
  title: string;
  items: TimelineItem[];
}) {
  const { locale } = useApp();
  const listRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);

  // Le rail suit la lecture : 60 % de la hauteur de l'écran sert de repère.
  useEffect(() => {
    const list = listRef.current;
    const rail = railRef.current;
    if (!list || !rail) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const draw = () => {
      raf = 0;
      const { top, height } = list.getBoundingClientRect();
      const progress = (window.innerHeight * 0.6 - top) / height;
      rail.style.transform = `scaleY(${Math.min(Math.max(progress, 0), 1)})`;
    };
    const onScroll = () => {
      raf ||= requestAnimationFrame(draw);
    };
    // N'écoute le défilement que lorsque la liste est à l'écran.
    const io = new IntersectionObserver(([entry]) => {
      onScroll();
      if (entry.isIntersecting) window.addEventListener("scroll", onScroll, { passive: true });
      else window.removeEventListener("scroll", onScroll);
    });
    io.observe(list);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="mt-14">
      <h3 className="flex items-center gap-3 text-lg font-semibold">
        <span className="grid h-10 w-10 place-items-center rounded-full border border-ember/60 text-ember">
          <Icon size={18} />
        </span>
        {title}
      </h3>

      {/* Le rail passe au centre de l'icône sur mobile, après les dates sur grand écran. */}
      <div ref={listRef} className="relative mt-6 pb-2 [--rail:19px] md:[--rail:200px]">
        <div aria-hidden="true" className="absolute inset-y-0 left-[--rail] w-0.5 bg-border">
          <div
            ref={railRef}
            className="h-full origin-top bg-gradient-to-b from-ember to-ember-soft"
          />
        </div>

        <ol className="space-y-6">
          {items.map((item) => (
            <li key={item.title.en} className="relative pl-12 md:pl-[240px]">
              <span
                aria-hidden="true"
                className="absolute left-[calc(var(--rail)-6px)] top-[3px] h-3.5 w-3.5 rotate-45 border-2 border-ember bg-bg md:top-6"
              />
              {/* relative : les dates se placent par rapport à ce bloc, animé ou non. */}
              <SectionReveal className="relative">
                <p className="mb-2 font-mono text-sm text-ember md:absolute md:left-[-240px] md:top-5 md:mb-0 md:w-[176px] md:text-right">
                  {pick(item.period, locale)}
                </p>
                <CutCard className="hover:bg-ember/70" innerClassName="p-5 sm:p-6">
                  <h4 className="text-lg font-semibold">{pick(item.title, locale)}</h4>
                  <p className="mt-0.5 text-sm font-medium text-muted">{item.organization}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {pick(item.description, locale)}
                  </p>
                  {item.tags && (
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {pick(item.tags, locale).map((tag) => (
                        <li key={tag} className="chip">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  )}
                </CutCard>
              </SectionReveal>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
