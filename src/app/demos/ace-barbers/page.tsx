import type { Metadata } from "next";
import { AceBarbersEigenbau } from "@/components/eigenbau/AceBarbersEigenbau";

export const metadata: Metadata = {
  title: "Ace Barbers – Barbershop-Designvorschau",
  description:
    "Monochromes Barbershop-Design Ace Barbers von MySalonify mit 8 Leistungen, 6er-Galerie, 6er-Team und 3-Schritte-Terminwahl.",
  robots: { index: false, follow: false },
};

export default function AceBarbersDemoPage() {
  return <AceBarbersEigenbau />;
}
