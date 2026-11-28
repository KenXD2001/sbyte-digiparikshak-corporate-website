"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** Delay in seconds before the reveal starts. */
  delay?: number;
  /** Initial vertical offset in pixels. */
  y?: number;
  duration?: number;
  className?: string;
};

/**
 * Scroll-triggered reveal. Fades + slides content in the first time it enters
 * the viewport. Renders instantly (no animation) when reduced motion is on.
 *
 * Visibility safety net: content is server-rendered at `opacity: 0`, so it
 * must never depend solely on IntersectionObserver firing. If the observer
 * hasn't fired within 1.8s (tall elements, Lenis smooth-scroll quirks,
 * headless/slow JS), the element is forced visible — a missed animation is
 * always better than a permanently blank section.
 */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  duration = 0.6,
  className,
}: RevealProps) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const [forceVisible, setForceVisible] = useState(false);
  /**
   * Anything that is on screen at mount is revealed straight away rather than
   * waiting for the observer. A slow main thread, a layout shift from webfonts
   * or an environment where observer callbacks are delayed would otherwise
   * leave the first screen's content sitting at `opacity: 0`.
   */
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
      initial={{ opacity: 0, y }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {children}
    </motion.div>
  );
}
