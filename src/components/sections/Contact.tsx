"use client";

import { ArrowUpRight, FileDown, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { socialLinks } from "@/data/social";
import { CutCard } from "@/components/ui/CutCard";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { SocialIcon } from "@/components/ui/SocialIcons";
import { useApp } from "@/context/AppContext";
import { ui } from "@/i18n/ui";
import { pick } from "@/i18n/config";

/** V2 : appel à l'action et canaux de contact directs. */
export function Contact() {
  const { locale } = useApp();
  const channels = socialLinks.filter((link) => link.handle);

  return (
    <section id="contact" className="container-page scroll-mt-16 py-24">
      <SectionReveal>
        <CutCard className="bg-ember/60" innerClassName="relative overflow-hidden">
          <div className="speed-lines pointer-events-none absolute -inset-1/2" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-ember/15 via-transparent to-accent/15" />

          <div className="relative grid items-center gap-10 p-6 sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:p-14">
            <div>
              <span className="eyebrow">{pick(ui.contact.eyebrow, locale)}</span>
              <h2 className="title-display mt-3 text-4xl !leading-[1.28] sm:text-6xl">
                {pick(ui.contact.title, locale)}
              </h2>
              <p className="mt-4 max-w-xl text-muted">{pick(ui.contact.text, locale)}</p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a href={`mailto:${profile.email}`} className="btn-primary">
                  <Mail size={18} /> {pick(ui.hero.emailMe, locale)}
                </a>
                <a
                  href={pick(profile.resume, locale)}
                  download={pick(profile.resumeFileName, locale)}
                  className="btn-ghost"
                >
                  <FileDown size={18} /> {pick(ui.common.downloadCv, locale)}
                </a>
              </div>
            </div>

            <ul className="divide-y divide-border border-y border-border">
              {channels.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 py-4 transition-colors hover:text-ember"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-border text-muted transition-colors group-hover:border-ember group-hover:text-ember">
                      <SocialIcon name={link.icon} className="h-5 w-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs text-muted">{link.name}</span>
                      <span className="block truncate font-medium">{link.handle}</span>
                    </span>
                    <ArrowUpRight
                      size={18}
                      aria-hidden="true"
                      className="shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ember"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </CutCard>
      </SectionReveal>
    </section>
  );
}
