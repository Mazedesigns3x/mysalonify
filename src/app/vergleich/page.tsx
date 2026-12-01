import type { Metadata } from "next";
import { VergleichClient } from "@/components/eigenbau/VergleichClient";

export const metadata: Metadata = {
  title: "Interner Vergleich: Framer vs. Eigenbau",
  description:
    "Interne Vergleichsseite von MySalonify: Original-Framer-Vorschau neben dem 100 % eigenen Next.js-Code.",
  robots: { index: false, follow: false },
};

export default function VergleichPage() {
  return <VergleichClient />;
}
