"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type CountUpProps = {
  to: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  /** Decimal places — 2 renders `99.99%`, 0 renders `12M+`. */
  decimals?: number;
  className?: string;
};

/** Single formatting function so the animated and final values never differ. */
function format(value: number, decimals = 0): string {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/**
 * Counts up to a value the first time it scrolls into view.
 *
 * The animating element is `aria-hidden` and the final value is exposed once
 * to assistive technology — otherwise a screen reader reads out every frame of
 * the count (`1`, `12`, `183`…).
 */
export function CountUp({
  to,
  duration = 1.8,
  prefix = "",
  suffix = "",
  decimals = 0,
  className,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  // Timed fallback so the count can't stick at 0 if the observer misses.
  const [forceStart, setForceStart] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setForceStart(true), 1800);
    return () => clearTimeout(t);
  }, []);

  const isInView = inView || forceStart;
  const reduceMotion = useReducedMotion();
  const finalValue = `${prefix}${format(to, decimals)}${suffix}`;

  useEffect(() => {
    if (!isInView || !ref.current) return;

    // Reduced motion — and no-JS — get the final value immediately.
    if (reduceMotion) {
      ref.current.textContent = finalValue;
      return;
    }

    const controls = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (value) => {
        if (ref.current) {
          ref.current.textContent = `${prefix}${format(value, decimals)}${suffix}`;
        }
      },
    });

    return () => controls.stop();
  }, [isInView, to, duration, prefix, suffix, decimals, reduceMotion, finalValue]);

  return (
    <>
      <span ref={ref} className={className} aria-hidden>
        {prefix}
        {format(0, decimals)}
        {suffix}
      </span>
      <span className="sr-only">{finalValue}</span>
    </>
  );
}
