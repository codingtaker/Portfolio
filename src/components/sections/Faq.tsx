"use client";

import { Plus } from "lucide-react";
import { faq } from "@/data/faq";
import { CutCard } from "@/components/ui/CutCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { useApp } from "@/context/AppContext";
import { ui } from "@/i18n/ui";
import { pick } from "@/i18n/config";

/** V2 : FAQ recruteur. `<details>` natif : clavier et lecteurs d'écran sans JS. */
export function Faq() {
  const { locale } = useApp();

  return (
    <section id="faq" className="scroll-mt-16 bg-bg-soft/40 py-24">
      <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <SectionHeading
          eyebrow={pick(ui.faq.eyebrow, locale)}
          title={pick(ui.faq.title, locale)}
          subtitle={pick(ui.faq.subtitle, locale)}
        />

        <div className="space-y-3">
          {faq.map((item, i) => (
            <SectionReveal key={item.question.en} delay={i * 0.05}>
              <CutCard className="hover:bg-ember/70 has-[[open]]:bg-ember/70">
                <details className="group" open={i === 0}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-semibold outline-none transition-colors hover:text-ember focus-visible:text-ember focus-visible:underline sm:px-6 [&::-webkit-details-marker]:hidden">
                    {pick(item.question, locale)}
                    <Plus
                      size={20}
                      aria-hidden="true"
                      className="shrink-0 text-ember transition-transform duration-300 group-open:rotate-45"
                    />
                  </summary>
                  <p className="px-5 pb-5 leading-relaxed text-muted sm:px-6">
                    {pick(item.answer, locale)}
                  </p>
                </details>
              </CutCard>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
