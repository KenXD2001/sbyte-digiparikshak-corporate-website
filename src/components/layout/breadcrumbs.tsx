import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { breadcrumbsFor, type Crumb } from "@/lib/site";

/**
 * Breadcrumb trail.
 *
 * Exactly one item is marked `aria-current="page"` — never colour alone — so
 * screen-reader users know where they are in the hierarchy. The final crumb is
 * never a link.
 */
export function Breadcrumbs({
  trail,
  className,
}: {
  trail: Crumb[];
  className?: string;
}) {
  if (trail.length === 0) return null;

  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted-text">
        {trail.map((crumb, index) => {
          const isLast = index === trail.length - 1;
          return (
            <li key={`${crumb.label}-${index}`} className="flex items-center gap-1.5">
              {index > 0 && (
                <ChevronRight className="h-3 w-3 text-body" aria-hidden />
              )}
              {crumb.href && !isLast ? (
                <Link
                  href={crumb.href}
                  className="transition-colors hover:text-primary-700"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={isLast ? "text-strong" : "text-muted-text"}
                >
                  {crumb.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/** Convenience wrapper — derives the trail from the current route. */
export function BreadcrumbsFor({ href, className }: { href: string; className?: string }) {
  return <Breadcrumbs trail={breadcrumbsFor(href)} className={className} />;
}
