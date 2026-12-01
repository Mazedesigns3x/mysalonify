import type { Metadata } from "next";
import { ArrowUpRight, Clock, AtSign, MapPin, Phone, Star } from "lucide-react";
import { getDemoById, groupServicesByCategory } from "@/data/content";
import { getCleanDemoData } from "@/lib/demo-copy";
import { DemoTopBar } from "@/components/DemoTopBar";
import { SalonImage } from "@/components/SalonImage";
import { BookingDemoModal } from "@/components/BookingDemoModal";
import {
  ScissorServicesAccordion,
  ScissorTransformationsTabs,
} from "@/components/demos/ScissorInteractive";

const demo = getCleanDemoData(getDemoById("scissor"));

export const metadata: Metadata = {
  title: demo.seo.title,
  description: demo.seo.description,
  robots: { index: false, follow: false },
};

const TICKER_ITEMS = [
  "Balayage All-Inclusive",
  "Damenhaarschnitt",
  "Glossing & Farbauffrischung",
  "Bond-Building-Treatment",
  "Soft Face-Framing",
  "Lockenschnitt & Blowout",
  "Herren-Scherenschnitt",
];

const FOUR_REASONS = [
  {
    num: "01",
    title: "Erst die Beratung",
    body: "Vor dem ersten Schnitt sprechen wir in Ruhe am Spiegel über Haarstruktur, Aufwand im Alltag und den genauen Festpreis.",
  },
  {
    num: "02",
    title: "Für jede Haarstruktur",
    body: "Ob feines Haar, kräftige Wellen oder Locken – wir schneiden mit der natürlichen Wuchsrichtung statt gegen sie.",
  },
  {
    num: "03",
    title: "Sanfte Farbtechniken",
    body: "Handgezeichnetes Balayage, Glanz-Glossing und Bond-Schutz sorgen für weiche Übergänge ohne harte Ansatzkanten.",
  },
  {
    num: "04",
    title: "Ein ruhiges Studio",
    body: "Helles Tageslicht, persönliche Atmosphäre im Prenzlauer Berg und feste Termine ohne Hektik oder Doppelbuchungen.",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Termin wählen",
    desc: "Leistung und Wunsch-Stylistin in Sekunden online auswählen – rund um die Uhr.",
  },
  {
    step: "02",
    title: "Beratung am Spiegel",
    desc: "Wir klären Farbton, Schnittform, Dauer und Preis klar vor dem ersten Handgriff.",
  },
  {
    step: "03",
    title: "Schnitt & Farbe",
    desc: "Ruhige, präzise Umsetzung mit sanften Rezepturen und Fokus auf Haltbarkeit.",
  },
  {
    step: "04",
    title: "Pflege & Finish",
    desc: "Bond-Schutz, natürliches Styling und praktische Tipps für Ihr Haar zu Hause.",
  },
];

