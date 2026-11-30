import { SectionHeading } from "./UiPrimitives";

const INTEGRATIONS = [
  "Treatwell",
  "Planity",
  "Shore",
  "TIMIFY",
  "studiolution",
  "Phorest",
  "Google Maps",
  "WhatsApp Business",
];

export function BookingIntegrationsSection() {
  return (
    <section className="mx-auto max-w-[1440px] overflow-hidden px-5 py-[50px] lg:px-10 lg:py-[90px]">
      <div className="flex flex-col items-center gap-[32px]">
        <SectionHeading
          eyebrow="Nahtlose Einbindung"
          title="Funktioniert mit Ihrem Buchungssystem"
          
          align="center"
        />

        {/* Continuous Ticker Strip (matches 81ed1df Section - Brands r:30px) */}
        <div className="relative w-full max-w-[1360px] overflow-hidden rounded-[30px] border border-white/[0.06] bg-white/[0.02] py-5">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#0A0A0A] to-transparent sm:w-28"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#0A0A0A] to-transparent sm:w-28"
          />

          <div className="ms-marquee-track-fast items-center gap-4">
            {[...INTEGRATIONS, ...INTEGRATIONS].map((tool, i) => (
              <div
                key={`${tool}-${i}`}
                className="flex h-[68px] shrink-0 items-center justify-center rounded-[20px] border border-white/10 bg-white/5 px-8 font-[family-name:var(--font-unbounded)] text-[15px] font-normal tracking-[-0.3px] text-white/85 transition hover:border-[#ADFFFF]/40 hover:text-[#ADFFFF]"
              >
                {tool}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
