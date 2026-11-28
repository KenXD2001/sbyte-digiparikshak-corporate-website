import type { Metadata } from "next";
import {
  PlaceholderPage,
  placeholderMetadata,
} from "@/lib/placeholder-page";

export const metadata: Metadata = placeholderMetadata("/sectors/skill-licensing-assessment");

export default function SectorsSkillLicensingAssessmentPage() {
  return <PlaceholderPage href="/sectors/skill-licensing-assessment" />;
}
