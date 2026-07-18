"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

interface SectionRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** vertical offset in px for the entering animation */
  y?: number;
}

/**
 * Scroll-reveal wrapper. Fades and slides content in once, when it enters the
 * viewport. Automatically disabled for users who prefer reduced motion.
 */
export function SectionReveal({
  children,
  className,
  delay = 0,
  y = 24,
}: SectionRevealProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {children}
    </motion.div>
  );
}
