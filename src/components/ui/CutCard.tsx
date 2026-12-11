import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CutCardProps {
  children: ReactNode;
  /** Classes du cadre (taille, couleur de bordure via `bg-*`). */
  className?: string;
  /** Classes de l'intérieur de la carte (padding, mise en page). */
  innerClassName?: string;
}

/**
 * V2 : carte à coins coupés. La bordure est le fond du cadre extérieur (1 px),
 * pour qu'elle suive aussi les diagonales, ce qu'un `border` classique ne fait pas.
 */
export function CutCard({ children, className, innerClassName }: CutCardProps) {
  return (
    <div className={cn("cut-card bg-border p-px transition-colors duration-300", className)}>
      <div className={cn("cut-card h-full bg-bg-card", innerClassName)}>{children}</div>
    </div>
  );
}
