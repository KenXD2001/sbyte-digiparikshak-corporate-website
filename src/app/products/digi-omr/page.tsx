import type { Metadata } from "next";
import {
  PlaceholderPage,
  placeholderMetadata,
} from "@/lib/placeholder-page";

export const metadata: Metadata = placeholderMetadata("/products/digi-omr");

export default function ProductsDigiOmrPage() {
  return <PlaceholderPage href="/products/digi-omr" />;
}
