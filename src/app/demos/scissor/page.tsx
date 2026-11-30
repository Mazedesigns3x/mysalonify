import type { Metadata } from "next";
import Link from "next/link";
import { Check, Clock, AtSign, MapPin, Phone, Quote, Sparkles } from "lucide-react";
import { getDemoById, groupServicesByCategory } from "@/data/content";
import { DemoTopBar } from "@/components/DemoTopBar";
import { SalonImage } from "@/components/SalonImage";
import { BookingDemoModal } from "@/components/BookingDemoModal";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";

const demo = getDemoById("scissor");

export const metadata: Metadata = {
  title: demo.seo.title,
  description: demo.seo.description,
  robots: { index: false, follow: false },
};

export default function ScissorDemoPage() {
  const groupedServices = groupServicesByCategory(demo.services);
  const modalServices = demo.services.map((s) => ({
    name: s.name,
    price: s.priceDisplay,
    duration: `${s.durationMinutes} Min.`,
  }));

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#2A211C]">
      <DemoTopBar
        currentSlug={demo.id}
        templateName={demo.templateBase}
        sampleBrand={demo.brand.shortName}
        demoBanner={demo.demoBanner}
      />

      {/* Salon Header */}
      <header className="border-b border-[#E5D5C3] bg-[#FAF6F0]/95">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
          <div>
            <p className="font-serif text-2xl font-semibold tracking-tight text-[#2A211C]">
              {demo.brand.name}
            </p>
            <p className="text-[11px] tracking-[0.18em] uppercase text-[#9A664A]">
              {demo.brand.city} · {demo.brand.tagline}
            </p>
          </div>

          <nav className="hidden items-center gap-7 text-sm font-medium text-[#5C493E] md:flex">
            <a href="#vorher-nachher" className="transition hover:text-[#2A211C]">Lookbook</a>
            <a href="#preisliste" className="transition hover:text-[#2A211C]">Preise</a>
            <a href="#stylistinnen" className="transition hover:text-[#2A211C]">Team</a>
            <a href="#zeiten" className="transition hover:text-[#2A211C]">Kontakt</a>
          </nav>

          <BookingDemoModal
            salonName={demo.brand.name}
            templateName={demo.templateBase}
            services={modalServices}
            demoNotice={demo.bookingCta.demoNotice}
            buttonLabel={demo.hero.primaryCta}
            buttonClassName="rounded-full bg-[#2A211C] px-5 py-2.5 text-sm font-medium text-[#FAF6F0] transition hover:bg-[#49382F]"
          />
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#DFCBB5] bg-white px-4 py-1.5 text-xs font-medium text-[#8C5B41]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{demo.hero.eyebrow}</span>
              </span>

              <h1 className="mt-6 font-serif text-4xl leading-[1.12] font-medium tracking-tight text-[#2A211C] sm:text-5xl lg:text-6xl">
                {demo.hero.headline}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#614F44]">
                {demo.hero.subline}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <BookingDemoModal
                  salonName={demo.brand.name}
                  templateName={demo.templateBase}
                  services={modalServices}
                  demoNotice={demo.bookingCta.demoNotice}
                  buttonLabel={demo.hero.primaryCta}
                  buttonClassName="rounded-full bg-[#B47B5B] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#9D684B]"
                />
                <a
                  href="#preisliste"
                  className="rounded-full border border-[#CBB59F] bg-white px-6 py-3.5 text-sm font-semibold text-[#2A211C] transition hover:border-[#2A211C]"
                >
                  {demo.hero.secondaryCta}
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-[2rem] border border-[#E5D5C3] bg-white p-3 shadow-lg">
                <SalonImage slotId="d2-hero" aspectClass="aspect-[4/3]" className="rounded-[1.45rem]" />
              </div>
            </div>
          </div>
        </section>

        {/* ÜBER UNS & INTERAKTIVER VORHER/NACHHER SLIDER (d2-about + d2-gallery-1..3) */}
        <section
          id="vorher-nachher"
          className="scroll-mt-24 border-y border-[#E5D5C3] bg-[#F3EBE1] py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#9A664A]">
                  {demo.about.eyebrow}
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium text-[#2A211C] sm:text-4xl">
                  {demo.about.headline}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#5E4C42] sm:text-base">
                  {demo.about.body}
                </p>
                <ul className="mt-5 space-y-2 text-xs text-[#4A382E]">
                  {demo.about.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#9A664A]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-7">
                <BeforeAfterSlider
                  beforeSlotId="d2-gallery-1"
                  afterSlotId="d2-gallery-2"
                  beforeLabel="Farb- & Schnitt-Detail"
                  afterLabel="Glossing & Balayage-Ergebnis"
                />
              </div>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2">
              <SalonImage
                slotId="d2-about"
                aspectClass="aspect-[16/10]"
                className="rounded-3xl border border-[#DFCBB5]"
              />
              <SalonImage
                slotId="d2-gallery-3"
                aspectClass="aspect-[16/10]"
                className="rounded-3xl border border-[#DFCBB5]"
              />
            </div>
          </div>
        </section>

        {/* KATEGORISIERTE PREISLISTE */}
        <section id="preisliste" className="scroll-mt-24 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="text-center">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#9A664A]">
                Transparent &amp; klar
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-[#2A211C] sm:text-4xl">
                Leistungen &amp; Preise
              </h2>
            </div>

            <div className="mt-12 grid gap-8 md:grid-cols-2">
              {groupedServices.map((cat) => (
                <div
                  key={cat.category}
                  className="rounded-3xl border border-[#E5D5C3] bg-white p-7 shadow-sm"
                >
                  <h3 className="font-serif text-2xl font-medium text-[#2A211C]">
                    {cat.category}
                  </h3>
                  <ul className="mt-6 space-y-5">
                    {cat.items.map((item) => (
                      <li
                        key={item.name}
                        className="flex items-start justify-between gap-4 border-b border-[#EFE6DC] pb-4 last:border-0 last:pb-0"
                      >
                        <div>
                          <p className="text-sm font-semibold text-[#2A211C]">{item.name}</p>
                          <p className="mt-1 text-xs leading-relaxed text-[#6D5544]">
                            {item.description}
                          </p>
                          <p className="mt-1 text-[11px] text-[#9A664A]">
                            ca. {item.durationMinutes} Min.
                          </p>
                        </div>
                        <span className="shrink-0 font-serif text-lg font-semibold text-[#9A664A]">
                          {item.priceDisplay}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TEAM (alle 3 Profile) */}
        <section
          id="stylistinnen"
          className="scroll-mt-24 border-y border-[#E5D5C3] bg-white py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="text-center">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#9A664A]">
                {demo.team.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-[#2A211C] sm:text-4xl">
                {demo.team.headline}
              </h2>
              <p className="mt-2 text-xs text-[#7D6659]">{demo.team.disclaimer}</p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {demo.team.members.map((m, idx) => (
                <div
                  key={m.name}
                  className="overflow-hidden rounded-3xl border border-[#E5D5C3] bg-[#FAF6F0]"
                >
                  <SalonImage slotId={`d2-team-${idx + 1}`} aspectClass="aspect-[4/5]" />
                  <div className="p-6">
                    <p className="text-xs font-semibold tracking-wider uppercase text-[#9A664A]">
                      {m.role} · {m.experience}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl text-[#2A211C]">{m.name}</h3>
                    <p className="mt-1 text-xs font-medium text-[#6D5544]">{m.specialty}</p>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#5E4C42]">{m.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* MUSTER-STIMMEN */}
        <section className="border-b border-[#E5D5C3] bg-[#F3EBE1]/60 py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="text-center">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#9A664A]">
                {demo.testimonials.eyebrow}
              </p>
              <h2 className="mt-2 font-serif text-3xl text-[#2A211C]">
                {demo.testimonials.headline}
              </h2>
              <p className="mt-1.5 text-xs text-[#7D6659]">{demo.testimonials.disclaimer}</p>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {demo.testimonials.items.map((t) => (
                <div
                  key={t.author}
                  className="flex flex-col justify-between rounded-3xl border border-[#E5D5C3] bg-white p-6"
                >
                  <div>
                    <Quote className="h-5 w-5 text-[#B47B5B]" />
                    <p className="mt-3 text-sm leading-relaxed text-[#4A382E]">
                      „{t.quote}“
                    </p>
                  </div>
                  <div className="mt-4 border-t border-[#EFE6DC] pt-3 text-xs">
                    <p className="font-semibold text-[#2A211C]">{t.author}</p>
                    <p className="text-[#9A664A]">{t.service}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ÖFFNUNGSZEITEN & KONTAKT */}
        <section id="zeiten" className="scroll-mt-24 py-20">
          <div className="mx-auto grid max-w-5xl gap-8 px-4 sm:px-6 md:grid-cols-2">
            <div className="rounded-3xl border border-[#E5D5C3] bg-white p-8">
              <h2 className="flex items-center gap-2 font-serif text-2xl text-[#2A211C]">
                <Clock className="h-5 w-5 text-[#B47B5B]" /> Öffnungszeiten
              </h2>
              <dl className="mt-5 space-y-2.5 text-sm">
                {demo.hours.map((h) => (
                  <div
                    key={h.day}
                    className="flex justify-between border-b border-[#EFE6DC] pb-2 last:border-0"
                  >
                    <dt className="text-[#6D5544]">{h.day}</dt>
                    <dd className="font-semibold">{h.hours}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-[#E5D5C3] bg-white p-8">
              <div>
                <h2 className="flex items-center gap-2 font-serif text-2xl text-[#2A211C]">
                  <MapPin className="h-5 w-5 text-[#B47B5B]" /> Salon-Adresse
                </h2>
                <p className="mt-4 text-sm text-[#5E4C42]">
                  {demo.brand.name}
                  <br />
                  {demo.location.street}
                  <br />
                  {demo.location.postalCode} {demo.location.city}
                </p>
                <p className="mt-2 text-xs text-[#7D6659]">{demo.location.transitHint}</p>
                <p className="mt-3 flex items-center gap-2 text-sm text-[#5E4C42]">
                  <Phone className="h-4 w-4 text-[#B47B5B]" /> {demo.location.phone}
                </p>
                <p className="mt-1.5 flex items-center gap-2 text-xs text-[#7D6659]">
                  <AtSign className="h-4 w-4 text-[#B47B5B]" /> {demo.location.instagram}
                </p>
              </div>
              <div className="mt-6">
                <p className="mb-3 text-xs text-[#6D5544]">{demo.bookingCta.subline}</p>
                <BookingDemoModal
                  salonName={demo.brand.name}
                  templateName={demo.templateBase}
                  services={modalServices}
                  demoNotice={demo.bookingCta.demoNotice}
                  buttonLabel={demo.bookingCta.buttonLabel}
                  buttonClassName="w-full rounded-full bg-[#2A211C] py-3.5 text-sm font-semibold text-white transition hover:bg-[#49382F]"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E5D5C3] bg-[#F3EBE1] py-8 text-center text-xs text-[#6D5544]">
        <div className="mx-auto max-w-5xl px-4">
          <p className="font-semibold text-[#2A211C]">{demo.footerDisclaimer}</p>
          <p className="mt-1">
            {demo.demoBanner}{" "}
            <Link href="/#demos" className="text-[#9A664A] underline">
              Zurück zur Demo-Übersicht
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
