import Link from "next/link";
import { ArrowRight, Loader2 } from "lucide-react";
import { cx } from "@/lib/cx";

type Variant =
  | "primary"
  | "secondary"
  | "ghost"
  /** Solid white on a dark brand surface (footer CTA strip). */
  | "onDark"
  /** Outlined white on a dark brand surface (footer CTA strip). */
  | "onDarkOutline";
type Size = "sm" | "md" | "lg";

const BASE =
  "group/btn relative inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight transition-all duration-300 focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-70";

const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-primary-600 text-white shadow-sm shadow-primary-600/25 hover:bg-primary-700 hover:shadow-md hover:shadow-primary-600/30 active:bg-primary-800",
  secondary:
    "border border-line-strong bg-white text-body hover:border-primary-300 hover:bg-primary-50 hover:text-primary-700 active:bg-primary-100/60",
  ghost:
    "text-primary-700 hover:bg-primary-50 active:bg-primary-100/70",
  /* Dark-surface variants — the focus ring keeps the shared `primary-600`
     colour but offsets against the dark surface it sits on, so the gap around
     the button stays part of the brand band instead of punching a white halo
     through it. */
  onDark:
    "bg-white text-primary-900 shadow-sm shadow-black/20 hover:bg-primary-50 active:bg-primary-100 focus-visible:ring-offset-primary-950",
  onDarkOutline:
    "border border-white/30 text-white hover:border-white/70 hover:bg-white/10 active:bg-white/15 focus-visible:ring-offset-primary-950",
};

const SIZES: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-sm",
  lg: "h-12 px-7 text-sm sm:text-base",
};

/**
 * Button class recipe — exported so callers that need to style a *different*
 * element (a `<label>`, a stripped `<a>` for `mailto:`/`tel:`) still get an
 * identical button instead of a hand-rolled copy.
 */
export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
  block = false,
}: {
  variant?: Variant;
  size?: Size;
  className?: string;
  block?: boolean;
} = {}): string {
  return cx(BASE, VARIANTS[variant], SIZES[size], block && "w-full", className);
}

/** Adds the arrow that slides on hover — keeps every CTA visually consistent. */
function trailingArrow(size: Size) {
  if (size === "sm") return null;
  return (
    <ArrowRight
      aria-hidden
      className={cx(
        "transition-transform duration-300 group-hover/btn:translate-x-1",
        size === "lg" ? "h-4.5 w-4.5" : "h-4 w-4",
      )}
    />
  );
}

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  /** Shows a spinner and blocks interaction — for in-flight submissions. */
  loading?: boolean;
  block?: boolean;
  /** Renders the hover-sliding arrow. */
  withArrow?: boolean;
};

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  block = false,
  withArrow = false,
  className,
  children,
  disabled,
  type = "button",
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={buttonClasses({ variant, size, className, block })}
      {...rest}
    >
      {loading && (
        <Loader2
          aria-hidden
          className={cx(
            "animate-spin",
            size === "lg" ? "h-4.5 w-4.5" : "h-4 w-4",
          )}
        />
      )}
      {children}
      {withArrow && !loading && trailingArrow(size)}
    </button>
  );
}

type ButtonLinkProps = {
  href: string;
  variant?: Variant;
  size?: Size;
  withArrow?: boolean;
  block?: boolean;
  className?: string;
  children: React.ReactNode;
} & Omit<React.ComponentProps<typeof Link>, "href" | "className">;

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  withArrow = false,
  block = false,
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={buttonClasses({ variant, size, className, block })}
      {...rest}
    >
      {children}
      {withArrow && trailingArrow(size)}
    </Link>
  );
}
