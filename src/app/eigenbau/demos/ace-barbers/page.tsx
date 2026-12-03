import type { Metadata } from "next";
import { AceBarbersEigenbau } from "@/components/eigenbau/AceBarbersEigenbau";

export const metadata: Metadata = {
  title: "Ace Barbers – Barbershop-Designvorschau (1:1 Eigenbau)",
  description:
    "100 % eigener Next.js-Nachbau des monochromen Barbershop-Designs Ace Barbers mit 8 Leistungen, 6er-Galerie, 6er-Team und 3-Schritte-Terminwahl.",
  robots: { index: false, follow: false },
};

export default function AceBarbersEigenbauPage() {
  return <AceBarbersEigenbau />;
}
