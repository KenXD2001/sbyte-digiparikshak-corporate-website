import type { Metadata } from "next";
import {
  PlaceholderPage,
  placeholderMetadata,
} from "@/lib/placeholder-page";

export const metadata: Metadata = placeholderMetadata("/company/mission-vision");

export default function CompanyMissionVisionPage() {
  return <PlaceholderPage href="/company/mission-vision" />;
}
