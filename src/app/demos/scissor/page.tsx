import type { Metadata } from "next";
import { ScissorEigenbau } from "@/components/eigenbau/ScissorEigenbau";

export const metadata: Metadata = {
  title: "Scissor – Designvorschau für ein Haarstudio",
  description:
    "Modernes Editorial-Haarstudio-Design Scissor von MySalonify mit 11 Sektionen, Vorher/Nachher-Slider und Akkordeons.",
  robots: { index: false, follow: false },
};

export default function ScissorDemoPage() {
  return <ScissorEigenbau />;
}
