"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Download, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { techStack } from "@/data/skills";
import { useApp } from "@/context/AppContext";
import { ui } from "@/i18n/ui";
import { pick } from "@/i18n/config";

const Hero3D = dynamic(() => import("./Hero3D"), { ssr: false });

export function Hero() {
  const { locale } = useApp();
  const reduce = useReducedMotion();
  const [isLarge, setIsLarge] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const roles = pick(profile.hero.rotatingRoles, locale);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsLarge(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const id = setInterval(() => setRoleIndex((i) => (i + 1) % roles.length), 2400);
    return () => clearInterval(id);
  }, [roles.length]);

  const show3D = useMemo(() => isLarge && !reduce, [isLarge, reduce]);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24"
    >
      <div className="container-page grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.span
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="chip"
          >
            {profile.available
              ? pick(ui.hero.available, locale)
              : pick(ui.hero.portfolio, locale)}
          </motion.span>

          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl"
          >
            {pick(profile.hero.greeting, locale)}{" "}
            <span className="gradient-text">{profile.hero.headline}</span>
          </motion.h1>

          <div className="mt-3 h-8 text-xl font-semibold text-accent-glow sm:text-2xl">
            <motion.span
              key={`${locale}-${roleIndex}`}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-mono"
            >
              {roles[roleIndex]}
            </motion.span>
          </div>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-5 max-w-xl text-lg text-muted"
          >
            {pick(profile.hero.intro, locale)}
          </motion.p>

          <p className="mt-4 flex items-center gap-2 text-sm text-muted">
            <MapPin size={16} /> {profile.location}
          </p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Link href="/projects" className="btn-primary">
              {pick(ui.common.viewProjects, locale)} <ArrowRight size={18} />
            </Link>
            <a
              href={pick(profile.resume, locale)}
              download={pick(profile.resumeFileName, locale)}
              className="btn-ghost"
            >
              <Download size={18} /> {pick(ui.common.downloadCv, locale)}
            </a>
          </motion.div>

          <div className="mt-10 flex flex-wrap gap-2">
            {techStack.slice(0, 8).map((tech) => (
              <span key={tech} className="chip font-mono">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-sm lg:max-w-md">
          <div className="absolute inset-0 rounded-full bg-accent/20 blur-3xl" />

          {/* Decorative 3D ring behind the photo (large screens, motion allowed). */}
          {show3D && (
            <div className="pointer-events-none absolute inset-0 z-0">
              <Hero3D />
            </div>
          )}

          {/* Profile photo — always visible, centered on top of the 3D ring. */}
          <div className="relative z-10 flex h-full w-full items-center justify-center">
            <div className="relative h-56 w-56 overflow-hidden rounded-full border-2 border-accent/40 shadow-glow sm:h-64 sm:w-64 lg:h-72 lg:w-72">
              <Image
                src={profile.avatar}
                alt={profile.name}
                fill
                sizes="288px"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
