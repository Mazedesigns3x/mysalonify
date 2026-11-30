"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { mainSiteCopy, PricingOption } from "@/data/content";
import { Reveal } from "./Reveal";
import { AccentPillButton, SectionHeading } from "./UiPrimitives";

function PricingCard({ option }: { option: PricingOption }) {
  return (
    <article
      className={`relative flex h-full flex-col justify-between gap-[28px] overflow-hidden rounded-[30px] p-[26px_20px_20px] transition-all duration-300 ${
        option.recommended
          ? "border border-[#ADFFFF]/50 bg-white/[0.12] shadow-[0_0_40px_rgba(173,255,255,0.08)]"
          : "border border-white/[0.08] bg-white/10 hover:border-white/20"
      }`}
    >
      {/* Signature #ADFFFF Best Value Corner Ribbon (matches 81ed1df Growth card) */}
      {option.recommended && (
        <span className="absolute top-0 right-0 rounded-bl-[16px] bg-[#ADFFFF] px-3.5 py-1.5 text-[11px] leading-[18px] font-bold tracking-[0.04em] text-[#0A0A0A] uppercase">
          {option.badge}
        </span>
      )}

      <div className="flex flex-col gap-5">
        <div className="flex flex-col items-start gap-3">
          <span className="inline-flex rounded-[40px] bg-white/10 px-[15px] py-[5px] font-[family-name:var(--font-unbounded)] text-[11px] leading-[22px] font-normal tracking-[-0.1px] text-white uppercase">
            {option.name}
          </span>

          {/* Exact 81ed1df Price Row: Unbounded 50px/40px w600 ls:-2.5px #ADFFFF */}
          <div className="mt-1 flex flex-wrap items-baseline gap-2">
            <span className="font-[family-name:var(--font-unbounded)] text-[42px] leading-[40px] font-semibold tracking-[-2px] text-[#ADFFFF] sm:text-[50px] sm:tracking-[-2.5px]">
              {option.oneTimePriceEurNet} €
            </span>
            <span className="text-[14px] leading-[22px] text-white/70">
              einmalig netto
            </span>
          </div>

          <p className="text-[15px] leading-[22px] font-medium text-white">
            {option.monthlyLabel}
          </p>
          <p className="text-[13px] leading-[20px] text-white/65">
            {option.promoNote}
          </p>
        </div>

        <ul className="flex flex-col gap-3 border-t border-white/10 pt-5">
          {option.features.map((feat) => (
            <li
              key={feat}
              className="flex items-start gap-2.5 text-[15px] leading-[22px] text-white/90"
            >
              <Check className="mt-1 h-4 w-4 shrink-0 text-[#ADFFFF]" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      <AccentPillButton
        href={`/?paket=${encodeURIComponent(option.name)}#kontakt`}
        label={option.cta}
        size="sm"
        fullWidth
      />
    </article>
  );
}

export function PricingSection() {
  const { pricing } = mainSiteCopy;
  const [mode, setMode] = useState<"kombi" | "einzel">("kombi");

  const kombiOptions = pricing.options.filter((o) => o.id !== "einzelkauf");
  const einzelOption = pricing.options.find((o) => o.id === "einzelkauf");

  return (
    <section
      id="preise"
      className="mx-auto max-w-[1440px] px-5 py-[50px] lg:px-10 lg:py-[100px]"
    >
      <div className="mx-auto flex max-w-[1360px] flex-col items-center gap-[40px]">
        <SectionHeading
          eyebrow={pricing.pilotBadge}
          title={pricing.headline}
          subline={pricing.subline}
          align="center"
        />

        {/* Signature Toggle Switch (matches 81ed1df bg:rgba(255,255,255,0.05) r:35px p:2px) */}
        <div className="flex flex-col items-center gap-2.5">
          <div
            role="tablist"
            aria-label="Preismodell wählen"
            className="inline-flex items-center rounded-[35px] border border-white/10 bg-white/5 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "kombi"}
              onClick={() => setMode("kombi")}
              className={`rounded-[30px] px-5 py-2 font-[family-name:var(--font-unbounded)] text-[11px] leading-[20px] font-normal tracking-[-0.1px] uppercase transition-all ${
                mode === "kombi"
                  ? "bg-[#ADFFFF] text-[#0A0A0A]"
                  : "text-white/75 hover:text-white"
              }`}
            >
              Kombi-Pakete (399 €)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "einzel"}
              onClick={() => setMode("einzel")}
              className={`rounded-[30px] px-5 py-2 font-[family-name:var(--font-unbounded)] text-[11px] leading-[20px] font-normal tracking-[-0.1px] uppercase transition-all ${
                mode === "einzel"
                  ? "bg-[#ADFFFF] text-[#0A0A0A]"
                  : "text-white/75 hover:text-white"
              }`}
            >
              Einzelkauf ohne Abo (699 €)
            </button>
          </div>
          <p className="text-[13px] text-[#ADFFFF]">
            Pflege Premium: Monate 1–3 gratis bei 12 Monaten Laufzeit
          </p>
        </div>

        {/* 3-Column Pricing Cards Grid (matches 81ed1df Cards gap:10px) */}
        {mode === "kombi" ? (
          <div className="flex w-full flex-col gap-4">
            <div className="grid w-full grid-cols-1 gap-[10px] lg:grid-cols-3">
              {kombiOptions.map((opt, idx) => (
                <Reveal key={opt.id} delayMs={idx * 60}>
                  <PricingCard option={opt} />
                </Reveal>
              ))}
            </div>

            {einzelOption && (
              <div className="flex flex-col items-start justify-between gap-4 rounded-[24px] border border-white/10 bg-white/5 px-6 py-5 sm:flex-row sm:items-center">
                <div>
                  <span className="text-[11px] font-bold tracking-[0.06em] text-[#ADFFFF] uppercase">
                    Lieber komplett ohne Abo?
                  </span>
                  <p className="mt-1 font-[family-name:var(--font-unbounded)] text-[16px] font-normal text-white">
                    {einzelOption.name} —{" "}
                    <span className="text-[#ADFFFF]">
                      {einzelOption.oneTimeLabel}
                    </span>
                  </p>
                  <p className="mt-0.5 text-[14px] text-white/65">
                    {einzelOption.promoNote}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setMode("einzel")}
                  className="shrink-0 rounded-[30px] border border-white/15 bg-white/10 px-5 py-2.5 font-[family-name:var(--font-unbounded)] text-[11px] text-white uppercase transition hover:border-[#ADFFFF] hover:text-[#ADFFFF]"
                >
                  Details anzeigen
                </button>
              </div>
            )}
          </div>
        ) : (
          einzelOption && (
            <div className="grid w-full grid-cols-1 gap-[12px] lg:grid-cols-[1fr_1.2fr]">
              <PricingCard option={einzelOption} />
              <div className="flex flex-col justify-between gap-6 rounded-[30px] border border-white/10 bg-[#1F1D1D] p-7">
                <div>
                  <span className="inline-flex rounded-[39px] bg-white/10 px-3 py-1 text-[11px] font-bold text-[#ADFFFF] uppercase">
                    In jeder Website inklusive
                  </span>
                  <h3 className="mt-4 font-[family-name:var(--font-unbounded)] text-[22px] leading-[28px] font-normal text-white">
                    Exakt dieselbe Qualität — einmalig bezahlt, 0 € im Monat.
                  </h3>
                  <ul className="mt-5 space-y-3">
                    {pricing.includedInEveryWebsite.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[15px] leading-[23px] text-white/85"
                      >
                        <Check className="mt-1 h-4 w-4 shrink-0 text-[#ADFFFF]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => setMode("kombi")}
                  className="w-fit rounded-[30px] border border-white/15 px-5 py-2.5 font-[family-name:var(--font-unbounded)] text-[11px] text-white/80 uppercase transition hover:border-[#ADFFFF] hover:text-[#ADFFFF]"
                >
                  ← Zurück zu den Kombi-Paketen (ab 399 €)
                </button>
              </div>
            </div>
          )
        )}

        {/* Included In Every Website Strip */}
        <div className="w-full rounded-[30px] border border-white/[0.06] bg-white/[0.03] p-6">
          <p className="mb-4 text-[11px] font-bold tracking-[0.06em] text-[#ADFFFF] uppercase">
            In jeder MySalonify-Website enthalten
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {pricing.includedInEveryWebsite.map((item) => (
              <div
                key={item}
                className="flex items-start gap-2.5 text-[14px] leading-[21px] text-white/80"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#ADFFFF]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="max-w-[920px] text-center text-[12px] leading-[19px] text-white/50">
          {pricing.footnote}
        </p>
      </div>
    </section>
  );
}
