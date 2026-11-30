import type { Metadata } from "next";
import Link from "next/link";
import { Clock, MapPin, Phone, Sparkles } from "lucide-react";
import { DemoTopBar } from "@/components/DemoTopBar";
import { SalonImage } from "@/components/SalonImage";
import { BookingDemoModal } from "@/components/BookingDemoModal";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";

export const metadata: Metadata = {
  title: "Demo: Scissor — Atelier Glanz (Friseur & Balayage)",
  robots: { index: false, follow: false },
};

const CATEGORIES = [
  {
    title: "Schnitt & Styling",
    items: [
      { name: "Damenhaarschnitt inkl. Waschen & Föhnen", duration: "60 Min.", price: "64 €" },
      { name: "Herrenschnitt inkl. Waschen & Styling", duration: "40 Min.", price: "42 €" },
      { name: "Signature Blowout & Pflege", duration: "45 Min.", price: "45 €" },
    ],
  },
  {
    title: "Balayage, Farbe & Glossing",
    items: [
      { name: "Soft Balayage inkl. Glossing & Pflege", duration: "180 Min.", price: "ab 185 €" },
      { name: "Ansatzfarbe & Glanz-Finish", duration: "90 Min.", price: "79 €" },
      { name: "Glossing & Bond-Repair Kur", duration: "50 Min.", price: "58 €" },
    ],
  },
];

const MODAL_SERVICES = [
  { name: "Soft Balayage inkl. Glossing", duration: "180 Min.", price: "ab 185 €" },
  { name: "Damenhaarschnitt & Föhnen", duration: "60 Min.", price: "64 €" },
  { name: "Glossing & Bond-Repair", duration: "50 Min.", price: "58 €" },
  { name: "Herrenschnitt & Styling", duration: "40 Min.", price: "42 €" },
];

const TEAM = [
  {
    name: "Elena Hoffmann",
    role: "Friseurmeisterin & Balayage-Spezialistin",
    bio: "Spezialisiert auf sanfte, pflegeleichte Farbverläufe und natürliches Blond ohne harte Ansätze.",
    slot: "scissor-team-1",
  },
  {
    name: "Merve Kaya",
    role: "Top-Stylistin · Schnitt & Pflege",
    bio: "Leidenschaft für weiche Stufenschnitte, gesundes Glanz-Finish und typgerechte Beratung.",
    slot: "scissor-team-2",
  },
];

