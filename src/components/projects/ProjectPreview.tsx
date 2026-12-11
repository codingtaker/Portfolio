"use client";

import { useState } from "react";
import Image from "next/image";
import type { Project } from "@/features/projects/types";
import { cn } from "@/lib/utils";

interface ProjectPreviewProps {
  project: Project;
  /** Attribut `sizes` de next/image, selon la largeur de la carte. */
  sizes: string;
  priority?: boolean;
  className?: string;
}

/**
 * Aperçu 2:1 d'un projet : capture fournie ou image Open Graph de GitHub.
 * Sans image (projet hors GitHub) ou si elle ne charge pas, une couverture
 * graphique prend le relais.
 */
export function ProjectPreview({ project, sizes, priority, className }: ProjectPreviewProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={cn("relative aspect-[2/1] overflow-hidden bg-bg-soft", className)}>
      {project.previewUrl && !failed ? (
        <Image
          src={project.previewUrl}
          alt=""
          fill
          sizes={sizes}
          priority={priority}
          onError={() => setFailed(true)}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03] dark:brightness-90"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 grid place-items-center bg-gradient-to-br from-ember/25 via-accent/20 to-cyan/15"
        >
          <div className="speed-lines absolute inset-[-50%]" />
          <div className="halftone absolute inset-0" />
          <span className="title-display relative px-6 text-center text-3xl text-fg/90">
            {project.title.split(" : ")[0]}
          </span>
        </div>
      )}
    </div>
  );
}
