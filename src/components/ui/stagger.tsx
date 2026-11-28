"use client";

import { motion, useInView, useReducedMotion, type Variants } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.21, 0.47, 0.32, 0.98] },
  },
};

type StaggerProps = {
  children: ReactNode;
  className?: string;
  /** How much of the element must be visible before the sequence starts. */
  amount?: number;
  /** Seconds between each child. */
  gap?: number;
};

/**
 * Parent wrapper that staggers its `StaggerItem` children into view.
 *
 * Same visibility safety net as `Reveal`: the sequence is forced visible
 * after 1.8s if IntersectionObserver never fires, so grid sections can
 * never stay blank. The default trigger threshold is deliberately low
 * (0.05) — tall grids taller than the viewport can otherwise never
 * reach a 20% visibility ratio.
 */
export function Stagger({ children, className, amount = 0.05, gap = 0.08 }: StaggerProps) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount });
  const [forceVisible, setForceVisible] = useState(false);
  /** As in `Reveal`: anything on screen at mount starts immediately. */
  const [visibleAtMount, setVisibleAtMount] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      setVisibleAtMount(true);
    }
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setForceVisible(true), 1800);
    return () => clearTimeout(t);
  }, []);

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const visible = inView || visibleAtMount || forceVisible;

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: gap, delayChildren: 0.05 },
        },
      }}
      initial="hidden"
      animate={visible ? "visible" : "hidden"}
    >
      {children}
    </motion.div>
  );
}

/** Child of `Stagger` — animates in sequence with its siblings. */
export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div className={className} variants={staggerItem}>
      {children}
    </motion.div>
  );
}
