import type { Metadata } from "next";
import Link from "next/link";
import { Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { company } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact Us — Request a Demo or Discuss Your Examination",
  description:
    "Contact Digi Parikshak: email info@digiparikshak.com or call +91 7488051388 / +91 9835005697 (Mon–Fri, 9:30 AM–6:00 PM IST). Offices in Gurugram, Haryana.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="We're always ready to help"
        text="Get in touch with our team for a demonstration or to discuss your examination requirements. If your enquiry is time-sensitive, please use the phone numbers below."
      />

      <section className="py-14 lg:py-20">
        <div className="mx-auto grid grid-cols-1 max-w-7xl items-start gap-10 px-5 lg:grid-cols-[1fr_1.2fr] lg:px-8">
          <div className="space-y-5">
            <Reveal>
              <div className="rounded-2xl border border-line bg-white p-6">
                <h2 className="flex items-center gap-2.5 font-bold text-primary-950">
                  <Mail className="h-5 w-5 text-primary-600" aria-hidden /> General enquiries
                </h2>
                <p className="mt-2">
                  <a href={`mailto:${company.email}`} className="inline-flex min-h-11 items-center font-semibold text-primary-700 hover:underline">
                    {company.email}
                  </a>
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <div className="rounded-2xl border border-line bg-white p-6">
                <h2 className="flex items-center gap-2.5 font-bold text-primary-950">
                  <Phone className="h-5 w-5 text-primary-600" aria-hidden /> Phone & helpdesk
                </h2>
                <p className="mt-2 flex flex-wrap gap-x-5">
                  <a href={company.phoneHref1} className="inline-flex min-h-11 items-center font-semibold text-primary-700 hover:underline">{company.phones[0]}</a>
                  <a href={company.phoneHref2} className="inline-flex min-h-11 items-center font-semibold text-primary-700 hover:underline">{company.phones[1]}</a>
                </p>
                <p className="mt-2 flex items-center gap-2 text-sm text-muted">
                  <Clock className="h-4 w-4 text-primary-600" aria-hidden /> {company.hours} · Sat–Sun closed
                </p>
                <p className="mt-1 text-sm text-muted">Parent helpdesk and technical support use the same numbers.</p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <address className="rounded-2xl border border-line bg-white p-6 not-italic">
                <h2 className="flex items-center gap-2.5 font-bold text-primary-950">
                  <MapPin className="h-5 w-5 text-primary-600" aria-hidden /> Offices (Gurugram)
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  <span className="font-semibold text-ink-2">Registered office</span>
                  <br />
                  {company.registeredOffice}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  <span className="font-semibold text-ink-2">Office</span>
                  <br />
                  {company.office}
                </p>
                <a
                  href={company.maps}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700 hover:underline"
                >
                  View on Google Maps <ExternalLink className="h-4 w-4" aria-hidden />
                </a>
              </address>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="rounded-2xl border border-line bg-surface p-6 text-sm leading-relaxed text-muted">
                <p>
                  <span className="font-semibold text-ink-2">Also find us on</span>{" "}
                  <a href={company.linkedin} target="_blank" rel="noreferrer" className="font-semibold text-primary-700 hover:underline">LinkedIn</a>
                  {" · "}
                  <a href={company.x} target="_blank" rel="noreferrer" className="font-semibold text-primary-700 hover:underline">X</a>
                  {" · "}
                  <a href={company.whatsapp} target="_blank" rel="noreferrer" className="font-semibold text-primary-700 hover:underline">WhatsApp</a>
                </p>
                <p className="mt-3">
                  Interested in collaborating? See{" "}
                  <Link href="/partner" className="font-semibold text-primary-700 hover:underline">partnership routes</Link>{" "}
                  or browse{" "}
                  <Link href="/faq" className="font-semibold text-primary-700 hover:underline">frequently asked questions</Link>{" "}
                  first.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.08}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
