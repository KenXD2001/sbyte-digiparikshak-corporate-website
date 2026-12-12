"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import Parallax from "./Parallax";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Scroll-parallax half-range in px. 0 disables drift for this block. */
  parallax?: number;
  /** Soft blur-in for headings (kept off by default — costly on large surfaces). */
  blur?: boolean;
};

const emptySubscribe = () => () => {};

/**
 * Fade-and-rise reveal on scroll into view, with a subtle scroll-linked
 * parallax drift (via Parallax) so every section/card moves at a slight
 * offset — depth without distraction. Entrance styles apply only after
 * hydration (server snapshot = unmounted), so server-rendered/no-JS content
 * is always visible — motion is enhancement only.
 */
export default function Reveal({ children, className, delay = 0, parallax = 10, blur = false }: RevealProps) {
  const reduce = useReducedMotion();
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const animateIn = mounted && !reduce;
  const hidden = { opacity: 0, y: 16, scale: 0.98, ...(blur ? { filter: "blur(6px)" } : {}) };
  const shown = { opacity: 1, y: 0, scale: 1, ...(blur ? { filter: "blur(0px)" } : {}) };
  return (
    <motion.div
      // Remount once hydration finishes: Motion applies `initial` only on mount,
      // so without this the post-hydration initial styles would never take effect
      // and sections would simply be visible instead of revealing on scroll.
      key={animateIn ? "in" : "out"}
      className={className}
      initial={animateIn ? hidden : false}
      whileInView={animateIn ? shown : undefined}
      // Trigger as the element enters the last ~12% of the viewport, so the
      // animation is already playing when the eye lands on it.
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* h-full keeps equal-height card chains intact through the extra wrapper */}
      <Parallax amount={parallax} className="h-full">
        {children}
      </Parallax>
    </motion.div>
  );
}
