import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Feather, MapPin } from "lucide-react";
import { DemoTopBar } from "@/components/DemoTopBar";
import { SalonImage } from "@/components/SalonImage";
import { BookingDemoModal } from "@/components/BookingDemoModal";

export const metadata: Metadata = {
  title: "Demo: Silenus — Bartsache Studio (Moderner Grooming- & Bart-Salon)",
  robots: { index: false, follow: false },
};

const RITUALS = [
  {
    name: "Minimal Haircut & Wash",
    duration: "45 Min.",
    price: "44 €",
    desc: "Typgerechter Schnitt, entspannende Kopfmassage mit Rosmarin-Tonikum & mattes Finish.",
  },
  {
    name: "Beard Sculpting Ritual",
    duration: "35 Min.",
    price: "32 €",
    desc: "Präzise Bartformung, Dampfkompresse, Konturen mit Einzelklinge & kaltgepresstes Bartöl.",
  },
  {
    name: "Signature Grooming (Haar + Bart)",
    duration: "75 Min.",
    price: "72 €",
    desc: "Unser ganzheitliches Studio-Ritual inklusive Gesichtsreinigung & warmem Handtuch.",
  },
  {
    name: "Express Kontur & Nacken",
    duration: "20 Min.",
    price: "19 €",
    desc: "Schnelle Auffrischung zwischen zwei Terminen für ein sauberes Profil.",
  },
];

const SPECIALISTS = [
  {
    name: "Julian Korte",
    role: "Grooming Director",
    focus: "Natürliche Haarschnitte & minimalistische Bartpflege",
  },
  {
    name: "Emre Yildiz",
    role: "Beard & Skin Specialist",
    focus: "Vollbart-Pflege, Dampfkompressen & Konturen",
  },
];

