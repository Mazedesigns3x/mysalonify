import type { Metadata } from "next";
import {
  ArrowRight,
  Check,
  Clock,
  AtSign,
  MapPin,
  Phone,
  Star,
} from "lucide-react";
import { getDemoById, groupServicesByCategory } from "@/data/content";
import { getCleanDemoData } from "@/lib/demo-copy";
import { DemoTopBar } from "@/components/DemoTopBar";
import { SalonImage } from "@/components/SalonImage";
import { BookingDemoModal } from "@/components/BookingDemoModal";

const demo = getCleanDemoData(getDemoById("atelier-barbers"));

export const metadata: Metadata = {
  title: demo.seo.title,
  description: demo.seo.description,
  robots: { index: false, follow: false },
};

const FEATURED_CARDS = [
  {
    num: "01",
    title: "Haarschnitte",
    desc: "Vom klassischen Business-Schnitt bis zum modernen Look – abgestimmt auf Ihre Kopfform.",
    price: "ab 38 €",
    slotId: "d1-gallery-1",
  },
  {
    num: "02",
    title: "Skin Fades",
    desc: "Millimetergenaue Übergänge auf Null mit Folienrasierer und sauberer Kontur.",
    price: "40 €",
    slotId: "d1-gallery-2",
  },
  {
    num: "03",
    title: "Bart & Rasur",
    desc: "Formgebung, Rasiermesser-Konturen, heißes Handtuch und beruhigendes Pflegeöl.",
    price: "ab 24 €",
    slotId: "d1-about",
  },
  {
    num: "04",
    title: "Komplett-Rituale",
    desc: "Haarschnitt, Bartpflege, warme Kompressen und Styling – 75 bis 90 Minuten Auszeit.",
    price: "ab 56 €",
    slotId: "d1-gallery-3",
  },
];

