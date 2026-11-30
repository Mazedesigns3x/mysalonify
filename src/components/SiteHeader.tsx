"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Scissors, X } from "lucide-react";
import { mainSiteCopy } from "@/data/content";

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { nav } = mainSiteCopy;

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-[#FAF8F5]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="inline-flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-stone-950 text-amber-400 shadow-sm">
            <Scissors className="h-5 w-5" />
          </span>
          <span className="text-lg font-bold tracking-tight text-stone-950">
            {nav.brandName}
            <span className="text-amber-700">.de</span>
          </span>
        </Link>

        <nav
          aria-label="Hauptnavigation"
          className="hidden items-center gap-7 text-sm font-medium text-stone-700 md:flex"
        >
          {nav.links.map((item) => (
            <Link
              key={item.href}
              href={item.href.startsWith("#") ? `/${item.href}` : item.href}
              className="transition hover:text-stone-950"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/#demos"
            className="rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-stone-800 transition hover:border-stone-900"
          >
            {nav.primaryCta}
          </Link>
          <Link
            href="/#kontakt"
            className="rounded-full bg-stone-950 px-5 py-2 text-sm font-semibold text-white transition hover:bg-stone-800"
          >
            {nav.secondaryCta}
          </Link>
        </div>

        <button
          type="button"
          aria-label="Menü öffnen"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-xl border border-stone-300 bg-white p-2 text-stone-800 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-stone-200 bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-2 text-sm font-medium text-stone-800">
            {nav.links.map((item) => (
              <Link
                key={item.href}
                href={item.href.startsWith("#") ? `/${item.href}` : item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 transition hover:bg-stone-100"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/#kontakt"
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-full bg-stone-950 px-4 py-3 text-center font-semibold text-white"
            >
              {nav.secondaryCta}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
