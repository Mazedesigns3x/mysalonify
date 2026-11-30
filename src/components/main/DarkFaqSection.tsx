"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { mainSiteCopy } from "@/data/content";
import { SectionHeading } from "./UiPrimitives";

export function DarkFaqSection() {
  const { faq } = mainSiteCopy;
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="mx-auto max-w-[1440px] px-5 py-[50px] lg:px-10 lg:py-[100px]"
    >
      <div className="mx-auto flex max-w-[1360px] flex-col items-center gap-[48px] lg:gap-[60px]">
        <SectionHeading
          eyebrow={faq.eyebrow}
          title={faq.headline}
          align="center"
        />

        {/* Exact 81ed1df FAQ Container: max-w-[1000px] gap:20px */}
        <div className="flex w-full max-w-[1000px] flex-col gap-[16px] sm:gap-[20px]">
          {faq.items.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.question}
                className="rounded-[26px] border border-white/[0.06] bg-white/5 p-5 transition-colors duration-200 hover:bg-white/[0.07] sm:rounded-[30px] sm:p-6"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <h3 className="font-[family-name:var(--font-unbounded)] text-[15px] leading-[23px] font-light tracking-[-0.32px] text-white sm:text-[16px] sm:leading-[24px]">
                    {item.question}
                  </h3>
                  {/* Exact 81ed1df 34x34 #ADFFFF r:10px toggle button */}
                  <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[10px] bg-[#ADFFFF] text-[#0A0A0A] transition-transform duration-300">
                    <Plus
                      className={`h-[18px] w-[18px] transition-transform duration-300 ${
                        isOpen ? "rotate-45" : "rotate-0"
                      }`}
                      strokeWidth={2.4}
                    />
                  </span>
                </button>

                {isOpen && (
                  <div className="mt-5 max-w-[820px] text-[15px] leading-[24px] font-normal text-white/65 sm:text-[16px]">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
