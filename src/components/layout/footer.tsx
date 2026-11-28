import Link from "next/link";
import { siteConfig, type FooterLink } from "@/lib/site";
import { Reveal } from "@/components/ui/reveal";
import { Logo } from "@/components/layout/logo";
import { ButtonLink } from "@/components/ui/button";
import { COPYRIGHT_NOTICE } from "@/lib/copyright";
import {
  ArrowRight,
  ArrowUp,
  Landmark,
  Mail,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { LinkedInLogo, XLogo } from "@/components/ui/brand-icons";

/**
 * Curated footer links — deliberately NOT the full sitemap.
 *
 * The mega menu, the four hub pages, the search palette and sitemap.xml
 * already surface every route. The footer repeats only the highest-value
 * entry points per group (NN/g "secondary-task hub" pattern: repeat what
 * a visitor needs at the end of a long page, not a 27-link doormat), and
 * each column ends with a "View all" jump to its hub so nothing is hidden.
 * Labels/hrefs still come from `navigation.json` via `siteConfig.footer`
 * — this list only picks which hrefs to show.
 */
const CURATED: Record<string, { hrefs: string[]; viewAll: FooterLink }> = {
  Solutions: {
    hrefs: [
      "/solutions/online-exams",
      "/solutions/offline-exams",
      "/solutions/hybrid-exams",
    ],
    viewAll: { label: "View all solutions", href: "/solutions" },
  },
  Products: {
    hrefs: [
      "/products/digi-omr",
      "/products/digi-verse",
      "/products/digi-osm",
      "/products/dashboard",
    ],
    viewAll: { label: "View all products", href: "/products" },
  },
  Sectors: {
    hrefs: [
      "/sectors/schools",
      "/sectors/colleges-universities",
      "/sectors/recruitment-campus-hiring",
    ],
    viewAll: { label: "View all sectors", href: "/sectors" },
  },
  Company: {
    hrefs: [
      "/company/about",
      "/company/careers",
      "/company/faqs",
      "/company/contact",
    ],
    viewAll: { label: "Explore the company", href: "/company" },
  },
};

const GROUP_ORDER = ["Solutions", "Products", "Sectors", "Company"] as const;

/** Pick curated links out of the shared footer data by href. */
function curatedLinks(group: string): FooterLink[] {
  const pick = CURATED[group];
  if (!pick) return [];
  const pool = new Map(
    (siteConfig.footer[group] ?? []).map((link) => [link.href, link]),
  );
  return pick.hrefs
    .map((href) => pool.get(href))
    .filter((link): link is FooterLink => Boolean(link));
}

/** `tel:` href that survives any display formatting in the number. */
function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

const LINK_CLASS =
  "group inline-flex min-h-9 items-center gap-2 text-sm text-primary-100/80 transition-all duration-300 hover:translate-x-0.5 hover:text-white focus-visible:ring-2 focus-visible:ring-primary-300 focus-visible:ring-offset-2 focus-visible:ring-offset-primary-950 focus-visible:outline-none rounded-md px-1.5 py-1";

/** One curated navigation column with a "View all" terminator. */
function FooterColumn({
  title,
  links,
  viewAll,
}: {
  title: string;
  links: FooterLink[];
  viewAll: FooterLink;
}) {
  return (
    <nav aria-label={title} className="space-y-3">
      <h2 className="flex items-center gap-2 text-[0.7rem] font-bold tracking-[0.14em] text-primary-300 uppercase">
        <span aria-hidden className="h-px w-4 bg-primary-400/70" />
        {title}
      </h2>
      <ul className="space-y-1.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className={LINK_CLASS}>
              <span
                aria-hidden
                className="h-px w-0 shrink-0 bg-primary-300 transition-all duration-300 group-hover:w-2.5"
              />
              {link.label}
            </Link>
          </li>
        ))}
        <li>
          <Link
            href={viewAll.href}
            className="group inline-flex min-h-9 items-center gap-1.5 rounded-md px-1.5 py-1 text-sm font-semibold text-primary-300 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-primary-300 focus-visible:ring-offset-2 focus-visible:ring-offset-primary-950 focus-visible:outline-none"
          >
            {viewAll.label}
            <ArrowRight
              aria-hidden
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
            />
          </Link>
        </li>
      </ul>
    </nav>
  );
}

const CONTACT_LINK_CLASS =
  "block min-h-9 font-medium break-words transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-primary-300 focus-visible:ring-offset-2 focus-visible:ring-offset-primary-950 focus-visible:outline-none rounded-md";

/** One row in the "Get in touch" block that takes the old newsletter slot. */
function ContactRow({
  icon: Icon,
  label,
  children,
}: {
  icon: typeof Mail;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3.5">
      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-600/25">
        <Icon aria-hidden className="h-4.5 w-4.5 text-primary-300" />
      </span>
      <div className="min-w-0">
        <p className="text-[0.65rem] font-bold tracking-[0.12em] text-primary-300 uppercase">
          {label}
        </p>
        <div className="mt-1 space-y-1 text-sm leading-6 text-primary-100/85">
          {children}
        </div>
      </div>
    </div>
  );
}

