import type { Metadata } from "next";
import { ArrowUpRight, Clock, AtSign, MapPin, Phone } from "lucide-react";
import { getDemoById } from "@/data/content";
import { getCleanDemoData } from "@/lib/demo-copy";
import { DemoTopBar } from "@/components/DemoTopBar";
import { SalonImage } from "@/components/SalonImage";
import { BookingDemoModal } from "@/components/BookingDemoModal";
import { BerlinOpenStatus } from "@/components/BerlinOpenStatus";

const demo = getCleanDemoData(getDemoById("strop"));

export const metadata: Metadata = {
  title: demo.seo.title,
  description: demo.seo.description,
  robots: { index: false, follow: false },
};

const FADE_GUARDS = [
  {
    code: "#3",
    mm: "9 mm",
    label: "Struktur & Klassik",
    desc: "Sauberer Übergang an den Seiten mit voller Dichte – pflegeleicht im Alltag.",
    fillPct: "w-full",
  },
  {
    code: "#2",
    mm: "6 mm",
    label: "Mid Taper",
    desc: "Markanter Verlauf über den Ohren und im Nacken, weich ins Deckhaar verblendet.",
    fillPct: "w-3/4",
  },
  {
    code: "#1",
    mm: "3 mm",
    label: "Low & Burst Fade",
    desc: "Knapper, urbaner Schatten-Übergang mit messerscharfer Kontur am Ansatz.",
    fillPct: "w-1/2",
  },
  {
    code: "#0",
    mm: "0,0 mm",
    label: "Skin / Zero Fade",
    desc: "Auf Null mit Folienrasierer ausgearbeitet – nahtlos nach oben verblendet.",
    fillPct: "w-1/4",
  },
];

const GALLERY_LOOKS = [
  { slot: "d3-gallery-1", label: "01 · Taper Fade", sub: "35 Min. · 30 €" },
  { slot: "d3-gallery-2", label: "02 · Bart-Lineup", sub: "20 Min. · 18 €" },
  { slot: "d3-gallery-3", label: "03 · Kiez-Atmosphäre", sub: "Oranienweg 42" },
  { slot: "d3-about", label: "04 · Präzisionsarbeit", sub: "Kalibrierte Klingen" },
];

