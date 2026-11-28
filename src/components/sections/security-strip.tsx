import {
  Fingerprint,
  KeyRound,
  Lock,
  ScrollText,
  Server,
  ShieldCheck,
} from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Stagger, StaggerItem } from "@/components/ui/stagger";
import { SectionHeading } from "@/components/ui/section-heading";

/** Trust architecture: concrete security posture, not just a badge. */
const ITEMS = [
  { icon: Fingerprint, title: "Biometric identity checks", body: "Face + fingerprint match before and during the test." },
  { icon: Lock, title: "End-to-end encryption", body: "Data encrypted in transit and at rest, region-pinned." },
  { icon: KeyRound, title: "Role-based access", body: "SSO, MFA and granular permissions for every stakeholder." },
  { icon: ScrollText, title: "Complete audit trail", body: "Every action logged and exportable for vigilance review." },
  { icon: Server, title: "Region-ready infrastructure", body: "Built for low-bandwidth and remote-centre realities." },
  { icon: ShieldCheck, title: "Security-first delivery", body: "Standards aligned to high-stakes public examinations." },
];

export function SecurityStrip() {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-white to-primary-50/60 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Security & compliance"
            title="Trust architecture, not trust theatre"
            description="Every claim is backed by a control you can audit. Ask us for the full security whitepaper during your demo."
          />
        </Reveal>

        <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" gap={0.08}>
          {ITEMS.map((item) => (
            <StaggerItem key={item.title}>
              <div className="group flex h-full items-start gap-4 rounded-2xl border border-line bg-white p-5 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-primary-200 hover:shadow-lg hover:shadow-primary-600/10">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-700 transition-colors duration-300 group-hover:bg-primary-600 group-hover:text-white">
                  <item.icon aria-hidden className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-strong">{item.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-body">{item.body}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
