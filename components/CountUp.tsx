"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useMotionValue, useReducedMotion } from "motion/react";

/** Split "1,000+" / "20 Lakh+" into count target + literal prefix/suffix. */
function parseCount(value: string) {
  const match = value.match(/[\d,]+/);
  if (!match) return { target: NaN, prefix: "", suffix: "" };
  return {
    target: Number(match[0].replace(/,/g, "")),
    prefix: value.slice(0, match.index),
    suffix: value.slice(match.index + match[0].length),
  };
}

function formatCount(n: number, prefix: string, suffix: string) {
  return `${prefix}${Math.round(n).toLocaleString("en-IN")}${suffix}`;
}

/**
 * Counts up to the numeric part of `value` when scrolled into view (once),
 * alongside the surrounding Reveal/parallax entrance. Server-rendered,
 * no-JS and reduced-motion users see the final string untouched.
 */
export default function CountUp({ value, delay = 0 }: { value: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const { target, prefix, suffix } = parseCount(value);
  const [display, setDisplay] = useState(value);
  const count = useMotionValue(0);

  useEffect(() => {
    if (!inView || reduce || Number.isNaN(target)) return;
    const controls = animate(count, target, {
      duration: 1.4,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(formatCount(v, prefix, suffix)),
      onComplete: () => setDisplay(value),
    });
    return () => controls.stop();
  }, [inView, reduce, target, prefix, suffix, delay, value, count]);

  return <span ref={ref}>{display}</span>;
}
