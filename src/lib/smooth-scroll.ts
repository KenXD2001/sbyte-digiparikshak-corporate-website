import type Lenis from "lenis";

/**
 * Tiny registry so non-provider components (e.g. the back-to-top button)
 * can reach the active Lenis instance without prop drilling or context.
 */
let instance: Lenis | null = null;

export function setLenis(next: Lenis | null) {
  instance = next;
}

export function getLenis() {
  return instance;
}
