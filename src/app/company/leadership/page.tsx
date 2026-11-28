import type { Metadata } from "next";
import {
  PlaceholderPage,
  placeholderMetadata,
} from "@/lib/placeholder-page";

export const metadata: Metadata = placeholderMetadata("/company/leadership");

export default function CompanyLeadershipPage() {
  return <PlaceholderPage href="/company/leadership" />;
}
