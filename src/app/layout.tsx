import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import "lenis/dist/lenis.css";
import { siteConfig } from "@/lib/site";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { brandAssets } from "@/lib/brand";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { BackToTop } from "@/components/ui/back-to-top";
import { MobileCtaBar } from "@/components/layout/mobile-cta-bar";
import { OrganizationJsonLd, WebsiteJsonLd } from "@/components/layout/json-ld";

/**
 * Typography system (2026):
 * - Plus Jakarta Sans → headings. Geometric but approachable, variable 200–800,
 *   excellent Latin-Extended coverage, reads premium without feeling young.
 * - Inter → body & UI. Screen-optimised, tall x-height, open apertures; the
 *   most-used web font of the last two years and the safest reading choice.
 */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

/** The site is light-mode only, so browser/OS chrome is pinned light too. */
export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: "Digi Parikshak",
  icons: {
    icon: [{ url: brandAssets.favicon, type: "image/png" }],
    shortcut: [brandAssets.favicon],
    apple: [{ url: brandAssets.favicon }],
  },
  title: {
    default: "Digi Parikshak | Examination Management Solutions",
    template: "%s | Digi Parikshak",
  },
  description:
    "Digi Parikshak is a comprehensive platform offering customized end-to-end Examination Management Solutions — from registration to result processing — for government, private, and corporate clients.",
  keywords: [
    "online examinations",
    "examination management",
    "corporate assessments",
    "recruitment tests",
    "result processing",
    "Digi Parikshak",
  ],
  openGraph: {
    type: "website",
    siteName: "Digi Parikshak",
    title: "Digi Parikshak | Examination Management Solutions",
    description:
      "Customized end-to-end Examination Management Solutions for government, private, and corporate clients.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Digi Parikshak | Examination Management Solutions",
    description:
      "Customized end-to-end Examination Management Solutions for government, private, and corporate clients.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground pb-[calc(5rem_+_env(safe-area-inset-bottom))] lg:pb-0">
        {/* Progressive enhancement for every animation primitive:
            motion components server-render their hidden state (`opacity: 0`,
            transforms) as inline styles. Until client JS has taken the page
            over, those styles would leave the page blank — on a cold load, a
            slow connection, a low-end phone or a throttled background tab.
            This parse-time stylesheet forces everything visible and is
            removed again the instant React hydrates (see
            `SmoothScrollProvider`), so animations still play as designed. */}
        <script
          id="pre-hydration-visibility-loader"
          dangerouslySetInnerHTML={{
            __html: `(function(){var s=document.createElement('style');s.id='pre-hydration-visible';s.textContent='*,*::before,*::after{opacity:1!important;transform:none!important}';document.head.appendChild(s);})();`,
          }}
        />

        {/* No-JS fallback: if the client bundle never runs, the stylesheet
            above is never removed, so this stays as belt-and-braces. */}
        <noscript>
          <style>{`*,*::before,*::after{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <SmoothScrollProvider>
          <ScrollProgress />

          {/* Skip to content — first focusable element on the page */}
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[80] focus:rounded-full focus:bg-primary-600 focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
          >
            Skip to main content
          </a>

          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <BackToTop />
          <MobileCtaBar />
        </SmoothScrollProvider>
        <OrganizationJsonLd />
        <WebsiteJsonLd />
      </body>
    </html>
  );
}
