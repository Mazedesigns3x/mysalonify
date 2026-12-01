import { MainNavbar } from "@/components/main/MainNavbar";
import { HeroSection } from "@/components/main/HeroSection";
import { DemoShowcaseSection } from "@/components/main/DemoShowcaseSection";
import { BookingIntegrationsSection } from "@/components/main/BookingIntegrationsSection";
import { AboutPainSection } from "@/components/main/AboutPainSection";
import { SolutionServicesSection } from "@/components/main/SolutionServicesSection";
import { TrustSection } from "@/components/main/TrustSection";
import { PricingSection } from "@/components/main/PricingSection";
import { BentoHighlightsSection } from "@/components/main/BentoHighlightsSection";
import { ProcessCardsSection } from "@/components/main/ProcessCardsSection";
import { DarkFaqSection } from "@/components/main/DarkFaqSection";
import { FooterContactSection } from "@/components/main/FooterContactSection";

const DESIGN_SLUG_TO_TEMPLATE: Record<string, string> = {
  "atelier-barbers": "Kronenklinge",
  scissor: "Atelier Lichtblick",
  strop: "Kiezschnitt",
  "ace-barbers": "Berliner Klassik",
  silenus: "Nordkante",
};

interface HomePageProps {
  searchParams: Promise<{ vorlage?: string; design?: string; paket?: string }>;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams;
  const resolvedTemplate =
    params.vorlage ||
    (params.design ? DESIGN_SLUG_TO_TEMPLATE[params.design] : undefined);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      <MainNavbar activeHref="/#start" />
      <main>
        <HeroSection />
        <DemoShowcaseSection />
        <BookingIntegrationsSection />
        <AboutPainSection />
        <SolutionServicesSection />
        <TrustSection />
        <PricingSection />
        <BentoHighlightsSection />
        <ProcessCardsSection />
        <DarkFaqSection />
      </main>
      <FooterContactSection
        defaultTemplate={resolvedTemplate}
        defaultPackage={params.paket}
      />
    </div>
  );
}
