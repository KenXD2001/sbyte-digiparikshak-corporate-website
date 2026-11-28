import navigation from "@/data/navigation.json";

export type MenuLink = {
  label: string;
  description: string;
  href: string;
  /** Key from the `NAV_ICONS` registry (see `components/ui/nav-icons.tsx`). */
  icon: string;
};

export type MenuColumn = {
  heading: string;
  links: MenuLink[];
};

export type MenuFeature = {
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
};

export type NavItem = {
  label: string;
  href: string;
  page: { title: string; description: string };
  columns: MenuColumn[];
  feature: MenuFeature;
};

export type FooterLink = { label: string; href: string };

/** A single breadcrumb entry. The last one is the current page. */
export type Crumb = { label: string; href?: string };

const menu = navigation.menus as NavItem[];

export const siteConfig = {
  name: "Digi Parikshak",
  /** Canonical origin — one source for metadataBase, sitemap and robots. */
  url: "https://digiparikshak.com",
  tagline: "Examination Management Solutions",
  /** The legal entity behind the Digi Parikshak platform. */
  legalName: "Securebyte Cyber Solutions Private Limited",
  description:
    "Digi Parikshak is a comprehensive platform offering customised end-to-end Examination Management Solutions for various sectors — from registration to result processing — for government, private, and corporate clients.",
  /** Brand blurb rendered in the site footer. */
  footerDescription:
    "Digi Parikshak, a unit of Securebyte Cyber Solutions Pvt. Ltd. is a secure examination and assessment platform enabling institutions, government bodies, and enterprises to conduct online, offline, and hybrid exams at scale. We support the complete exam lifecycle — from registration and delivery to monitoring, evaluation, and results. We have a strong focus on integrity, compliance, and operational reliability across India.",
  navItems: menu,
  cta: navigation.cta,
  footer: navigation.footer as Record<string, FooterLink[]>,
  legal: navigation.legal as FooterLink[],
  contact: {
    email: "info@digiparikshak.com",
    /** Primary number — used wherever a single phone slot exists (navbar, CTA bar, JSON-LD). */
    phone: "+91 7488051388",
    /** Every public number, shown in the footer and on the contact page. */
    phones: ["+91 7488051388", "+91 9835005697"],
    /** Legacy single-address slot (contact page) — points at the registered office. */
    address:
      "Office No 224, Suncity Business Tower, Unit No 218, Golf Course Rd, Sector 54, Gurugram, Haryana – 122002",
    registeredAddress: {
      label: "Registered office",
      lines: [
        "Office No 224, Suncity Business Tower, Unit No 218",
        "Golf Course Rd, Sector 54, Gurugram, Haryana – 122002",
      ],
    },
    officeAddress: {
      label: "Office",
      lines: [
        "AltF, Suncity Success Tower, Golf Course Extension Road",
        "Sector 65, Gurugram, Haryana – 122101",
      ],
    },
  },
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com", icon: "linkedin" },
    { label: "X", href: "https://x.com", icon: "twitter" },
  ] as { label: string; href: string; icon: "linkedin" | "twitter" }[],
};

/** Flat list of every navigable route — used to generate placeholder pages. */
export function allRoutes(): { href: string; title: string; description: string }[] {
  const routes = new Map<
    string,
    { href: string; title: string; description: string }
  >();

  for (const item of menu) {
    routes.set(item.href, {
      href: item.href,
      title: item.page.title,
      description: item.page.description,
    });

    for (const column of item.columns) {
      for (const link of column.links) {
        routes.set(link.href, {
          href: link.href,
          title: link.label,
          description: link.description,
        });
      }
    }

    routes.set(item.feature.href, {
      href: item.feature.href,
      title: item.feature.title,
      description: item.feature.description,
    });
  }

  routes.set(navigation.cta.href, {
    href: navigation.cta.href,
    title: navigation.cta.title,
    description: navigation.cta.description,
  });

  for (const group of Object.values(navigation.footer)) {
    for (const link of group) {
      if (!routes.has(link.href)) {
        routes.set(link.href, {
          href: link.href,
          title: link.label,
          description: "",
        });
      }
    }
  }

  for (const link of navigation.legal) {
    routes.set(link.href, {
      href: link.href,
      title: link.label,
      description: "",
    });
  }

  return [...routes.values()];
}

/**
 * The menu (top-level section) that owns a hub route, e.g. `/solutions`.
 */
export function menuFor(href: string): NavItem | null {
  return menu.find((item) => item.href === href) ?? null;
}

/**
 * Every leaf navigation link, flattened with the menu it belongs to.
 *
 * Used by the command palette (⌘K search) and the footer/search affordances so
 * there is exactly one definition of "what pages exist" — the navigation data.
 */
export function navLinks(): (MenuLink & { menu: string })[] {
  return menu.flatMap((item) =>
    item.columns.flatMap((column) =>
      column.links.map((link) => ({ ...link, menu: item.label })),
    ),
  );
}

/**
 * Finds the navigation link (and its parent menu) for a leaf route.
 * Returns null for hub pages, the CTA and legal links.
 */
export function findNavLink(
  href: string,
): { item: NavItem; link: MenuLink } | null {
  for (const item of menu) {
    for (const column of item.columns) {
      const link = column.links.find((entry) => entry.href === href);
      if (link) return { item, link };
    }
  }
  return null;
}

/**
 * Builds a breadcrumb trail for a route by walking the navigation tree.
 * Returns an empty array for unknown routes.
 */
export function breadcrumbsFor(href: string): Crumb[] {
  const crumbs: Crumb[] = [{ label: "Home", href: "/" }];

  if (href === "/") return [];

  for (const item of menu) {
    // The route is the menu landing page itself.
    if (item.href === href) {
      crumbs.push({ label: item.label, href: item.href });
      return crumbs;
    }

    for (const column of item.columns) {
      const link = column.links.find((entry) => entry.href === href);
      if (!link) continue;

      crumbs.push({ label: item.label, href: item.href });
      crumbs.push({ label: column.heading });
      crumbs.push({ label: link.label });
      return crumbs;
    }
  }

  // Legal / CTA / other standalone routes.
  const legal = navigation.legal.find((entry) => entry.href === href);
  if (legal) {
    crumbs.push({ label: "Legal" });
    crumbs.push({ label: legal.label });
    return crumbs;
  }

  if (navigation.cta.href === href) {
    crumbs.push({ label: navigation.cta.label });
    return crumbs;
  }

  crumbs.push({ label: href });
  return crumbs;
}
