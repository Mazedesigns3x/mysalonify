import type { Metadata } from "next";
import { Clock, AtSign, MapPin, Phone, Star } from "lucide-react";
import { getDemoById } from "@/data/content";
import { getCleanDemoData } from "@/lib/demo-copy";
import { DemoTopBar } from "@/components/DemoTopBar";
import { SalonImage } from "@/components/SalonImage";
import { BookingDemoModal } from "@/components/BookingDemoModal";

const demo = getCleanDemoData(getDemoById("ace-barbers"));

export const metadata: Metadata = {
  title: demo.seo.title,
  description: demo.seo.description,
  robots: { index: false, follow: false },
};

const NUMBERS_HIGHLIGHTS = [
  {
    num: "01",
    stat: "19+ Jahre",
    label: "Meisterhandwerk mit Schere & Messer in Charlottenburg.",
  },
  {
    num: "02",
    stat: "45 Min.",
    label: "Ruhige Aufmerksamkeit pro Termin – ganz ohne Hektik.",
  },
  {
    num: "03",
    stat: "4,9 ★",
    label: "Bestnote für klassische Schnitte & traditionelle Nassrasur.",
  },
];

export default function AceBarbersDemoPage() {
  const modalServices = demo.services.map((s) => ({
    name: s.name,
    price: s.priceDisplay,
    duration: `${s.durationMinutes} Min.`,
  }));

  return (
    <div className="min-h-screen bg-[#060607] text-white font-[family-name:var(--font-inter)]">
      <DemoTopBar
        currentSlug={demo.id}
        templateName={demo.templateBase}
        sampleBrand={demo.brand.shortName}
      />

      {/* MONOCHROME LUXURY NAVBAR — 0px radius, pure black & white */}
      <header className="border-b border-white/14 bg-[#060607]/95">
        <div className="mx-auto flex h-20 max-w-[1392px] items-center justify-between px-5 sm:px-8">
          <a
            href="#top"
            className="font-[family-name:var(--font-playfair)] text-2xl tracking-[0.04em] text-white"
          >
            Berliner Klassik
          </a>

          <nav className="hidden items-center gap-9 text-xs font-normal tracking-[0.16em] uppercase text-[#B9BBC1] md:flex">
            <a href="#leistungen" className="transition hover:text-white">
              Leistungen
            </a>
            <a href="#galerie" className="transition hover:text-white">
              Galerie
            </a>
            <a href="#team" className="transition hover:text-white">
              Team
            </a>
            <a href="#kontakt" className="transition hover:text-white">
              Kontakt
            </a>
          </nav>

          <BookingDemoModal
            salonName={demo.brand.name}
            templateName={demo.templateBase}
            services={modalServices}
            demoNotice={demo.bookingCta.demoNotice}
            buttonLabel="Termin wählen"
            buttonClassName="border border-white px-6 py-2.5 text-xs font-medium tracking-[0.14em] uppercase text-white transition hover:bg-white hover:text-[#060607]"
          />
        </div>
      </header>

      <main id="top">
        {/* FULL-BLEED HIGH-CONTRAST HERO (1:1 Ace Barbers) */}
        <section className="relative flex min-h-[780px] items-center justify-center overflow-hidden bg-[#060607] lg:min-h-[850px]">
          <div className="absolute inset-0">
            <SalonImage
              slotId="d4-hero"
              aspectClass="h-full w-full"
              className="h-full w-full grayscale-[0.75] contrast-[1.12]"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#060607]/70 via-[#060607]/55 to-[#060607]" />
          </div>

          <div className="relative z-10 mx-auto max-w-5xl px-5 text-center sm:px-8">
            <p className="text-xs tracking-[0.34em] uppercase text-[#B9BBC1]">
              {demo.hero.eyebrow}
            </p>
            <h1 className="mt-6 font-[family-name:var(--font-playfair)] text-5xl leading-[1.04] font-normal tracking-[-0.02em] text-white sm:text-7xl lg:text-[96px]">
              Wo Stil auf Handwerk trifft.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#B9BBC1] sm:text-lg">
              {demo.hero.subline}
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <BookingDemoModal
                salonName={demo.brand.name}
                templateName={demo.templateBase}
                services={modalServices}
                demoNotice={demo.bookingCta.demoNotice}
                buttonLabel={demo.hero.primaryCta}
                buttonClassName="bg-white px-9 py-4 text-xs font-semibold tracking-[0.18em] uppercase text-[#060607] transition hover:bg-[#B9BBC1]"
              />
              <a
                href="#leistungen"
                className="border border-white/40 px-8 py-4 text-xs font-medium tracking-[0.18em] uppercase text-white transition hover:border-white hover:bg-white/10"
              >
                {demo.hero.secondaryCta}
              </a>
            </div>
          </div>
        </section>

        {/* LEISTUNGEN — Monumental Playfair Display 110px Heading + Sharp 2-Col Price Rows */}
        <section id="leistungen" className="scroll-mt-16 bg-[#060607] py-24 lg:py-32">
          <div className="mx-auto max-w-[1392px] px-5 sm:px-8">
            <h2 className="font-[family-name:var(--font-playfair)] text-4xl leading-[1.05] font-normal tracking-[0.04em] text-white sm:text-7xl lg:text-[108px]">
              Leistungen
            </h2>

            <div className="mt-14 grid border-t border-white/15 md:grid-cols-2 md:gap-x-14">
              {demo.services.map((svc) => (
                <div
                  key={svc.name}
                  className="flex items-end justify-between gap-6 border-b border-white/15 py-8"
                >
                  <div className="max-w-md">
                    <p className="text-[11px] tracking-[0.2em] uppercase text-[#9A9A9A]">
                      {svc.category} · {svc.durationMinutes} Min.
                    </p>
                    <h3 className="mt-2 font-[family-name:var(--font-playfair)] text-2xl font-normal text-white sm:text-3xl">
                      {svc.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#B9BBC1]">
                      {svc.description}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <span className="block font-[family-name:var(--font-playfair)] text-sm text-[#9A9A9A]">
                      Preis
                    </span>
                    <span className="font-[family-name:var(--font-playfair)] text-4xl leading-none font-normal text-white sm:text-5xl">
                      {svc.priceDisplay}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* GALERIE — Sharp 0px-radius Monochrome Editorial Grid */}
        <section id="galerie" className="scroll-mt-16 bg-[#060607] py-20 lg:py-28">
          <div className="mx-auto max-w-[1392px] px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <h2 className="font-[family-name:var(--font-playfair)] text-4xl leading-[1.05] font-normal tracking-[0.04em] text-white sm:text-7xl lg:text-[108px]">
                Galerie
              </h2>
              <p className="max-w-md text-sm leading-relaxed text-[#B9BBC1]">
                {demo.about.body}
              </p>
            </div>

            <div className="mt-14 grid gap-4 md:grid-cols-3">
              {["d4-gallery-1", "d4-gallery-2", "d4-gallery-3"].map((slot) => (
                <div key={slot} className="group overflow-hidden bg-[#141416]">
                  <SalonImage
                    slotId={slot}
                    aspectClass="aspect-[4/5]"
                    className="grayscale-[0.65] transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* KUNDENSTIMMEN — Crisp Dark Editorial Cards */}
        <section className="border-y border-white/14 bg-[#0E0E0F] py-24">
          <div className="mx-auto max-w-[1392px] px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <h2 className="font-[family-name:var(--font-playfair)] text-4xl leading-[1.05] font-normal tracking-[0.03em] text-white sm:text-7xl lg:text-[96px]">
                Kundenstimmen
              </h2>
              <div className="flex items-center gap-2 text-sm text-[#B9BBC1]">
                <Star className="h-4 w-4 fill-white text-white" />
                <span>4,9 / 5 · Herrensalon in Charlottenburg</span>
              </div>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {demo.testimonials.items.map((item) => (
                <figure
                  key={item.author}
                  className="flex flex-col justify-between border border-white/14 bg-[#060607] p-8"
                >
                  <div>
                    <p className="text-[11px] tracking-[0.2em] uppercase text-[#9A9A9A]">
                      {item.service}
                    </p>
                    <blockquote className="mt-5 font-[family-name:var(--font-playfair)] text-xl leading-relaxed font-normal text-white">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                  </div>
                  <figcaption className="mt-8 border-t border-white/12 pt-4 text-xs tracking-[0.14em] uppercase text-[#B9BBC1]">
                    {item.author}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* DAS TEAM — Tall 2:3 Portrait Grid (1:1 Ace Barbers) */}
        <section id="team" className="scroll-mt-16 bg-[#060607] py-24 lg:py-32">
          <div className="mx-auto max-w-[1392px] px-5 sm:px-8">
            <h2 className="font-[family-name:var(--font-playfair)] text-4xl leading-[1.05] font-normal tracking-[0.04em] text-white sm:text-7xl lg:text-[108px]">
              Das Team
            </h2>

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {demo.team.members.map((member, idx) => (
                <article key={member.name} className="group">
                  <div className="overflow-hidden bg-[#141416]">
                    <SalonImage
                      slotId={`d4-team-${idx + 1}`}
                      aspectClass="aspect-[3/4]"
                      className="grayscale-[0.55] transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                    />
                  </div>
                  <div className="mt-5 border-t border-white/15 pt-4">
                    <h3 className="font-[family-name:var(--font-playfair)] text-3xl font-normal text-white">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-xs tracking-[0.14em] uppercase text-[#B9BBC1]">
                      {member.role} · {member.experience}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#9A9A9A]">
                      {member.bio}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* AUF EINEN BLICK — Monumental 01 / 02 / 03 Numbers */}
        <section className="border-y border-white/14 bg-[#0E0E0F] py-24">
          <div className="mx-auto max-w-[1392px] px-5 sm:px-8">
            <h2 className="font-[family-name:var(--font-playfair)] text-4xl leading-[1.05] font-normal tracking-[0.03em] text-white sm:text-7xl lg:text-[96px]">
              Auf einen Blick
            </h2>

            <div className="mt-14 grid gap-10 md:grid-cols-3">
              {NUMBERS_HIGHLIGHTS.map((item) => (
                <div
                  key={item.num}
                  className="border-t border-white/20 pt-6"
                >
                  <span className="font-[family-name:var(--font-playfair)] text-7xl leading-none font-normal text-white/20 lg:text-[96px]">
                    {item.num}
                  </span>
                  <p className="mt-4 font-[family-name:var(--font-playfair)] text-4xl font-normal text-white">
                    {item.stat}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#B9BBC1]">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CLOSING CTA & WIDE EDITORIAL PHOTO + CONTACT */}
        <section id="kontakt" className="scroll-mt-16 bg-[#060607] py-24">
          <div className="mx-auto max-w-[1392px] px-5 sm:px-8">
            <div className="text-center">
              <h2 className="font-[family-name:var(--font-playfair)] text-4xl leading-[1.02] font-normal tracking-[-0.02em] text-white sm:text-7xl lg:text-[108px]">
                Ihr nächster Schnitt
              </h2>
              <p className="mx-auto mt-5 max-w-lg text-base text-[#B9BBC1]">
                {demo.bookingCta.subline}
              </p>
              <div className="mt-9">
                <BookingDemoModal
                  salonName={demo.brand.name}
                  templateName={demo.templateBase}
                  services={modalServices}
                  demoNotice={demo.bookingCta.demoNotice}
                  buttonLabel={demo.bookingCta.buttonLabel}
                  buttonClassName="bg-white px-10 py-4 text-xs font-semibold tracking-[0.2em] uppercase text-[#060607] transition hover:bg-[#B9BBC1]"
                />
              </div>
            </div>

            <div className="mt-16 overflow-hidden">
              <SalonImage
                slotId="d4-about"
                aspectClass="aspect-[16/7]"
                className="grayscale-[0.6]"
              />
            </div>

            <div className="mt-14 grid gap-10 border-t border-white/14 pt-12 md:grid-cols-3">
              <div>
                <p className="font-[family-name:var(--font-playfair)] text-2xl text-white">
                  {demo.brand.name}
                </p>
                <p className="mt-2 text-sm text-[#B9BBC1]">{demo.brand.tagline}</p>
              </div>

              <div className="space-y-2.5 text-sm text-[#B9BBC1]">
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                  <span>
                    {demo.location.street}, {demo.location.postalCode}{" "}
                    {demo.location.city}
                  </span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-white" />
                  <span>{demo.location.phone}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <AtSign className="h-4 w-4 shrink-0 text-white" />
                  <span>{demo.location.instagram}</span>
                </p>
              </div>

              <div>
                <p className="flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-white">
                  <Clock className="h-3.5 w-3.5" /> Öffnungszeiten
                </p>
                <dl className="mt-3 space-y-1.5 text-xs text-[#B9BBC1]">
                  {demo.hours.map((h) => (
                    <div key={h.day} className="flex justify-between">
                      <dt>{h.day}</dt>
                      <dd className="text-white">{h.hours}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="mt-12 border-t border-white/10 pt-6 text-xs text-[#9A9A9A]">
              Designvorschau von MySalonify · Inhalte, Preise &amp; Bilder werden individuell auf Ihren Salon angepasst.
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
