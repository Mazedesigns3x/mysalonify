import Link from "next/link";
import { mainSiteCopy } from "@/data/content";
import { getMediaSlot } from "@/lib/media";
import { AccentPillButton } from "./UiPrimitives";

export function HeroSection() {
  const { hero } = mainSiteCopy;
  const heroMedia = getMediaSlot("main-hero");
  const circleMedia = getMediaSlot("main-pain-craft");

  const tickerText =
    "MySalonify • Für Friseursalons & Barbershops • 5 Live-Demos • Handy-Vorschau in 3 Werktagen •";

  return (
    <section
      id="start"
      className="relative flex flex-col items-center overflow-hidden pt-[104px] lg:pt-[134px]"
    >
      {/* Ambient cyan bottom glow rising behind hero media (exact 81ed1df linear-gradient) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[240px] bottom-0 z-0 lg:top-[310px]"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(104, 185, 185, 0) 16.354%, rgba(173, 255, 255, 0.72) 77.355%)",
        }}
      />

      {/* Hero Heading Content — tightened so Media Stage & Giant Ticker appear above the fold on 1440x900 */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-center gap-[24px] px-5 lg:gap-[30px] lg:px-10">
        <div className="flex w-full flex-col items-center gap-[12px] text-center">
          {/* Eyebrow Row with signature #ADFFFF mark */}
          <p className="flex flex-wrap items-center justify-center gap-2 text-[11px] leading-[22px] font-bold tracking-[0.04em] text-white uppercase">
            <mark className="rounded-[5px] bg-[#ADFFFF] px-[7px] py-[2px] text-[11px] leading-[18px] font-bold text-[#0A0A0A]">
              MYSALONIFY
            </mark>
            <span>{hero.eyebrow}</span>
          </p>

          {/* Signature Headline Row: exact 36px/36px on 390/768, 56px/56px on lg, 62px/58px on xl (fits 3 compact lines!) */}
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

          {/* Subheadline */}
          <p className="mt-1 max-w-[760px] text-[15px] leading-[23px] font-normal tracking-[-0.2px] text-white/85 lg:text-[17px] lg:leading-[26px] lg:tracking-[-0.34px]">
            {hero.subline}
          </p>
        </div>

        {/* CTA Row */}
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <AccentPillButton href="#demos" label={hero.primaryCta} />
          <Link
            href="#kontakt"
            prefetch={false}
            className="inline-flex h-[50px] items-center justify-center rounded-[30px] border border-white/15 bg-[#0A0A0A]/75 px-7 font-[family-name:var(--font-unbounded)] text-[11px] leading-[24px] font-normal tracking-[-0.1px] text-white uppercase backdrop-blur-md transition hover:border-[#ADFFFF]/60 hover:text-[#ADFFFF] sm:text-[12px]"
          >
            {hero.secondaryCta}
          </Link>
        </div>
      </div>

      {/* Full-Bleed Media Wrapper with Giant Ticker Marquee & Bottom #0A0A0A Fade (matches 81ed1df stage) */}
      <div className="relative z-10 mt-[28px] w-full overflow-hidden lg:mt-[34px]">
        <div className="relative mx-auto h-[320px] w-full max-w-[1440px] overflow-hidden sm:h-[460px] lg:h-[760px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={heroMedia.src || "/images/main-hero.jpg"}
            alt={heroMedia.alt}
            className="h-full w-full object-cover object-center brightness-[0.82] contrast-[1.06]"
          />

          {/* Subtle top blend */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[100px]"
            style={{
              backgroundImage:
                "linear-gradient(180deg, rgba(10, 10, 10, 0.52) 0%, rgba(10, 10, 10, 0) 100%)",
            }}
          />

          {/* Giant Scrolling Hero Ticker Overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden py-4"
          >
            <div className="ms-marquee-track items-center gap-12">
              {[0, 1, 2, 3].map((idx) => (
                <span
                  key={idx}
                  className="shrink-0 pr-12 font-[family-name:var(--font-unbounded)] text-[40px] leading-none font-normal tracking-[-2px] text-white/90 drop-shadow-[0_6px_30px_rgba(0,0,0,0.65)] sm:text-[72px] lg:text-[108px] lg:tracking-[-4px]"
                >
                  {tickerText}
                </span>
              ))}
            </div>
          </div>

          {/* Exact Bottom Gradient Overlay melting into #0A0A0A */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[160px] lg:h-[182px]"
            style={{
              backgroundImage:
                "linear-gradient(180deg, rgba(10, 10, 10, 0) 15%, #0A0A0A 100%)",
            }}
          />
        </div>
      </div>
    </section>
  );
}
