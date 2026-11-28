import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { BreadcrumbJsonLd } from "@/components/layout/json-ld";
import {
  allRoutes,
  breadcrumbsFor,
  findNavLink,
  siteConfig,
  type MenuLink,
} from "@/lib/site";

const routeMap = new Map(allRoutes().map((route) => [route.href, route]));

/**
 * Pillars shown on every placeholder page. They describe the platform rather
 * than the individual route, so they stay accurate while route copy is being
 * written.
 */
const DEFAULT_HIGHLIGHTS = [
  {
    title: "End-to-end coverage",
    body: "From candidate registration through scheduling, delivery, evaluation and result publication — one accountable partner.",
  },
  {
    title: "Security by design",
    body: "Biometric identity checks, encrypted data handling and complete audit trails as standard, not as an add-on.",
  },
  {
    title: "Built for scale",
    body: "Purpose-built infrastructure that carries high-volume examinations across regions, campuses and test centres.",
  },
  {
    title: "Configured around you",
    body: "Every engagement is customised to your policies, timelines, candidate volume and reporting requirements.",
  },
];

/** Metadata for a placeholder route — derived from the shared navigation data. */
export function placeholderMetadata(href: string): Metadata {
  const route = routeMap.get(href);
  return {
    title: route?.title ?? "Digi Parikshak",
    description: route?.description || siteConfig.description,
    alternates: {
      canonical: href,
    },
  };
}

/** Renders the branded placeholder for a route. */
export function PlaceholderPage({ href }: { href: string }) {
  const route = routeMap.get(href);
  const navMatch = findNavLink(href);

  // The eyebrow is the grouping the route sits under — the column heading for
  // individual items, the menu label for landing pages.
  const trail = breadcrumbsFor(href);
  const eyebrow =
    trail.length >= 3 ? trail[2].label : (trail[1]?.label ?? "Digi Parikshak");

  // Related pages = the other links in the same menu, so the side rail always
  // points somewhere useful. Capped to keep the rail compact.
  const related: MenuLink[] = navMatch
    ? navMatch.item.columns
        .flatMap((column) => column.links)
        .filter((link) => link.href !== href)
        .slice(0, 6)
    : [];

  return (
    <>
      <PagePlaceholder
        href={href}
        eyebrow={eyebrow}
        title={route?.title ?? "Digi Parikshak"}
        description={route?.description || siteConfig.description}
        highlights={DEFAULT_HIGHLIGHTS}
        iconKey={navMatch?.link.icon}
        related={related}
      />
      <BreadcrumbJsonLd href={href} />
    </>
  );
}
