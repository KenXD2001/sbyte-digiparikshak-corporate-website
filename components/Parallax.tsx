"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";

/**
 * Scroll-linked parallax drift as the element crosses the viewport.
 * Spring-smoothed so motion feels soft rather than mechanically tied to scroll.
 * `amount` is the half-range in px (negative reverses direction).
 * Inert for prefers-reduced-motion users.
 */
export default function Parallax({
  children,
  amount = 20,
  className,
}: {
  children: ReactNode;
  amount?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  // Smaller range on narrow screens — the same displacement reads stronger
  // with fast flick scrolling and a collapsing mobile viewport.
  const [smallScreen, setSmallScreen] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const onChange = () => setSmallScreen(mq.matches);
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  const effective = smallScreen ? amount * 0.5 : amount;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const raw = useTransform(scrollYProgress, [0, 1], [-effective, effective]);
  const y = useSpring(raw, { stiffness: 100, damping: 30, restDelta: 0.001 });

  if (reduce) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }
  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}
