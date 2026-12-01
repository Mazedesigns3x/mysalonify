"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import type { DemoServiceItem } from "@/data/content";
import { SalonImage } from "@/components/SalonImage";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";

interface ServiceCategoryGroup {
  category: string;
  items: DemoServiceItem[];
}

const CATEGORY_META: Record<
  string,
  { tags: string[]; intro: string; slotId: string }
> = {
  Schnitt: {
    tags: ["Typberatung", "Wäsche & Föhnen", "Alltagstauglich"],
    intro:
      "Präzise Schnitte für jede Haarlänge und Struktur – so geschnitten, dass das Haar auch zu Hause weich fällt.",
    slotId: "d2-gallery-2",
  },
  Farbe: {
    tags: ["Freihand-Balayage", "Glossing", "Soft Highlights"],
    intro:
      "Sanfte Farbverläufe ohne harte Ansätze. Mit individueller Typberatung und farbschonendem Bond-Schutz.",
    slotId: "d2-gallery-1",
  },
  Pflege: {
    tags: ["Bond-Building", "Tiefenpflege", "Glanz-Finish"],
    intro:
      "Aufbauende Pflegebehandlungen für gesundes, geschmeidiges Haar nach Colorationen oder im Alltag.",
    slotId: "d2-gallery-3",
  },
};

