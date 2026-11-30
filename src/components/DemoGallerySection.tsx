"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { DEMO_HERO_SLOT_BY_ID, type DemoShowcaseCard } from "@/data/content";
import { SalonImage } from "./SalonImage";

interface DemoGallerySectionProps {
  eyebrow: string;
  headline: string;
  subline: string;
  disclaimer: string;
  cardCta: string;
  selectCta: string;
  demos: DemoShowcaseCard[];
}

function getFilterBucket(demo: DemoShowcaseCard): string {
  if (demo.id === "scissor") return "Friseur & Balayage";
  if (demo.id === "silenus") return "Grooming & Bart";
  return "Barbershop";
}

export function DemoGallerySection({
  eyebrow,
  headline,
  subline,
  disclaimer,
  cardCta,
  selectCta,
  demos,
}: DemoGallerySectionProps) {
  const categories = ["Alle 5", "Barbershop", "Friseur & Balayage", "Grooming & Bart"];
  const [selectedCategory, setSelectedCategory] = useState("Alle 5");

  const filtered =
    selectedCategory === "Alle 5"
      ? demos
      : demos.filter((d) => getFilterBucket(d) === selectedCategory);

  return (
    <section id="demos" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold tracking-[0.2em] text-amber-800 uppercase">
            {eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl lg:text-5xl">
            {headline}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-stone-600 sm:text-lg">
            {subline}
          </p>
        </div>

        {/* Kategorie-Filter */}
        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = cat === selectedCategory;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-stone-900 text-white shadow-sm"
                    : "border border-stone-300 bg-white text-stone-700 hover:border-stone-500"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Alle 5 Demo-Karten */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((demo) => {
            const href = `/demos/${demo.id}`;
            const heroSlot = DEMO_HERO_SLOT_BY_ID[demo.id];
            return (
              <article
                key={demo.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <Link href={href} className="relative block overflow-hidden">
                  <SalonImage
                    slotId={heroSlot}
                    aspectClass="aspect-[16/10]"
                    className="transition duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-1.5">
                    <span className="rounded-full bg-zinc-950/85 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                      {demo.templateBase}
                    </span>
                    <span className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-stone-800 backdrop-blur-sm">
                      {demo.style}
                    </span>
                  </div>
                </Link>

                <div className="flex flex-1 flex-col p-6">
                  <div>
                    <h3 className="text-xl font-bold text-stone-900">
                      {demo.demoBrandName}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-amber-800">
                      {demo.targetSalon}
                    </p>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-stone-600">
                    {demo.shortDescription}
                  </p>

                  <ul className="mt-4 space-y-1.5 text-xs text-stone-700">
                    {demo.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex items-center gap-2.5 pt-2">
                    <Link
                      href={href}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-stone-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-stone-700"
                    >
                      <span>{cardCta}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href={`/?vorlage=${encodeURIComponent(demo.demoBrandName)}#kontakt`}
                      className="inline-flex items-center justify-center rounded-full border border-stone-300 px-3.5 py-2.5 text-xs font-semibold text-stone-800 transition hover:border-stone-900 hover:bg-stone-50"
                      title={selectCta}
                    >
                      Wählen
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-8 rounded-2xl border border-stone-200 bg-white px-5 py-3.5 text-xs text-stone-600">
          <strong>Muster-Hinweis:</strong> {disclaimer}
        </p>
      </div>
    </section>
  );
}
