import Link from "next/link";
import { ArrowUpRight, CalendarCheck2, Palette, Smartphone, Zap } from "lucide-react";
import { Reveal } from "./Reveal";
import { AccentPillButton, SectionHeading } from "./UiPrimitives";

const SOLUTION_PILLARS = [
  {
    icon: Palette,
    title: "Design auf Salon-Niveau",
    description:
      "5 Designs speziell für Barbershops, Friseure und Beauty-Studios – abgestimmt auf Ihre Farben, Bilder und Preise.",
    href: "#demos",
  },
  {
    icon: Smartphone,
    title: "Perfekt fürs Handy gebaut",
    description:
      "Klare Preisliste, schnelle Ladezeit, Öffnungszeiten, Anfahrt und ein unübersehbarer Termin-Button.",
    href: "#kontakt",
  },
  {
    icon: CalendarCheck2,
    title: "Ihr Buchungssystem bleibt drin",
    description:
      "Treatwell, Planity, Shore, TIMIFY oder studiolution – wir binden Ihren bestehenden Buchungslink direkt ein.",
    href: "#kontakt",
  },
  {
    icon: Zap,
    title: "In 3 Werktagen auf Ihrem Handy",
    description:
      "Kurzer WhatsApp-Fragebogen, Fotos schicken – nach 3 Werktagen prüfen Sie Ihre fertige Vorschau.",
    href: "#ablauf",
  },
];

export function SolutionServicesSection() {
  return (
    <section
      id="loesung"
      className="mx-auto max-w-[1440px] px-5 py-[50px] lg:px-10 lg:pt-[110px] lg:pb-[100px]"
    >
      <div className="mx-auto flex max-w-[1360px] flex-col gap-[44px] lg:gap-[56px]">
        {/* Top Row: Left Heading + Right AccentPillButton */}
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Unsere Lösung"
            title="Ihre neue Salon-Website – schnell, mobil-perfekt und klar."
            subline="Design wählen, Infos per WhatsApp schicken, nach 3 Werktagen auf dem Handy prüfen."
            align="left"
            className="max-w-[860px]"
          />
          <AccentPillButton
            href="#demos"
            label="Alle 5 Designs ansehen"
            className="shrink-0"
          />
        </div>

        {/* 2x2 Elevated Card Grid */}
        <div className="grid grid-cols-1 gap-[10px] md:grid-cols-2">
          {SOLUTION_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.title} delayMs={idx * 60}>
                <Link
                  href={pillar.href}
                  className="group flex h-full min-h-[220px] flex-col justify-between rounded-[26px] border border-white/[0.05] bg-[#1F1D1D] p-5 transition-all duration-300 hover:border-[#ADFFFF]/35 hover:bg-[#252222] sm:min-h-[270px] sm:rounded-[30px] sm:p-7"
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex h-[54px] w-[54px] items-center justify-center rounded-[18px] bg-white/5 text-[#ADFFFF] transition-colors duration-300 group-hover:bg-[#ADFFFF] group-hover:text-[#0A0A0A]">
                      <Icon className="h-6 w-6" strokeWidth={1.8} />
                    </div>
                    <h3 className="font-[family-name:var(--font-unbounded)] text-[20px] leading-[26px] font-normal tracking-[-0.1px] text-white">
                      {pillar.title}
                    </h3>
                    <p className="max-w-[540px] text-[15px] leading-[23px] font-normal text-white/65">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-3 pt-2">
                    <span className="font-[family-name:var(--font-unbounded)] text-[12px] leading-[24px] font-normal tracking-[-0.1px] text-white uppercase transition-colors group-hover:text-[#ADFFFF]">
                      Mehr erfahren
                    </span>
                    <span className="flex h-[28px] w-[28px] items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-all duration-300 group-hover:border-[#ADFFFF] group-hover:bg-[#ADFFFF] group-hover:text-[#0A0A0A]">
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-45" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
