import type { Metadata } from "next";
import Link from "next/link";
import { Clock, MapPin, Phone, Scissors, Sparkles } from "lucide-react";
import { DemoTopBar } from "@/components/DemoTopBar";
import { SalonImage } from "@/components/SalonImage";
import { BookingDemoModal } from "@/components/BookingDemoModal";

export const metadata: Metadata = {
  title: "Demo: Atelier Barbers — Klinge & Kontur (Dark & Gold Barbershop)",
  robots: { index: false, follow: false },
};

const SERVICES = [
  {
    name: "Signature Skin Fade & Styling",
    duration: "45 Min.",
    price: "39 €",
    detail: "Präziser Übergang auf 0 mm, Haarwäsche, Kopfmassage & Finish.",
  },
  {
    name: "Classic Scissors Cut",
    duration: "45 Min.",
    price: "42 €",
    detail: "Vollständiger Scherenschnitt nach Kopfform inkl. Styling.",
  },
  {
    name: "Hot-Towel Bart-Ritual",
    duration: "30 Min.",
    price: "28 €",
    detail: "Bartformung, Rasiermesser-Konturen, heißes Tuch & Bartöl.",
  },
  {
    name: "Klinge & Kontur Komplett",
    duration: "75 Min.",
    price: "62 €",
    detail: "Haarschnitt + Bart-Ritual + Espresso oder Kaltgetränk.",
  },
  {
    name: "Maschinenschnitt (Einheitslänge)",
    duration: "25 Min.",
    price: "24 €",
    detail: "Sauberer Maschinenschnitt inkl. Nacken- und Ohrenkontur.",
  },
  {
    name: "Augenbrauen & Kontur-Finish",
    duration: "15 Min.",
    price: "14 €",
    detail: "Fadentechnik oder Klinge für ein klares Gesamtbild.",
  },
];

const TEAM = [
  {
    name: "Tariq Al-Mansoor",
    role: "Gründer & Master Barber",
    bio: "11 Jahre Erfahrung mit Schwerpunkt Skin Fades, exakten Konturen und klassischer Messer-Rasur.",
    slot: "atelier-team-1",
  },
  {
    name: "Lukas Brenner",
    role: "Senior Barber",
    bio: "Spezialist für längere Herrenschnitte mit der Schere und typgerechte Bartarchitektur.",
    slot: "atelier-team-2",
  },
];

const HOURS = [
  { day: "Montag", time: "Ruhetag" },
  { day: "Dienstag – Freitag", time: "10:00 – 20:00 Uhr" },
  { day: "Samstag", time: "09:00 – 17:00 Uhr" },
  { day: "Sonntag", time: "Geschlossen" },
];

