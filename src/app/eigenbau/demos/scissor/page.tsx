import type { Metadata } from "next";
import { ScissorEigenbau } from "@/components/eigenbau/ScissorEigenbau";

export const metadata: Metadata = {
  title: "Scissor – Designvorschau für ein Haarstudio (1:1 Eigenbau)",
  description:
    "100 % eigener Next.js-Nachbau des modernen Haarstudio-Designs Scissor mit 11 Sektionen, Vorher/Nachher-Slider und Akkordeons.",
  robots: { index: false, follow: false },
};

export default function ScissorEigenbauPage() {
  return <ScissorEigenbau />;
}
