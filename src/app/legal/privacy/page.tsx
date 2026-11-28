import type { Metadata } from "next";
import { LegalDocPage } from "@/components/layout/legal-doc";
import { BreadcrumbJsonLd } from "@/components/layout/json-ld";
import { LEGAL_DOCS } from "@/lib/legal";

const doc = LEGAL_DOCS.privacy;

export const metadata: Metadata = {
  title: doc.title,
  description: doc.description,
  alternates: { canonical: "/legal/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <BreadcrumbJsonLd href="/legal/privacy" />
      <LegalDocPage doc={doc} />
    </>
  );
}
