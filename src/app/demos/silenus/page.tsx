import type { Metadata } from "next";
import Link from "next/link";
import { Check, Clock, Feather, AtSign, MapPin, Phone, Quote } from "lucide-react";
import { getDemoById } from "@/data/content";
import { DemoTopBar } from "@/components/DemoTopBar";
import { SalonImage } from "@/components/SalonImage";
import { BookingDemoModal } from "@/components/BookingDemoModal";

const demo = getDemoById("silenus");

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
    <div className="min-h-screen bg-[#F5F0EB] text-[#1E1916]">
      <DemoTopBar
        currentSlug={demo.id}
        templateName={demo.templateBase}
        sampleBrand={demo.brand.shortName}
        demoBanner={demo.demoBanner}
      />

      {/* Minimalist Warm-Brown Header */}
      <header className="border-b border-[#D8C8B8] bg-[#F5F0EB]/95">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <Feather className="h-5 w-5 text-[#7A5B3E]" />
            <div>
              <p className="font-editorial text-2xl font-semibold tracking-wide text-[#1E1916]">
                {demo.brand.name}
              </p>
              <p className="text-[10px] tracking-[0.22em] uppercase text-[#7A5B3E]">
                {demo.brand.city} · {demo.brand.tagline}
              </p>
            </div>
          </div>

          <nav className="hidden items-center gap-8 text-xs font-medium tracking-[0.18em] uppercase text-[#6B5A4C] md:flex">
            <a href="#rituale" className="hover:text-[#1E1916]">Rituale</a>
            <a href="#raum" className="hover:text-[#1E1916]">Studio &amp; Team</a>
            <a href="#kontakt-silenus" className="hover:text-[#1E1916]">Kontakt</a>
          </nav>

          <BookingDemoModal
            salonName={demo.brand.name}
            templateName={demo.templateBase}
            services={modalServices}
            demoNotice={demo.bookingCta.demoNotice}
            buttonLabel={demo.hero.primaryCta}
            buttonClassName="rounded-full bg-[#1E1916] px-5 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#F5F0EB] transition hover:bg-[#4A3A2E]"
          />
        </div>
      </header>

      <main>
        {/* MINIMALIST LUXURY HERO */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#8A6A4B]">
                  {demo.hero.eyebrow}
                </p>
                <h1 className="mt-5 font-editorial text-5xl leading-[1.06] font-medium text-[#1E1916] sm:text-6xl">
                  {demo.hero.headline}
                </h1>
                <p className="mt-6 max-w-lg text-sm leading-relaxed text-[#5D4E42] sm:text-base">
                  {demo.hero.subline}
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <BookingDemoModal
                    salonName={demo.brand.name}
                    templateName={demo.templateBase}
                    services={modalServices}
                    demoNotice={demo.bookingCta.demoNotice}
                    buttonLabel={demo.hero.primaryCta}
                    buttonClassName="rounded-full bg-[#6B533E] px-7 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase text-white transition hover:bg-[#4A3A2E]"
                  />
                  <a
                    href="#rituale"
                    className="rounded-full border border-[#B9A48F] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#1E1916] transition hover:border-[#1E1916]"
                  >
                    {demo.hero.secondaryCta}
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-[2rem] border border-[#D8C8B8] bg-[#EAE0D5] p-3">
                  <SalonImage slotId="d5-hero" aspectClass="aspect-[4/3]" className="rounded-[1.5rem]" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WARM DARK CONTRAST RITUAL BAND + PREISE */}
        <section id="rituale" className="scroll-mt-24 bg-[#1E1916] py-20 text-[#F5F0EB]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-xs font-semibold tracking-[0.24em] uppercase text-[#C4A581]">
                  {demo.about.eyebrow}
                </p>
                <h2 className="mt-3 font-editorial text-4xl font-medium">
                  {demo.about.headline}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#C7B9AC]">
                  {demo.about.body}
                </p>
                <ul className="mt-5 space-y-2 text-xs text-[#DFD2C5]">
                  {demo.about.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C4A581]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <SalonImage
                    slotId="d5-about"
                    aspectClass="aspect-[4/5]"
                    className="rounded-2xl border border-white/10"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
                {demo.services.map((r) => (
                  <div
                    key={r.name}
                    className="flex flex-col justify-between rounded-2xl border border-[#4A3A2E] bg-[#28211C] p-6"
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-[11px] tracking-widest uppercase text-[#C4A581]">
                          {r.category} · {r.durationMinutes} Min.
                        </span>
                        <span className="font-editorial text-2xl font-semibold text-white">
                          {r.priceDisplay}
                        </span>
                      </div>
                      <h3 className="mt-3 text-lg font-semibold text-white">{r.name}</h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#C7B9AC]">
                        {r.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* GALERIE & SPEZIALISTEN (d5-gallery-1..3 + d5-team-1..3) */}
        <section id="raum" className="scroll-mt-24 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-5 sm:grid-cols-3">
              <SalonImage slotId="d5-gallery-1" aspectClass="aspect-square" className="rounded-3xl border border-[#D8C8B8]" />
              <SalonImage slotId="d5-gallery-2" aspectClass="aspect-square" className="rounded-3xl border border-[#D8C8B8]" />
              <SalonImage slotId="d5-gallery-3" aspectClass="aspect-square" className="rounded-3xl border border-[#D8C8B8]" />
            </div>

            <div className="mt-16 text-center">
              <p className="text-xs font-semibold tracking-[0.24em] uppercase text-[#8A6A4B]">
                {demo.team.eyebrow}
              </p>
              <h2 className="mt-2 font-editorial text-4xl font-medium text-[#1E1916]">
                {demo.team.headline}
              </h2>
              <p className="mt-1.5 text-xs text-[#7A6859]">{demo.team.disclaimer}</p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {demo.team.members.map((s, idx) => (
                <div
                  key={s.name}
                  className="overflow-hidden rounded-3xl border border-[#D8C8B8] bg-white"
                >
                  <SalonImage slotId={`d5-team-${idx + 1}`} aspectClass="aspect-[4/5]" />
                  <div className="p-6">
                    <p className="text-xs font-semibold tracking-wider uppercase text-[#8A6A4B]">
                      {s.role} · {s.experience}
                    </p>
                    <h3 className="mt-1 font-editorial text-2xl font-semibold">{s.name}</h3>
                    <p className="mt-1 text-xs font-medium text-[#5D4E42]">{s.specialty}</p>
                    <p className="mt-2 text-xs leading-relaxed text-[#6B5A4C]">{s.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* MUSTER-STIMMEN & ÖFFNUNGSZEITEN */}
        <section
          id="kontakt-silenus"
          className="scroll-mt-24 border-t border-[#D8C8B8] bg-[#EAE0D5]/60 py-16"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-12">
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#8A6A4B]">
                {demo.testimonials.eyebrow}
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-medium text-[#1E1916]">
                {demo.testimonials.headline}
              </h2>
              <p className="mt-1 text-xs text-[#6B5A4C]">{demo.testimonials.disclaimer}</p>
              <div className="mt-6 grid gap-5 md:grid-cols-3">
                {demo.testimonials.items.map((t) => (
                  <div
                    key={t.author}
                    className="rounded-3xl border border-[#D8C8B8] bg-white p-6"
                  >
                    <Quote className="h-4 w-4 text-[#8A6A4B]" />
                    <p className="mt-2.5 text-xs leading-relaxed text-[#4A3A2E]">„{t.quote}“</p>
                    <p className="mt-4 text-[11px] font-semibold text-[#8A6A4B]">
                      {t.author} · {t.service}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              <div className="rounded-3xl border border-[#D8C8B8] bg-white p-7">
                <h2 className="flex items-center gap-2 font-editorial text-2xl font-semibold">
                  <Clock className="h-5 w-5 text-[#8A6A4B]" /> Öffnungszeiten
                </h2>
                <dl className="mt-4 space-y-2 text-sm text-[#4A3A2E]">
                  {demo.hours.map((h) => (
                    <div
                      key={h.day}
                      className="flex justify-between border-b border-[#EFE6DC] pb-2 last:border-0"
                    >
                      <dt>{h.day}</dt>
                      <dd className="font-semibold">{h.hours}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="flex flex-col justify-between rounded-3xl border border-[#D8C8B8] bg-white p-7">
                <div>
                  <h2 className="flex items-center gap-2 font-editorial text-2xl font-semibold">
                    <MapPin className="h-5 w-5 text-[#8A6A4B]" /> Studio-Standort
                  </h2>
                  <p className="mt-3 text-sm text-[#5D4E42]">
                    {demo.brand.name}
                    <br />
                    {demo.location.street} · {demo.location.postalCode} {demo.location.city}
                  </p>
                  <p className="mt-1.5 text-xs text-[#7A6859]">{demo.location.transitHint}</p>
                  <p className="mt-3 flex items-center gap-2 text-xs text-[#5D4E42]">
                    <Phone className="h-3.5 w-3.5 text-[#8A6A4B]" /> {demo.location.phone}
                  </p>
                  <p className="mt-1 flex items-center gap-2 text-xs text-[#7A6859]">
                    <AtSign className="h-3.5 w-3.5 text-[#8A6A4B]" /> {demo.location.instagram}
                  </p>
                </div>
                <div className="mt-6">
                  <BookingDemoModal
                    salonName={demo.brand.name}
                    templateName={demo.templateBase}
                    services={modalServices}
                    demoNotice={demo.bookingCta.demoNotice}
                    buttonLabel={demo.bookingCta.buttonLabel}
                    buttonClassName="w-full rounded-full bg-[#1E1916] py-3.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#F5F0EB] transition hover:bg-[#4A3A2E]"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#D8C8B8] bg-[#1E1916] py-8 text-center text-xs text-[#C7B9AC]">
        <p className="font-semibold text-white">{demo.footerDisclaimer}</p>
        <p className="mt-1">
          {demo.demoBanner}{" "}
          <Link href="/#demos" className="text-[#C4A581] underline">
            Zurück zu allen 5 Demos
          </Link>
        </p>
      </footer>
    </div>
  );
}