export default function ScissorDemoPage() {
  const groupedServices = groupServicesByCategory(demo.services);
  const modalServices = demo.services.map((s) => ({
    name: s.name,
    price: s.priceDisplay,
    duration: `${s.durationMinutes} Min.`,
  }));

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#302C28] font-[family-name:var(--font-sans)]">
      <DemoTopBar
        currentSlug={demo.id}
        templateName={demo.templateBase}
        sampleBrand={demo.brand.shortName}
      />

      {/* INSET DARK HERO FRAME — 1:1 Scissor signature */}
      <section className="bg-[#F7F5F0] p-3 sm:p-4">
        <div className="relative flex min-h-[780px] flex-col justify-between overflow-hidden rounded-[4px] bg-[#1F1C19] text-[#F7F5F0] lg:min-h-[840px]">
          {/* Background Image + Warm Espresso Shade */}
          <div className="absolute inset-0">
            <SalonImage
              slotId="d2-hero"
              aspectClass="h-full w-full"
              className="h-full w-full"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#1F1C19]/75 via-[#1F1C19]/45 to-[#1F1C19]/90" />
          </div>

          {/* Integrated Top Nav inside Hero Frame */}
          <header className="relative z-10 border-b border-[#F5EEE6]/15">
            <div className="mx-auto flex max-w-[1320px] items-center justify-between px-5 py-5 sm:px-8">
              <a
                href="#top"
                className="text-lg font-medium tracking-[-0.03em] text-[#F7F5F0] sm:text-xl"
              >
                Atelier Lichtblick
              </a>

              <nav className="hidden items-center gap-8 text-sm font-medium text-[#F7F5F0]/80 md:flex">
                <a href="#studio" className="transition hover:text-white">
                  Studio
                </a>
                <a href="#leistungen" className="transition hover:text-white">
                  Leistungen
                </a>
                <a href="#vorher-nachher" className="transition hover:text-white">
                  Ergebnisse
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
                buttonClassName="rounded-[3px] bg-[#F7F5F0] px-5 py-2.5 text-sm font-medium text-[#1F1C19] transition hover:bg-[#E5D9CA]"
              />
            </div>
          </header>

          {/* Hero Center Copy + Bottom Row Featured Card */}
          <div
            id="top"
            className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-end px-5 pt-16 pb-8 sm:px-8 sm:pb-10"
          >
            <div className="grid items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                {/* Numbered Chip */}
                <div className="inline-flex items-center gap-2.5 rounded-[2px] border border-[#F5EEE6]/25 bg-[#F5EEE6]/10 px-3 py-1.5 text-xs font-medium text-[#F7F5F0] backdrop-blur-md">
                  <span className="border-r border-[#F5EEE6]/30 pr-2.5 font-semibold text-[#C9A98A]">
                    01
                  </span>
                  <span>{demo.hero.eyebrow}</span>
                </div>

                <h1 className="mt-6 text-5xl leading-[0.98] font-medium tracking-[-0.04em] text-[#F7F5F0] sm:text-7xl lg:text-[96px]">
                  Die Kunst guter Schnitte.
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#F7F5F0]/80 sm:text-lg">
                  {demo.hero.subline}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <BookingDemoModal
                    salonName={demo.brand.name}
                    templateName={demo.templateBase}
                    services={modalServices}
                    demoNotice={demo.bookingCta.demoNotice}
                    buttonLabel={demo.hero.primaryCta}
                    buttonClassName="rounded-[3px] bg-[#F7F5F0] px-7 py-3.5 text-sm font-medium text-[#1F1C19] transition hover:bg-[#E5D9CA]"
                  />
                  <a
                    href="#leistungen"
                    className="rounded-[3px] border border-[#F5EEE6]/30 bg-[#F5EEE6]/10 px-6 py-3.5 text-sm font-medium text-[#F7F5F0] backdrop-blur-md transition hover:bg-[#F5EEE6]/20"
                  >
                    {demo.hero.secondaryCta}
                  </a>
                </div>
              </div>

              {/* Bottom-Right Glass Featured Service Card (1:1 Scissor) */}
              <div className="lg:col-span-4">
                <a
                  href="#leistungen"
                  className="group flex items-center gap-4 rounded-[4px] border border-[#F5EEE6]/24 bg-[#F5EEE6]/12 p-3.5 backdrop-blur-md transition hover:bg-[#F5EEE6]/20"
                >
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-[2px]">
                    <SalonImage
                      slotId="d2-gallery-1"
                      aspectClass="h-full w-full"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-medium tracking-wider uppercase text-[#C9A98A]">
                      Beliebteste Behandlung
                    </p>
                    <h3 className="mt-0.5 truncate text-lg font-medium tracking-[-0.02em] text-[#F7F5F0]">
                      Balayage All-Inclusive
                    </h3>
                    <p className="mt-0.5 text-xs text-[#F7F5F0]/75">
                      180 Min. · ab 165 €
                    </p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-[#F7F5F0] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE TICKER — #92745B Bronze Marquee */}
      <div className="overflow-hidden bg-[#92745B] py-5 text-[#F7F5F0]">
        <div className="ms-marquee-track flex items-center gap-8">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-8">
              <span className="text-lg font-medium tracking-[-0.02em] whitespace-nowrap sm:text-xl">
                {item}
              </span>
              <span className="h-1.5 w-1.5 rotate-45 bg-[#F7F5F0]/60" />
            </div>
          ))}
        </div>
      </div>

      <main>
        {/* 02 STUDIO INTRO */}
        <section id="studio" className="scroll-mt-16 bg-[#F7F5F0] py-20 lg:py-28">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
            <div className="inline-flex items-center gap-2.5 rounded-[2px] border border-[#302C28]/15 px-3 py-1 text-xs font-medium text-[#6B635B]">
              <span className="font-semibold text-[#92745B]">02</span>
              <span>Das Studio</span>
            </div>

            <div className="mt-8 grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <h2 className="text-3xl leading-[1.15] font-medium tracking-[-0.03em] text-[#302C28] sm:text-[42px]">
                  {demo.about.headline} {demo.about.body}
                </h2>
              </div>

              <div className="flex flex-col justify-between gap-6 lg:col-span-4 lg:items-end lg:text-right">
                <div>
                  <div className="flex gap-1 text-[#92745B] lg:justify-end">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-2 text-sm font-medium text-[#302C28]">
                    4,9 / 5 · Berlin-Prenzlauer Berg
                  </p>
                  <p className="mt-1 text-xs text-[#6B635B]">
                    Klare Preise vor dem ersten Schnitt
                  </p>
                </div>
                <BookingDemoModal
                  salonName={demo.brand.name}
                  templateName={demo.templateBase}
                  services={modalServices}
                  demoNotice={demo.bookingCta.demoNotice}
                  buttonLabel="Beratung anfragen"
                  buttonClassName="w-fit rounded-[3px] border border-[#302C28] px-6 py-3 text-sm font-medium text-[#302C28] transition hover:bg-[#1F1C19] hover:text-[#F7F5F0]"
                />
              </div>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              <SalonImage
                slotId="d2-about"
                aspectClass="aspect-[4/5]"
                className="rounded-[4px]"
              />
              <SalonImage
                slotId="d2-gallery-1"
                aspectClass="aspect-[4/5]"
                className="rounded-[4px]"
              />
              <SalonImage
                slotId="d2-gallery-2"
                aspectClass="aspect-[4/5]"
                className="rounded-[4px]"
              />
            </div>
          </div>
        </section>

        {/* 03 SERVICES ACCORDION — #E5D9CA Soft Warm Sand */}
        <section
          id="leistungen"
          className="scroll-mt-16 bg-[#E5D9CA] py-20 lg:py-28"
        >
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 pb-12 lg:flex-row lg:items-end">
              <div>
                <div className="inline-flex items-center gap-2.5 rounded-[2px] border border-[#302C28]/20 px-3 py-1 text-xs font-medium text-[#735A45]">
                  <span className="font-semibold">03</span>
                  <span>Leistungen &amp; Preise</span>
                </div>
                <h2 className="mt-5 text-4xl leading-[1.04] font-medium tracking-[-0.04em] text-[#92745B] sm:text-6xl">
                  Für jedes Haar der passende Schnitt.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#6B635B]">
                Alle Preise verstehen sich transparent inklusive Beratung, Wäsche
                und Typ-Finish. Bei Farbtechniken steht der genaue Preis vorab fest.
              </p>
            </div>

            <ScissorServicesAccordion groups={groupedServices} />
          </div>
        </section>

        {/* 04 FOUR REASONS — Dark #1F1C19 Section with Warm Alabaster Cards */}
        <section className="bg-[#1F1C19] py-20 text-[#F7F5F0] lg:py-28">
          <div className="mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-8 lg:grid-cols-12">
            <div className="lg:sticky lg:top-20 lg:col-span-5 lg:self-start">
              <div className="inline-flex items-center gap-2.5 rounded-[2px] border border-[#F5EEE6]/20 px-3 py-1 text-xs font-medium text-[#C9A98A]">
                <span className="font-semibold">04</span>
                <span>Unsere Haltung</span>
              </div>
              <h2 className="mt-5 text-4xl leading-[1.05] font-medium tracking-[-0.04em] text-[#F7F5F0] sm:text-6xl">
                Vier Gründe für Atelier Lichtblick.
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-[#F7F5F0]/70">
                Gesundes Haar, ehrliche Empfehlungen und ein Ergebnis, das Sie im
                Alltag leicht selbst stylen können.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {FOUR_REASONS.map((reason) => (
                <article
                  key={reason.num}
                  className="flex flex-col justify-between rounded-[4px] bg-[#F7F5F0] p-7 text-[#302C28]"
                >
                  <span className="text-xs font-semibold tracking-wider text-[#92745B]">
                    {reason.num}
                  </span>
                  <div className="mt-10">
                    <h3 className="text-2xl font-medium tracking-[-0.03em] text-[#302C28] sm:text-3xl">
                      {reason.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#6B635B]">
                      {reason.body}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 05 BEFORE & AFTER TRANSFORMATIONS */}
        <section
          id="vorher-nachher"
          className="scroll-mt-16 bg-[#F7F5F0] py-20 lg:py-28"
        >
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
            <div className="mb-10">
              <div className="inline-flex items-center gap-2.5 rounded-[2px] border border-[#302C28]/15 px-3 py-1 text-xs font-medium text-[#6B635B]">
                <span className="font-semibold text-[#92745B]">05</span>
                <span>Vorher &amp; Nachher</span>
              </div>
              <h2 className="mt-4 text-4xl leading-[1.05] font-medium tracking-[-0.04em] text-[#302C28] sm:text-6xl">
                Vorher und nachher im Vergleich.
              </h2>
            </div>

            <ScissorTransformationsTabs />
          </div>
        </section>

        {/* 06 TEAM — #E5D9CA */}
        <section id="team" className="scroll-mt-16 bg-[#E5D9CA] py-20 lg:py-28">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
            <div className="inline-flex items-center gap-2.5 rounded-[2px] border border-[#302C28]/20 px-3 py-1 text-xs font-medium text-[#735A45]">
              <span className="font-semibold">06</span>
              <span>{demo.team.eyebrow}</span>
            </div>
            <h2 className="mt-4 text-4xl leading-[1.05] font-medium tracking-[-0.04em] text-[#302C28] sm:text-6xl">
              Die Menschen hinter den Schnitten.
            </h2>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {demo.team.members.map((member, idx) => (
                <article
                  key={member.name}
                  className="overflow-hidden rounded-[4px] bg-[#F7F5F0]"
                >
                  <SalonImage
                    slotId={`d2-team-${idx + 1}`}
                    aspectClass="aspect-[4/5]"
                  />
                  <div className="p-6">
                    <p className="text-xs font-medium text-[#92745B]">
                      {member.role} · {member.experience}
                    </p>
                    <h3 className="mt-1 text-2xl font-medium tracking-[-0.02em] text-[#302C28]">
                      {member.name}
                    </h3>
                    <p className="mt-2 text-xs font-medium text-[#735A45]">
                      {member.specialty}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#6B635B]">
                      {member.bio}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 07 PROCESS + REVIEWS */}
        <section className="bg-[#F7F5F0] py-20 lg:py-28">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
            <div className="inline-flex items-center gap-2.5 rounded-[2px] border border-[#302C28]/15 px-3 py-1 text-xs font-medium text-[#6B635B]">
              <span className="font-semibold text-[#92745B]">07</span>
              <span>Ihr Termin</span>
            </div>
            <h2 className="mt-4 text-4xl leading-[1.05] font-medium tracking-[-0.04em] text-[#302C28] sm:text-5xl">
              Von der Begrüßung bis zum letzten Blick.
            </h2>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((s) => (
                <div
                  key={s.step}
                  className="border-t border-[#302C28]/20 pt-5"
                >
                  <span className="text-xs font-semibold text-[#92745B]">
                    {s.step}
                  </span>
                  <h3 className="mt-2 text-xl font-medium tracking-[-0.02em] text-[#302C28]">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#6B635B]">
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Testimonials */}
            <div className="mt-16 grid gap-6 md:grid-cols-3">
              {demo.testimonials.items.map((t) => (
                <figure
                  key={t.author}
                  className="flex flex-col justify-between rounded-[4px] border border-[#DCD2C4] bg-white p-7"
                >
                  <blockquote className="text-sm leading-relaxed text-[#302C28]">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-6 border-t border-[#DCD2C4] pt-4">
                    <p className="text-sm font-medium text-[#302C28]">
                      {t.author}
                    </p>
                    <p className="text-xs text-[#92745B]">{t.service}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* DARK CTA & CONTACT FOOTER */}
        <section id="kontakt" className="scroll-mt-16 bg-[#1F1C19] py-20 text-[#F7F5F0] lg:py-24">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
            <div className="grid gap-12 border-b border-[#F5EEE6]/15 pb-16 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h2 className="text-4xl leading-[1.03] font-medium tracking-[-0.04em] text-[#F7F5F0] sm:text-6xl">
                  Bereit für den nächsten Schnitt?
                </h2>
                <p className="mt-4 max-w-lg text-base text-[#F7F5F0]/75">
                  {demo.bookingCta.subline}
                </p>
                <div className="mt-8">
                  <BookingDemoModal
                    salonName={demo.brand.name}
                    templateName={demo.templateBase}
                    services={modalServices}
                    demoNotice={demo.bookingCta.demoNotice}
                    buttonLabel={demo.bookingCta.buttonLabel}
                    buttonClassName="rounded-[3px] bg-[#F7F5F0] px-8 py-4 text-sm font-medium text-[#1F1C19] transition hover:bg-[#E5D9CA]"
                  />
                </div>
              </div>

              <div className="grid gap-8 sm:grid-cols-2 lg:col-span-5">
                <div className="space-y-3 text-sm text-[#F7F5F0]/80">
                  <p className="text-xs font-medium tracking-wider uppercase text-[#C9A98A]">
                    Kontakt &amp; Studio
                  </p>
                  <p className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A98A]" />
                    <span>
                      {demo.location.street}
                      <br />
                      {demo.location.postalCode} {demo.location.city}
                    </span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 shrink-0 text-[#C9A98A]" />
                    <span>{demo.location.phone}</span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <AtSign className="h-4 w-4 shrink-0 text-[#C9A98A]" />
                    <span>{demo.location.instagram}</span>
                  </p>
                </div>

                <div>
                  <p className="flex items-center gap-1.5 text-xs font-medium tracking-wider uppercase text-[#C9A98A]">
                    <Clock className="h-3.5 w-3.5" /> Öffnungszeiten
                  </p>
                  <dl className="mt-3 space-y-1.5 text-xs text-[#F7F5F0]/75">
                    {demo.hours.map((h) => (
                      <div key={h.day} className="flex justify-between gap-2">
                        <dt>{h.day}</dt>
                        <dd className="text-[#F7F5F0]">{h.hours}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col justify-between gap-3 text-xs text-[#F7F5F0]/55 sm:flex-row sm:items-center">
              <p className="font-medium text-[#F7F5F0]">
                {demo.brand.name} · {demo.brand.city}
              </p>
              <p>
                Designvorschau von MySalonify · Texte, Preise &amp; Bilder werden individuell auf Ihren Salon angepasst.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
