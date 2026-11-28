import type { Metadata } from "next";
import {
  PlaceholderPage,
  placeholderMetadata,
} from "@/lib/placeholder-page";

export const metadata: Metadata = placeholderMetadata("/sectors/schools");

export default function SectorsSchoolsPage() {
  return <PlaceholderPage href="/sectors/schools" />;
}