export default function SilenusDemoPage() {
  return (
    <div className="min-h-screen bg-[#F5F0EB] text-[#1E1916]">
      <DemoTopBar
        currentSlug="silenus"
        templateName="Silenus"
        sampleBrand="Bartsache Studio"
      />

      {/* Minimalist Warm-Brown Header */}
      <header className="border-b border-[#D8C8B8] bg-[#F5F0EB]/95">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <Feather className="h-5 w-5 text-[#7A5B3E]" />
            <div>
              <p className="font-editorial text-2xl font-semibold tracking-wide text-[#1E1916]">
                BARTSACHE
              </p>
              <p className="text-[10px] tracking-[0.28em] uppercase text-[#7A5B3E]">
                Modern Grooming Studio · Muster
              </p>
            </div>
          </div>

          <nav className="hidden items-center gap-8 text-xs font-medium tracking-[0.18em] uppercase text-[#6B5A4C] md:flex">
            <a href="#rituale" className="hover:text-[#1E1916]">
              Rituale
            </a>
            <a href="#raum" className="hover:text-[#1E1916]">
              Studio
            </a>
            <a href="#kontakt-silenus" className="hover:text-[#1E1916]">
              Kontakt
            </a>
          </nav>

          <BookingDemoModal
            salonName="Bartsache Studio"
            templateName="Silenus"
            services={RITUALS}
            buttonLabel="Termin buchen"
            buttonClassName="rounded-full bg-[#1E1916] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#F5F0EB] transition hover:bg-[#4A3A2E]"
          />
        </div>
      </header>

      <main>
        {/* MINIMALIST LUXURY HERO */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="text-xs font-semibold tracking-[0.26em] uppercase text-[#8A6A4B]">
                  Warm · Ruhig · Reduziert
                </p>
                <h1 className="mt-5 font-editorial text-5xl leading-[1.06] font-medium text-[#1E1916] sm:text-6xl">
                  Haar- &amp; Bartpflege ohne Eile.
                </h1>
                <p className="mt-6 max-w-lg text-sm leading-relaxed text-[#5D4E42] sm:text-base">
                  Bartsache Studio verbindet präzise Herren-Haarschnitte mit
                  ruhigen Bart- und Hautpflegeritualen — in einem warmen,
                  minimalistischen Raum für bewusste Auszeiten.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <BookingDemoModal
                    salonName="Bartsache Studio"
                    templateName="Silenus"
                    services={RITUALS}
                    buttonLabel="Ritual reservieren"
                    buttonClassName="rounded-full bg-[#6B533E] px-7 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-white transition hover:bg-[#4A3A2E]"
                  />
                  <a
                    href="#rituale"
                    className="rounded-full border border-[#B9A48F] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#1E1916] transition hover:border-[#1E1916]"
                  >
                    Preistafel
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-[2rem] border border-[#D8C8B8] bg-[#EAE0D5] p-3">
                  <SalonImage
                    slotId="silenus-hero"
                    aspectClass="aspect-[4/3]"
                    className="rounded-[1.5rem]"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WARM DARK CONTRAST RITUAL BAND */}
        <section
          id="rituale"
          className="scroll-mt-24 bg-[#1E1916] py-20 text-[#F5F0EB]"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-xs font-semibold tracking-[0.24em] uppercase text-[#C4A581]">
                  Service &amp; Preise
                </p>
                <h2 className="mt-3 font-editorial text-4xl font-medium">
                  Vier klare Rituale
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#C7B9AC]">
                  Weniger Komplexität, mehr Qualität: Jeder Termin beinhaltet
                  persönliche Beratung, hochwertige Pflegeprodukte und volle
                  Aufmerksamkeit.
                </p>
                <div className="mt-6">
                  <SalonImage
                    slotId="silenus-ritual"
                    aspectClass="aspect-[4/3]"
                    className="rounded-2xl border border-white/10"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
                {RITUALS.map((r) => (
                  <div
                    key={r.name}
                    className="flex flex-col justify-between rounded-2xl border border-[#4A3A2E] bg-[#28211C] p-6"
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-[11px] tracking-widest uppercase text-[#C4A581]">
                          {r.duration}
                        </span>
                        <span className="font-editorial text-2xl font-semibold text-white">
                          {r.price}
                        </span>
                      </div>
                      <h3 className="mt-3 text-lg font-semibold text-white">
                        {r.name}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#C7B9AC]">
                        {r.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* STUDIO & TEAM */}
        <section id="raum" className="scroll-mt-24 py-20">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SalonImage
                slotId="silenus-space"
                aspectClass="aspect-[16/10]"
                className="rounded-3xl border border-[#D8C8B8]"
              />
            </div>
            <div className="space-y-6 lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.24em] uppercase text-[#8A6A4B]">
                Spezialisten
              </p>
              <h2 className="font-editorial text-4xl font-medium text-[#1E1916]">
                Ruhiger Raum, geschulte Hände
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {SPECIALISTS.map((s) => (
                  <div
                    key={s.name}
                    className="rounded-2xl border border-[#D8C8B8] bg-white p-5"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#8A6A4B]">
                      {s.role}
                    </p>
                    <h3 className="mt-1 font-editorial text-2xl font-semibold">
                      {s.name}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#6B5A4C]">{s.focus}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ÖFFNUNGSZEITEN & STANDORT */}
        <section
          id="kontakt-silenus"
          className="scroll-mt-24 border-t border-[#D8C8B8] bg-[#EAE0D5]/60 py-16"
        >
          <div className="mx-auto grid max-w-5xl gap-8 px-4 sm:px-6 md:grid-cols-2">
            <div className="rounded-3xl border border-[#D8C8B8] bg-white p-7">
              <h2 className="flex items-center gap-2 font-editorial text-2xl font-semibold">
                <Clock className="h-5 w-5 text-[#8A6A4B]" /> Öffnungszeiten
              </h2>
              <div className="mt-4 space-y-2.5 text-sm text-[#4A3A2E]">
                <p className="flex justify-between border-b border-[#EFE6DC] pb-2">
                  <span>Dienstag – Freitag</span>
                  <span className="font-semibold">10:00 – 19:30 Uhr</span>
                </p>
                <p className="flex justify-between border-b border-[#EFE6DC] pb-2">
                  <span>Samstag</span>
                  <span className="font-semibold">09:30 – 16:00 Uhr</span>
                </p>
                <p className="flex justify-between">
                  <span>Sonntag &amp; Montag</span>
                  <span className="font-semibold">Geschlossen</span>
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-[#D8C8B8] bg-white p-7">
              <div>
                <h2 className="flex items-center gap-2 font-editorial text-2xl font-semibold">
                  <MapPin className="h-5 w-5 text-[#8A6A4B]" /> Studio-Standort (Muster)
                </h2>
                <p className="mt-3 text-sm text-[#5D4E42]">
                  Bartsache Studio · Eichenweg 9 · 20148 Musterstadt
                </p>
              </div>
              <div className="mt-6">
                <BookingDemoModal
                  salonName="Bartsache Studio"
                  templateName="Silenus"
                  services={RITUALS}
                  buttonLabel="Online-Termin testen"
                  buttonClassName="w-full rounded-full bg-[#1E1916] py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#F5F0EB] transition hover:bg-[#4A3A2E]"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#D8C8B8] bg-[#1E1916] py-8 text-center text-xs text-[#C7B9AC]">
        <p className="font-semibold text-white">
          Muster-Demo „Silenus“ von MySalonify.de — kein realer Salonbetrieb.
        </p>
        <p className="mt-1">
          Alle Inhalte sind Platzhalter zur Vorschau.{" "}
          <Link href="/#demos" className="text-[#C4A581] underline">
            Zurück zu allen 5 Demos
          </Link>
        </p>
      </footer>
    </div>
  );
}