export default function StropDemoPage() {
  const modalServices = demo.services.map((s) => ({
    name: s.name,
    price: s.priceDisplay,
    duration: `${s.durationMinutes} Min.`,
  }));

  const chairBoard = demo.team.members.map((m, idx) => ({
    chair: `0${idx + 1}`,
    name: m.name,
    specialty: m.specialty,
    status: idx === 0 ? "Frei" : idx === 1 ? "Heute 15:30" : "Heute 16:15",
    free: idx === 0,
  }));

  return (
    <div className="min-h-screen bg-[#0B0807] text-[#F1EBE3] font-[family-name:var(--font-inter-tight)]">
      <DemoTopBar
        currentSlug={demo.id}
        templateName={demo.templateBase}
        sampleBrand={demo.brand.shortName}
      />

      {/* STROP EDITORIAL NAV — #0B0807 + #FF5A1F Signal */}
      <header className="border-b border-[#F1EBE3]/12 bg-[#0B0807]/95">
        <div className="mx-auto flex h-20 max-w-[1360px] items-center justify-between px-5 sm:px-8">
          <a href="#top" className="inline-flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF5A1F]" />
            <span className="text-xl font-semibold tracking-[-0.03em] text-[#F1EBE3]">
              KIEZSCHNITT<sup className="ml-0.5 text-[10px] text-[#A49B92]">®</sup>
            </span>
          </a>

          <nav className="hidden items-center gap-8 font-[family-name:var(--font-fragment-mono)] text-xs uppercase tracking-[0.08em] text-[#A49B92] md:flex">
            <a href="#leistungen" className="transition hover:text-[#F1EBE3]">
              Leistungen
            </a>
            <a href="#aufsaetze" className="transition hover:text-[#F1EBE3]">
              Aufsätze
            </a>
            <a href="#team" className="transition hover:text-[#F1EBE3]">
              Team
            </a>
            <a href="#galerie" className="transition hover:text-[#F1EBE3]">
              Galerie
            </a>
            <a href="#kontakt" className="transition hover:text-[#F1EBE3]">
              Kontakt
            </a>
          </nav>

          <BookingDemoModal
            salonName={demo.brand.name}
            templateName={demo.templateBase}
            services={modalServices}
            demoNotice={demo.bookingCta.demoNotice}
            buttonLabel="Termin wählen →"
            buttonClassName="bg-[#FF5A1F] px-5 py-2.5 font-[family-name:var(--font-fragment-mono)] text-xs uppercase tracking-[0.06em] text-[#0B0807] transition hover:bg-[#ff723f]"
          />
        </div>
      </header>

      <main id="top">
        {/* HERO STAGE — Full-Bleed Dark Editorial with Live Chair Board (1:1 Strop) */}
        <section className="relative flex min-h-[780px] flex-col justify-between overflow-hidden bg-[#0B0807] lg:min-h-[840px]">
          <div className="absolute inset-0">
            <SalonImage
              slotId="d3-hero"
              aspectClass="h-full w-full"
              className="h-full w-full"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B0807]/95 via-[#0B0807]/72 to-[#0B0807]/55" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0807] via-transparent to-[#0B0807]/60" />
          </div>

          {/* Top Monospace Bar */}
          <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-wrap items-center justify-between gap-3 px-5 pt-6 sm:px-8">
            <span className="font-[family-name:var(--font-fragment-mono)] text-[11px] uppercase tracking-[0.12em] text-[#A49B92]">
              BARBERSHOP — {demo.brand.city.toUpperCase()}
            </span>
            <BerlinOpenStatus />
          </div>

          {/* Hero Main Grid */}
          <div className="relative z-10 mx-auto grid w-full max-w-[1360px] items-end gap-10 px-5 py-12 sm:px-8 lg:grid-cols-12 lg:py-16">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 font-[family-name:var(--font-fragment-mono)] text-xs uppercase tracking-[0.12em] text-[#FF5A1F]">
                <span>●</span>
                <span>{demo.hero.eyebrow}</span>
              </p>

              <h1 className="mt-5 text-5xl leading-[0.95] font-medium tracking-[-0.04em] text-[#F1EBE3] sm:text-7xl lg:text-[98px]">
                Scharfe Übergänge, bis spät am Abend.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#F1EBE3]/78 sm:text-lg">
                {demo.hero.subline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <BookingDemoModal
                  salonName={demo.brand.name}
                  templateName={demo.templateBase}
                  services={modalServices}
                  demoNotice={demo.bookingCta.demoNotice}
                  buttonLabel={`${demo.hero.primaryCta} →`}
                  buttonClassName="bg-[#FF5A1F] px-7 py-4 font-[family-name:var(--font-fragment-mono)] text-xs font-medium uppercase tracking-[0.08em] text-[#0B0807] transition hover:bg-[#ff723f]"
                />
                <span className="font-[family-name:var(--font-fragment-mono)] text-xs uppercase tracking-[0.08em] text-[#A49B92]">
                  Cuts ab 30 € · 35 Min.
                </span>
              </div>
            </div>

            {/* THE CHAIRS BOARD — Iconic Strop Live Barber Panel */}
            <div className="lg:col-span-5">
              <div className="border border-[#F1EBE3]/16 bg-[#14100D]/90 p-5 backdrop-blur-md sm:p-6">
                <div className="flex items-center justify-between border-b border-[#F1EBE3]/12 pb-3 font-[family-name:var(--font-fragment-mono)] text-[11px] uppercase tracking-[0.12em]">
                  <span className="text-[#F1EBE3]">Die Stühle</span>
                  <span className="text-[#FF5A1F]">Heute im Kiez</span>
                </div>

                <div className="divide-y divide-[#F1EBE3]/12">
                  {chairBoard.map((row) => (
                    <div
                      key={row.chair}
                      className="flex items-center justify-between gap-4 py-4"
                    >
                      <div className="flex items-baseline gap-4 min-w-0">
                        <span className="font-[family-name:var(--font-fragment-mono)] text-xs text-[#FF5A1F]">
                          {row.chair}
                        </span>
                        <div className="min-w-0">
                          <h2 className="truncate text-lg font-medium text-[#F1EBE3]">
                            {row.name}
                          </h2>
                          <p className="truncate text-xs text-[#A49B92]">
                            {row.specialty}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`shrink-0 px-2.5 py-1 font-[family-name:var(--font-fragment-mono)] text-[10px] uppercase tracking-wider ${
                          row.free
                            ? "border border-[#FF5A1F]/40 bg-[#FF5A1F]/15 text-[#FF5A1F]"
                            : "border border-[#F1EBE3]/15 bg-[#F1EBE3]/5 text-[#A49B92]"
                        }`}
                      >
                        {row.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Meta Bar */}
          <div className="relative z-10 border-t border-[#F1EBE3]/12 bg-[#0B0807]/85">
            <div className="mx-auto grid max-w-[1360px] grid-cols-2 gap-3 px-5 py-4 font-[family-name:var(--font-fragment-mono)] text-[11px] uppercase tracking-[0.08em] text-[#A49B92] sm:px-8 lg:grid-cols-4">
              <span>MO–SA · 10:00–21:00</span>
              <span>{demo.location.street}</span>
              <span>WALK-INS WILLKOMMEN</span>
              <span className="text-[#FF5A1F]">ONLINE IN 30 SEK.</span>
            </div>
          </div>
        </section>

        {/* #01 SERVICES MENU — Giant Inter Tight Rows */}
        <section id="leistungen" className="scroll-mt-16 bg-[#0B0807] py-20 lg:py-28">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
            <p className="font-[family-name:var(--font-fragment-mono)] text-xs uppercase tracking-[0.14em] text-[#FF5A1F]">
              #01 · Die Leistungen
            </p>
            <div className="mt-4">
              <h2 className="text-4xl leading-[1.02] font-medium tracking-[-0.04em] text-[#F1EBE3] sm:text-6xl lg:text-[76px]">
                Sieben Leistungen.
              </h2>
              <p className="text-4xl leading-[1.02] font-medium tracking-[-0.04em] text-[#A49B92] sm:text-6xl lg:text-[76px]">
                Preise und Dauer auf einen Blick.
              </p>
            </div>

            <div className="mt-14 divide-y divide-[#F1EBE3]/14 border-y border-[#F1EBE3]/14">
              {demo.services.map((svc, idx) => (
                <div
                  key={svc.name}
                  className="group grid items-center gap-4 py-7 transition hover:bg-[#14100D] sm:px-4 lg:grid-cols-12"
                >
                  <span className="font-[family-name:var(--font-fragment-mono)] text-xs text-[#FF5A1F] lg:col-span-1">
                    0{idx + 1}
                  </span>
                  <div className="lg:col-span-6">
                    <h3 className="text-2xl font-medium tracking-[-0.03em] text-[#F1EBE3] sm:text-4xl">
                      {svc.name}
                    </h3>
                    <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-[#A49B92]">
                      {svc.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-6 lg:col-span-5 lg:justify-end">
                    <span className="font-[family-name:var(--font-fragment-mono)] text-xs uppercase tracking-wider text-[#A49B92]">
                      {svc.durationMinutes} min
                    </span>
                    <span className="text-2xl font-medium tracking-[-0.02em] text-[#F1EBE3] sm:text-3xl">
                      {svc.priceDisplay}
                    </span>
                    <BookingDemoModal
                      salonName={demo.brand.name}
                      templateName={demo.templateBase}
                      services={modalServices}
                      demoNotice={demo.bookingCta.demoNotice}
                      buttonLabel="Buchen ↗"
                      buttonClassName="border border-[#F1EBE3]/20 px-3.5 py-2 font-[family-name:var(--font-fragment-mono)] text-[11px] uppercase tracking-wider text-[#F1EBE3] transition hover:border-[#FF5A1F] hover:bg-[#FF5A1F] hover:text-[#0B0807]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* #02 FOUR GUARDS — Iconic Strop #3 #2 #1 #0 Fade Guide */}
        <section
          id="aufsaetze"
          className="scroll-mt-16 border-t border-[#F1EBE3]/12 bg-[#0B0807] py-20 lg:py-28"
        >
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
            <p className="font-[family-name:var(--font-fragment-mono)] text-xs uppercase tracking-[0.14em] text-[#FF5A1F]">
              #02 · Übergänge erklärt
            </p>
            <div className="mt-4">
              <h2 className="text-4xl leading-[1.02] font-medium tracking-[-0.04em] text-[#F1EBE3] sm:text-6xl lg:text-[76px]">
                Vier Aufsätze.
              </h2>
              <p className="text-4xl leading-[1.02] font-medium tracking-[-0.04em] text-[#A49B92] sm:text-6xl lg:text-[76px]">
                Ein sauberer Übergang.
              </p>
            </div>

            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {FADE_GUARDS.map((guard) => (
                <article
                  key={guard.code}
                  className="flex flex-col justify-between border border-[#F1EBE3]/14 bg-[#14100D] p-7"
                >
                  <div>
                    <div className="flex items-baseline justify-between">
                      <span className="text-5xl font-medium tracking-[-0.04em] text-[#F1EBE3]">
                        {guard.code}
                      </span>
                      <span className="font-[family-name:var(--font-fragment-mono)] text-xs text-[#FF5A1F]">
                        {guard.mm}
                      </span>
                    </div>
                    <div className="mt-6 h-1.5 w-full bg-[#F1EBE3]/10">
                      <div className={`h-full bg-[#FF5A1F] ${guard.fillPct}`} />
                    </div>
                  </div>
                  <div className="mt-10">
                    <h3 className="text-xl font-medium text-[#F1EBE3]">
                      {guard.label}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A49B92]">
                      {guard.desc}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* #03 TEAM — Iconic Cream Contrast Inversion (#F1EBE3 bg, #0B0807 text) */}
        <section
          id="team"
          className="scroll-mt-16 bg-[#F1EBE3] py-20 text-[#0B0807] lg:py-28"
        >
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
            <p className="font-[family-name:var(--font-fragment-mono)] text-xs uppercase tracking-[0.14em] text-[#FF5A1F]">
              #03 · Das Team
            </p>
            <div className="mt-4">
              <h2 className="text-4xl leading-[1.02] font-medium tracking-[-0.04em] text-[#0B0807] sm:text-6xl lg:text-[76px]">
                Drei Barbiere.
              </h2>
              <p className="text-4xl leading-[1.02] font-medium tracking-[-0.04em] text-[#5F5750] sm:text-6xl lg:text-[76px]">
                Finde deinen Stil.
              </p>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {demo.team.members.map((member, idx) => (
                <article
                  key={member.name}
                  className="group relative overflow-hidden bg-[#14100D] text-[#F1EBE3]"
                >
                  <SalonImage
                    slotId={`d3-team-${idx + 1}`}
                    aspectClass="aspect-[4/5]"
                    className="transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="border-t border-[#F1EBE3]/12 p-6">
                    <p className="font-[family-name:var(--font-fragment-mono)] text-[11px] uppercase tracking-[0.1em] text-[#FF5A1F]">
                      0{idx + 1} · {member.role}
                    </p>
                    <h3 className="mt-1 text-3xl font-medium tracking-[-0.03em] text-[#F1EBE3]">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#A49B92]">
                      {member.experience} · {member.specialty}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#F1EBE3]/75">
                      {member.bio}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* #04 GALLERY & REVIEWS — Back to Obsidian #0B0807 */}
        <section id="galerie" className="scroll-mt-16 bg-[#0B0807] py-20 lg:py-28">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="font-[family-name:var(--font-fragment-mono)] text-xs uppercase tracking-[0.14em] text-[#FF5A1F]">
                  #04 · Galerie &amp; Stimmen
                </p>
                <h2 className="mt-4 text-4xl leading-[1.02] font-medium tracking-[-0.04em] text-[#F1EBE3] sm:text-6xl">
                  Looks aus dem Kiez.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#A49B92]">
                {demo.about.body}
              </p>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {GALLERY_LOOKS.map((item) => (
                <div
                  key={item.slot}
                  className="border border-[#F1EBE3]/12 bg-[#14100D]"
                >
                  <SalonImage slotId={item.slot} aspectClass="aspect-square" />
                  <div className="flex items-center justify-between p-4 font-[family-name:var(--font-fragment-mono)] text-[11px] uppercase tracking-wider">
                    <span className="text-[#F1EBE3]">{item.label}</span>
                    <span className="text-[#A49B92]">{item.sub}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Testimonials */}
            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {demo.testimonials.items.map((t) => (
                <figure
                  key={t.author}
                  className="flex flex-col justify-between border border-[#F1EBE3]/12 border-l-2 border-l-[#FF5A1F] bg-[#14100D] p-7"
                >
                  <blockquote className="text-base leading-relaxed text-[#F1EBE3]/90">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-6 flex items-center justify-between border-t border-[#F1EBE3]/10 pt-4 font-[family-name:var(--font-fragment-mono)] text-xs">
                    <span className="text-[#F1EBE3]">{t.author}</span>
                    <span className="text-[#FF5A1F]">{t.service}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT & HOURS FOOTER */}
        <footer
          id="kontakt"
          className="scroll-mt-16 border-t border-[#F1EBE3]/14 bg-[#14100D] py-20"
        >
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
            <div className="grid gap-12 border-b border-[#F1EBE3]/12 pb-16 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="font-[family-name:var(--font-fragment-mono)] text-xs uppercase tracking-[0.14em] text-[#FF5A1F]">
                  Online buchen
                </p>
                <h2 className="mt-4 text-4xl leading-[1.02] font-medium tracking-[-0.04em] text-[#F1EBE3] sm:text-6xl">
                  {demo.bookingCta.headline}
                </h2>
                <p className="mt-4 max-w-md text-base text-[#A49B92]">
                  {demo.bookingCta.subline}
                </p>
                <div className="mt-8">
                  <BookingDemoModal
                    salonName={demo.brand.name}
                    templateName={demo.templateBase}
                    services={modalServices}
                    demoNotice={demo.bookingCta.demoNotice}
                    buttonLabel={`${demo.bookingCta.buttonLabel} →`}
                    buttonClassName="inline-flex items-center gap-2 bg-[#FF5A1F] px-8 py-4 font-[family-name:var(--font-fragment-mono)] text-xs font-medium uppercase tracking-[0.08em] text-[#0B0807] transition hover:bg-[#ff723f]"
                  />
                </div>
              </div>

              <div className="grid gap-8 sm:grid-cols-2 lg:col-span-6">
                <div className="space-y-3 text-sm text-[#F1EBE3]/80">
                  <p className="font-[family-name:var(--font-fragment-mono)] text-xs uppercase tracking-wider text-[#A49B92]">
                    Standort
                  </p>
                  <p className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5A1F]" />
                    <span>
                      {demo.location.street}
                      <br />
                      {demo.location.postalCode} {demo.location.city}
                      <span className="mt-1 block text-xs text-[#A49B92]">
                        {demo.location.transitHint}
                      </span>
                    </span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 shrink-0 text-[#FF5A1F]" />
                    <span>{demo.location.phone}</span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <AtSign className="h-4 w-4 shrink-0 text-[#FF5A1F]" />
                    <span>{demo.location.instagram}</span>
                  </p>
                </div>

                <div>
                  <p className="flex items-center gap-2 font-[family-name:var(--font-fragment-mono)] text-xs uppercase tracking-wider text-[#A49B92]">
                    <Clock className="h-3.5 w-3.5 text-[#FF5A1F]" /> Öffnungszeiten
                  </p>
                  <dl className="mt-3 space-y-1.5 font-[family-name:var(--font-fragment-mono)] text-xs text-[#A49B92]">
                    {demo.hours.map((h) => (
                      <div key={h.day} className="flex justify-between gap-2">
                        <dt>{h.day}</dt>
                        <dd className="text-[#F1EBE3]">{h.hours}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col justify-between gap-3 font-[family-name:var(--font-fragment-mono)] text-[11px] text-[#A49B92] sm:flex-row sm:items-center">
              <p className="text-[#F1EBE3]">
                {demo.brand.name} · {demo.brand.city}
              </p>
              <p className="inline-flex items-center gap-1">
                <span>Designvorschau von MySalonify</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#FF5A1F]" />
              </p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