export default function AtelierBarbersDemoPage() {
  const groupedServices = groupServicesByCategory(demo.services);
  const modalServices = demo.services.map((s) => ({
    name: s.name,
    price: s.priceDisplay,
    duration: `${s.durationMinutes} Min.`,
  }));

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-[#F5F0E8] font-[family-name:var(--font-inter)]">
      <DemoTopBar
        currentSlug={demo.id}
        templateName={demo.templateBase}
        sampleBrand={demo.brand.shortName}
      />

      {/* Salon Navbar — 68px, #0D0D0D + Gold */}
      <header className="border-b border-white/[0.08] bg-[#0D0D0D]/95">
        <div className="mx-auto flex h-[68px] max-w-[1280px] items-center justify-between px-5 sm:px-8">
          <a href="#top" className="flex items-baseline gap-2">
            <span className="font-[family-name:var(--font-bebas)] text-2xl tracking-[0.14em] text-[#F5F0E8]">
              KRONENKLINGE
            </span>
            <span className="hidden font-[family-name:var(--font-bebas)] text-sm tracking-[0.2em] text-[#C9A84C] sm:inline">
              BARBER ATELIER
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-xs font-medium tracking-[0.14em] uppercase text-[#AAAAAA] md:flex">
            <a href="#leistungen" className="transition hover:text-[#C9A84C]">
              Leistungen
            </a>
            <a href="#atelier" className="transition hover:text-[#C9A84C]">
              Über uns
            </a>
            <a href="#team" className="transition hover:text-[#C9A84C]">
              Team
            </a>
            <a href="#kontakt" className="transition hover:text-[#C9A84C]">
              Kontakt
            </a>
          </nav>

          <BookingDemoModal
            salonName={demo.brand.name}
            templateName={demo.templateBase}
            services={modalServices}
            demoNotice={demo.bookingCta.demoNotice}
            buttonLabel="Termin buchen"
            buttonClassName="bg-[#C9A84C] px-5 py-2.5 text-[11px] font-bold tracking-[0.14em] uppercase text-[#0D0D0D] transition hover:bg-[#d9bb66]"
          />
        </div>
      </header>

      <main id="top">
        {/* HERO — 1:1 Split Architecture with Gold Bar, Bebas Neue Stacked Title & Gold Corner Brackets */}
        <section className="relative overflow-hidden bg-[#0D0D0D] py-14 sm:py-20 lg:min-h-[760px] lg:py-24">
          <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
            {/* Hero Left */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-9 bg-[#C9A84C]" />
                <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#C9A84C]">
                  {demo.hero.eyebrow}
                </span>
              </div>

              <h1 className="mt-6 font-[family-name:var(--font-bebas)] text-7xl leading-[0.9] tracking-[0.04em] text-[#F5F0E8] sm:text-8xl lg:text-[96px]">
                KRONENKLINGE
              </h1>
              <p className="mt-1 font-[family-name:var(--font-bebas)] text-3xl tracking-[0.22em] text-[#C9A84C] sm:text-4xl">
                BARBER ATELIER
              </p>

              <div className="mt-6 flex items-center gap-3 text-xs tracking-[0.12em] uppercase text-[#F5F0E8]/75">
                <span className="h-[1px] w-5 bg-[#C9A84C]" />
                <span>
                  {demo.location.street} · {demo.location.city}
                </span>
              </div>

              <p className="mt-5 max-w-lg text-[15px] leading-[1.7] text-[#F5F0E8]/75">
                {demo.hero.subline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <BookingDemoModal
                  salonName={demo.brand.name}
                  templateName={demo.templateBase}
                  services={modalServices}
                  demoNotice={demo.bookingCta.demoNotice}
                  buttonLabel={demo.hero.primaryCta}
                  buttonClassName="inline-flex items-center gap-2 bg-[#C9A84C] px-7 py-3.5 text-xs font-bold tracking-[0.16em] uppercase text-[#0D0D0D] transition hover:bg-[#d9bb66]"
                />
                <a
                  href="#leistungen"
                  className="inline-flex items-center gap-2 border border-[#C9A84C]/45 px-6 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#F5F0E8] transition hover:border-[#C9A84C] hover:text-[#C9A84C]"
                >
                  <span>{demo.hero.secondaryCta}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Hero Right — Framed Image with Gold Corner Brackets & Floating Tag */}
            <div className="relative lg:col-span-6">
              <div className="relative p-3 sm:p-4">
                {/* Gold Corner Accents */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 h-10 w-[2px] bg-[#C9A84C]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 h-[2px] w-10 bg-[#C9A84C]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-0 bottom-0 h-10 w-[2px] bg-[#C9A84C]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-0 bottom-0 h-[2px] w-10 bg-[#C9A84C]"
                />

                <div className="relative overflow-hidden border border-[#C9A84C]/25 bg-[#1A1A1A]">
                  <SalonImage
                    slotId="d1-hero"
                    aspectClass="aspect-[4/5] sm:aspect-[5/5]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/80 via-transparent to-[#0D0D0D]/20"
                  />

                  {/* Floating Image Tag */}
                  <div className="absolute right-5 bottom-5 left-5 flex items-center justify-between border border-[#C9A84C]/35 bg-[#0D0D0D]/85 px-4 py-3 backdrop-blur-md">
                    <div>
                      <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#C9A84C]">
                        {demo.brand.city}
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-[#F5F0E8]">
                        Di–Fr 10:00–20:00 · Sa 09:00–17:00
                      </p>
                    </div>
                    <span className="h-2.5 w-2.5 rounded-full border border-[#C9A84C] bg-[#C9A84C]/30" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TRUST STRIP — #1A1A1A, 4 Stats with Dividers */}
        <section className="border-y border-white/[0.08] bg-[#1A1A1A]">
          <div className="mx-auto grid max-w-[1280px] grid-cols-2 divide-y divide-white/[0.08] px-5 sm:grid-cols-4 sm:divide-x sm:divide-y-0 sm:px-8">
            {[
              { stat: "4,9 ★", label: "Kundenzufriedenheit" },
              { stat: "12+ JAHRE", label: "Meister-Erfahrung" },
              { stat: "45 MIN.", label: "Ruhe pro Termin" },
              { stat: "DI–SA", label: "Feste Termine & Walk-ins" },
            ].map((item) => (
              <div key={item.label} className="px-4 py-6 text-center sm:py-7">
                <p className="font-[family-name:var(--font-bebas)] text-3xl tracking-[0.08em] text-[#C9A84C]">
                  {item.stat}
                </p>
                <p className="mt-1 text-[11px] font-medium tracking-[0.14em] uppercase text-[#AAAAAA]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* SERVICES — Visual 4-Card Grid + Full Price List */}
        <section id="leistungen" className="scroll-mt-16 bg-[#0D0D0D] py-20 lg:py-24">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-10 lg:flex-row lg:items-end">
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-[2px] w-8 bg-[#C9A84C]" />
                  <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C9A84C]">
                    Unser Angebot
                  </span>
                </div>
                <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-4xl font-bold text-[#F5F0E8] sm:text-[52px] sm:leading-[1.08]">
                  Schnitt &amp; Bart
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#AAAAAA]">
                Schnitte, Fades und klassische Messer-Rasur – klar kalkuliert, ohne
                versteckte Aufschläge an der Kasse.
              </p>
            </div>

            {/* 4-Card Visual Grid (1:1 Atelier Barbers) */}
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {FEATURED_CARDS.map((card) => (
                <article
                  key={card.num}
                  className="group relative flex min-h-[380px] flex-col justify-between overflow-hidden border border-white/[0.08] bg-[#1A1A1A]"
                >
                  <div className="absolute inset-0">
                    <SalonImage
                      slotId={card.slotId}
                      aspectClass="h-full w-full"
                      className="h-full w-full transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#0D0D0D]/80 via-[#0D0D0D]/45 to-[#0D0D0D]/95" />
                  </div>

                  <div className="relative z-10 flex items-center justify-between p-5">
                    <span className="font-[family-name:var(--font-bebas)] text-2xl tracking-[0.1em] text-[#C9A84C]">
                      {card.num}
                    </span>
                    <span className="border border-[#C9A84C]/40 bg-[#0D0D0D]/75 px-2.5 py-1 text-xs font-semibold text-[#F5F0E8]">
                      {card.price}
                    </span>
                  </div>

                  <div className="relative z-10 p-5">
                    <h3 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-[#F5F0E8]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#F5F0E8]/75">
                      {card.desc}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* Complete Transparent Price List */}
            <div className="mt-14 grid gap-8 lg:grid-cols-3">
              {groupedServices.map((group) => (
                <div
                  key={group.category}
                  className="border border-white/[0.08] bg-[#161616] p-6"
                >
                  <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C9A84C]">
                    {group.category}
                  </p>
                  <div className="mt-4 divide-y divide-white/[0.08]">
                    {group.items.map((svc) => (
                      <div key={svc.name} className="py-4 first:pt-1 last:pb-0">
                        <div className="flex items-baseline justify-between gap-3">
                          <h4 className="font-medium text-[#F5F0E8]">
                            {svc.name}
                          </h4>
                          <span className="shrink-0 font-[family-name:var(--font-bebas)] text-xl tracking-wider text-[#C9A84C]">
                            {svc.priceDisplay}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[#AAAAAA]">
                          {svc.description}
                        </p>
                        <p className="mt-1.5 text-[11px] text-[#F5F0E8]/45">
                          {svc.durationMinutes} Min.
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE / ATELIER */}
        <section
          id="atelier"
          className="scroll-mt-16 border-y border-white/[0.08] bg-[#141414] py-20 lg:py-24"
        >
          <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#C9A84C]" />
                <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C9A84C]">
                  {demo.about.eyebrow}
                </span>
              </div>
              <h2 className="mt-4 font-[family-name:var(--font-playfair)] text-3xl font-bold text-[#F5F0E8] sm:text-4xl">
                {demo.about.headline}
              </h2>
              <p className="mt-5 text-[15px] leading-[1.75] text-[#F5F0E8]/75">
                {demo.about.body}
              </p>

              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {demo.about.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2.5 border border-white/[0.07] bg-[#1A1A1A] p-3.5 text-xs leading-relaxed text-[#F5F0E8]/85"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A84C]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <div className="relative border border-[#C9A84C]/25 bg-[#1A1A1A] p-3">
                <SalonImage slotId="d1-about" aspectClass="aspect-[4/3]" />
              </div>
            </div>
          </div>
        </section>

        {/* TEAM */}
        <section id="team" className="scroll-mt-16 bg-[#0D0D0D] py-20 lg:py-24">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#C9A84C]" />
              <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C9A84C]">
                {demo.team.eyebrow}
              </span>
            </div>
            <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-3xl font-bold text-[#F5F0E8] sm:text-4xl">
              {demo.team.headline}
            </h2>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {demo.team.members.map((member, idx) => (
                <article
                  key={member.name}
                  className="border border-white/[0.08] bg-[#161616]"
                >
                  <SalonImage
                    slotId={`d1-team-${idx + 1}`}
                    aspectClass="aspect-[4/5]"
                  />
                  <div className="border-t-2 border-[#C9A84C] p-6">
                    <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#C9A84C]">
                      {member.role}
                    </p>
                    <h3 className="mt-1 font-[family-name:var(--font-playfair)] text-2xl font-bold text-[#F5F0E8]">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#AAAAAA]">
                      {member.experience} · {member.specialty}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-[#F5F0E8]/75">
                      {member.bio}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* REVIEWS */}
        <section className="border-y border-white/[0.08] bg-[#141414] py-20">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#C9A84C]" />
              <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C9A84C]">
                Kundenstimmen
              </span>
            </div>
            <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-3xl font-bold text-[#F5F0E8] sm:text-4xl">
              {demo.testimonials.headline}
            </h2>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {demo.testimonials.items.map((item) => (
                <figure
                  key={item.author}
                  className="flex flex-col justify-between border border-white/[0.08] bg-[#1A1A1A] p-7"
                >
                  <div>
                    <div className="flex gap-1 text-[#C9A84C]">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                    <blockquote className="mt-4 text-sm leading-relaxed text-[#F5F0E8]/85">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                  </div>
                  <figcaption className="mt-6 border-t border-white/[0.08] pt-4">
                    <p className="text-sm font-semibold text-[#F5F0E8]">
                      {item.author}
                    </p>
                    <p className="text-xs text-[#C9A84C]">{item.service}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* LOCATION & HOURS */}
        <section id="kontakt" className="scroll-mt-16 bg-[#0D0D0D] py-20 lg:py-24">
          <div className="mx-auto grid max-w-[1280px] gap-10 px-5 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#C9A84C]" />
                <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C9A84C]">
                  Ihr Besuch
                </span>
              </div>
              <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-3xl font-bold text-[#F5F0E8] sm:text-4xl">
                Hier finden Sie uns
              </h2>

              <div className="mt-7 space-y-4 text-sm text-[#F5F0E8]/80">
                <p className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A84C]" />
                  <span>
                    {demo.location.street}, {demo.location.postalCode}{" "}
                    {demo.location.city}
                    <span className="block text-xs text-[#AAAAAA]">
                      {demo.location.transitHint}
                    </span>
                  </span>
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#C9A84C]" />
                  <span>{demo.location.phone}</span>
                </p>
                <p className="flex items-center gap-3">
                  <AtSign className="h-4 w-4 shrink-0 text-[#C9A84C]" />
                  <span>{demo.location.instagram}</span>
                </p>
              </div>

              <div className="mt-8 border-t border-white/[0.08] pt-6">
                <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-[#C9A84C]">
                  <Clock className="h-3.5 w-3.5" /> Öffnungszeiten
                </p>
                <dl className="mt-4 space-y-2 text-sm">
                  {demo.hours.map((row) => (
                    <div
                      key={row.day}
                      className="flex justify-between border-b border-white/[0.05] pb-2"
                    >
                      <dt className="text-[#AAAAAA]">{row.day}</dt>
                      <dd className="font-medium text-[#F5F0E8]">{row.hours}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="flex flex-col justify-between border border-[#C9A84C]/30 bg-[#161616] p-8 sm:p-10 lg:col-span-6">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C9A84C]">
                  Online-Reservierung
                </p>
                <h3 className="mt-3 font-[family-name:var(--font-playfair)] text-3xl font-bold text-[#F5F0E8]">
                  {demo.bookingCta.headline}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#AAAAAA]">
                  {demo.bookingCta.subline}
                </p>
              </div>

              <div className="mt-8 space-y-4">
                <div className="overflow-hidden border border-white/[0.08]">
                  <SalonImage slotId="d1-gallery-3" aspectClass="aspect-[16/9]" />
                </div>
                <BookingDemoModal
                  salonName={demo.brand.name}
                  templateName={demo.templateBase}
                  services={modalServices}
                  demoNotice={demo.bookingCta.demoNotice}
                  buttonLabel={demo.bookingCta.buttonLabel}
                  buttonClassName="w-full bg-[#C9A84C] py-4 text-xs font-bold tracking-[0.16em] uppercase text-[#0D0D0D] transition hover:bg-[#d9bb66]"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/[0.08] bg-[#0A0A0A] py-10">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-4 px-5 text-xs text-[#AAAAAA] sm:flex-row sm:items-center sm:px-8">
          <div>
            <p className="font-[family-name:var(--font-bebas)] text-lg tracking-[0.16em] text-[#F5F0E8]">
              {demo.brand.name}
            </p>
            <p className="mt-1 text-[11px] text-[#AAAAAA]/80">
              {demo.location.street} · {demo.location.postalCode} {demo.location.city}
            </p>
          </div>
          <p className="text-[11px] text-[#AAAAAA]/65">
            Designvorschau von MySalonify · Texte, Preise &amp; Bilder werden individuell auf Ihren Salon angepasst.
          </p>
        </div>
      </footer>
    </div>
  );
}
