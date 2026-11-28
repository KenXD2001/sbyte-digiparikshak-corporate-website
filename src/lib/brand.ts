/**
 * Brand asset paths.
 *
 * The single place the site reads logo locations from — drop a replacement
 * file into `public/logos/` with the same name and the site updates itself.
 *
 * Both files share one source artwork: `logo-text-default` is the stacked
 * lockup (mark over the "digi parikshak" wordmark) used in the header and
 * footer, while `logo-only-default` is the mark on its own and doubles as the
 * favicon source.
 */
export const brandAssets = {
  /** Rounded brand mark, icon only — also the favicon source. */
  mark: "/logos/logo-only-default.png",
  /** Stacked lockup: mark above the "digi parikshak" wordmark. */
  logo: "/logos/logo-text-default.png",
  /** Favicon source. Same artwork as `mark`. */
  favicon: "/logos/logo-only-default.png",
} as const;

/** Intrinsic size of the stacked lockup, in pixels. */
export const LOGO_LOCKUP_WIDTH = 870;
export const LOGO_LOCKUP_HEIGHT = 423;
