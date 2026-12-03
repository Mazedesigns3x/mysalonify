import type { Metadata } from "next";
import NeuHomeClient from "./neu/NeuHomeClient";

export const metadata: Metadata = {
  title: "MySalonify — Moderne Websites für Friseursalons & Barbershops",
  description:
    "Moderne Websites für Friseursalons und Barbershops in 3 Werktagen — mobil optimiert, mit deinem Buchungslink und klaren Festpreisen.",
};

export default function HomePage() {
  return <NeuHomeClient />;
}
