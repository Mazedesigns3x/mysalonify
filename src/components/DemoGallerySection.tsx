"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import type { DemoSummaryItem } from "@/data/content";
import { SalonImage } from "./SalonImage";

interface DemoGallerySectionProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  items: DemoSummaryItem[];
}

export function DemoGallerySection({
  eyebrow,
  title,
  subtitle,
  items,
}: DemoGallerySectionProps) {
  const categories = ["Alle 5", ...Array.from(new Set(items.map((i) => i.category)))];
  const [selectedCategory, setSelectedCategory] = useState("Alle 5");

  const filtered =
    selectedCategory === "Alle 5"
      ? items
      : items.filter((item) => item.category === selectedCategory);

  return (
    <section id="demos" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold tracking-[0.2em] text-amber-800 uppercase">
            {eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl lg:text-5xl">
            {title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-stone-600 sm:text-lg">
            {subtitle}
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
          {filtered.map((demo) => (
            <article
              key={demo.slug}
              className="group flex flex-col overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <Link href={demo.href} className="relative block overflow-hidden">
                <SalonImage
                  slotId={demo.imageSlot}
                  aspectClass="aspect-[16/10]"
                  className="transition duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-1.5">
                  <span className="rounded-full bg-zinc-950/85 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                    {demo.category}
                  </span>
                  <span className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-stone-800 backdrop-blur-sm">
                    {demo.styleTag}
                  </span>
                </div>
              </Link>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-xl font-bold text-stone-900">
                    {demo.templateName}
                  </h3>
                  <span className="text-xs font-medium text-stone-500">
                    Muster: {demo.sampleBrand}
                  </span>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-stone-600">
                  {demo.summary}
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
                    href={demo.href}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-stone-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-stone-700"
                  >
                    <span>Live-Demo öffnen</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href={`/?vorlage=${encodeURIComponent(demo.templateName)}#kontakt`}
                    className="inline-flex items-center justify-center rounded-full border border-stone-300 px-4 py-2.5 text-sm font-medium text-stone-800 transition hover:border-stone-900 hover:bg-stone-50"
                  >
                    Wählen
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
