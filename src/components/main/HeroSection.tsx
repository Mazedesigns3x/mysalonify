import Link from "next/link";
import { mainSiteCopy } from "@/data/content";
import { getMediaSlot } from "@/lib/media";
import { AccentPillButton } from "./UiPrimitives";

export function HeroSection() {
  const { hero } = mainSiteCopy;
  const circleMedia = getMediaSlot("main-pain-craft");

  return (
    <section
      id="start"
      className="relative flex flex-col items-center overflow-hidden pt-[108px] pb-[44px] lg:pt-[142px] lg:pb-[72px]"
    >
      {/* Ambient cyan glow fading cleanly into the designs section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[140px] bottom-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 50% 100%, rgba(173, 255, 255, 0.22) 0%, rgba(104, 185, 185, 0.06) 52%, transparent 78%)",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-center gap-[24px] px-5 lg:gap-[30px] lg:px-10">
        <div className="flex w-full flex-col items-center gap-[14px] text-center">
          {/* Eyebrow Row without DACH-Raum */}
          <p className="flex flex-wrap items-center justify-center gap-2 text-[11px] leading-[22px] font-bold tracking-[0.04em] text-white uppercase">
            <mark className="rounded-[5px] bg-[#ADFFFF] px-[7px] py-[2px] text-[11px] leading-[18px] font-bold text-[#0A0A0A]">
              MYSALONIFY
            </mark>
            <span>Für Friseursalons, Barbershops &amp; Beauty-Studios</span>
          </p>

          {/* Signature Headline Row */}
          <h1 className="mx-auto max-w-[1060px] font-[family-name:var(--font-unbounded)] text-[36px] leading-[36px] font-normal tracking-[-1.8px] text-white lg:text-[58px] lg:leading-[58px] lg:tracking-[-2.6px] xl:text-[62px] xl:leading-[60px] xl:tracking-[-2.8px]">
            <span className="sr-only">{hero.headline}</span>
            <span
              aria-hidden="true"
              className="flex flex-wrap items-center justify-center gap-x-[10px] gap-y-[8px] lg:gap-x-[14px] lg:gap-y-[10px]"
            >
              <span>Ihr</span>
              <span>Handwerk</span>
              <span>am</span>
              <span>Stuhl</span>
              <span>ist</span>
              <span className="inline-flex rotate-[2.5deg] items-center bg-[#ADFFFF] px-2.5 py-0.5 text-[#0A0A0A] lg:px-3.5 lg:py-1">
                <span className="-rotate-[2.5deg]">erstklassig.</span>
              </span>
              <span>Ihre</span>
              <span className="inline-flex h-[42px] w-[42px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#ADFFFF] p-[2.5px] shadow-[0_0_24px_rgba(173,255,255,0.35)] lg:h-[64px] lg:w-[64px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={circleMedia.src || "/images/main-pain-craft.jpg"}
                  alt=""
                  className="h-full w-full -rotate-[12deg] scale-110 rounded-full object-cover"
                />
              </span>
              <span>Website</span>
              <span>sollte</span>
              <span>es</span>
              <span>auch</span>
              <span>sein.</span>
            </span>
          </h1>

          {/* Short, punchy subheadline */}
          <p className="mt-1 max-w-[600px] text-[15px] leading-[23px] font-normal tracking-[-0.2px] text-white/80 lg:text-[17px] lg:leading-[26px] lg:tracking-[-0.3px]">
            Ihre mobil-perfekte Salon-Website mit eigenem Buchungslink – ohne Technik-Stress und in 3 Werktagen als fertige Vorschau.
          </p>
        </div>

        {/* CTA Row */}
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <AccentPillButton href="#demos" label="Designs ansehen" />
          <Link
            href="#kontakt"
            prefetch={false}
            className="inline-flex h-[50px] items-center justify-center rounded-[30px] border border-white/15 bg-[#0A0A0A]/75 px-7 font-[family-name:var(--font-unbounded)] text-[11px] leading-[24px] font-normal tracking-[-0.1px] text-white uppercase backdrop-blur-md transition hover:border-[#ADFFFF]/60 hover:text-[#ADFFFF] sm:text-[12px]"
          >
            {hero.secondaryCta}
          </Link>
        </div>
      </div>
    </section>
  );
}
