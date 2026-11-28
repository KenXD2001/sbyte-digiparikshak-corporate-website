"use client";

import {
  motion,
  useInView,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";

type TextRevealProps = {
  text: string;
  className?: string;
  /** Delay before the first word animates. */
  delay?: number;
  /** Seconds between words. */
  gap?: number;
};

const wordVariants: Variants = {
  hidden: { y: "115%" },
  show: { y: "0%" },
};

/**
 * Word-by-word masked reveal — each word slides up from behind a clipping
 * mask, a signature motion.dev / Awwwards treatment for hero headlines.
 *
 * The whole phrase is observed as one unit with `useInView` and the words are
 * driven with an explicit `animate` variant state. Using `whileInView` on each
 * tiny inline span proved unreliable (spans can stay stuck behind the mask),
 * so the container owns the trigger instead — one IntersectionObserver, stable
 * animation state.
 */
export function TextReveal({
  text,
  className,
  delay = 0,
  gap = 0.055,
}: TextRevealProps) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  // Low threshold + timed fallback: masked words sit at y:115% (invisible)
  // until the observer fires, so they must never depend on it alone.
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const [forceVisible, setForceVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setForceVisible(true), 1500);
    return () => clearTimeout(t);
  }, []);

  const words = text.split(" ");

  // Screen readers get the full phrase once; the animated words are hidden.
  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="contents">
        {words.map((word, index) => (
          <span
            key={`${word}-${index}`}
            className="inline-block overflow-hidden align-bottom"
          >
            <motion.span
              // NOTE: no `will-change: transform` here, and no `transform`
              // utility that persists after the animation. A word promoted to
              // its own composited layer cannot be painted by an ancestor's
              // `background-clip: text` — which silently renders gradient
              // headline text fully transparent (invisible) in every browser.
              // The transform from `variants` is enough to composite it.
              className="inline-block"
              variants={wordVariants}
              initial="hidden"
              animate={reduceMotion || inView || forceVisible ? "show" : "hidden"}
              transition={{
                duration: 0.8,
                delay: delay + index * gap,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {word}
              {index < words.length - 1 ? "\u00A0" : ""}
            </motion.span>
          </span>
        ))}
      </span>
    </span>
  );
}
