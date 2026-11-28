import type { Metadata } from "next";
import {
  PlaceholderPage,
  placeholderMetadata,
} from "@/lib/placeholder-page";

export const metadata: Metadata = placeholderMetadata("/sectors/colleges-universities");

export default function SectorsCollegesUniversitiesPage() {
  return <PlaceholderPage href="/sectors/colleges-universities" />;
}
