import type { Metadata } from "next";
import Link from "next/link";
import { Award, Check, Clock, AtSign, MapPin, Phone, Quote, Shield } from "lucide-react";
import { getDemoById, groupServicesByCategory } from "@/data/content";
import { DemoTopBar } from "@/components/DemoTopBar";
import { SalonImage } from "@/components/SalonImage";
import { BookingDemoModal } from "@/components/BookingDemoModal";

const demo = getDemoById("ace-barbers");

export const metadata: Metadata = {
  title: demo.seo.title,
  description: demo.seo.description,
  robots: { index: false, follow: false },
};

export default function AceBarbersDemoPage() {
  const groupedServices = groupServicesByCategory(demo.services);
  const modalServices = demo.services.map((s) => ({
    name: s.name,
    price: s.priceDisplay,
    duration: `${s.durationMinutes} Min.`,
  }));

  return (
    <div className="min-h-screen bg-[#12100E] text-[#F2ECE1]">
      <DemoTopBar
        currentSlug={demo.id}
        templateName={demo.templateBase}
        sampleBrand={demo.brand.shortName}
        demoBanner={demo.demoBanner}
      />

      {/* Classic Heritage Header */}
      <header className="border-b border-[#8C5230]/40 bg-[#16120F]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#C9A24B]/60 bg-[#231912] text-[#C9A24B]">
              <Shield className="h-5 w-5" />
            </span>
            <div>
              <p className="font-serif text-xl font-bold tracking-wide text-[#F2ECE1]">
                {demo.brand.name}
              </p>
              <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#C9A24B]">
                {demo.brand.city} · {demo.brand.tagline}
              </p>
            </div>
          </div>

          <nav className="hidden items-center gap-7 text-xs font-semibold tracking-[0.16em] uppercase text-[#C5B7A3] md:flex">
            <a href="#handwerk" className="hover:text-[#C9A24B]">Tradition</a>
            <a href="#herren-menue" className="hover:text-[#C9A24B]">Menü</a>
            <a href="#meister" className="hover:text-[#C9A24B]">Meister</a>
            <a href="#walkin" className="hover:text-[#C9A24B]">Zeiten</a>
          </nav>

          <BookingDemoModal
            salonName={demo.brand.name}
            templateName={demo.templateBase}
            services={modalServices}
            demoNotice={demo.bookingCta.demoNotice}
            buttonLabel={demo.hero.primaryCta}
            buttonClassName="rounded-lg border border-[#C9A24B] bg-[#8C5230] px-5 py-2.5 text-xs font-bold tracking-[0.12em] uppercase text-[#F2ECE1] transition hover:bg-[#A3613A]"
          />
        </div>
      </header>

      <main>
        {/* CLASSIC FRAMED HERO */}
        <section className="border-b border-[#8C5230]/30 py-16 sm:py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-md border border-[#C9A24B]/40 bg-[#241A13] px-3 py-1.5 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C9A24B]">
                <Award className="h-3.5 w-3.5" />
                <span>{demo.hero.eyebrow}</span>
              </div>

              <h1 className="mt-6 font-serif text-4xl leading-[1.1] font-bold text-[#F7F1E5] sm:text-5xl lg:text-6xl">
                {demo.hero.headline}
              </h1>

              <p className="mt-5 text-sm leading-relaxed text-[#C5B7A3] sm:text-base">
                {demo.hero.subline}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <BookingDemoModal
                  salonName={demo.brand.name}
                  templateName={demo.templateBase}
                  services={modalServices}
                  demoNotice={demo.bookingCta.demoNotice}
                  buttonLabel={demo.hero.primaryCta}
                  buttonClassName="rounded-lg bg-[#C9A24B] px-7 py-3.5 text-xs font-bold tracking-[0.14em] uppercase text-[#12100E] transition hover:bg-[#DFBA64]"
                />
                <a
                  href="#herren-menue"
                  className="rounded-lg border border-[#8C5230] bg-[#1D1510] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#F2ECE1] transition hover:border-[#C9A24B]"
                >
                  {demo.hero.secondaryCta}
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl border-2 border-[#8C5230]/60 bg-[#1B1410] p-3 shadow-2xl">
                <SalonImage slotId="d4-hero" aspectClass="aspect-[4/3]" className="rounded-xl" />
              </div>
            </div>
          </div>
        </section>

        {/* HANDWERK STORY + GALERIE (d4-about + d4-gallery-1..3) */}
        <section id="handwerk" className="scroll-mt-24 border-b border-[#8C5230]/25 bg-[#181310] py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <SalonImage
                  slotId="d4-about"
                  aspectClass="aspect-[4/5]"
                  className="rounded-2xl border border-[#8C5230]/50"
                />
              </div>
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#C9A24B]">
                  {demo.about.eyebrow}
                </p>
                <h2 className="mt-2 font-serif text-3xl font-bold text-[#F7F1E5] sm:text-4xl">
                  {demo.about.headline}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#C5B7A3] sm:text-base">
                  {demo.about.body}
                </p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {demo.about.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2 rounded-xl border border-[#8C5230]/35 bg-[#12100E] p-3.5 text-xs text-[#F2ECE1]"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A24B]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-3">
              <SalonImage slotId="d4-gallery-1" aspectClass="aspect-square" className="rounded-2xl border border-[#8C5230]/40" />
              <SalonImage slotId="d4-gallery-2" aspectClass="aspect-square" className="rounded-2xl border border-[#8C5230]/40" />
              <SalonImage slotId="d4-gallery-3" aspectClass="aspect-square" className="rounded-2xl border border-[#8C5230]/40" />
            </div>
          </div>
        </section>

        {/* GENTLEMEN'S MENÜ */}
        <section id="herren-menue" className="scroll-mt-24 py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <div className="text-center">
              <p className="text-xs font-semibold tracking-[0.24em] uppercase text-[#C9A24B]">
                Preistafel
              </p>
              <h2 className="mt-2 font-serif text-4xl font-bold text-[#F7F1E5]">
                Leistungen &amp; Preise
              </h2>
            </div>

            <div className="mt-10 space-y-8">
              {groupedServices.map((group) => (
                <div
                  key={group.category}
                  className="rounded-2xl border border-[#8C5230]/45 bg-[#181310] p-6 sm:p-8"
                >
                  <h3 className="mb-4 border-b border-[#C9A24B]/30 pb-2 font-serif text-xl font-bold text-[#C9A24B]">
                    {group.category}
                  </h3>
                  <div className="divide-y divide-[#8C5230]/30">
                    {group.items.map((item) => (
                      <div
                        key={item.name}
                        className="flex flex-col justify-between gap-2 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
                      >
                        <div>
                          <h4 className="font-serif text-lg font-bold text-[#F7F1E5]">
                            {item.name}
                          </h4>
                          <p className="mt-0.5 text-xs text-[#C5B7A3]">{item.description}</p>
                        </div>
                        <div className="flex items-baseline gap-4 sm:text-right">
                          <span className="text-xs text-[#A18E79]">{item.durationMinutes} Min.</span>
                          <span className="font-serif text-2xl font-bold text-[#C9A24B]">
                            {item.priceDisplay}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* MEISTER (3 Profile) */}
        <section
          id="meister"
          className="scroll-mt-24 border-y border-[#8C5230]/30 bg-[#181310] py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="text-center">
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#C9A24B]">
                {demo.team.eyebrow}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#F7F1E5] sm:text-4xl">
                {demo.team.headline}
              </h2>
              <p className="mt-1.5 text-xs text-[#A18E79]">{demo.team.disclaimer}</p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {demo.team.members.map((m, idx) => (
                <div
                  key={m.name}
                  className="overflow-hidden rounded-2xl border border-[#8C5230]/40 bg-[#12100E]"
                >
                  <SalonImage slotId={`d4-team-${idx + 1}`} aspectClass="aspect-[4/5]" />
                  <div className="p-6">
                    <p className="text-[11px] font-semibold tracking-wider uppercase text-[#C9A24B]">
                      {m.role} · {m.experience}
                    </p>
                    <h3 className="mt-1 font-serif text-xl font-bold text-white">{m.name}</h3>
                    <p className="mt-1 text-xs text-[#DFBA64]">{m.specialty}</p>
                    <p className="mt-2 text-xs leading-relaxed text-[#C5B7A3]">{m.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS & ZEITEN */}
        <section id="walkin" className="scroll-mt-24 py-20">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#C9A24B]">
                {demo.testimonials.eyebrow}
              </p>
              <h2 className="font-serif text-3xl font-bold text-[#F7F1E5]">
                {demo.testimonials.headline}
              </h2>
              <p className="text-xs text-[#A18E79]">{demo.testimonials.disclaimer}</p>
              <div className="grid gap-4 pt-2 sm:grid-cols-2">
                {demo.testimonials.items.map((t) => (
                  <div
                    key={t.author}
                    className="rounded-2xl border border-[#8C5230]/35 bg-[#181310] p-5"
                  >
                    <Quote className="h-4 w-4 text-[#C9A24B]" />
                    <p className="mt-2 text-xs leading-relaxed text-[#E5DACB]">„{t.quote}“</p>
                    <p className="mt-3 text-[11px] font-semibold text-[#C9A24B]">
                      {t.author} · {t.service}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[#C9A24B]/40 bg-[#181310] p-7 lg:col-span-5">
              <div>
                <h3 className="flex items-center gap-2 font-serif text-2xl font-bold text-[#C9A24B]">
                  <Clock className="h-5 w-5" /> Öffnungszeiten &amp; Adresse
                </h3>
                <dl className="mt-4 space-y-2 border-b border-[#8C5230]/30 pb-4 text-xs">
                  {demo.hours.map((h) => (
                    <div key={h.day} className="flex justify-between">
                      <dt className="text-[#A18E79]">{h.day}</dt>
                      <dd className="font-semibold text-[#F2ECE1]">{h.hours}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 flex items-start gap-2 text-xs text-[#C5B7A3]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A24B]" />
                  <span>
                    {demo.location.street}, {demo.location.postalCode} {demo.location.city}
                    <br />
                    <span className="text-[#A18E79]">{demo.location.transitHint}</span>
                  </span>
                </p>
                <p className="mt-2.5 flex items-center gap-2 text-xs text-[#C5B7A3]">
                  <Phone className="h-3.5 w-3.5 text-[#C9A24B]" /> {demo.location.phone}
                </p>
                <p className="mt-1 flex items-center gap-2 text-xs text-[#A18E79]">
                  <AtSign className="h-3.5 w-3.5 text-[#C9A24B]" /> {demo.location.instagram}
                </p>
              </div>
              <div className="mt-6">
                <BookingDemoModal
                  salonName={demo.brand.name}
                  templateName={demo.templateBase}
                  services={modalServices}
                  demoNotice={demo.bookingCta.demoNotice}
                  buttonLabel={demo.bookingCta.buttonLabel}
                  buttonClassName="w-full rounded-lg bg-[#C9A24B] py-3.5 text-xs font-bold tracking-[0.14em] uppercase text-[#12100E] transition hover:bg-[#DFBA64]"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#8C5230]/30 bg-[#0D0B09] py-8 text-center text-xs text-[#A18E79]">
        <p className="font-semibold text-[#F2ECE1]">{demo.footerDisclaimer}</p>
        <p className="mt-1">
          {demo.demoBanner}{" "}
          <Link href="/#demos" className="text-[#C9A24B] underline">
            Zurück zu allen 5 Demos
          </Link>
        </p>
      </footer>
    </div>
  );
}
