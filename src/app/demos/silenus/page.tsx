import type { Metadata } from "next";
import { SilenusEigenbau } from "@/components/eigenbau/SilenusEigenbau";

export const metadata: Metadata = {
  title: "Silenus – Barbershop-Designvorschau",
  description:
    "Dark-Bronze Barbershop-Design Silenus von MySalonify mit 6 Bild-Leistungskarten, 4er-Team, Stimmen, FAQ und Terminformular.",
  robots: { index: false, follow: false },
};

export default function SilenusDemoPage() {
  return <SilenusEigenbau />;
}