export function Footer() {
  const { contact, cta } = siteConfig;

  return (
    <footer
      id="site-footer"
      className="relative overflow-hidden bg-primary-950 text-white"
    >
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-primary-600 via-primary-400 to-primary-600"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[60rem] -translate-x-1/2 rounded-full bg-primary-600/15 blur-3xl"
      />

      {/* 0 · CTA band */}
      <Reveal className="relative mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8 lg:pt-16">
        <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/5 px-6 py-8 sm:px-8 sm:py-10 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-primary-500/20 blur-3xl"
          />
          <div className="relative z-10">
            <p className="text-xs font-bold tracking-[0.16em] text-primary-300 uppercase">
              Get started
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Plan your next examination with confidence
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-primary-100/80 sm:text-base sm:leading-7">
              Share your candidate volume and timeline — our examination
              specialists will map the right delivery, security and reporting
              model for your organisation.
            </p>
          </div>
          <div className="relative z-10 mt-7 flex flex-wrap gap-3 lg:mt-0 lg:shrink-0">
            <ButtonLink href={cta.href} variant="onDark" withArrow size="lg">
              {cta.label}
            </ButtonLink>
            <ButtonLink
              href="/company/contact"
              variant="onDarkOutline"
              size="lg"
            >
              Contact us
            </ButtonLink>
          </div>
        </div>
      </Reveal>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 1 · Brand + contact, side by side */}
        <div className="grid gap-10 border-t border-white/10 mt-14 pt-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="space-y-6">
              <div className="inline-flex rounded-2xl bg-white px-3 py-2 shadow-sm">
                <Logo heightClass="h-10 sm:h-12" />
              </div>
              <p className="max-w-md text-sm leading-7 text-primary-100/75">
                {siteConfig.footerDescription}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                {siteConfig.socials.map((social) => {
                  const Icon =
                    social.icon === "linkedin" ? LinkedInLogo : XLogo;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Digi Parikshak on ${social.label}`}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-primary-100/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-primary-300 focus-visible:ring-offset-2 focus-visible:ring-offset-primary-950 focus-visible:outline-none"
                    >
                      <Icon className="h-4.5 w-4.5" />
                    </a>
                  );
                })}
                <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-primary-100/85">
                  <ShieldCheck
                    aria-hidden
                    className="h-4 w-4 text-primary-300"
                  />
                  Security-first examination delivery
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="space-y-6">
              <h2 className="flex items-center gap-2 text-[0.7rem] font-bold tracking-[0.14em] text-primary-300 uppercase">
                <span aria-hidden className="h-px w-4 bg-primary-400/70" />
                Get in touch
              </h2>
              <ContactRow icon={Mail} label="Email">
                <a
                  href={`mailto:${contact.email}`}
                  className={CONTACT_LINK_CLASS}
                >
                  {contact.email}
                </a>
              </ContactRow>
              <ContactRow icon={Phone} label="Call us">
                {contact.phones.map((phone) => (
                  <a
                    key={phone}
                    href={telHref(phone)}
                    className={CONTACT_LINK_CLASS}
                  >
                    {phone}
                  </a>
                ))}
              </ContactRow>
              <ContactRow icon={Landmark} label="Visit">
                <p>
                  <span className="font-medium text-primary-100/90">
                    {contact.registeredAddress.label}:
                  </span>{" "}
                  {contact.registeredAddress.lines.join(", ")}
                </p>
                <p>
                  <span className="font-medium text-primary-100/90">
                    {contact.officeAddress.label}:
                  </span>{" "}
                  {contact.officeAddress.lines.join(", ")}
                </p>
              </ContactRow>
            </div>
          </Reveal>
        </div>

        {/* 2 · Curated links — top entry points only, humps end at hub pages */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/10 mt-12 pt-12 md:grid-cols-4">
          {GROUP_ORDER.map((group, index) => (
            <Reveal key={group} delay={0.04 + index * 0.03}>
              <FooterColumn
                title={group}
                links={curatedLinks(group)}
                viewAll={CURATED[group].viewAll}
              />
            </Reveal>
          ))}
        </div>

        {/* 3 · Legal bar */}
        <div className="mt-12 flex flex-col gap-5 border-t border-white/10 py-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1">
            <p className="text-xs text-primary-100/70">{COPYRIGHT_NOTICE}</p>
            <p className="text-xs text-primary-100/50">
              Digi Parikshak is a unit of Securebyte Cyber Solutions Pvt. Ltd.
            </p>
          </div>
          <ul className="flex flex-wrap items-center gap-x-2 gap-y-2">
            {siteConfig.legal.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-9 items-center rounded-md px-2.5 py-1 text-xs text-primary-100/70 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-primary-300 focus-visible:ring-offset-2 focus-visible:ring-offset-primary-950 focus-visible:outline-none"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/sitemap.xml"
                className="inline-flex min-h-9 items-center rounded-md px-2.5 py-1 text-xs text-primary-100/70 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-primary-300 focus-visible:ring-offset-2 focus-visible:ring-offset-primary-950 focus-visible:outline-none"
              >
                Sitemap
              </Link>
            </li>
            <li className="ml-1 border-l border-white/10 pl-3">
              <a
                href="#main-content"
                className="inline-flex min-h-9 items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium text-primary-100/80 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-primary-300 focus-visible:ring-offset-2 focus-visible:ring-offset-primary-950 focus-visible:outline-none"
              >
                <ArrowUp aria-hidden className="h-3.5 w-3.5" />
                Back to top
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
