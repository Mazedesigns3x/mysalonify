import type { Metadata } from "next";
import { EigenbauHome } from "@/components/eigenbau/EigenbauHome";

export const metadata: Metadata = {
  title: "MySalonify – Eigenbau (100 % eigener Next.js-Code)",
  description:
    "Moderne Websites für Friseursalons und Barbershops im DACH-Raum – 100 % eigener Next.js-Code im direkten Vergleich zur Framer-Vorschau.",
  robots: { index: false, follow: false },
};

export default function EigenbauPage() {
  return <EigenbauHome />;
}
