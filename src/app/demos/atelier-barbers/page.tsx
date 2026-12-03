import type { Metadata } from "next";
import { AtelierBarbersEigenbau } from "@/components/eigenbau/AtelierBarbersEigenbau";

export const metadata: Metadata = {
  title: "Atelier Barbers – Barbershop-Designvorschau",
  description:
    "Dark-&-Gold Barbershop-Designvorschau Atelier Barbers von MySalonify.",
  robots: { index: false, follow: false },
};

export default function AtelierBarbersDemoPage() {
  return <AtelierBarbersEigenbau />;
}
