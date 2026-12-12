import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";

// Archivo is the closest free grotesque to Ramp's proprietary Lausanne.
const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Digi Parikshak — Secure Examinations & Assessments at Scale",
    template: "%s | Digi Parikshak",
  },
  description:
    "Digi Parikshak is a secure examination and assessment platform enabling institutions, government bodies and enterprises to conduct online, offline and hybrid exams at scale — from registration and delivery to monitoring, evaluation and results.",
  keywords: [
    "online examination platform",
    "exam management software India",
    "AI proctoring",
    "OMR evaluation",
    "on-screen marking",
    "LAN PXE CBT",
    "biometric verification",
    "government exam solutions",
  ],
  authors: [{ name: "Securebyte Cyber Solutions Pvt. Ltd." }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Digi Parikshak",
    title: "Digi Parikshak — Secure Examinations & Assessments at Scale",
    description:
      "Complete examination lifecycle: delivery, AI proctoring, evaluation, operations and result processing — online, offline and hybrid.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Digi Parikshak — Secure Examinations & Assessments at Scale",
    description:
      "Secure, scalable examination delivery for institutions, government bodies and enterprises across India.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={archivo.variable}>
      <body className="font-sans">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-primary-600 focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to main content
        </a>
        <SmoothScroll />
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
