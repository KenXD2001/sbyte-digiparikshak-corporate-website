import type { Metadata } from "next";
import {
  PlaceholderPage,
  placeholderMetadata,
} from "@/lib/placeholder-page";

export const metadata: Metadata = placeholderMetadata("/products/dashboard");

export default function ProductsDashboardPage() {
  return <PlaceholderPage href="/products/dashboard" />;
}
