"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Project } from "@/features/projects/types";

/**
 * V2 — Hero « Orbit » : l'avatar au centre, un anneau de cartes projets qui
 * tourne autour en pseudo-3D (profondeur simulée par l'échelle, l'opacité et
 * l'ordre d'empilement). Les cartes restent toujours face à l'écran.
 *
 * Performance : une seule boucle requestAnimationFrame qui ne modifie que
 * `transform` / `opacity` (accélérés GPU). Pause au survol, hors écran,
 * onglet masqué, et désactivée pour prefers-reduced-motion.
 */

interface OrbitRingProps {
  projects: Project[];
  avatar: string;
  alt: string;
  /** Secondes pour un tour complet. */
  seconds?: number;
  /** Petites pastilles technos posées sur les orbites décoratives. */
  techs?: string[];
}

const MAX_CARDS = 8;
const DEFAULT_RADIUS = 250;
const AVATAR_Z = 50;

/** Position d'une carte pour un angle donné (partagée SSR + animation). */
function place(t: number, radius: number) {
  const x = Math.sin(t) * radius;
  const z = Math.cos(t); // -1 (arrière) → 1 (avant)
  const depth = (z + 1) / 2; // 0 → 1
  const y = 40 + z * radius * 0.3; // l'avant passe plus bas, l'arrière derrière la tête
  const scale = 0.62 + depth * 0.48;
  return {
    transform: `translate(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px)) scale(${scale.toFixed(3)})`,
    opacity: (0.3 + depth * 0.7).toFixed(3),
    zIndex: Math.round(depth * 100),
  };
}

export function OrbitRing({
  projects,
  avatar,
  alt,
  seconds = 38,
  techs = ["Next.js", "Python", "Flutter", "IA · LLM"],
}: OrbitRingProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const pausedRef = useRef(false);
  const items = projects.slice(0, MAX_CARDS);
  const count = items.length;

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || count === 0) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const step = (Math.PI * 2) / count;
    const speed = (Math.PI * 2) / seconds; // rad / s

    let radius = DEFAULT_RADIUS;
    let angle = 0;
    let visible = true;
    let dirty = true;
    let last = performance.now();
    let raf = 0;

    const render = () => {
      for (let i = 0; i < count; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;
        const p = place(angle + i * step, radius);
        el.style.transform = p.transform;
        el.style.opacity = p.opacity;
        el.style.zIndex = String(p.zIndex);
      }
      dirty = false;
    };

    const measure = () => {
      radius = Math.min(stage.clientWidth * 0.46, 290);
      dirty = true;
      if (reduce) render();
    };
    measure();

    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(stage);

    if (reduce) {
      render();
      return () => {
        ro.disconnect();
        io.disconnect();
      };
    }

    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (visible && !pausedRef.current) {
        angle += speed * dt;
        dirty = true;
      }
      if (dirty) render();
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [count, seconds]);

  return (
    <div
      ref={stageRef}
      className="relative mx-auto aspect-square w-full max-w-[560px] select-none"
      onMouseEnter={() => (pausedRef.current = true)}
      onMouseLeave={() => (pausedRef.current = false)}
    >
      {/* Lueurs + lignes de vitesse + trame */}
      <div className="absolute inset-[12%] rounded-full bg-ember/20 blur-3xl" />
      <div className="absolute inset-[6%] rounded-full bg-accent/15 blur-3xl" />
      <div className="speed-lines absolute inset-0 rounded-full opacity-70" />
      <div className="halftone absolute inset-[18%] rounded-full opacity-60" />

      {/* Orbites décoratives avec pastilles technos */}
      <div className="absolute inset-[10%] animate-spin-slow rounded-full border border-dashed border-fg/15">
        {techs.map((tech, i) => {
          const a = (i / techs.length) * Math.PI * 2;
          return (
            <span
              key={tech}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{
                left: `${50 + Math.cos(a) * 50}%`,
                top: `${50 + Math.sin(a) * 50}%`,
              }}
            >
              {/* contre-rotation pour garder le texte droit */}
              <span className="block animate-spin-slow border border-fg/10 bg-bg-card/90 whitespace-nowrap rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold text-fg [animation-direction:reverse]">
                {tech}
              </span>
            </span>
          );
        })}
      </div>
      <div className="absolute inset-[24%] rounded-full border border-fg/10" />

      {/* Avatar */}
      <div
        className="absolute left-1/2 top-1/2 aspect-square w-[46%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-ember via-accent to-cyan p-[3px] shadow-ember"
        style={{ zIndex: AVATAR_Z }}
      >
        <div className="relative h-full w-full overflow-hidden rounded-full bg-bg">
          <Image
            src={avatar}
            alt={alt}
            fill
            priority
            sizes="(max-width: 640px) 45vw, 260px"
            className="object-cover"
          />
        </div>
      </div>

      {/* Anneau de cartes projets (décoratif : les mêmes projets sont listés juste en dessous) */}
      <div aria-hidden="true" className="absolute inset-0">
        {items.map((project, i) => {
          const initial = place((i * Math.PI * 2) / count, DEFAULT_RADIUS);
          const href = project.liveUrl ?? project.repoUrl ?? "/projects";
          return (
            <a
              key={project.id}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={-1}
              className="cut-card absolute left-1/2 top-1/2 w-36 border border-fg/10 bg-bg-card/90 px-3 py-2.5 shadow-card transition-colors will-change-transform hover:border-ember sm:w-44"
              style={{
                transform: initial.transform,
                opacity: Number(initial.opacity),
                zIndex: initial.zIndex,
              }}
            >
              <span className="block truncate font-mono text-[10px] font-semibold uppercase tracking-wider text-ember">
                {project.tech[0] ?? project.domain}
              </span>
              <span className="mt-0.5 line-clamp-2 text-xs font-semibold leading-snug text-fg sm:text-sm">
                {project.title}
              </span>
            </a>
          );
        })}
      </div>
    </div>
  );
}
