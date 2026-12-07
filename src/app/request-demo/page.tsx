import type { Metadata } from "next";
import { Check } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";
import Reveal from "@/components/Reveal";
import { submitDemo } from "@/app/actions";
import { Container, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Request a Demo",
  description:
    "Request a Digi Parikshak platform demo — our examination specialists will walk you through the modules that matter to your organisation.",
};

const bullets = [
  "A walkthrough scoped to your programme — not a generic tour",
  "Delivery-mode and lifecycle recommendation for your volumes",
  "Straight answers on process, timelines, and next steps",
];

export default function RequestDemo() {
  return (
    <>
      <PageHero
        crumb="Request a demo"
        title="See Digi Parikshak running your kind of examination."
        lede="Tell us which modules interest you and a little about your programme. Our specialists will prepare a focused walkthrough and confirm a slot by email."
      />
      <section>
        <Container className="grid gap-14 py-16 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="text-[1.6rem]">Request a demo</h2>
              <div className="mt-8">
                <EnquiryForm variant="demo" action={submitDemo} />
              </div>
            </Reveal>
          </div>
          <aside className="lg:col-span-5" aria-label="What to expect">
            <Reveal delay={100}>
              <div className="rounded-xl bg-mist p-8">
                <h2 className="text-[1.4rem]">What happens next</h2>
                <ul className="mt-5 space-y-4">
                  {bullets.map((b) => (
                    <li key={b} className="flex gap-3 leading-relaxed text-body">
                      <Check className="mt-1 h-5 w-5 shrink-0 text-brand" aria-hidden />
                      {b}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 border-t border-line pt-5 text-[0.95rem] leading-relaxed text-muted">
                  Prefer email or phone? <a href="mailto:info@digiparikshak.com" className="font-semibold text-brand-deep underline">info@digiparikshak.com</a>
                  {" "}· <a href="tel:+917488051388" className="font-semibold text-brand-deep underline">+91 7488051388</a>
                </p>
              </div>
            </Reveal>
          </aside>
        </Container>
      </section>
    </>
  );
}
