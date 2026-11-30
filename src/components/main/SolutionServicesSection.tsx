import Link from "next/link";
import { ArrowUpRight, CalendarCheck2, Palette, Smartphone, Zap } from "lucide-react";
import { mainSiteCopy } from "@/data/content";
import { Reveal } from "./Reveal";
import { AccentPillButton, SectionHeading } from "./UiPrimitives";

const PILLAR_ICONS = [Palette, Smartphone, CalendarCheck2, Zap];

export function SolutionServicesSection() {
  const { solution } = mainSiteCopy;

  return (
    <section
      id="loesung"
      className="mx-auto max-w-[1440px] px-5 py-[50px] lg:px-10 lg:pt-[120px] lg:pb-[100px]"
    >
      <div className="mx-auto flex max-w-[1360px] flex-col gap-[48px] lg:gap-[60px]">
        {/* Top Row: Left 2-Lines Heading + Right AccentPillButton */}
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow={solution.eyebrow}
            title={solution.headline}
            subline={solution.subline}
            align="left"
            className="max-w-[920px]"
          />
          <AccentPillButton
            href="#demos"
            label="Alle 5 Demos ansehen"
            className="shrink-0"
          />
        </div>

        {/* 2x2 Elevated Card Grid (exact 81ed1df Section - Services bg:#1F1D1D r:30px p:20px gap:10px) */}
        <div className="grid grid-cols-1 gap-[10px] md:grid-cols-2">
          {solution.pillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            return (
              <Reveal key={pillar.title} delayMs={idx * 60}>
                <Link
                  href={idx === 0 ? "#demos" : idx === 3 ? "#ablauf" : "#kontakt"}
                  className="group flex h-full min-h-[240px] flex-col justify-between rounded-[26px] border border-white/[0.05] bg-[#1F1D1D] p-5 transition-all duration-300 hover:border-[#ADFFFF]/35 hover:bg-[#252222] sm:min-h-[320px] sm:rounded-[30px] sm:p-7"
                >
                  <div className="flex flex-col gap-5">
                    <div className="flex h-[56px] w-[56px] items-center justify-center rounded-[20px] bg-white/5 text-[#ADFFFF] transition-colors duration-300 group-hover:bg-[#ADFFFF] group-hover:text-[#0A0A0A]">
                      <Icon className="h-6 w-6" strokeWidth={1.8} />
                    </div>
                    <h3 className="font-[family-name:var(--font-unbounded)] text-[20px] leading-[26px] font-normal tracking-[-0.1px] text-white">
                      {pillar.title}
                    </h3>
                    <p className="max-w-[560px] text-[15px] leading-[24px] font-normal text-white/60 sm:text-[16px]">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-3 pt-2">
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
