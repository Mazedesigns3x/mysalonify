import type { Metadata } from "next";
import Link from "next/link";
import { Check, Clock, AtSign, MapPin, Phone, Quote, Scissors, Sparkles } from "lucide-react";
import { getDemoById, groupServicesByCategory } from "@/data/content";
import { DemoTopBar } from "@/components/DemoTopBar";
import { SalonImage } from "@/components/SalonImage";
import { BookingDemoModal } from "@/components/BookingDemoModal";

const demo = getDemoById("atelier-barbers");

export const metadata: Metadata = {
  title: demo.seo.title,
  description: demo.seo.description,
  robots: { index: false, follow: false },
};

export default function AtelierBarbersDemoPage() {
  const groupedServices = groupServicesByCategory(demo.services);
  const modalServices = demo.services.map((s) => ({
    name: s.name,
    price: s.priceDisplay,
    duration: `${s.durationMinutes} Min.`,
  }));

  return (
    <div className="min-h-screen bg-[#0B0B0D] text-[#F6F3EC]">
      <DemoTopBar
        currentSlug={demo.id}
        templateName={demo.templateBase}
        sampleBrand={demo.brand.shortName}
        demoBanner={demo.demoBanner}
      />

      {/* Salon Header */}
      <header className="border-b border-[#C8A45D]/20 bg-[#0B0B0D]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C8A45D]/50 text-[#C8A45D]">
              <Scissors className="h-4 w-4" />
            </span>
            <div>
              <p className="font-display text-xl tracking-[0.14em] uppercase text-white">
                {demo.brand.name}
              </p>
              <p className="text-[10px] tracking-[0.24em] uppercase text-[#C8A45D]">
                {demo.brand.city} · {demo.style}
              </p>
            </div>
          </div>

          <nav className="hidden items-center gap-7 text-xs font-medium tracking-[0.16em] uppercase text-zinc-400 md:flex">
            <a href="#ueber" className="transition hover:text-[#C8A45D]">Atelier</a>
            <a href="#leistungen" className="transition hover:text-[#C8A45D]">Preise</a>
            <a href="#team" className="transition hover:text-[#C8A45D]">Team</a>
            <a href="#kontakt-studio" className="transition hover:text-[#C8A45D]">Zeiten &amp; Ort</a>
          </nav>

          <BookingDemoModal
            salonName={demo.brand.name}
            templateName={demo.templateBase}
            services={modalServices}
            demoNotice={demo.bookingCta.demoNotice}
            buttonLabel={demo.hero.primaryCta}
            buttonClassName="rounded-full bg-[#C8A45D] px-5 py-2.5 text-xs font-bold tracking-[0.12em] uppercase text-[#0B0B0D] transition hover:bg-[#DFBC76]"
          />
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="relative border-b border-[#C8A45D]/15 py-16 sm:py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 border border-[#C8A45D]/40 bg-[#C8A45D]/10 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#DFBC76]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{demo.hero.eyebrow}</span>
              </div>

              <h1 className="mt-6 font-display text-5xl leading-[1.04] font-semibold tracking-tight uppercase text-white sm:text-6xl">
                {demo.hero.headline}
              </h1>

              <p className="mt-6 max-w-lg text-sm leading-relaxed text-zinc-400 sm:text-base">
                {demo.hero.subline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <BookingDemoModal
                  salonName={demo.brand.name}
                  templateName={demo.templateBase}
                  services={modalServices}
                  demoNotice={demo.bookingCta.demoNotice}
                  buttonLabel={demo.hero.primaryCta}
                  buttonClassName="rounded-full bg-[#C8A45D] px-7 py-3.5 text-xs font-bold tracking-[0.14em] uppercase text-[#0B0B0D] transition hover:bg-[#DFBC76]"
                />
                <a
                  href="#leistungen"
                  className="rounded-full border border-white/20 px-6 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase text-white transition hover:border-[#C8A45D] hover:text-[#C8A45D]"
                >
                  {demo.hero.secondaryCta}
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-[#C8A45D]/30 bg-[#141418] p-2.5 shadow-2xl">
                <SalonImage slotId="d1-hero" aspectClass="aspect-[4/3]" className="rounded-2xl" />
              </div>
            </div>
          </div>
        </section>

        {/* ÜBER UNS & GALERIE (d1-about + d1-gallery-1..3) */}
        <section id="ueber" className="scroll-mt-24 border-b border-white/10 bg-[#111115] py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <SalonImage
                  slotId="d1-about"
                  aspectClass="aspect-[4/5]"
                  className="rounded-3xl border border-[#C8A45D]/25"
                />
              </div>
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold tracking-[0.24em] uppercase text-[#C8A45D]">
                  {demo.about.eyebrow}
                </p>
                <h2 className="mt-3 font-display text-3xl uppercase text-white sm:text-4xl">
                  {demo.about.headline}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
                  {demo.about.body}
                </p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {demo.about.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#16161B] p-3.5 text-xs text-zinc-200"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A45D]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-14 grid gap-5 sm:grid-cols-3">
              <SalonImage slotId="d1-gallery-1" aspectClass="aspect-square" className="rounded-2xl border border-white/10" />
              <SalonImage slotId="d1-gallery-2" aspectClass="aspect-square" className="rounded-2xl border border-white/10" />
              <SalonImage slotId="d1-gallery-3" aspectClass="aspect-square" className="rounded-2xl border border-white/10" />
            </div>
          </div>
        </section>

        {/* PREISLISTE */}
        <section id="leistungen" className="scroll-mt-24 py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="text-center">
              <p className="text-xs font-semibold tracking-[0.26em] uppercase text-[#C8A45D]">
                Leistungen &amp; Preise
              </p>
              <h2 className="mt-3 font-display text-4xl uppercase text-white sm:text-5xl">
                Unser Menü
              </h2>
            </div>

            <div className="mt-12 space-y-10">
              {groupedServices.map((group) => (
                <div key={group.category}>
                  <h3 className="mb-4 border-b border-[#C8A45D]/30 pb-2 font-display text-xl tracking-wider uppercase text-[#C8A45D]">
                    {group.category}
                  </h3>
                  <div className="grid gap-4 md:grid-cols-2">
                    {group.items.map((svc) => (
                      <div
                        key={svc.name}
                        className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#141418] p-6 transition hover:border-[#C8A45D]/50"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h4 className="text-base font-bold text-white">{svc.name}</h4>
                            <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                              {svc.description}
                            </p>
                          </div>
                          <span className="shrink-0 font-display text-2xl font-semibold text-[#C8A45D]">
                            {svc.priceDisplay}
                          </span>
                        </div>
                        <p className="mt-4 text-[11px] tracking-widest uppercase text-zinc-500">
                          Dauer ca. {svc.durationMinutes} Min.
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TEAM (alle 3 Profile) */}
        <section id="team" className="scroll-mt-24 border-y border-white/10 bg-[#111115] py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="text-center">
              <p className="text-xs font-semibold tracking-[0.26em] uppercase text-[#C8A45D]">
                {demo.team.eyebrow}
              </p>
              <h2 className="mt-3 font-display text-4xl uppercase text-white">
                {demo.team.headline}
              </h2>
              <p className="mt-2 text-xs text-zinc-500">{demo.team.disclaimer}</p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {demo.team.members.map((member, idx) => (
                <div
                  key={member.name}
                  className="overflow-hidden rounded-3xl border border-white/10 bg-[#16161B]"
                >
                  <SalonImage slotId={`d1-team-${idx + 1}`} aspectClass="aspect-[4/5]" />
                  <div className="p-6">
                    <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C8A45D]">
                      {member.role} · {member.experience}
                    </p>
                    <h3 className="mt-1.5 text-xl font-bold text-white">{member.name}</h3>
                    <p className="mt-1 text-xs text-zinc-300">{member.specialty}</p>
                    <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
                      {member.bio}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* MUSTER-STIMMEN */}
        <section className="border-b border-white/10 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="text-center">
              <p className="text-xs font-semibold tracking-[0.26em] uppercase text-[#C8A45D]">
                {demo.testimonials.eyebrow}
              </p>
              <h2 className="mt-3 font-display text-3xl uppercase text-white sm:text-4xl">
                {demo.testimonials.headline}
              </h2>
              <p className="mt-2 text-xs text-zinc-500">{demo.testimonials.disclaimer}</p>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {demo.testimonials.items.map((t) => (
                <div
                  key={t.author}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#141418] p-6"
                >
                  <div>
                    <Quote className="h-5 w-5 text-[#C8A45D]" />
                    <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                      „{t.quote}“
                    </p>
                  </div>
                  <div className="mt-5 border-t border-white/10 pt-3 text-xs">
                    <p className="font-semibold text-white">{t.author}</p>
                    <p className="text-[#C8A45D]">{t.service}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ÖFFNUNGSZEITEN & STANDORT */}
        <section id="kontakt-studio" className="scroll-mt-24 py-20">
          <div className="mx-auto grid max-w-5xl gap-8 px-4 sm:px-6 md:grid-cols-2">
            <div className="rounded-3xl border border-[#C8A45D]/25 bg-[#141418] p-8">
              <div className="flex items-center gap-2 text-[#C8A45D]">
                <Clock className="h-5 w-5" />
                <h2 className="font-display text-2xl uppercase text-white">Öffnungszeiten</h2>
              </div>
              <dl className="mt-6 space-y-2.5 text-sm">
                {demo.hours.map((h) => (
                  <div
                    key={h.day}
                    className="flex items-center justify-between border-b border-white/10 pb-2 last:border-0"
                  >
                    <dt className="text-zinc-400">{h.day}</dt>
                    <dd className="font-semibold text-white">{h.hours}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#141418] p-8">
              <div>
                <div className="flex items-center gap-2 text-[#C8A45D]">
                  <MapPin className="h-5 w-5" />
                  <h2 className="font-display text-2xl uppercase text-white">Standort</h2>
                </div>
                <p className="mt-5 text-sm leading-relaxed text-zinc-300">
                  {demo.brand.name}
                  <br />
                  {demo.location.street}
                  <br />
                  {demo.location.postalCode} {demo.location.city}
                </p>
                <p className="mt-2 text-xs text-zinc-500">{demo.location.transitHint}</p>
                <p className="mt-4 flex items-center gap-2 text-sm text-zinc-400">
                  <Phone className="h-4 w-4 text-[#C8A45D]" />
                  <span>{demo.location.phone}</span>
                </p>
                <p className="mt-1.5 flex items-center gap-2 text-xs text-zinc-500">
                  <AtSign className="h-4 w-4 text-[#C8A45D]" />
                  <span>{demo.location.instagram}</span>
                </p>
              </div>

              <div className="mt-8">
                <p className="mb-3 text-xs text-zinc-400">{demo.bookingCta.subline}</p>
                <BookingDemoModal
                  salonName={demo.brand.name}
                  templateName={demo.templateBase}
                  services={modalServices}
                  demoNotice={demo.bookingCta.demoNotice}
                  buttonLabel={demo.bookingCta.buttonLabel}
                  buttonClassName="w-full rounded-full bg-[#C8A45D] py-3.5 text-xs font-bold tracking-[0.14em] uppercase text-[#0B0B0D] transition hover:bg-[#DFBC76]"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#08080A] py-8 text-center text-xs text-zinc-500">
        <div className="mx-auto max-w-5xl px-4">
          <p className="font-semibold text-zinc-300">{demo.footerDisclaimer}</p>
          <p className="mt-1">
            {demo.demoBanner}{" "}
            <Link href="/#demos" className="text-[#C8A45D] underline">
              Zurück zu allen 5 Demos
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