export default function ScissorDemoPage() {
  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#2A211C]">
      <DemoTopBar
        currentSlug="scissor"
        templateName="Scissor"
        sampleBrand="Atelier Glanz"
      />

      {/* Salon Header */}
      <header className="border-b border-[#E5D5C3] bg-[#FAF6F0]/95">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
          <div>
            <p className="font-serif text-2xl font-semibold tracking-tight text-[#2A211C]">
              Atelier Glanz
            </p>
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#9A664A]">
              Friseur · Balayage · Pflege
            </p>
          </div>

          <nav className="hidden items-center gap-7 text-sm font-medium text-[#5C493E] md:flex">
            <a href="#vorher-nachher" className="transition hover:text-[#2A211C]">
              Vorher / Nachher
            </a>
            <a href="#preisliste" className="transition hover:text-[#2A211C]">
              Preise
            </a>
            <a href="#stylistinnen" className="transition hover:text-[#2A211C]">
              Team
            </a>
            <a href="#zeiten" className="transition hover:text-[#2A211C]">
              Kontakt
            </a>
          </nav>

          <BookingDemoModal
            salonName="Atelier Glanz"
            templateName="Scissor"
            services={MODAL_SERVICES}
            buttonLabel="Termin anfragen"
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
                <span>Damen- &amp; Unisex-Salon · Muster-Demo</span>
              </span>

              <h1 className="mt-6 font-serif text-4xl leading-[1.12] font-medium tracking-tight text-[#2A211C] sm:text-5xl lg:text-6xl">
                Natürlicher Glanz, sanfte Farben &amp; Schnitte zum Wohlfühlen.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#614F44]">
                Von weichem Soft-Balayage bis zum präzisen Alltagsschnitt: Wir
                nehmen uns Zeit für ehrliche Farbberatung, schonende Pflege und
                Looks, die auch Wochen später mühelos fallen.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <BookingDemoModal
                  salonName="Atelier Glanz"
                  templateName="Scissor"
                  services={MODAL_SERVICES}
                  buttonLabel="Wunschtermin buchen"
                  buttonClassName="rounded-full bg-[#B47B5B] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#9D684B]"
                />
                <a
                  href="#preisliste"
                  className="rounded-full border border-[#CBB59F] bg-white px-6 py-3.5 text-sm font-semibold text-[#2A211C] transition hover:border-[#2A211C]"
                >
                  Leistungen &amp; Preise
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-[2rem] border border-[#E5D5C3] bg-white p-3 shadow-lg">
                <SalonImage
                  slotId="scissor-hero"
                  aspectClass="aspect-[4/3]"
                  className="rounded-[1.45rem]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* INTERAKTIVER VORHER / NACHHER SLIDER */}
        <section
          id="vorher-nachher"
          className="scroll-mt-24 border-y border-[#E5D5C3] bg-[#F3EBE1] py-20"
        >
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#9A664A]">
                Farbkompetenz live erleben
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-[#2A211C] sm:text-4xl">
                Vorher &amp; Nachher im direkten Vergleich
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#5E4C42] sm:text-base">
                Ziehen Sie den Regler quer über das Bild — genau so präsentieren
                wir echte Balayage-, Glossing- und Schnitt-Ergebnisse Ihres
                Salons direkt auf dem Smartphone Ihrer Kundinnen.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <SalonImage
                  slotId="scissor-balayage"
                  aspectClass="aspect-[4/3]"
                  className="rounded-2xl border border-[#DFCBB5]"
                />
                <SalonImage
                  slotId="scissor-styling"
                  aspectClass="aspect-[4/3]"
                  className="rounded-2xl border border-[#DFCBB5]"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <BeforeAfterSlider
                beforeSlotId="scissor-before"
                afterSlotId="scissor-after"
                beforeLabel="Vorher"
                afterLabel="Nachher · Soft Balayage"
              />
            </div>
          </div>
        </section>

        {/* KATEGORISIERTE PREISLISTE */}
        <section id="preisliste" className="scroll-mt-24 py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="text-center">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#9A664A]">
                Transparent &amp; fair
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-[#2A211C] sm:text-4xl">
                Leistungen &amp; Preise
              </h2>
            </div>

            <div className="mt-12 grid gap-8 md:grid-cols-2">
              {CATEGORIES.map((cat) => (
                <div
                  key={cat.title}
                  className="rounded-3xl border border-[#E5D5C3] bg-white p-7 shadow-sm"
                >
                  <h3 className="font-serif text-2xl font-medium text-[#2A211C]">
                    {cat.title}
                  </h3>
                  <ul className="mt-6 space-y-5">
                    {cat.items.map((item) => (
                      <li
                        key={item.name}
                        className="flex items-start justify-between gap-4 border-b border-[#EFE6DC] pb-4 last:border-0 last:pb-0"
                      >
                        <div>
                          <p className="text-sm font-semibold text-[#2A211C]">
                            {item.name}
                          </p>
                          <p className="mt-0.5 text-xs text-[#7D6659]">
                            ca. {item.duration}
                          </p>
                        </div>
                        <span className="shrink-0 font-serif text-lg font-semibold text-[#9A664A]">
                          {item.price}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TEAM */}
        <section
          id="stylistinnen"
          className="scroll-mt-24 border-y border-[#E5D5C3] bg-white py-20"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="text-center">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#9A664A]">
                Persönliche Beratung
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-[#2A211C] sm:text-4xl">
                Unser Team
              </h2>
            </div>

            <div className="mt-12 grid gap-8 md:grid-cols-2">
              {TEAM.map((m) => (
                <div
                  key={m.name}
                  className="overflow-hidden rounded-3xl border border-[#E5D5C3] bg-[#FAF6F0]"
                >
                  <SalonImage slotId={m.slot} aspectClass="aspect-[4/3]" />
                  <div className="p-6">
                    <p className="text-xs font-semibold tracking-wider uppercase text-[#9A664A]">
                      {m.role}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl text-[#2A211C]">
                      {m.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5E4C42]">
                      {m.bio}
                    </p>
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
              <dl className="mt-5 space-y-3 text-sm">
                <div className="flex justify-between border-b border-[#EFE6DC] pb-2">
                  <dt className="text-[#6D5544]">Dienstag – Freitag</dt>
                  <dd className="font-semibold">09:30 – 19:00 Uhr</dd>
                </div>
                <div className="flex justify-between border-b border-[#EFE6DC] pb-2">
                  <dt className="text-[#6D5544]">Samstag</dt>
                  <dd className="font-semibold">09:00 – 15:30 Uhr</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#6D5544]">Sonntag &amp; Montag</dt>
                  <dd className="font-semibold">Ruhetag</dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-[#E5D5C3] bg-white p-8">
              <div>
                <h2 className="flex items-center gap-2 font-serif text-2xl text-[#2A211C]">
                  <MapPin className="h-5 w-5 text-[#B47B5B]" /> Salon-Adresse (Muster)
                </h2>
                <p className="mt-4 text-sm text-[#5E4C42]">
                  Atelier Glanz Haarstudio
                  <br />
                  Lindenallee 22 · 40212 Musterstadt
                </p>
                <p className="mt-3 flex items-center gap-2 text-sm text-[#5E4C42]">
                  <Phone className="h-4 w-4 text-[#B47B5B]" /> +49 (0) 211 000 00 00 (Muster)
                </p>
              </div>
              <div className="mt-6">
                <BookingDemoModal
                  salonName="Atelier Glanz"
                  templateName="Scissor"
                  services={MODAL_SERVICES}
                  buttonLabel="Online-Buchung testen"
                  buttonClassName="w-full rounded-full bg-[#2A211C] py-3.5 text-sm font-semibold text-white transition hover:bg-[#49382F]"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E5D5C3] bg-[#F3EBE1] py-8 text-center text-xs text-[#6D5544]">
        <div className="mx-auto max-w-5xl px-4">
          <p className="font-semibold text-[#2A211C]">
            Muster-Demo „Scissor“ von MySalonify.de — kein realer Salonbetrieb.
          </p>
          <p className="mt-1">
            Alle Texte, Preise und Bilder sind Beispielinhalte.{" "}
            <Link href="/#demos" className="text-[#9A664A] underline">
              Zurück zur Demo-Übersicht
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
