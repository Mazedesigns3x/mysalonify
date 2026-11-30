import { Eye, Handshake, MessageCircle, ShieldCheck } from "lucide-react";
import { mainSiteCopy } from "@/data/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./UiPrimitives";

const PROMISE_ICONS = [Eye, ShieldCheck, Handshake, MessageCircle];

export function TrustSection() {
  const { trustGuarantee } = mainSiteCopy;

  return (
    <section
      id="vertrauen"
      className="relative overflow-hidden py-[50px] lg:py-[100px]"
    >
      {/* Signature Top Cyan Blurred Glow (exact 81ed1df Section - Testimonial 589x148 blur:67px) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-20px] left-1/2 h-[148px] w-[589px] max-w-[90vw] -translate-x-1/2 rounded-[210px] bg-[#ADFFFF]/35 blur-[67px]"
      />

      {/* Giant Background Display Word (mirrors giant TESTIMONIAL SVG text) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[26px] flex justify-center overflow-hidden select-none"
      >
        <p className="font-[family-name:var(--font-unbounded)] text-[52px] leading-none font-normal tracking-[-0.03em] text-white/[0.06] uppercase sm:text-[96px] lg:text-[148px]">
          VERSPRECHEN
        </p>
      </div>

      <div className="relative z-10 mx-auto flex max-w-[1440px] flex-col items-center gap-[48px] px-5 lg:gap-[60px] lg:px-10">
        <SectionHeading
          eyebrow={trustGuarantee.eyebrow}
          title={trustGuarantee.headline}
          subline={trustGuarantee.subline}
          align="center"
        />

        {/* Glass Promise Cards (styled after 81ed1df Testimonial Cards bg:rgba(13,13,13,0.1) blur:5px r:20px) */}
        <div className="grid w-full max-w-[1360px] grid-cols-1 gap-[12px] md:grid-cols-2">
          {trustGuarantee.promises.map((promise, idx) => {
            const Icon = PROMISE_ICONS[idx % PROMISE_ICONS.length];
            return (
              <Reveal key={promise.title} delayMs={idx * 65}>
                <article className="flex h-full flex-col justify-between gap-6 rounded-[24px] border border-white/10 bg-[#0D0D0D]/55 p-6 backdrop-blur-[8px] transition duration-300 hover:border-[#ADFFFF]/30 sm:p-7">
                  <div className="flex flex-col gap-4">
                    <div className="flex h-[52px] w-[52px] items-center justify-center rounded-[16px] bg-[#ADFFFF]/10 text-[#ADFFFF]">
                      <Icon className="h-6 w-6" strokeWidth={1.8} />
                    </div>
                    <h3 className="font-[family-name:var(--font-unbounded)] text-[19px] leading-[26px] font-normal tracking-[-0.2px] text-white">
                      {promise.title}
                    </h3>
                    <p className="text-[16px] leading-[26px] tracking-[-0.2px] text-white/80">
                      {promise.description}
                    </p>
                  </div>

                  <div className="border-t border-white/10 pt-4">
                    <div className="flex items-center justify-between">
                      <span className="font-[family-name:var(--font-unbounded)] text-[12px] font-medium text-white">
                        MySalonify Standard
                      </span>
                      <span className="text-[11px] font-bold tracking-[0.06em] text-[#ADFFFF] uppercase">
                        0{idx + 1} / 04
                      </span>
                    </div>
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
