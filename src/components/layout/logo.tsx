import Image from "next/image";
import Link from "next/link";
import {
  LOGO_LOCKUP_HEIGHT,
  LOGO_LOCKUP_WIDTH,
  brandAssets,
} from "@/lib/brand";

type LogoProps = {
  /** Called when the logo is activated — used to close the mobile drawer. */
  onClick?: () => void;
  /** Tailwind height classes for the lockup (e.g. `h-16`). */
  heightClass?: string;
  /** Preload the image — set only for the above-the-fold navbar logo. */
  priority?: boolean;
  /** Extra classes for the wrapping link. */
  className?: string;
};

/**
 * The Digi Parikshak logo — the stacked lockup comes from
 * `public/logos/logo-text-default.png` so the artwork (mark plus the "digi
 * parikshak" wordmark) can be swapped without touching code. The wordmark is
 * baked into the image rather than rendered as live text, which keeps the
 * brand lockup exactly as the designers shipped it.
 */
export function Logo({
  onClick,
  heightClass = "h-12 sm:h-14",
  priority = false,
  className = "",
}: LogoProps) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="Digi Parikshak — Home"
      className={`group flex items-center ${className}`}
    >
      <Image
        src={brandAssets.logo}
        alt="Digi Parikshak"
        width={LOGO_LOCKUP_WIDTH}
        height={LOGO_LOCKUP_HEIGHT}
        // The lockup is sized by height, so it never exceeds ~132px wide —
        // telling Next that stops it serving a 1920w upscale of an 870px file.
        sizes="132px"
        priority={priority}
        className={`w-auto transition-transform duration-300 group-hover:scale-[1.02] ${heightClass}`}
      />
    </Link>
  );
}
