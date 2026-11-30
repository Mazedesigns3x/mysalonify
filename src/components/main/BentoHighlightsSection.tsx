import { getMediaSlot } from "@/lib/media";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./UiPrimitives";

const BENTO_PILLS = [
  { label: "Mobil-perfekt", rotate: "-rotate-3" },
  { label: "0 % Provision", rotate: "rotate-2" },
  { label: "WhatsApp-Start", rotate: "-rotate-2" },
  { label: "5 Live-Demos", rotate: "rotate-3" },
  { label: "3 Tage Vorschau", rotate: "-rotate-1" },
  { label: "Direkter Kontakt", rotate: "rotate-2" },
];

export function BentoHighlightsSection() {
  const photo1 = getMediaSlot("main-pain-craft");
  const photo2 = getMediaSlot("main-solution-mobile");

  return (
    <section className="mx-auto max-w-[1440px] px-5 py-[50px] lg:px-10 lg:py-[100px]">
      <div className="mx-auto flex max-w-[1360px] flex-col gap-[48px] lg:gap-[60px]">
        <SectionHeading
          eyebrow="Warum MySalonify"
          title="Auf einen Blick"
          subline="Klar gebaut für den echten Salon-Alltag: schnell, verständlich und ohne Agentur-Umwege."
          align="left"
        />

        {/* Exact 2-Row Asymmetric Bento Grid (matches 81ed1df 880/470 + 645/705 gap:10px h:460px) */}
        <div className="flex flex-col gap-[10px]">
          {/* Row 1: 880fr Photo Card + 470fr #1F1D1D Dark Stat Card */}
          <div className="grid grid-cols-1 gap-[10px] lg:grid-cols-[880fr_470fr]">
            <Reveal>
              <div className="relative flex min-h-[290px] sm:min-h-[270px] sm:min-h-[340px] flex-col justify-end gap-5 overflow-hidden rounded-[30px] p-[26px] sm:p-[30px] lg:min-h-[460px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo1.src || "/images/main-pain-craft.jpg"}
                  alt={photo1.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    backgroundImage:
                      "linear-gradient(243deg, rgba(10, 10, 10, 0.15) 20%, rgba(10, 10, 10, 0.92) 84%)",
                  }}
                />
                <div className="relative z-10 flex flex-col gap-2">
                  <p className="font-[family-name:var(--font-unbounded)] text-[56px] leading-[1.05] font-normal text-white sm:text-[80px] lg:text-[92px]">
                    3 Tage
                  </p>
                  <p className="font-[family-name:var(--font-unbounded)] text-[16px] leading-[24px] font-normal tracking-[-0.4px] text-[#ADFFFF] uppercase sm:text-[20px]">
                    Bis zur fertigen Handy-Vorschau
                  </p>
                </div>
                <p className="relative z-10 max-w-[680px] text-[15px] leading-[24px] text-white/80 sm:text-[16px]">
                  Nach Eingang Ihrer Preisliste, Öffnungszeiten und Fotos bauen wir Ihre komplette Salon-Website innerhalb von 3 Werktagen zum Prüfen auf dem eigenen Smartphone.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={70}>
              <div className="flex min-h-[270px] sm:min-h-[340px] flex-col justify-between rounded-[30px] border border-white/[0.06] bg-[#1F1D1D] p-[26px] sm:p-[30px] lg:min-h-[460px]">
                <div className="flex flex-col gap-2">
                  <p className="font-[family-name:var(--font-unbounded)] text-[56px] leading-[1.05] font-normal text-white sm:text-[80px] lg:text-[92px]">
                    10 Min
                  </p>
                  <p className="font-[family-name:var(--font-unbounded)] text-[16px] leading-[24px] font-normal tracking-[-0.4px] text-[#ADFFFF] uppercase sm:text-[20px]">
                    Ihr Zeitaufwand per WhatsApp
                  </p>
                </div>
                <p className="text-[15px] leading-[24px] text-white/75 sm:text-[16px]">
                  Kein langes Briefing, kein Baukasten-Frust am Sonntagabend: Preisliste abfotografieren, Buchungslink schicken — den kompletten Aufbau übernehmen wir.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Row 2: 645fr Image + Floating Cyan Pill Cluster + 705fr Bright #ADFFFF Accent Stat Card */}
          <div className="grid grid-cols-1 gap-[10px] lg:grid-cols-[645fr_705fr]">
            <Reveal delayMs={40}>
              <div className="relative flex min-h-[290px] sm:min-h-[270px] sm:min-h-[340px] items-center justify-center overflow-hidden rounded-[30px] p-6 lg:min-h-[460px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo2.src || "/images/main-solution-mobile.jpg"}
                  alt={photo2.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover brightness-[0.45]"
                />
                <div className="relative z-10 flex max-w-[460px] flex-wrap items-center justify-center gap-3">
                  {BENTO_PILLS.map((pill) => (
                    <span
                      key={pill.label}
                      className={`${pill.rotate} inline-flex items-center rounded-[20px] bg-[#ADFFFF] px-5 py-2.5 text-[15px] leading-[22px] font-medium text-[#0A0A0A] shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition-transform duration-300 hover:scale-105`}
                    >
                      {pill.label}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={100}>
              <div className="flex min-h-[290px] sm:min-h-[270px] sm:min-h-[340px] flex-col justify-between rounded-[30px] bg-[#ADFFFF] p-[26px] text-[#0A0A0A] sm:p-[30px] lg:min-h-[460px]">
                <div className="flex flex-col gap-2">
                  <p className="font-[family-name:var(--font-unbounded)] text-[16px] leading-[24px] font-normal tracking-[-0.4px] text-[#0A0A0A] uppercase sm:text-[20px]">
                    Eigene Website statt Portal-Abhängigkeit
                  </p>
                  <p className="font-[family-name:var(--font-unbounded)] text-[64px] leading-[1.05] font-normal text-[#0A0A0A] sm:text-[84px] lg:text-[96px]">
                    0 %
                  </p>
                </div>
                <p className="max-w-[600px] text-[15px] leading-[24px] font-medium text-[#0A0A0A]/85 sm:text-[16px]">
                  Statt 35 % Marktplatz-Neukundenprovision und Konkurrenz-Anzeigen unter Ihrem Profil buchen Gäste direkt über Ihren eigenen Website-Link — Ihre Marke bleibt im Mittelpunkt.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
