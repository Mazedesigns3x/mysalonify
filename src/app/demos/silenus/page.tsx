import type { Metadata } from "next";
import { Check, Clock, AtSign, MapPin, Phone, Quote } from "lucide-react";
import { getDemoById } from "@/data/content";
import { getCleanDemoData } from "@/lib/demo-copy";
import { DemoTopBar } from "@/components/DemoTopBar";
import { SalonImage } from "@/components/SalonImage";
import { BookingDemoModal } from "@/components/BookingDemoModal";
import {
  SilenusFaqAccordion,
  SilenusServicesShowcase,
} from "@/components/demos/SilenusInteractive";

const demo = getCleanDemoData(getDemoById("silenus"));

export const metadata: Metadata = {
  title: demo.seo.title,
  description: demo.seo.description,
  robots: { index: false, follow: false },
};

export default function SilenusDemoPage() {
  const modalServices = demo.services.map((s) => ({
    name: s.name,
    price: s.priceDisplay,
    duration: `${s.durationMinutes} Min.`,
  }));

  return (
    <div className="min-h-screen bg-[#141414] text-[#DEDEDE] font-[family-name:var(--font-inter)]">
      <DemoTopBar
        currentSlug={demo.id}
        templateName={demo.templateBase}
        sampleBrand={demo.brand.shortName}
      />

      {/* SILENUS TOP NAV — #0D0D0D + #BB9D81 Bronze + Bayon */}
      <header className="border-b border-[#3B3B3B]/60 bg-[#0D0D0D]/95">
        <div className="mx-auto flex h-[84px] max-w-[1320px] items-center justify-between px-5 sm:px-8">
          <a
            href="#top"
            className="font-[family-name:var(--font-bayon)] text-3xl tracking-[0.08em] uppercase text-[#BB9D81]"
          >
            NORDKANTE
          </a>

          <nav className="hidden items-center gap-8 text-xs font-medium tracking-[0.14em] uppercase text-[#B0AEAE] md:flex">
            <a href="#ueber" className="transition hover:text-[#BB9D81]">
              Über uns
            </a>
            <a href="#leistungen" className="transition hover:text-[#BB9D81]">
              Leistungen
            </a>
            <a href="#team" className="transition hover:text-[#BB9D81]">
              Team
            </a>
            <a href="#stimmen" className="transition hover:text-[#BB9D81]">
              Stimmen
            </a>
            <a href="#faq" className="transition hover:text-[#BB9D81]">
              FAQ
            </a>
          </nav>

          <BookingDemoModal
            salonName={demo.brand.name}
            templateName={demo.templateBase}
            services={modalServices}
            demoNotice={demo.bookingCta.demoNotice}
            buttonLabel="Termin wählen"
            buttonClassName="bg-[#BB9D81] px-6 py-2.5 font-[family-name:var(--font-bayon)] text-base tracking-[0.06em] uppercase text-[#141414] transition hover:bg-[#cbb197]"
          />
        </div>
      </header>

      <main id="top">
        {/* DRAMATIC FULL-BLEED HERO — Bottom-Anchored Bayon Bronze Headline (1:1 Silenus) */}
        <section className="relative flex min-h-[780px] flex-col justify-end overflow-hidden bg-[#0D0D0D] lg:min-h-[840px]">
          <div className="absolute inset-0">
            <SalonImage
              slotId="d5-hero"
              aspectClass="h-full w-full"
              className="h-full w-full"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0D0D0D]/35 via-[#0D0D0D]/25 to-[#141414]" />
          </div>

          <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 pb-12 sm:px-8 sm:pb-16">
            <div className="grid items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#DEDEDE]/80">
                  {demo.hero.eyebrow}
                </p>
                <h1 className="mt-3 font-[family-name:var(--font-bayon)] text-6xl leading-[0.94] uppercase text-[#BB9D81] sm:text-7xl lg:text-[88px]">
                  Saubere Schnitte. Zeitloser Stil.
                </h1>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-[#DEDEDE]/85">
                  {demo.hero.subline}
                </p>
              </div>

              <div className="flex flex-col gap-5 lg:col-span-4 lg:items-end">
                <div className="flex gap-8 border-t border-[#BB9D81]/35 pt-4 lg:justify-end">
                  <div>
                    <p className="text-[11px] tracking-[0.18em] uppercase text-[#B0AEAE]">
                      Seit
                    </p>
                    <p className="font-[family-name:var(--font-bayon)] text-2xl text-[#BB9D81]">
                      2020
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] tracking-[0.18em] uppercase text-[#B0AEAE]">
                      Standort
                    </p>
                    <p className="font-[family-name:var(--font-bayon)] text-2xl text-[#BB9D81]">
                      Friedrichshain
                    </p>
                  </div>
                </div>

                <BookingDemoModal
                  salonName={demo.brand.name}
                  templateName={demo.templateBase}
                  services={modalServices}
                  demoNotice={demo.bookingCta.demoNotice}
                  buttonLabel={demo.hero.primaryCta}
                  buttonClassName="w-full bg-[#BB9D81] px-8 py-3.5 font-[family-name:var(--font-bayon)] text-lg tracking-[0.06em] uppercase text-[#141414] transition hover:bg-[#cbb197] sm:w-auto"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT US — Big Dramatic Portrait + Concept */}
        <section id="ueber" className="scroll-mt-16 bg-[#141414] py-20 lg:py-28">
          <div className="mx-auto grid max-w-[1320px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden border border-[#3B3B3B]">
                <SalonImage slotId="d5-about" aspectClass="aspect-[4/5]" />
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#94785F]">
                {demo.about.eyebrow}
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-bayon)] text-4xl leading-[1.02] uppercase text-[#BB9D81] sm:text-6xl">
                {demo.about.headline}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#B0AEAE]">
                {demo.about.body}
              </p>

              <ul className="mt-8 space-y-3">
                {demo.about.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-3 border-b border-[#3B3B3B]/60 pb-3 text-sm text-[#DEDEDE]"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#BB9D81]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* SERVICES — Interactive Silenus Expandable Showcase */}
        <section
          id="leistungen"
          className="scroll-mt-16 border-y border-[#3B3B3B]/60 bg-[#0D0D0D] py-20 lg:py-28"
        >
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
            <div className="mb-12 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div>
                <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#94785F]">
                  Behandlungen &amp; Preise
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-bayon)] text-5xl leading-none uppercase text-[#BB9D81] sm:text-[64px]">
                  Schnitt, Bart &amp; Pflege
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#B0AEAE]">
                Von der präzisen Bart-Architektur bis zum Kopfhaut-Detox: Wählen
                Sie die Behandlung, die zu Ihnen passt.
              </p>
            </div>

            <SilenusServicesShowcase services={demo.services} />
          </div>
        </section>

        {/* CREW — Bold Portrait Cards with Bayon Bronze Names */}
        <section id="team" className="scroll-mt-16 bg-[#141414] py-20 lg:py-28">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
            <div className="mb-12 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div>
                <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#94785F]">
                  {demo.team.eyebrow}
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-bayon)] text-5xl leading-none uppercase text-[#BB9D81] sm:text-[64px]">
                  Unser Team
                </h2>
              </div>
              <p className="max-w-md text-sm text-[#B0AEAE]">
                Erfahrene Stylisten und Grooming-Spezialisten mit Blick für
                natürliche Proportionen und gesunde Haut.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {demo.team.members.map((member, idx) => (
                <article
                  key={member.name}
                  className="overflow-hidden border border-[#3B3B3B] bg-[#0D0D0D]"
                >
                  <SalonImage
                    slotId={`d5-team-${idx + 1}`}
                    aspectClass="aspect-[4/5]"
                  />
                  <div className="p-6">
                    <h3 className="font-[family-name:var(--font-bayon)] text-3xl uppercase text-[#BB9D81]">
                      {member.name}
                    </h3>
                    <p className="text-xs font-medium uppercase tracking-wider text-[#94785F]">
                      {member.role} · {member.experience}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#B0AEAE]">
                      {member.bio}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section
          id="stimmen"
          className="scroll-mt-16 border-y border-[#3B3B3B]/60 bg-[#0D0D0D] py-20 lg:py-28"
        >
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#94785F]">
              Rückmeldungen
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-bayon)] text-5xl leading-none uppercase text-[#BB9D81] sm:text-[64px]">
              Kundenstimmen
            </h2>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {demo.testimonials.items.map((item) => (
                <figure
                  key={item.author}
                  className="flex flex-col justify-between border border-[#3B3B3B] bg-[#141414] p-7"
                >
                  <div>
                    <Quote className="h-7 w-7 text-[#BB9D81]/60" />
                    <blockquote className="mt-4 text-sm leading-relaxed text-[#DEDEDE]">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                  </div>
                  <figcaption className="mt-6 border-t border-[#3B3B3B] pt-4">
                    <p className="font-[family-name:var(--font-bayon)] text-xl uppercase text-[#BB9D81]">
                      {item.author}
                    </p>
                    <p className="text-xs text-[#B0AEAE]">{item.service}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ ACCORDION — Iconic Silenus Section */}
        <section id="faq" className="scroll-mt-16 bg-[#141414] py-20 lg:py-28">
          <div className="mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#94785F]">
                Fragen &amp; Antworten
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-bayon)] text-5xl leading-none uppercase text-[#BB9D81] sm:text-[64px]">
                Häufige Fragen
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#B0AEAE]">
                Alles Wichtige zu Buchung, Pflegeprodukten, Bart-Spa und
                Terminverschiebungen auf einen Blick.
              </p>
              <div className="mt-7">
                <a
                  href="#kontakt"
                  className="inline-flex border border-[#BB9D81] px-6 py-3 font-[family-name:var(--font-bayon)] text-base tracking-[0.06em] uppercase text-[#BB9D81] transition hover:bg-[#BB9D81] hover:text-[#141414]"
                >
                  Zum Kontaktbereich
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <SilenusFaqAccordion />
            </div>
          </div>
        </section>

        {/* CONTACT & FOOTER */}
        <footer
          id="kontakt"
          className="scroll-mt-16 border-t border-[#3B3B3B]/60 bg-[#0D0D0D] py-20"
        >
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
            <div className="grid gap-12 border-b border-[#3B3B3B] pb-14 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#94785F]">
                  {demo.brand.city}
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-bayon)] text-5xl leading-none uppercase text-[#BB9D81] sm:text-[64px]">
                  {demo.bookingCta.headline}
                </h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-[#B0AEAE]">
                  {demo.bookingCta.subline}
                </p>
                <div className="mt-7">
                  <BookingDemoModal
                    salonName={demo.brand.name}
                    templateName={demo.templateBase}
                    services={modalServices}
                    demoNotice={demo.bookingCta.demoNotice}
                    buttonLabel={demo.bookingCta.buttonLabel}
                    buttonClassName="bg-[#BB9D81] px-8 py-4 font-[family-name:var(--font-bayon)] text-lg tracking-[0.06em] uppercase text-[#141414] transition hover:bg-[#cbb197]"
                  />
                </div>
              </div>

              <div className="grid gap-8 sm:grid-cols-2 lg:col-span-6">
                <div className="space-y-3 text-sm text-[#DEDEDE]">
                  <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#94785F]">
                    Studio &amp; Kontakt
                  </p>
                  <p className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#BB9D81]" />
                    <span>
                      {demo.location.street}
                      <br />
                      {demo.location.postalCode} {demo.location.city}
                      <span className="mt-1 block text-xs text-[#B0AEAE]">
                        {demo.location.transitHint}
                      </span>
                    </span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 shrink-0 text-[#BB9D81]" />
                    <span>{demo.location.phone}</span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <AtSign className="h-4 w-4 shrink-0 text-[#BB9D81]" />
                    <span>{demo.location.instagram}</span>
                  </p>
                </div>

                <div>
                  <p className="flex items-center gap-2 text-xs font-medium tracking-[0.18em] uppercase text-[#94785F]">
                    <Clock className="h-3.5 w-3.5 text-[#BB9D81]" /> Öffnungszeiten
                  </p>
                  <dl className="mt-3 space-y-1.5 text-xs text-[#B0AEAE]">
                    {demo.hours.map((h) => (
                      <div key={h.day} className="flex justify-between gap-2">
                        <dt>{h.day}</dt>
                        <dd className="text-[#DEDEDE]">{h.hours}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col justify-between gap-3 text-xs text-[#B0AEAE] sm:flex-row sm:items-center">
              <p className="font-[family-name:var(--font-bayon)] text-lg tracking-wider uppercase text-[#BB9D81]">
                {demo.brand.name}
              </p>
              <p>
                Designvorschau von MySalonify · Texte, Preise &amp; Bilder werden individuell auf Ihren Salon angepasst.
              </p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
