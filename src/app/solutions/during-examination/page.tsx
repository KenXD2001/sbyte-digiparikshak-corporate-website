import type { Metadata } from "next";
import {
  PlaceholderPage,
  placeholderMetadata,
} from "@/lib/placeholder-page";

export const metadata: Metadata = placeholderMetadata("/solutions/during-examination");

export default function SolutionsDuringExaminationPage() {
  return <PlaceholderPage href="/solutions/during-examination" />;
}
