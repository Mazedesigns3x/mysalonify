import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Oswald,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { mainSiteCopy } from "@/data/content";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-oswald",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://mysalonify.de";
const allowIndexing = process.env.ENABLE_INDEXING === "true";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: mainSiteCopy.seo.title,
    template: "%s | MySalonify.de",
  },
  description: mainSiteCopy.seo.description,
  alternates: {
    canonical: "/",
  },
  robots: allowIndexing
    ? { index: true, follow: true }
    : { index: false, follow: false },
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: siteUrl,
    siteName: "MySalonify.de",
    title: mainSiteCopy.seo.title,
    description: mainSiteCopy.seo.description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#111113",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de"
      className={`${plusJakartaSans.variable} ${playfairDisplay.variable} ${oswald.variable} ${cormorantGaramond.variable}`}
    >
      <body className="min-h-screen bg-[#FAF8F5] text-stone-900 antialiased">
        {children}
      </body>
    </html>
  );
}
