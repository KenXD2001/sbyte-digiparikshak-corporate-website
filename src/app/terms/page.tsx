import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms of Use", description: `Terms governing use of the ${site.name} website.` };

export default function Terms() {
  return (
    <>
      <PageHero crumb="Terms of use" title="Terms of use" lede={`The terms under which ${site.legalName} provides this website.`} />
      <section><Container className="max-w-3xl py-14 lg:py-16">
        <div className="space-y-8 leading-relaxed text-body">
          <div>
            <h2 className="text-[1.35rem]">Content</h2>
            <p className="mt-3">The Digi Parikshak name, product names (including Digi OMR, Digi OSM, and Digi Verse), and website content are the property of {site.legalName}. Content is provided for general information about our examination management services and may change without notice.</p>
          </div>
          <div>
            <h2 className="text-[1.35rem]">No commitment</h2>
            <p className="mt-3">Nothing on this website constitutes an offer or a binding commitment. Examination programmes are scoped and contracted individually after discussion with our team.</p>
          </div>
          <div>
            <h2 className="text-[1.35rem]">Acceptable use</h2>
            <p className="mt-3">You agree not to misuse this website, attempt to gain unauthorised access to its systems, or submit false information through its forms.</p>
          </div>
          <div>
            <h2 className="text-[1.35rem]">Contact</h2>
            <p className="mt-3">Questions about these terms: <a className="font-semibold text-brand-deep underline" href={`mailto:${site.email}`}>{site.email}</a> · {site.phones[0]}.</p>
          </div>
        </div>
      </Container></section>
    </>
  );
}
