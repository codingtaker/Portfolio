"use client";

import { profile } from "@/data/profile";
import { techStack } from "@/data/skills";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { useApp } from "@/context/AppContext";
import { cn } from "@/lib/utils";
import { ui } from "@/i18n/ui";
import { pick } from "@/i18n/config";

/** V2 : bande sous le hero, chiffres clés et défilement des technos. */
export function StatsMarquee() {
  const { locale } = useApp();

  return (
    <section
      aria-label={pick(ui.stats.label, locale)}
      className="border-y border-border bg-bg-soft/40 py-10"
    >
      <div className="container-page">
        <SectionReveal>
          <dl className="grid grid-cols-3 divide-x divide-border">
            {profile.stats.map((stat) => (
              <div key={stat.label.en} className="flex flex-col-reverse justify-end px-2 text-center">
                <dt className="mt-2 text-xs text-muted sm:text-sm">{pick(stat.label, locale)}</dt>
                <dd className="title-display ember-text text-5xl !leading-[1.1] sm:text-7xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </SectionReveal>

        {/* Deux listes identiques bout à bout : la boucle est invisible à -50 %. */}
        <div className="mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)] motion-reduce:[mask-image:none]">
          <div className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:animate-none">
            {[false, true].map((isCopy) => (
              <ul
                key={String(isCopy)}
                aria-hidden={isCopy}
                className={cn(
                  "flex shrink-0 items-center motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center",
                  isCopy && "motion-reduce:hidden"
                )}
              >
                {techStack.map((tech) => (
                  <li
                    key={tech}
                    className="title-display flex items-center whitespace-nowrap text-2xl !leading-[1.3] text-fg/70"
                  >
                    {tech}
                    <span aria-hidden="true" className="mx-6 h-2 w-2 rotate-45 bg-ember" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
