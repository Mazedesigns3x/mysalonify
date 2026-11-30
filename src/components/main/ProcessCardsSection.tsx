import { mainSiteCopy } from "@/data/content";
import { getMediaSlot } from "@/lib/media";
import { Reveal } from "./Reveal";
import { AccentPillButton, SectionHeading } from "./UiPrimitives";

const STEP_SLOTS = ["main-pain-phone", "main-process", "main-trust"];

export function ProcessCardsSection() {
  const { process } = mainSiteCopy;

  return (
    <section
      id="ablauf"
      className="mx-auto max-w-[1440px] px-5 py-[50px] lg:px-10 lg:py-[100px]"
    >
      <div className="mx-auto flex max-w-[1360px] flex-col gap-[48px] lg:gap-[60px]">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow={process.eyebrow}
            title={process.headline}
            subline={process.subline}
            align="left"
            className="max-w-[920px]"
          />
          <AccentPillButton
            href="#kontakt"
            label="Unverbindlich starten"
            className="shrink-0"
          />
        </div>

        {/* 3-Column Visual Cards (matches 81ed1df Blog Grid 447x398 r:20px p:10px) */}
        <div className="grid grid-cols-1 gap-[10px] md:grid-cols-3">
          {process.steps.map((step, idx) => {
            const slot = getMediaSlot(STEP_SLOTS[idx] || "main-process");
            return (
              <Reveal key={step.step} delayMs={idx * 70}>
                <article className="group relative flex h-[350px] sm:h-[400px] flex-col justify-between overflow-hidden rounded-[22px] p-[12px]">
                  {/* Full-bleed Photo */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={slot.src || "/images/main-process.jpg"}
                    alt={slot.alt}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover brightness-[0.85] contrast-[1.15] transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Exact Top+Bottom Dark Overlay */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      backgroundImage:
                        "linear-gradient(180deg, rgba(10, 10, 10, 0.72) 0%, rgba(10, 10, 10, 0.15) 42%, rgba(10, 10, 10, 0.92) 100%)",
                    }}
                  />

                  {/* Top Pill Tags */}
                  <div className="relative z-10 flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex items-center rounded-[68px] bg-[#0A0A0A]/75 px-3.5 py-1 text-[11px] leading-[18px] font-bold tracking-[0.04em] text-[#ADFFFF] uppercase backdrop-blur-md">
                      Schritt {step.step}
                    </span>
                    <span className="inline-flex items-center rounded-[68px] bg-[#0A0A0A]/75 px-3.5 py-1 text-[11px] leading-[18px] font-bold tracking-[0.04em] text-white/90 uppercase backdrop-blur-md">
                      {step.duration}
                    </span>
                  </div>

                  {/* Bottom Glass Content Box (matches 81ed1df Heading Wrapper r:10px p:10px) */}
                  <div className="relative z-10 rounded-[14px] border border-white/10 bg-[#0A0A0A]/75 p-4 backdrop-blur-md">
                    <h3 className="font-[family-name:var(--font-unbounded)] text-[16px] leading-[24px] font-light tracking-[-0.32px] text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[21px] text-white/75">
                      {step.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
