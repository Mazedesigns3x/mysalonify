import type { Metadata, Viewport } from "next";
import {
  Bayon,
  Bebas_Neue,
  Cormorant_Garamond,
  Fragment_Mono,
  Inter,
  Inter_Tight,
  Oswald,
  Playfair_Display,
  Plus_Jakarta_Sans,
  Unbounded,
} from "next/font/google";
import { mainSiteCopy } from "@/data/content";
import { DevReviewOverlay } from "@/components/DevReviewOverlay";
import "./globals.css";

const unbounded = Unbounded({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-unbounded",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter-tight",
  display: "swap",
});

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

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-bebas",
  display: "swap",
});

const fragmentMono = Fragment_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-fragment-mono",
  display: "swap",
});

const bayon = Bayon({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-bayon",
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
  themeColor: "#0a0a0a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de"
      className={`${unbounded.variable} ${inter.variable} ${interTight.variable} ${plusJakartaSans.variable} ${playfairDisplay.variable} ${oswald.variable} ${cormorantGaramond.variable} ${bebasNeue.variable} ${fragmentMono.variable} ${bayon.variable}`}
    >
      <body className="min-h-screen bg-[#0A0A0A] text-white antialiased selection:bg-[#ADFFFF] selection:text-[#0A0A0A]">
        {children}
        {process.env.NODE_ENV === "development" && <DevReviewOverlay />}
      </body>
    </html>
  );
}
