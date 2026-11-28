import type { Metadata } from "next";
import {
  PlaceholderPage,
  placeholderMetadata,
} from "@/lib/placeholder-page";

export const metadata: Metadata = placeholderMetadata("/sectors/coaching-training-institutes");

export default function SectorsCoachingTrainingInstitutesPage() {
  return <PlaceholderPage href="/sectors/coaching-training-institutes" />;
}
