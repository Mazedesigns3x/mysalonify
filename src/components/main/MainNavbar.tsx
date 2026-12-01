"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "Start", href: "/#start" },
  { label: "Designs", href: "/#demos" },
  { label: "Warum wir", href: "/#problem" },
  { label: "Lösung", href: "/#loesung" },
  { label: "Preise", href: "/#preise" },
  { label: "Ablauf", href: "/#ablauf" },
  { label: "FAQ", href: "/#faq" },
  { label: "Kontakt", href: "/#kontakt" },
];

export function MainNavbar({ activeHref = "/#start" }: { activeHref?: string }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [currentHash, setCurrentHash] = useState(activeHref);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0A0A0A]/80 backdrop-blur-[10px] border-b border-white/[0.06]"
          : "bg-transparent backdrop-blur-[5px]"
      }`}
    >
      <nav
        aria-label="Hauptnavigation"
        className="mx-auto flex h-[64px] max-w-[1440px] items-center justify-between px-5 lg:grid lg:h-[74px] lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:px-10"
      >
        <Link
          href="/"
          onClick={() => setCurrentHash("/#start")}
          className="justify-self-start font-[family-name:var(--font-inter)] text-[20px] leading-none font-extrabold tracking-[-0.045em] text-[#ADFFFF] transition-opacity hover:opacity-85 sm:text-[21px]"
        >
          MySalonify
        </Link>

        {/* Desktop Floating Pill Bar — exakt mittig */}
        <div className="hidden justify-self-center items-center rounded-[160px] border border-white/[0.08] bg-[#0A0A0A]/95 p-[7px] shadow-[0_8px_32px_rgba(0,0,0,0.45)] lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = currentHash === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setCurrentHash(item.href)}
                className={`group relative flex h-[40px] items-center justify-center overflow-hidden rounded-[30px] px-[14px] xl:px-[18px] font-[family-name:var(--font-unbounded)] text-[11px] xl:text-[12px] leading-[24px] font-normal tracking-[-0.1px] uppercase transition-colors duration-200 ${
                  isActive
                    ? "bg-white/10 text-[#ADFFFF]"
                    : "text-white hover:bg-white/[0.08] hover:text-[#ADFFFF]"
                }`}
              >
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </div>

        {/* Right Primary CTA on Desktop */}
        <div className="hidden justify-self-end lg:flex">
          <Link
            href="/start"
            className="inline-flex h-[42px] items-center justify-center rounded-[30px] bg-[#ADFFFF] px-5 font-[family-name:var(--font-unbounded)] text-[11px] font-normal tracking-[-0.1px] text-[#0A0A0A] uppercase transition hover:bg-[#c9ffff]"
          >
            Jetzt starten
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          aria-label={mobileOpen ? "Menü schließen" : "Menü öffnen"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-[40px] w-[40px] items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#ADFFFF] transition hover:bg-white/10 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0A0A0A]/98 px-5 py-5 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => {
                  setCurrentHash(item.href);
                  setMobileOpen(false);
                }}
                className="rounded-[20px] px-4 py-3 font-[family-name:var(--font-unbounded)] text-[12px] tracking-[-0.1px] text-white uppercase transition hover:bg-white/10 hover:text-[#ADFFFF]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/start"
              onClick={() => setMobileOpen(false)}
              className="mt-3 flex h-[46px] items-center justify-center rounded-[30px] bg-[#ADFFFF] font-[family-name:var(--font-unbounded)] text-[12px] font-normal text-[#0A0A0A] uppercase"
            >
              Jetzt starten
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
