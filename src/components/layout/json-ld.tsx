import { brandAssets } from "@/lib/brand";
import { breadcrumbsFor, siteConfig } from "@/lib/site";

/**
 * JSON-LD serialiser.
 *
 * `JSON.stringify` does not escape `<`, which would let a value break out of
 * the script tag — the Next.js docs recommend replacing it with its unicode
 * escape, and it costs nothing.
 */
function serialize(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

function JsonLdScript({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serialize(data) }}
    />
  );
}

/**
 * Site-wide structured data: the organisation behind the platform plus the
 * website itself.
 *
 * This is what lets search engines and AI answer "who runs Digi Parikshak?"
 * and "what is the official site?" with a verifiable answer instead of guessing
 * from the footer. It is derived from `siteConfig`, so updating the legal name
 * or socials updates the markup.
 */
export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: siteConfig.url,
    logo: `${siteConfig.url}${brandAssets.logo}`,
    description: siteConfig.description,
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phones,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.contact.registeredAddress.lines[0],
      addressLocality: "Gurugram",
      addressRegion: "Haryana",
      postalCode: "122002",
      addressCountry: "IN",
    },
    sameAs: siteConfig.socials.map((social) => social.href),
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: siteConfig.contact.email,
        telephone: siteConfig.contact.phones,
        availableLanguage: ["en", "hi"],
      },
    ],
  };

  return <JsonLdScript data={data} />;
}

/** Companion record so the site itself is a first-class entity. */
export function WebsiteJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    publisher: {
      "@type": "Organization",
      name: siteConfig.legalName,
    },
  };

  return <JsonLdScript data={data} />;
}

/**
 * Breadcrumb trail for authored pages — mirrors the visible breadcrumb, which
 * is what Google renders in the result listing.
 */
export function BreadcrumbJsonLd({ href }: { href: string }) {
  const trail = breadcrumbsFor(href);

  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.label,
      ...(crumb.href ? { item: `${siteConfig.url}${crumb.href}` } : {}),
    })),
  };

  return <JsonLdScript data={data} />;
}
