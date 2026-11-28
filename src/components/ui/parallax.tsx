"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

type ParallaxProps = {
  children: ReactNode;
  /**
   * Travel distance as a percentage of the element height.
   * Keep it subtle (-10% … -25%) to avoid motion sickness.
   */
  distance?: number;
  direction?: "up" | "down";
  className?: string;
};

/**
 * Scroll-linked parallax layer. Only `transform` is animated, so it stays on
 * the compositor. Fully disabled when the visitor prefers reduced motion.
 */
export function Parallax({
  children,
  distance = 12,
  direction = "up",
  className,
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    direction === "up" ? ["0%", `-${distance}%`] : [`${distance}%`, "0%"],
  );

  if (reduceMotion) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div ref={ref} className={className} style={{ y }}>
      {children}
    </motion.div>
  );
}
