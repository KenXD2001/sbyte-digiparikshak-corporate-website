import { ShieldCheck } from "lucide-react";

/**
 * Social-proof band right after the hero — the 2026 B2B standard ("who else
 * trusts this company?" answered in the first scroll). Names are illustrative
 * segment wordmarks until real client logos are supplied.
 */
const CLIENTS = [
  "State Public Service Commissions",
  "National Universities",
  "Skill Licensing Bodies",
  "Fortune-500 HR Teams",
  "Government Exam Boards",
  "Coaching Networks",
  "Recruitment Agencies",
  "Certification Bodies",
];

export function TrustBar() {
  const track = [...CLIENTS, ...CLIENTS];

  return (
    <section
      aria-label="Organisations that trust Digi Parikshak"
      className="border-y border-line bg-white/70 py-6 backdrop-blur"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="flex items-center justify-center gap-2 text-center text-xs font-semibold tracking-wide text-muted-text uppercase">
          <ShieldCheck className="h-3.5 w-3.5 text-primary-600" />
          Trusted by examination bodies, universities &amp; enterprises
        </p>
      </div>
      <div className="relative mt-5 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        {/* Pauses on hover *and* focus-within — a keyboard user tabbing
            through the names would otherwise be chasing a moving target. */}
        <div className="flex w-max animate-marquee items-center gap-10 pr-10 hover:[animation-play-state:paused] focus-within:[animation-play-state:paused]">
          {track.map((name, index) => (
            <span
              key={`${name}-${index}`}
              aria-hidden={index >= CLIENTS.length ? "true" : undefined}
              className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap text-sm font-semibold tracking-tight text-faint transition-colors hover:text-primary-700"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-primary-500/70" />
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
