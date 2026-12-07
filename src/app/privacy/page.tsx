import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy", description: `How ${site.name} handles information submitted through this website.` };

export default function Privacy() {
  return (
    <>
      <PageHero crumb="Privacy policy" title="Privacy policy" lede={`How ${site.legalName} ("we", "Digi Parikshak") handles information submitted through digiparikshak.com.`} />
      <section><Container className="max-w-3xl py-14 lg:py-16">
        <div className="space-y-8 leading-relaxed text-body">
          <div>
            <h2 className="text-[1.35rem]">Information we collect</h2>
            <p className="mt-3">When you submit a contact or demo-request form, we collect the details you provide — name, organisation, email, phone number, and your message. We do not sell this information.</p>
          </div>
          <div>
            <h2 className="text-[1.35rem]">How we use it</h2>
            <p className="mt-3">Solely to respond to your enquiry, prepare a demo, and — with your consent — follow up about examination programmes that may be relevant to your organisation.</p>
          </div>
          <div>
            <h2 className="text-[1.35rem]">Sharing & retention</h2>
            <p className="mt-3">Form submissions are delivered to our team and retained as business records. We do not disclose enquiry details to third parties except where required by law.</p>
          </div>
          <div>
            <h2 className="text-[1.35rem]">Your choices</h2>
            <p className="mt-3">You may ask us to correct or delete your enquiry details at any time by writing to <a className="font-semibold text-brand-deep underline" href={`mailto:${site.email}`}>{site.email}</a>.</p>
          </div>
        </div>
      </Container></section>
    </>
  );
}
