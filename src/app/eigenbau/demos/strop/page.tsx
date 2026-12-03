import type { Metadata } from "next";
import { StropEigenbau } from "@/components/eigenbau/StropEigenbau";

export const metadata: Metadata = {
  title: "Strop – Barbershop-Designvorschau (1:1 Eigenbau)",
  description:
    "100 % eigener Next.js-Nachbau des Dark-Editorial Barbershop-Designs Strop mit 6 Leistungen, 4 Aufsätzen, 4 Barbieren, 9 Looks und FAQ.",
  robots: { index: false, follow: false },
};

export default function StropEigenbauPage() {
  return <StropEigenbau />;
}
