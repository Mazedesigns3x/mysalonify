"use client";

import { useState } from "react";
import { ChevronDown, Clock } from "lucide-react";
import type { DemoServiceItem } from "@/data/content";
import { SalonImage } from "@/components/SalonImage";

const SERVICE_SLOTS = ["d5-gallery-1", "d5-gallery-2", "d5-gallery-3", "d5-about"];

export function SilenusServicesShowcase({
  services,
}: {
  services: DemoServiceItem[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="grid items-start gap-8 lg:grid-cols-12">
      <div className="divide-y divide-[#3B3B3B] border-y border-[#3B3B3B] lg:col-span-7">
        {services.map((svc, idx) => {
          const isOpen = activeIndex === idx;
          return (
            <div key={svc.name} className="py-5">
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 text-left"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-[family-name:var(--font-bayon)] text-lg text-[#94785F]">
                    0{idx + 1}
                  </span>
                  <h3
                    className={`font-[family-name:var(--font-bayon)] text-2xl tracking-[0.03em] uppercase transition sm:text-3xl ${
                      isOpen ? "text-[#BB9D81]" : "text-[#DEDEDE] hover:text-[#BB9D81]"
                    }`}
                  >
                    {svc.name}
                  </h3>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <span className="font-[family-name:var(--font-bayon)] text-2xl text-[#BB9D81]">
                    {svc.priceDisplay}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#B0AEAE] transition-transform ${
                      isOpen ? "rotate-180 text-[#BB9D81]" : ""
                    }`}
                  />
                </div>
              </button>

              {isOpen && (
                <div className="mt-3 pl-8 sm:pl-9">
                  <p className="text-sm leading-relaxed text-[#B0AEAE]">
                    {svc.description}
                  </p>
                  <div className="mt-3 flex items-center gap-4 text-xs text-[#94785F]">
                    <span className="inline-flex items-center gap-1.5 uppercase tracking-wider">
                      <Clock className="h-3.5 w-3.5" />
                      {svc.durationMinutes} Minuten
                    </span>
                    <span className="uppercase tracking-wider">
                      Kategorie: {svc.category}
                    </span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="lg:sticky lg:top-20 lg:col-span-5">
        <div className="overflow-hidden border border-[#3B3B3B] bg-[#141414]">
          <SalonImage
            slotId={SERVICE_SLOTS[activeIndex % SERVICE_SLOTS.length]}
            aspectClass="aspect-[4/5]"
          />
          <div className="border-t border-[#3B3B3B] p-6">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#94785F]">
              Ausgewählte Behandlung
            </p>
            <p className="mt-1 font-[family-name:var(--font-bayon)] text-3xl uppercase text-[#BB9D81]">
              {services[activeIndex]?.name}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#B0AEAE]">
              {services[activeIndex]?.description}
            </p>
            <div className="mt-4 flex items-center justify-between border-t border-[#3B3B3B] pt-4 text-sm">
              <span className="text-[#B0AEAE]">
                Dauer: {services[activeIndex]?.durationMinutes} Min.
              </span>
              <span className="font-[family-name:var(--font-bayon)] text-2xl text-[#DEDEDE]">
                {services[activeIndex]?.priceDisplay}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const SILENUS_FAQS = [
  {
    q: "Muss ich vorab einen Termin buchen?",
    a: "Wir empfehlen die Online-Buchung – so ist Ihr Stuhl fest reserviert und Sie haben keine Wartezeit. Freie Slots für denselben Tag sehen Sie direkt im Kalender.",
  },
  {
    q: "Welche Pflegeprodukte verwendet ihr für Bart und Kopfhaut?",
    a: "Wir arbeiten ausschließlich mit milden, pflanzlichen Ölen, beruhigenden Hydrolaten und parfümarmen Rezepturen – ideal auch bei empfindlicher Haut unter dem Bart.",
  },
  {
    q: "Wie läuft ein Bart-Spa & Dampf-Treatment ab?",
    a: "Nach einer sanften Reinigung öffnen wir die Poren mit einem warmen Dampf-Handtuch, pflegen Haut und Barthaar mit einem milden Peeling und schließen mit Konturen-Finish und kaltgepresstem Öl ab.",
  },
  {
    q: "Schneidet ihr auch längeres Herrenhaar oder Locken?",
    a: "Ja. Unser Team ist sowohl auf präzise Kurzhaarschnitte als auch auf schulterlanges oder gelocktes Herrenhaar mit natürlichem Fall spezialisiert.",
  },
  {
    q: "Bis wann kann ich einen Termin kostenfrei verschieben?",
    a: "Termine lassen sich bis zu 24 Stunden vorher bequem über den Link in Ihrer Bestätigung verschieben oder stornieren.",
  },
];

export function SilenusFaqAccordion() {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <div className="divide-y divide-[#3B3B3B] border-y border-[#3B3B3B]">
      {SILENUS_FAQS.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={item.q} className="py-5">
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? -1 : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 text-left"
            >
              <span className="text-base font-medium text-[#DEDEDE] sm:text-lg">
                {item.q}
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#BB9D81] transition-transform ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#B0AEAE]">
                {item.a}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
