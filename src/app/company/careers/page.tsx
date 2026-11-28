import type { Metadata } from "next";
import {
  PlaceholderPage,
  placeholderMetadata,
} from "@/lib/placeholder-page";

export const metadata: Metadata = placeholderMetadata("/company/careers");

export default function CompanyCareersPage() {
  return <PlaceholderPage href="/company/careers" />;
}