export default function AtelierBarbersDemoPage() {
  return (
    <div className="min-h-screen bg-[#0B0B0D] text-[#F6F3EC]">
      <DemoTopBar
        currentSlug="atelier-barbers"
        templateName="Atelier Barbers"
        sampleBrand="Klinge & Kontur"
      />

      {/* Salon Header */}
      <header className="border-b border-[#C8A45D]/20 bg-[#0B0B0D]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C8A45D]/50 text-[#C8A45D]">
              <Scissors className="h-4 w-4" />
            </span>
            <div>
              <p className="font-display text-xl tracking-[0.16em] uppercase text-white">
                Klinge &amp; Kontur
              </p>
              <p className="text-[10px] tracking-[0.26em] uppercase text-[#C8A45D]">
                Premium Barbershop · Muster-Demo
              </p>
            </div>
          </div>

          <nav className="hidden items-center gap-7 text-xs font-medium tracking-[0.16em] uppercase text-zinc-400 md:flex">
            <a href="#leistungen" className="transition hover:text-[#C8A45D]">
              Preise
            </a>
            <a href="#team" className="transition hover:text-[#C8A45D]">
              Team
            </a>
            <a href="#kontakt-studio" className="transition hover:text-[#C8A45D]">
              Zeiten &amp; Ort
            </a>
          </nav>

          <BookingDemoModal
            salonName="Klinge & Kontur"
            templateName="Atelier Barbers"
            services={SERVICES}
            buttonLabel="Termin buchen"
            buttonClassName="rounded-full bg-[#C8A45D] px-5 py-2.5 text-xs font-bold tracking-[0.14em] uppercase text-[#0B0B0D] transition hover:bg-[#DFBC76]"
          />
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="relative border-b border-[#C8A45D]/15 py-16 sm:py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 border border-[#C8A45D]/40 bg-[#C8A45D]/10 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#DFBC76]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Präzision · Ruhe · Handwerk</span>
              </div>

              <h1 className="mt-6 font-display text-5xl leading-[1.03] font-semibold tracking-tight uppercase text-white sm:text-6xl">
                Meisterhafte Schnitte.
                <span className="block text-[#C8A45D]">Goldene Details.</span>
              </h1>

              <p className="mt-6 max-w-lg text-sm leading-relaxed text-zinc-400 sm:text-base">
                Kein Durchgangsverkehr, keine Hektik: Bei Klinge &amp; Kontur
                nehmen wir uns Zeit für saubere Skin Fades, klassische
                Scherenschnitte und heiße Kompressen — mitten im Herzen Ihrer
                Stadt.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <BookingDemoModal
                  salonName="Klinge & Kontur"
                  templateName="Atelier Barbers"
                  services={SERVICES}
                  buttonLabel="Jetzt Termin sichern"
                  buttonClassName="rounded-full bg-[#C8A45D] px-7 py-3.5 text-xs font-bold tracking-[0.16em] uppercase text-[#0B0B0D] transition hover:bg-[#DFBC76]"
                />
                <a
                  href="#leistungen"
                  className="rounded-full border border-white/20 px-6 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-white transition hover:border-[#C8A45D] hover:text-[#C8A45D]"
                >
                  Preisliste ansehen
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-[#C8A45D]/30 bg-[#141418] p-2.5 shadow-2xl">
                <SalonImage
                  slotId="atelier-hero"
                  aspectClass="aspect-[4/3]"
                  className="rounded-2xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* SIGNATURE VISUALS */}
        <section className="border-b border-white/10 bg-[#111115] py-16">
          <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:grid-cols-3 sm:px-6">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#16161B]">
              <SalonImage slotId="atelier-fade" aspectClass="aspect-[4/3]" />
              <div className="p-5">
                <p className="font-display text-lg tracking-wide uppercase text-[#C8A45D]">
                  01 · Skin Fade
                </p>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                  Nahtlose Übergänge abgestimmt auf Haarstruktur und Kopfform.
                </p>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#16161B]">
              <SalonImage slotId="atelier-beard" aspectClass="aspect-[4/3]" />
              <div className="p-5">
                <p className="font-display text-lg tracking-wide uppercase text-[#C8A45D]">
                  02 · Bart-Ritual
                </p>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                  Heißes Tuch, Rasiermesser-Kontur und ätherische Pflegeöle.
                </p>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#16161B]">
              <SalonImage slotId="atelier-studio" aspectClass="aspect-[4/3]" />
              <div className="p-5">
                <p className="font-display text-lg tracking-wide uppercase text-[#C8A45D]">
                  03 · Atmosphäre
                </p>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                  Entspannte 1-zu-1-Betreuung, Espresso inklusive, keine
                  Wartezeit.
                </p>
              </div>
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

            <div className="mt-12 grid gap-4 md:grid-cols-2">
              {SERVICES.map((svc) => (
                <div
                  key={svc.name}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#141418] p-6 transition hover:border-[#C8A45D]/50"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-base font-bold text-white">
                        {svc.name}
                      </h3>
                      <p className="mt-1 text-xs text-zinc-400">{svc.detail}</p>
                    </div>
                    <span className="shrink-0 font-display text-2xl font-semibold text-[#C8A45D]">
                      {svc.price}
                    </span>
                  </div>
                  <p className="mt-4 text-[11px] tracking-widest uppercase text-zinc-500">
                    Dauer ca. {svc.duration}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TEAM */}
        <section
          id="team"
          className="scroll-mt-24 border-y border-white/10 bg-[#111115] py-20"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="text-center">
              <p className="text-xs font-semibold tracking-[0.26em] uppercase text-[#C8A45D]">
                Das Team
              </p>
              <h2 className="mt-3 font-display text-4xl uppercase text-white">
                Ihre Barber am Stuhl
              </h2>
            </div>

            <div className="mt-12 grid gap-8 md:grid-cols-2">
              {TEAM.map((member) => (
                <div
                  key={member.name}
                  className="overflow-hidden rounded-3xl border border-white/10 bg-[#16161B]"
                >
                  <SalonImage slotId={member.slot} aspectClass="aspect-[4/3]" />
                  <div className="p-6">
                    <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#C8A45D]">
                      {member.role}
                    </p>
                    <h3 className="mt-1.5 text-xl font-bold text-white">
                      {member.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {member.bio}
                    </p>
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
                <h2 className="font-display text-2xl uppercase text-white">
                  Öffnungszeiten
                </h2>
              </div>
              <dl className="mt-6 space-y-3 text-sm">
                {HOURS.map((h) => (
                  <div
                    key={h.day}
                    className="flex items-center justify-between border-b border-white/10 pb-2.5"
                  >
                    <dt className="text-zinc-400">{h.day}</dt>
                    <dd className="font-semibold text-white">{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#141418] p-8">
              <div>
                <div className="flex items-center gap-2 text-[#C8A45D]">
                  <MapPin className="h-5 w-5" />
                  <h2 className="font-display text-2xl uppercase text-white">
                    Standort (Muster)
                  </h2>
                </div>
                <p className="mt-5 text-sm leading-relaxed text-zinc-300">
                  Klinge &amp; Kontur Barbershop
                  <br />
                  Musterstraße 14 · 50672 Musterstadt
                </p>
                <p className="mt-3 flex items-center gap-2 text-sm text-zinc-400">
                  <Phone className="h-4 w-4 text-[#C8A45D]" />
                  <span>+49 (0) 221 000 00 00 (Muster-Nummer)</span>
                </p>
              </div>

              <div className="mt-8">
                <BookingDemoModal
                  salonName="Klinge & Kontur"
                  templateName="Atelier Barbers"
                  services={SERVICES}
                  buttonLabel="Online-Termin testen"
                  buttonClassName="w-full rounded-full bg-[#C8A45D] py-3.5 text-xs font-bold tracking-[0.16em] uppercase text-[#0B0B0D] transition hover:bg-[#DFBC76]"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#08080A] py-8 text-center text-xs text-zinc-500">
        <div className="mx-auto max-w-5xl px-4">
          <p className="font-semibold text-zinc-300">
            Muster-Demo „Atelier Barbers“ von MySalonify.de — kein realer
            Salonbetrieb.
          </p>
          <p className="mt-1">
            Alle Namen, Preise und Kontaktdaten sind Platzhalter zur
            Design-Vorschau.{" "}
            <Link href="/#demos" className="text-[#C8A45D] underline">
              Zurück zu allen 5 Demos
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