export function ScissorServicesAccordion({
  groups,
}: {
  groups: ServiceCategoryGroup[];
}) {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <div className="divide-y divide-[#302C28]/20 border-y border-[#302C28]/20">
      {groups.map((group, idx) => {
        const isOpen = openIndex === idx;
        const meta = CATEGORY_META[group.category] ?? {
          tags: ["Beratung inklusive", "Transparente Preise"],
          intro: "Individuell abgestimmt auf Haarstruktur und Wunsch-Ergebnis.",
          slotId: "d2-gallery-1",
        };

        return (
          <div key={group.category} className="py-7 sm:py-9">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 text-left"
            >
              <div className="flex flex-wrap items-center gap-4 sm:gap-8">
                <h3
                  className={`text-3xl font-medium tracking-[-0.03em] transition sm:text-[42px] sm:leading-[1.08] ${
                    isOpen ? "text-[#735A45]" : "text-[#302C28]"
                  }`}
                >
                  {group.category}
                </h3>
                <div className="hidden flex-wrap gap-2 md:flex">
                  {meta.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-[2px] border border-[#302C28]/15 bg-[#F7F5F0]/60 px-2.5 py-1 text-xs font-medium text-[#6B635B]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition ${
                  isOpen
                    ? "border-[#1F1C19] bg-[#1F1C19] text-[#F7F5F0]"
                    : "border-[#302C28]/25 bg-transparent text-[#302C28] hover:border-[#1F1C19]"
                }`}
              >
                {isOpen ? (
                  <Minus className="h-4 w-4" />
                ) : (
                  <Plus className="h-4 w-4" />
                )}
              </span>
            </button>

            {isOpen && (
              <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <SalonImage
                    slotId={meta.slotId}
                    aspectClass="aspect-[4/5]"
                    className="rounded-[4px]"
                  />
                  <p className="mt-4 text-sm leading-relaxed text-[#6B635B]">
                    {meta.intro}
                  </p>
                </div>

                <div className="divide-y divide-[#302C28]/15 border-t border-[#302C28]/15 lg:col-span-8">
                  {group.items.map((svc) => (
                    <div
                      key={svc.name}
                      className="flex flex-col justify-between gap-3 py-5 sm:flex-row sm:items-center sm:gap-6"
                    >
                      <div className="max-w-xl">
                        <h4 className="text-xl font-medium tracking-[-0.02em] text-[#302C28] sm:text-[24px]">
                          {svc.name}
                        </h4>
                        <p className="mt-1 text-sm leading-relaxed text-[#6B635B]">
                          {svc.description}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-baseline gap-4 sm:flex-col sm:items-end sm:gap-0.5">
                        <span className="text-xl font-medium text-[#302C28] sm:text-2xl">
                          {svc.priceDisplay}
                        </span>
                        <span className="text-xs font-medium text-[#6B635B]">
                          {svc.durationMinutes} Min.
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

const TRANSFORMATION_CASES = [
  {
    id: "balayage",
    tab: "Soft Balayage",
    title: "Sonnengeküsstes Balayage & Glossing",
    stylist: "Hannah Lindner",
    duration: "180 Min.",
    summary:
      "Weicher, handgezeichneter Farbverlauf mit kühlem Glossing und Bond-Schutz – wächst monatelang ohne harte Kante heraus.",
    beforeSlot: "d2-about",
    afterSlot: "d2-gallery-1",
    beforeLabel: "Vorher · Naturton",
    afterLabel: "Nachher · Soft Balayage",
  },
  {
    id: "cut",
    tab: "Schnitt & Blowout",
    title: "Bewegte Stufen & Rundbürsten-Finish",
    stylist: "Miriam Scholz",
    duration: "60 Min.",
    summary:
      "Typgerechter Stufenschnitt mit leichtem Face-Framing und luftigem Blowout für spürbares Volumen ohne tägliches Hitzestyling.",
    beforeSlot: "d2-gallery-1",
    afterSlot: "d2-gallery-2",
    beforeLabel: "Vorher · Klassische Länge",
    afterLabel: "Nachher · Stufen & Blowout",
  },
  {
    id: "care",
    tab: "Glanz & Pflege",
    title: "Bond-Building & Farbauffrischung",
    stylist: "Nora Falk",
    duration: "75 Min.",
    summary:
      "Tiefenwirksame Aufbaupflege für beanspruchte Spitzen kombiniert mit einem sanften Glanz-Glossing.",
    beforeSlot: "d2-gallery-2",
    afterSlot: "d2-gallery-3",
    beforeLabel: "Vorher · Matt & strapaziert",
    afterLabel: "Nachher · Gesundes Finish",
  },
];

export function ScissorTransformationsTabs() {
  const [activeId, setActiveId] = useState(TRANSFORMATION_CASES[0].id);
  const active =
    TRANSFORMATION_CASES.find((c) => c.id === activeId) ??
    TRANSFORMATION_CASES[0];

  return (
    <div className="space-y-8">
      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[#302C28]/15 pb-4">
        {TRANSFORMATION_CASES.map((item, i) => {
          const isActive = item.id === active.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveId(item.id)}
              className={`inline-flex items-center gap-2 rounded-[3px] px-4 py-2.5 text-sm font-medium transition ${
                isActive
                  ? "bg-[#1F1C19] text-[#F7F5F0]"
                  : "border border-[#302C28]/15 bg-white/70 text-[#302C28] hover:border-[#1F1C19]"
              }`}
            >
              <span className="text-[11px] opacity-60">0{i + 1}</span>
              <span>{item.tab}</span>
            </button>
          );
        })}
      </div>

      {/* Active Case */}
      <div className="grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <BeforeAfterSlider
            key={active.id}
            beforeSlotId={active.beforeSlot}
            afterSlotId={active.afterSlot}
            beforeLabel={active.beforeLabel}
            afterLabel={active.afterLabel}
          />
        </div>

        <div className="space-y-5 lg:col-span-5">
          <div className="inline-flex items-center gap-2 rounded-[2px] border border-[#92745B]/30 bg-[#E5D9CA]/60 px-3 py-1 text-xs font-medium text-[#735A45]">
            <span>{active.duration}</span>
            <span>·</span>
            <span>{active.stylist}</span>
          </div>
          <h3 className="text-3xl font-medium tracking-[-0.03em] text-[#302C28] sm:text-4xl">
            {active.title}
          </h3>
          <p className="text-base leading-relaxed text-[#6B635B]">
            {active.summary}
          </p>
          <div className="grid grid-cols-2 gap-3 border-t border-[#302C28]/15 pt-5 text-sm">
            <div>
              <p className="text-xs uppercase tracking-wider text-[#92745B]">
                Beratung
              </p>
              <p className="mt-1 font-medium text-[#302C28]">
                Immer vorab am Spiegel
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-[#92745B]">
                Pflege-Finish
              </p>
              <p className="mt-1 font-medium text-[#302C28]">
                Bond-Schutz & Styling
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
