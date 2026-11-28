import type { Metadata } from "next";
import {
  PlaceholderPage,
  placeholderMetadata,
} from "@/lib/placeholder-page";

export const metadata: Metadata = placeholderMetadata("/products/digi-osm");

export default function ProductsDigiOsmPage() {
  return <PlaceholderPage href="/products/digi-osm" />;
}
