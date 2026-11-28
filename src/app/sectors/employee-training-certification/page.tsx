import type { Metadata } from "next";
import {
  PlaceholderPage,
  placeholderMetadata,
} from "@/lib/placeholder-page";

export const metadata: Metadata = placeholderMetadata("/sectors/employee-training-certification");

export default function SectorsEmployeeTrainingCertificationPage() {
  return <PlaceholderPage href="/sectors/employee-training-certification" />;
}
