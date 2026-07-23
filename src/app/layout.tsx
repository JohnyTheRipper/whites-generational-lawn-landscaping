import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { business } from "@/data/business";
import { assetPath } from "@/lib/paths";

const siteRoot = business.seo.siteUrl.replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(siteRoot),
  title: {
    default: business.seo.title,
    template: `%s | ${business.businessName}`
  },
  description: business.seo.description,
  alternates: {
    canonical: siteRoot
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteRoot,
    title: business.seo.openGraphTitle,
    description: business.seo.openGraphDescription,
    siteName: business.businessName,
    images: [
      {
        url: `${siteRoot}/images/lawn-hero.svg`,
        width: 1800,
        height: 900,
        alt: "Illustrated lawn and landscaping scene"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: business.seo.openGraphTitle,
    description: business.seo.openGraphDescription,
    images: [`${siteRoot}/images/lawn-hero.svg`]
  },
  icons: {
    icon: assetPath("/favicon.svg"),
    apple: assetPath("/apple-touch-icon.svg")
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="pb-20 antialiased sm:pb-0">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-3 focus:text-sm focus:font-black focus:text-brand-forestDark focus:shadow-lg focus:outline focus:outline-2 focus:outline-brand-leaf"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
