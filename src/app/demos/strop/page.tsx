import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, AtSign, MapPin, Phone, Quote } from "lucide-react";
import { getDemoById } from "@/data/content";
import { DemoTopBar } from "@/components/DemoTopBar";
import { SalonImage } from "@/components/SalonImage";
import { BookingDemoModal } from "@/components/BookingDemoModal";
import { BerlinOpenStatus } from "@/components/BerlinOpenStatus";

const demo = getDemoById("strop");

export const metadata: Metadata = {
  title: demo.seo.title,
  description: demo.seo.description,
  robots: { index: false, follow: false },
};

export default function StropDemoPage() {
  const modalServices = demo.services.map((s) => ({
    name: s.name,
    price: s.priceDisplay,
    duration: `${s.durationMinutes} Min.`,
  }));

  return (
    <div className="min-h-screen bg-[#09090B] text-[#F4F4F0]">
      <DemoTopBar
        currentSlug={demo.id}
        templateName={demo.templateBase}
        sampleBrand={demo.brand.shortName}
        demoBanner={demo.demoBanner}
      />

      {/* Minimalist Editorial Header */}
      <header className="border-b border-white/15 bg-[#09090B]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-4">
            <span className="font-display text-2xl font-bold tracking-wider uppercase text-white">
              {demo.brand.shortName}
              <span className="text-[#D95D39]">.KIEZ</span>
            </span>
            <div className="hidden sm:block">
              <BerlinOpenStatus />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <nav className="hidden gap-6 font-mono text-xs uppercase text-zinc-400 md:flex">
              <a href="#lookbook" className="hover:text-white">Lookbook</a>
              <a href="#menu" className="hover:text-white">Tarife</a>
              <a href="#crew" className="hover:text-white">Crew</a>
            </nav>
            <BookingDemoModal
              salonName={demo.brand.name}
              templateName={demo.templateBase}
              services={modalServices}
              demoNotice={demo.bookingCta.demoNotice}
              buttonLabel={demo.hero.primaryCta}
              buttonClassName="inline-flex items-center gap-1.5 bg-[#D95D39] px-5 py-2.5 font-mono text-xs font-bold tracking-wider uppercase text-white transition hover:bg-[#EE6F4A]"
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
                <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#D95D39]">
                  {demo.hero.eyebrow}
                </p>
                <h1 className="mt-4 font-display text-5xl leading-[0.98] font-bold tracking-tight uppercase text-white sm:text-6xl">
                  {demo.hero.headline}
                </h1>
              </div>

              <div className="mt-10 space-y-6">
                <p className="max-w-md text-sm leading-relaxed text-zinc-400">
                  {demo.hero.subline}
                </p>

                <div className="flex flex-wrap gap-3">
                  <BookingDemoModal
                    salonName={demo.brand.name}
                    templateName={demo.templateBase}
                    services={modalServices}
                    demoNotice={demo.bookingCta.demoNotice}
                    buttonLabel={demo.hero.primaryCta}
                    buttonClassName="inline-flex items-center gap-2 bg-white px-6 py-3.5 font-mono text-xs font-bold tracking-wider uppercase text-zinc-950 transition hover:bg-[#D95D39] hover:text-white"
                  />
                  <a
                    href="#menu"
                    className="inline-flex items-center gap-1.5 border border-white/25 px-6 py-3.5 font-mono text-xs font-semibold tracking-wider uppercase text-white transition hover:border-white"
                  >
                    <span>{demo.hero.secondaryCta}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>

            <div className="p-4 sm:p-8 lg:col-span-6">
              <SalonImage slotId="d3-hero" aspectClass="aspect-[4/3]" />
            </div>
          </div>
        </section>

        {/* ABOUT + LOOKBOOK (d3-about + d3-gallery-1..3) */}
        <section id="lookbook" className="scroll-mt-20 border-b border-white/15 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid items-center gap-8 border-b border-white/15 pb-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="font-mono text-xs uppercase text-[#D95D39]">{demo.about.eyebrow}</p>
                <h2 className="mt-2 font-display text-3xl uppercase sm:text-4xl">
                  {demo.about.headline}
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400">
                  {demo.about.body}
                </p>
                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {demo.about.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 font-mono text-xs text-zinc-300">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D95D39]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border border-white/10 bg-[#121216] p-3 lg:col-span-5">
                <SalonImage slotId="d3-about" aspectClass="aspect-[4/3]" />
              </div>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <div className="border border-white/10 bg-[#121216] p-3">
                <SalonImage slotId="d3-gallery-1" aspectClass="aspect-square" />
              </div>
              <div className="border border-white/10 bg-[#121216] p-3">
                <SalonImage slotId="d3-gallery-2" aspectClass="aspect-square" />
              </div>
              <div className="border border-white/10 bg-[#121216] p-3">
                <SalonImage slotId="d3-gallery-3" aspectClass="aspect-square" />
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
              Klare Preise. Direkt im Kiez.
            </h2>

            <div className="mt-10 divide-y divide-white/15 border-y border-white/15">
              {demo.services.map((item, idx) => (
                <div
                  key={item.name}
                  className="grid grid-cols-12 items-start gap-2 py-5 transition hover:bg-white/[0.03]"
                >
                  <span className="col-span-2 font-mono text-xs text-zinc-500 sm:col-span-1">
                    0{idx + 1}
                  </span>
                  <div className="col-span-7 sm:col-span-7">
                    <p className="font-display text-lg tracking-wide uppercase sm:text-2xl">
                      {item.name}
                    </p>
                    <p className="mt-1 text-xs text-zinc-400">{item.description}</p>
                  </div>
                  <span className="hidden font-mono text-xs text-zinc-400 sm:col-span-2 sm:block">
                    {item.durationMinutes} MIN
                  </span>
                  <span className="col-span-3 text-right font-mono text-lg font-bold text-[#D95D39] sm:col-span-2">
                    {item.priceDisplay}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CREW (3 Profile) + TESTIMONIALS + HOURS */}
        <section id="crew" className="scroll-mt-20 border-b border-white/15 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <p className="font-mono text-xs uppercase text-[#D95D39]">{demo.team.eyebrow}</p>
            <h2 className="mt-2 font-display text-4xl uppercase">{demo.team.headline}</h2>
            <p className="mt-1 text-xs text-zinc-500">{demo.team.disclaimer}</p>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {demo.team.members.map((c, idx) => (
                <div key={c.name} className="border border-white/15 bg-[#121216] p-4">
                  <SalonImage slotId={`d3-team-${idx + 1}`} aspectClass="aspect-[4/5]" />
                  <div className="mt-4">
                    <p className="font-mono text-[11px] uppercase text-[#D95D39]">
                      {c.role} · {c.experience}
                    </p>
                    <h3 className="mt-1 font-display text-2xl uppercase">{c.name}</h3>
                    <p className="mt-1 text-xs text-zinc-300">{c.specialty}</p>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-400">{c.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* MUSTER-STIMMEN & LOCATION */}
        <section className="py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <p className="font-mono text-xs uppercase text-[#D95D39]">
                {demo.testimonials.eyebrow}
              </p>
              <h2 className="font-display text-3xl uppercase">{demo.testimonials.headline}</h2>
              <p className="text-xs text-zinc-500">{demo.testimonials.disclaimer}</p>
              <div className="grid gap-4 pt-2 sm:grid-cols-2">
                {demo.testimonials.items.map((t) => (
                  <div key={t.author} className="border border-white/15 bg-[#121216] p-5">
                    <Quote className="h-4 w-4 text-[#D95D39]" />
                    <p className="mt-2 text-xs leading-relaxed text-zinc-300">„{t.quote}“</p>
                    <p className="mt-3 font-mono text-[11px] text-zinc-400">
                      {t.author} · {t.service}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between border border-white/15 bg-[#121216] p-7 lg:col-span-5">
              <div>
                <p className="flex items-center gap-2 font-mono text-xs uppercase text-[#D95D39]">
                  <MapPin className="h-4 w-4" /> LOCATION &amp; HOURS
                </p>
                <p className="mt-4 text-sm text-zinc-300">
                  {demo.brand.name} · {demo.location.street} · {demo.location.postalCode}{" "}
                  {demo.location.city}
                </p>
                <p className="mt-1 text-xs text-zinc-500">{demo.location.transitHint}</p>
                <p className="mt-3 flex items-center gap-2 font-mono text-xs text-zinc-400">
                  <Phone className="h-3.5 w-3.5 text-[#D95D39]" /> {demo.location.phone}
                </p>
                <p className="mt-1 flex items-center gap-2 font-mono text-xs text-zinc-500">
                  <AtSign className="h-3.5 w-3.5 text-[#D95D39]" /> {demo.location.instagram}
                </p>

                <dl className="mt-5 space-y-1.5 border-t border-white/10 pt-4 font-mono text-xs text-zinc-400">
                  {demo.hours.map((h) => (
                    <div key={h.day} className="flex justify-between">
                      <dt>{h.day}</dt>
                      <dd className="text-zinc-200">{h.hours}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="mt-8">
                <BookingDemoModal
                  salonName={demo.brand.name}
                  templateName={demo.templateBase}
                  services={modalServices}
                  demoNotice={demo.bookingCta.demoNotice}
                  buttonLabel={demo.bookingCta.buttonLabel}
                  buttonClassName="w-full bg-[#D95D39] py-3.5 font-mono text-xs font-bold tracking-wider uppercase text-white transition hover:bg-[#EE6F4A]"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/15 bg-black py-8 text-center font-mono text-xs text-zinc-500">
        <p className="text-zinc-300">{demo.footerDisclaimer}</p>
        <p className="mt-1">
          {demo.demoBanner}{" "}
          <Link href="/#demos" className="text-[#D95D39] underline">
            Zurück zu allen 5 Demos
          </Link>
        </p>
      </footer>
    </div>
  );
}
