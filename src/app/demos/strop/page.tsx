import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { DemoTopBar } from "@/components/DemoTopBar";
import { SalonImage } from "@/components/SalonImage";
import { BookingDemoModal } from "@/components/BookingDemoModal";
import { BerlinOpenStatus } from "@/components/BerlinOpenStatus";

export const metadata: Metadata = {
  title: "Demo: Strop — Schnittwerk Nord (Dark Editorial Urban Barbershop)",
  robots: { index: false, follow: false },
};

const MENU = [
  { code: "01", name: "URBAN SKIN FADE", duration: "40 MIN", price: "36 €" },
  { code: "02", name: "TEXTURED CROP / TAPER", duration: "45 MIN", price: "38 €" },
  { code: "03", name: "BUZZ CUT & LINEUP", duration: "25 MIN", price: "24 €" },
  { code: "04", name: "BEARD SCULPT & LINEUP", duration: "25 MIN", price: "22 €" },
  { code: "05", name: "FULL SESSION (CUT + BEARD)", duration: "65 MIN", price: "54 €" },
];

const CREW = [
  { name: "NOAH K.", role: "LEAD BARBER · CROP & FADE", exp: "8 JAHRE" },
  { name: "SAMIR D.", role: "SENIOR BARBER · TAPER & LINEUP", exp: "6 JAHRE" },
  { name: "JONAS W.", role: "BARBER · SCISSOR & TEXTURE", exp: "5 JAHRE" },
];

