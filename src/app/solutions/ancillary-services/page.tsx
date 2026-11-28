import type { Metadata } from "next";
import {
  PlaceholderPage,
  placeholderMetadata,
} from "@/lib/placeholder-page";

export const metadata: Metadata = placeholderMetadata("/solutions/ancillary-services");

export default function SolutionsAncillaryServicesPage() {
  return <PlaceholderPage href="/solutions/ancillary-services" />;
}
