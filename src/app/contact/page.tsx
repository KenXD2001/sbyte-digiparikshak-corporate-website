import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";
import Reveal from "@/components/Reveal";
import { submitContact } from "@/app/actions";
import { Container, PageHero } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Digi Parikshak — email info@digiparikshak.com, call +91 7488051388, or send an enquiry about your examination programme. Offices in Gurugram, Haryana.",
};

export default function Contact() {
  return (
    <>
      <PageHero
        crumb="Contact"
        title="Talk to the examination team."
        lede="Tell us about your programme — volumes, modes, timeline. We reply personally, usually within one working day."
      />

      <section>
        <Container className="grid gap-14 py-16 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="text-[1.6rem]">Send an enquiry</h2>
              <div className="mt-8">
                <EnquiryForm variant="contact" action={submitContact} />
              </div>
            </Reveal>
          </div>

          <aside className="lg:col-span-5" aria-label="Direct contact details">
            <Reveal delay={100}>
              <h2 className="text-[1.6rem]">Direct channels</h2>
              <address className="mt-8 space-y-7 not-italic">
                <p className="flex gap-4">
                  <Phone className="mt-0.5 h-6 w-6 shrink-0 text-brand" aria-hidden />
                  <span>
                    <span className="block font-bold text-ink">Call us</span>
                    {site.phones.map((p) => (
                      <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="mt-1 block text-[1.08rem] font-medium text-body hover:text-brand-deep">{p}</a>
                    ))}
                  </span>
                </p>
                <p className="flex gap-4">
                  <Mail className="mt-0.5 h-6 w-6 shrink-0 text-brand" aria-hidden />
                  <span>
                    <span className="block font-bold text-ink">Email</span>
                    <a href={`mailto:${site.email}`} className="mt-1 block text-[1.08rem] font-medium text-body hover:text-brand-deep">{site.email}</a>
                  </span>
                </p>
                <p className="flex gap-4">
                  <MapPin className="mt-0.5 h-6 w-6 shrink-0 text-brand" aria-hidden />
                  <span className="leading-relaxed">
                    <span className="block font-bold text-ink">Registered office</span>
                    {site.registeredOffice.map((l) => <span key={l} className="block">{l}</span>)}
                    <span className="mt-4 block font-bold text-ink">Office</span>
                    {site.office.map((l) => <span key={l} className="block">{l}</span>)}
                  </span>
                </p>
              </address>
              <div className="mt-10 rounded-xl bg-mist p-6">
                <h3 className="text-[1.15rem]">Ready to see the platform?</h3>
                <p className="mt-2 leading-relaxed text-body">
                  The demo route is shorter — pick your modules of interest and we will bring a prepared walkthrough.
                </p>
                <a href="/request-demo" className="mt-3 inline-block font-bold text-brand-deep underline underline-offset-4 hover:text-brand">
                  Request a demo instead
                </a>
              </div>
            </Reveal>
          </aside>
        </Container>
      </section>
    </>
  );
}
