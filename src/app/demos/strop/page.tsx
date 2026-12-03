import type { Metadata } from "next";
import { StropEigenbau } from "@/components/eigenbau/StropEigenbau";

export const metadata: Metadata = {
  title: "Strop – Barbershop-Designvorschau",
  description:
    "Dark-Editorial Barbershop-Design Strop von MySalonify mit 6 Leistungen, 4 Aufsätzen, 4 Barbieren, 9 Looks und FAQ.",
  robots: { index: false, follow: false },
};

export default function StropDemoPage() {
  return <StropEigenbau />;
}
