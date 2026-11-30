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

interface HomePageProps {
  searchParams: Promise<{ vorlage?: string; paket?: string }>;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams;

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
        defaultTemplate={params.vorlage}
        defaultPackage={params.paket}
      />
    </div>
  );
}
