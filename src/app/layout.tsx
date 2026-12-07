import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Montserrat, Newsreader } from "next/font/google";
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import Analytics from "@/components/layout/Analytics";
import GoogleAnalytics from "@/components/layout/GoogleAnalytics";
import PageTracking from "@/components/layout/PageTracking";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { SITE } from "@/config/site";
import "@/styles/globals.css";

const sans = Montserrat({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Newsreader({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.name, template: `%s | ${SITE.name}` },
  description: SITE.description,
  robots: { index: true, follow: true, "max-image-preview": "large" },
  openGraph: { siteName: SITE.name, locale: "en_NG" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
  colorScheme: "light",
};

// Every page shares this shell: header and footer.
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`} data-scroll-behavior="smooth">
      <head>
        <Analytics />
        <GoogleAnalytics />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <PageTracking />
        <VercelAnalytics />
      </body>
    </html>
  );
}
