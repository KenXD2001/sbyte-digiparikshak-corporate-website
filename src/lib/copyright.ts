/**
 * Legal / copyright details.
 *
 * Server-only (never imported by a Client Component) so the year is resolved
 * once on the server rather than in the browser bundle.
 */
import { siteConfig } from "@/lib/site";

/** The legal entity that owns the Digi Parikshak platform. */
export const COPYRIGHT_HOLDER = siteConfig.legalName;

/**
 * The current year, resolved at build time.
 *
 * `new Date()` cannot run inside a prerendered Server Component when Cache
 * Components are enabled — it throws a build error. Computing it here, once,
 * keeps every page statically prerendered while still reflecting the year the
 * site was built. A rebuild on deploy refreshes it.
 */
export const COPYRIGHT_YEAR = new Date().getFullYear();

export const COPYRIGHT_NOTICE = `© ${COPYRIGHT_YEAR} ${COPYRIGHT_HOLDER}. All rights reserved.`;
