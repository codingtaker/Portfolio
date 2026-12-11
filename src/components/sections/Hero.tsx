"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion, type MotionProps } from "framer-motion";
import { ArrowRight, Mail, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import type { Project } from "@/features/projects/types";
import { OrbitRing } from "@/components/ui/OrbitRing";
import { useApp } from "@/context/AppContext";
import { ui } from "@/i18n/ui";
import { pick } from "@/i18n/config";

const EASE: [number, number, number, number] = [0.21, 0.47, 0.32, 0.98];

/** V2 — Hero « Orbit » : texte à gauche, avatar + anneau de projets à droite. */
export function Hero({ projects }: { projects: Project[] }) {
  const { locale } = useApp();
  const reduce = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const roles = pick(profile.hero.rotatingRoles, locale);

  const firstName = profile.firstName;
  const lastName = profile.hero.headline.replace(firstName, "").trim();

  useEffect(() => {
    const id = setInterval(() => setRoleIndex((i) => (i + 1) % roles.length), 2600);
    return () => clearInterval(id);
  }, [roles.length]);

  const rise = (delay: number): MotionProps =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24, filter: "blur(8px)" },
          animate: { opacity: 1, y: 0, filter: "blur(0px)" },
          transition: { duration: 0.7, delay, ease: EASE },
        };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pb-16 pt-28"
    >
      {/* Texte vertical décoratif (katakana de « Benicio ») */}
      <span
        aria-hidden="true"
        className="vertical-text pointer-events-none absolute right-4 top-1/2 hidden -translate-y-1/2 font-display text-2xl text-fg/15 xl:block"
      >
        ベニシオ
      </span>

      <div className="container-page grid items-center gap-12 lg:grid-cols-[1fr_1.05fr]">
        {/* ---- Texte ---- */}
        <div>
          <motion.div {...rise(0)} className="flex flex-wrap items-center gap-3">
            <span className="eyebrow">01 — {pick(ui.hero.portfolio, locale)}</span>
            {profile.available && (
              <span className="chip">{pick(ui.hero.available, locale)}</span>
            )}
          </motion.div>

          <motion.p {...rise(0.05)} className="mt-6 text-lg text-muted sm:text-xl">
            {pick(profile.hero.greeting, locale)}
          </motion.p>

          <motion.h1
            {...rise(0.1)}
            className="title-display mt-1 text-[clamp(3.4rem,9vw,7rem)]"
          >
            <span className="gradient-text block">{firstName}</span>
            <span className="ember-text block">{lastName}</span>
          </motion.h1>

          <div className="mt-4 h-7 font-mono text-base text-accent-glow sm:text-lg">
            <motion.span
              key={`${locale}-${roleIndex}`}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {"// "}
              {roles[roleIndex]}
            </motion.span>
          </div>

          <motion.p
            {...rise(0.2)}
            className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {pick(profile.hero.intro, locale)}
          </motion.p>

          <motion.div {...rise(0.3)} className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/#projects" className="btn-primary">
              {pick(ui.common.viewProjects, locale)} <ArrowRight size={18} />
            </Link>
            <Link href="/#contact" className="btn-ghost">
              {pick(ui.hero.contactMe, locale)}
            </Link>
            <a
              href={`mailto:${profile.email}`}
              aria-label={pick(ui.hero.emailMe, locale)}
              className="grid h-11 w-11 place-items-center rounded-full border border-border text-muted transition-colors hover:border-ember hover:text-ember"
            >
              <Mail size={18} />
            </a>
          </motion.div>

          <motion.p
            {...rise(0.4)}
            className="mt-6 flex items-center gap-2 text-sm text-muted"
          >
            <MapPin size={16} className="text-ember" /> {profile.location}
          </motion.p>
        </div>

        {/* ---- Orbit ---- */}
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
        >
          <OrbitRing projects={projects} avatar={profile.avatar} alt={profile.name} />
        </motion.div>
      </div>
    </section>
  );
}
