"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Mail, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import type { Project } from "@/features/projects/types";
import { OrbitRing } from "@/components/ui/OrbitRing";
import { useApp } from "@/context/AppContext";
import { ui } from "@/i18n/ui";
import { pick } from "@/i18n/config";

/** Décalage d'une entrée en cascade. Le texte reste lisible avant le JavaScript. */
const after = (seconds: number) => ({ animationDelay: `${seconds}s` });

/** V2 — Hero « Orbit » : texte à gauche, avatar + anneau de projets à droite. */
export function Hero({ projects }: { projects: Project[] }) {
  const { locale } = useApp();
  const [roleIndex, setRoleIndex] = useState(0);
  const roles = pick(profile.hero.rotatingRoles, locale);

  const firstName = profile.firstName;
  const lastName = profile.hero.headline.replace(firstName, "").trim();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setRoleIndex((i) => (i + 1) % roles.length), 2600);
    return () => clearInterval(id);
  }, [roles.length]);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pb-16 pt-28"
    >
      <div className="container-page grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1.05fr]">
        {/* ---- Texte ---- */}
        <div>
          <p className="animate-rise text-lg text-muted sm:text-xl">
            {pick(profile.hero.greeting, locale)}
          </p>

          <h1
            style={after(0.05)}
            className="title-display animate-rise mt-1 text-[clamp(3.4rem,9vw,7rem)]"
          >
            <span className="gradient-text block">{firstName}</span>
            <span className="ember-text block">{lastName}</span>
          </h1>

          <div className="mt-4 h-7 font-mono text-base text-accent-glow sm:text-lg">
            <span key={`${locale}-${roleIndex}`} className="inline-block animate-fade-in">
              {"// "}
              {roles[roleIndex]}
            </span>
          </div>

          <p
            style={after(0.1)}
            className="animate-rise mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {pick(profile.hero.intro, locale)}
          </p>

          {/* Boutons resserrés sur mobile pour tenir sur une ligne (évite un saut au chargement). */}
          <div
            style={after(0.15)}
            className="animate-rise mt-8 flex flex-wrap items-center gap-2 sm:gap-3"
          >
            <Link href="/#projects" className="btn-primary max-sm:px-4 max-[374px]:px-3 max-[374px]:text-[13px]">
              {pick(ui.common.viewProjects, locale)} <ArrowRight size={18} className="max-[400px]:hidden" />
            </Link>
            <Link href="/#contact" className="btn-ghost max-sm:px-4 max-[374px]:px-3 max-[374px]:text-[13px]">
              {pick(ui.hero.contactMe, locale)}
            </Link>
            <a
              href={`mailto:${profile.email}`}
              aria-label={pick(ui.hero.emailMe, locale)}
              className="grid h-11 w-11 place-items-center rounded-full border border-border text-muted transition-colors hover:border-ember hover:text-ember"
            >
              <Mail size={18} />
            </a>
          </div>

          <p
            style={after(0.2)}
            className="animate-rise mt-6 flex items-center gap-2 text-sm text-muted"
          >
            <MapPin size={16} className="text-ember" /> {profile.location}
          </p>
        </div>

        {/* ---- Orbit ---- */}
        <div className="min-w-0">
          <OrbitRing projects={projects} avatar={profile.avatar} alt={profile.name} />
        </div>
      </div>
    </section>
  );
}
