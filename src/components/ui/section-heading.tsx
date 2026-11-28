import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

type SectionHeadingProps = {
  /** Small uppercase kicker above the title. */
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  /** Right-aligned slot on large viewports — usually a "View all" link. */
  action?: ReactNode;
  /** Heading level. Every section on a page uses h2; the page hero uses h1. */
  as?: "h1" | "h2";
  tone?: "light" | "onDark";
  align?: "left" | "center";
  className?: string;
};

/**
 * The section header used across the whole site — eyebrow + title + supporting
 * paragraph, with an optional aside link.
 *
 * Extracting it keeps the vertical rhythm, the eyebrow treatment and the
 * measure (prose width) identical in every band, which is what makes a long
 * marketing page read as one designed system rather than a stack of parts.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  as: Tag = "h2",
  tone = "light",
  align = "left",
  className,
}: SectionHeadingProps) {
  const onDark = tone === "onDark";

  return (
    <div
      className={cx(
        "flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between",
        align === "center" && "lg:flex-col lg:items-center lg:text-center",
        className,
      )}
    >
      <div className={cx("max-w-2xl", align === "center" && "mx-auto")}>
        {eyebrow && (
          <p
            className={cx(
              "text-sm font-semibold tracking-wide uppercase",
              onDark ? "text-primary-300" : "text-primary-600",
            )}
          >
            {eyebrow}
          </p>
        )}
        <Tag
          className={cx(
            "mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl",
            onDark ? "text-white" : "text-strong",
          )}
        >
          {title}
        </Tag>
        {description && (
          <div
            className={cx(
              "mt-4 text-lg leading-8 text-pretty",
              onDark ? "text-primary-100/80" : "text-body",
            )}
          >
            {description}
          </div>
        )}
      </div>

      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