export default function StropDemoPage() {
  return (
    <div className="min-h-screen bg-[#09090B] text-[#F4F4F0]">
      <DemoTopBar
        currentSlug="strop"
        templateName="Strop"
        sampleBrand="Schnittwerk Nord"
      />

      {/* Minimalist Editorial Header */}
      <header className="border-b border-white/15 bg-[#09090B]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-4">
            <span className="font-display text-2xl font-bold tracking-wider uppercase text-white">
              SCHNITTWERK<span className="text-[#D95D39]">.NORD</span>
            </span>
            <div className="hidden sm:block">
              <BerlinOpenStatus />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <nav className="hidden gap-6 font-mono text-xs uppercase text-zinc-400 md:flex">
              <a href="#lookbook" className="hover:text-white">
                Lookbook
              </a>
              <a href="#menu" className="hover:text-white">
                Tarife
              </a>
              <a href="#crew" className="hover:text-white">
                Crew
              </a>
            </nav>
            <BookingDemoModal
              salonName="Schnittwerk Nord"
              templateName="Strop"
              services={MENU}
              buttonLabel="SLOT BUCHEN"
              buttonClassName="inline-flex items-center gap-1.5 bg-[#D95D39] px-5 py-2.5 font-mono text-xs font-bold tracking-widest uppercase text-white transition hover:bg-[#EE6F4A]"
            />
          </div>
        </div>
      </header>

      <main>
        {/* EDITORIAL SPLIT HERO */}
        <section className="border-b border-white/15">
          <div className="mx-auto grid max-w-7xl lg:grid-cols-12">
            <div className="flex flex-col justify-between border-b border-white/15 p-6 sm:p-12 lg:col-span-6 lg:border-r lg:border-b-0">
              <div>
                <div className="mb-6 sm:hidden">
                  <BerlinOpenStatus />
                </div>
                <p className="font-mono text-xs tracking-[0.22em] uppercase text-[#D95D39]">
                  URBAN BARBERSHOP · MUSTER-DEMO
                </p>
                <h1 className="mt-4 font-display text-6xl leading-[0.95] font-bold tracking-tight uppercase text-white sm:text-7xl">
                  CLEAN CUTS.
                  <br />
                  NO NOISE.
                </h1>
              </div>

              <div className="mt-10 space-y-6">
                <p className="max-w-md text-sm leading-relaxed text-zinc-400">
                  Klare Linien, moderne Crops, tiefe Fades und späte
                  Abendtermine bis 21:00 Uhr. Online buchen, pünktlich auf dem
                  Stuhl sitzen, sauber rausgehen.
                </p>

                <div className="flex flex-wrap gap-3">
                  <BookingDemoModal
                    salonName="Schnittwerk Nord"
                    templateName="Strop"
                    services={MENU}
                    buttonLabel="TERMIN RESERVIEREN"
                    buttonClassName="inline-flex items-center gap-2 bg-white px-6 py-3.5 font-mono text-xs font-bold tracking-widest uppercase text-zinc-950 transition hover:bg-[#D95D39] hover:text-white"
                  />
                  <a
                    href="#menu"
                    className="inline-flex items-center gap-1.5 border border-white/25 px-6 py-3.5 font-mono text-xs font-semibold tracking-widest uppercase text-white transition hover:border-white"
                  >
                    <span>PREISLISTE</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>

            <div className="p-4 sm:p-8 lg:col-span-6">
              <SalonImage slotId="strop-hero" aspectClass="aspect-[4/3]" />
            </div>
          </div>
        </section>

        {/* LOOKBOOK */}
        <section id="lookbook" className="scroll-mt-20 border-b border-white/15 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex items-end justify-between border-b border-white/15 pb-4">
              <h2 className="font-display text-3xl uppercase sm:text-4xl">
                Editorial Lookbook
              </h2>
              <span className="font-mono text-xs text-zinc-500">01 — 03</span>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-12">
              <div className="border border-white/10 bg-[#121216] p-3 md:col-span-4">
                <SalonImage slotId="strop-look-1" aspectClass="aspect-[4/5]" />
              </div>
              <div className="border border-white/10 bg-[#121216] p-3 md:col-span-4">
                <SalonImage slotId="strop-look-2" aspectClass="aspect-[4/5]" />
              </div>
              <div className="flex flex-col justify-between border border-white/10 bg-[#121216] p-3 md:col-span-4">
                <SalonImage slotId="strop-studio" aspectClass="aspect-[4/3]" />
                <div className="p-4">
                  <p className="font-mono text-xs uppercase text-[#D95D39]">
                    STUDIO VIBE
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    Sichtbeton, warmes Direktlicht, selektierter Sound und
                    pünktliche 45-Minuten-Slots ohne Massenabfertigung.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TABELLEN-PREISLISTE */}
        <section id="menu" className="scroll-mt-20 border-b border-white/15 py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <p className="font-mono text-xs tracking-[0.22em] uppercase text-[#D95D39]">
              SERVICE TARIFE
            </p>
            <h2 className="mt-2 font-display text-4xl uppercase sm:text-5xl">
              Klare Preise. Keine Überraschungen.
            </h2>

            <div className="mt-10 divide-y divide-white/15 border-y border-white/15">
              {MENU.map((item) => (
                <div
                  key={item.code}
                  className="grid grid-cols-12 items-center gap-2 py-5 transition hover:bg-white/[0.03]"
                >
                  <span className="col-span-2 font-mono text-xs text-zinc-500 sm:col-span-1">
                    {item.code}
                  </span>
                  <span className="col-span-7 font-display text-lg tracking-wide uppercase sm:col-span-7 sm:text-2xl">
                    {item.name}
                  </span>
                  <span className="hidden font-mono text-xs text-zinc-400 sm:col-span-2 sm:block">
                    {item.duration}
                  </span>
                  <span className="col-span-3 text-right font-mono text-lg font-bold text-[#D95D39] sm:col-span-2">
                    {item.price}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CREW & HOURS */}
        <section id="crew" className="scroll-mt-20 py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase text-[#D95D39]">THE CREW</p>
              <h2 className="mt-2 font-display text-4xl uppercase">
                Drei Stühle. Voller Fokus.
              </h2>
              <div className="mt-6 divide-y divide-white/15 border-y border-white/15">
                {CREW.map((c) => (
                  <div
                    key={c.name}
                    className="flex flex-wrap items-center justify-between gap-2 py-4"
                  >
                    <div>
                      <p className="font-display text-xl uppercase">{c.name}</p>
                      <p className="font-mono text-xs text-zinc-400">{c.role}</p>
                    </div>
                    <span className="border border-white/20 px-2.5 py-1 font-mono text-xs text-zinc-300">
                      {c.exp}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between border border-white/15 bg-[#121216] p-7 lg:col-span-5">
              <div>
                <p className="flex items-center gap-2 font-mono text-xs uppercase text-[#D95D39]">
                  <MapPin className="h-4 w-4" /> LOCATION &amp; HOURS (MUSTER)
                </p>
                <p className="mt-4 text-sm text-zinc-300">
                  Schnittwerk Nord · Nordbahnhofstraße 88 · 10115 Musterstadt
                </p>
                <div className="mt-5 space-y-2 font-mono text-xs text-zinc-400">
                  <p>DIENSTAG – SAMSTAG: 10:00 – 21:00 UHR</p>
                  <p>SONNTAG &amp; MONTAG: GESCHLOSSEN</p>
                </div>
              </div>
              <div className="mt-8">
                <BookingDemoModal
                  salonName="Schnittwerk Nord"
                  templateName="Strop"
                  services={MENU}
                  buttonLabel="JETZT SLOT TESTEN"
                  buttonClassName="w-full bg-[#D95D39] py-3.5 font-mono text-xs font-bold tracking-widest uppercase text-white transition hover:bg-[#EE6F4A]"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/15 bg-black py-8 text-center font-mono text-xs text-zinc-500">
        <p className="text-zinc-300">
          Muster-Demo „Strop“ von MySalonify.de — kein realer Salonbetrieb.
        </p>
        <p className="mt-1">
          <Link href="/#demos" className="text-[#D95D39] underline">
            Zurück zu allen 5 Demos
          </Link>
        </p>
      </footer>
    </div>
  );
}
