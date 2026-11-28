import type { Metadata } from "next";
import {
  PlaceholderPage,
  placeholderMetadata,
} from "@/lib/placeholder-page";

export const metadata: Metadata = placeholderMetadata("/sectors/recruitment-campus-hiring");

export default function SectorsRecruitmentCampusHiringPage() {
  return <PlaceholderPage href="/sectors/recruitment-campus-hiring" />;
}
