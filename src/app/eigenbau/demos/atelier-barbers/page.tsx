import type { Metadata } from "next";
import { AtelierBarbersEigenbau } from "@/components/eigenbau/AtelierBarbersEigenbau";

export const metadata: Metadata = {
  title: "Atelier Barbers – Eigenbau-Vorschau",
  description:
    "100 % eigener Next.js-Nachbau des Dark-&-Gold Barbershop-Designs Atelier Barbers.",
  robots: { index: false, follow: false },
};

export default function AtelierBarbersEigenbauPage() {
  return <AtelierBarbersEigenbau />;
}
