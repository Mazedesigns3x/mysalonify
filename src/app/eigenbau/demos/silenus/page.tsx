import type { Metadata } from "next";
import { SilenusEigenbau } from "@/components/eigenbau/SilenusEigenbau";

export const metadata: Metadata = {
  title: "Silenus – Barbershop-Designvorschau (1:1 Eigenbau)",
  description:
    "100 % eigener Next.js-Nachbau des Dark-Bronze Barbershop-Designs Silenus mit 6 Bild-Leistungskarten, 4er-Team, Stimmen, FAQ und Terminformular.",
  robots: { index: false, follow: false },
};

export default function SilenusEigenbauPage() {
  return <SilenusEigenbau />;
}
