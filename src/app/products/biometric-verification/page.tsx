import type { Metadata } from "next";
import {
  PlaceholderPage,
  placeholderMetadata,
} from "@/lib/placeholder-page";

export const metadata: Metadata = placeholderMetadata("/products/biometric-verification");

export default function ProductsBiometricVerificationPage() {
  return <PlaceholderPage href="/products/biometric-verification" />;
}
