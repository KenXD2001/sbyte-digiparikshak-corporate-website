"use client";

import { useAnimationFrame } from "framer-motion";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";
import { getLenis, setLenis } from "@/lib/smooth-scroll";

/** `useLayoutEffect` on the client, plain effect on the server. */
const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Smooth scrolling powered by Lenis, driven from Motion's own frame loop so
 * every scroll-linked animation (useScroll, parallax) stays perfectly in sync.
 *
 * Automatically disabled when the visitor prefers reduced motion.
 */
export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  /* Hand the page over to the animation primitives.
     Runs in a layout effect so it lands *before* the next paint: the
     "force everything visible" stylesheet injected at parse time (see
     `app/layout.tsx`) is dropped the moment hydration commits, and the
     motion components' own initial states take over from there. Keeping it
     out of a passive effect means the visitor never sees a visible→invisible
     flash, and if JS never gets this far the stylesheet simply stays. */
  useIsomorphicLayoutEffect(() => {
    document.getElementById("pre-hydration-visible")?.remove();
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      autoRaf: false,
      duration: 1.1,
      easing: (t: number) => Math.min(1, 1.001 - 2 ** (-10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.6,
    });

    lenisRef.current = lenis;
    setLenis(lenis);

    if (process.env.NODE_ENV === "development") {
      (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    }

    return () => {
      lenis.destroy();
      lenisRef.current = null;
      setLenis(null);
    };
  }, []);

  // Drive Lenis from Motion's frame loop (Motion measures scroll in `read`,
  // Lenis writes it during the frame — so values are never a frame behind).
  useAnimationFrame((time) => {
    lenisRef.current?.raf(time);
  });

  // Reset scroll position on route change.
  useEffect(() => {
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  // Smooth in-page anchor navigation (Lenis owns the scroll position).
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const target = event.target as HTMLElement | null;
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || !href.startsWith("#") || href === "#") return;

      const element = document.querySelector(href);
      if (!element) return;

      event.preventDefault();
      const lenis = getLenis();
      if (lenis) {
        lenis.scrollTo(element as HTMLElement, { offset: -96 });
      } else {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return <>{children}</>;
}
