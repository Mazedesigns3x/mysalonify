import type { Metadata } from "next";
import Link from "next/link";
import { Award, Clock, MapPin, Shield } from "lucide-react";
import { DemoTopBar } from "@/components/DemoTopBar";
import { SalonImage } from "@/components/SalonImage";
import { BookingDemoModal } from "@/components/BookingDemoModal";

export const metadata: Metadata = {
  title: "Demo: Ace Barbers — Herrenzimmer 1924 (Klassischer Gentlemen's Barbershop)",
  robots: { index: false, follow: false },
};

const MENU = [
  {
    name: "Klassischer Herrenschnitt (Schere & Kamm)",
    duration: "45 Min.",
    price: "40 €",
    note: "Inkl. Haarwäsche, Tonikum & Pomade-Finish.",
  },
  {
    name: "Traditionelle Messer-Nassrasur",
    duration: "35 Min.",
    price: "32 €",
    note: "Drei heiße Kompressen, Dachshaarpinsel, Rasiermesser & Alaunstein.",
  },
  {
    name: "Bartpflege & Konturschnitt",
    duration: "30 Min.",
    price: "26 €",
    note: "Stutzen, saubere Wangen-/Halskontur & Zedernholz-Bartöl.",
  },
  {
    name: "Das Herrenzimmer Komplett-Paket",
    duration: "80 Min.",
    price: "66 €",
    note: "Herrenschnitt + Nassrasur oder Bartpflege + Espresso/Whiskey-Cola alkoholfrei.",
  },
  {
    name: "Vater & Sohn (gemeinsamer Termin)",
    duration: "65 Min.",
    price: "58 €",
    note: "Zwei gepflegte Schnitte direkt hintereinander.",
  },
];

const MASTERS = [
  {
    name: "Heinrich Vogt",
    title: "Barbershop-Meister · 18 Jahre Handwerk",
    specialty: "Klassische Seitenscheitel, Executive Contours & Messer-Nassrasur",
  },
  {
    name: "Mehmet Arslan",
    title: "Senior Gentlemen's Barber · 12 Jahre Handwerk",
    specialty: "Präzise Übergänge, Vollbart-Architektur & Warmkompressen",
  },
];

export default function AceBarbersDemoPage() {
  return (
    <div className="min-h-screen bg-[#12100E] text-[#F2ECE1]">
      <DemoTopBar
        currentSlug="ace-barbers"
        templateName="Ace Barbers"
        sampleBrand="Herrenzimmer 1924"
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
                Herrenzimmer 1924
              </p>
              <p className="text-[10px] font-semibold tracking-[0.25em] uppercase text-[#C9A24B]">
                Classic Gentlemen&apos;s Barbershop · Muster
              </p>
            </div>
          </div>

          <nav className="hidden items-center gap-7 text-xs font-semibold tracking-[0.16em] uppercase text-[#C5B7A3] md:flex">
            <a href="#handwerk" className="hover:text-[#C9A24B]">
              Tradition
            </a>
            <a href="#herren-menue" className="hover:text-[#C9A24B]">
              Menü
            </a>
            <a href="#meister" className="hover:text-[#C9A24B]">
              Meister
            </a>
            <a href="#walkin" className="hover:text-[#C9A24B]">
              Öffnungszeiten
            </a>
          </nav>

          <BookingDemoModal
            salonName="Herrenzimmer 1924"
            templateName="Ace Barbers"
            services={MENU}
            buttonLabel="Stuhl reservieren"
            buttonClassName="rounded-lg border border-[#C9A24B] bg-[#8C5230] px-5 py-2.5 text-xs font-bold tracking-[0.14em] uppercase text-[#F2ECE1] transition hover:bg-[#A3613A]"
          />
        </div>
      </header>

      <main>
        {/* CLASSIC FRAMED HERO */}
        <section className="border-b border-[#8C5230]/30 py-16 sm:py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-md border border-[#C9A24B]/40 bg-[#241A13] px-3 py-1.5 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C9A24B]">
                <Award className="h-3.5 w-3.5" />
                <span>Leder · Messing · Echte Handarbeit</span>
              </div>

              <h1 className="mt-6 font-serif text-4xl leading-[1.1] font-bold text-[#F7F1E5] sm:text-5xl lg:text-6xl">
                Zeitlose Herrenpflege mit Messer, Kamm und Ruhe.
              </h1>

              <p className="mt-5 text-sm leading-relaxed text-[#C5B7A3] sm:text-base">
                Im Herrenzimmer 1924 treffen alte Barbier-Tradition und moderne
                Schnittführung aufeinander. Dunkles Holz, gepflegte
                Lederstühle, warme Handtücher — ein Ort, an dem man kurz
                durchatmet.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <BookingDemoModal
                  salonName="Herrenzimmer 1924"
                  templateName="Ace Barbers"
                  services={MENU}
                  buttonLabel="Termin vereinbaren"
                  buttonClassName="rounded-lg bg-[#C9A24B] px-7 py-3.5 text-xs font-bold tracking-[0.16em] uppercase text-[#12100E] transition hover:bg-[#DFBA64]"
                />
                <a
                  href="#herren-menue"
                  className="rounded-lg border border-[#8C5230] bg-[#1D1510] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#F2ECE1] transition hover:border-[#C9A24B]"
                >
                  Gentlemen&apos;s Menü
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl border-2 border-[#8C5230]/60 bg-[#1B1410] p-3 shadow-2xl">
                <SalonImage
                  slotId="ace-hero"
                  aspectClass="aspect-[4/3]"
                  className="rounded-xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* HANDWERK STORY BAND */}
        <section id="handwerk" className="scroll-mt-24 border-b border-[#8C5230]/25 bg-[#181310] py-16">
          <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:grid-cols-3 sm:px-6">
            <div className="rounded-2xl border border-[#8C5230]/35 bg-[#12100E] p-3">
              <SalonImage slotId="ace-shave" aspectClass="aspect-[4/3]" className="rounded-xl" />
              <div className="p-4">
                <h2 className="font-serif text-xl font-bold text-[#C9A24B]">
                  Messer-Nassrasur
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#C5B7A3]">
                  Heißer Schaum, scharfe Klinge, beruhigendes Aftershave — ohne
                  Hautirritationen.
                </p>
              </div>
            </div>
            <div className="rounded-2xl border border-[#8C5230]/35 bg-[#12100E] p-3">
              <SalonImage slotId="ace-craft" aspectClass="aspect-[4/3]" className="rounded-xl" />
              <div className="p-4">
                <h2 className="font-serif text-xl font-bold text-[#C9A24B]">
                  Scheren-Handwerk
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#C5B7A3]">
                  Vom gepflegten Business-Cut bis zum klassischen Pomade-Style.
                </p>
              </div>
            </div>
            <div className="rounded-2xl border border-[#8C5230]/35 bg-[#12100E] p-3">
              <SalonImage slotId="ace-lounge" aspectClass="aspect-[4/3]" className="rounded-xl" />
              <div className="p-4">
                <h2 className="font-serif text-xl font-bold text-[#C9A24B]">
                  Lounge &amp; Zeit
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#C5B7A3]">
                  Echter Siebträger-Espresso, ruhige Gespräche und feste
                  Terminslots.
                </p>
              </div>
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
                Gentlemen&apos;s Menü
              </h2>
            </div>

            <div className="mt-10 divide-y divide-[#8C5230]/35 rounded-2xl border border-[#8C5230]/45 bg-[#181310] p-6 sm:p-10">
              {MENU.map((item) => (
                <div
                  key={item.name}
                  className="flex flex-col justify-between gap-2 py-5 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
                >
                  <div>
                    <h3 className="font-serif text-lg font-bold text-[#F7F1E5]">
                      {item.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#C5B7A3]">{item.note}</p>
                  </div>
                  <div className="flex items-baseline gap-4 sm:text-right">
                    <span className="text-xs text-[#A18E79]">{item.duration}</span>
                    <span className="font-serif text-2xl font-bold text-[#C9A24B]">
                      {item.price}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* MEISTER & WALK-IN */}
        <section
          id="meister"
          className="scroll-mt-24 border-t border-[#8C5230]/30 bg-[#181310] py-20"
        >
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#C9A24B]">
                Meister am Stuhl
              </p>
              <h2 className="font-serif text-3xl font-bold text-[#F7F1E5]">
                Erfahrung, die man spürt
              </h2>
              <div className="grid gap-4 pt-2 sm:grid-cols-2">
                {MASTERS.map((m) => (
                  <div
                    key={m.name}
                    className="rounded-2xl border border-[#8C5230]/40 bg-[#12100E] p-6"
                  >
                    <p className="text-[11px] font-semibold tracking-wider uppercase text-[#C9A24B]">
                      {m.title}
                    </p>
                    <h3 className="mt-1 font-serif text-xl font-bold text-white">
                      {m.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#C5B7A3]">
                      {m.specialty}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div
              id="walkin"
              className="flex flex-col justify-between rounded-2xl border border-[#C9A24B]/40 bg-[#12100E] p-7 lg:col-span-5"
            >
              <div>
                <h3 className="flex items-center gap-2 font-serif text-2xl font-bold text-[#C9A24B]">
                  <Clock className="h-5 w-5" /> Zeiten &amp; Walk-In
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-[#C5B7A3]">
                  Termine sichern Ihren festen Stuhl. Für spontane Gäste halten
                  wir dienstags bis donnerstags vormittags Walk-In-Plätze frei.
                </p>
                <div className="mt-4 space-y-2 border-t border-[#8C5230]/30 pt-4 text-sm">
                  <p className="flex justify-between">
                    <span className="text-[#A18E79]">Di – Fr</span>
                    <span>09:30 – 19:30 Uhr</span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-[#A18E79]">Samstag</span>
                    <span>09:00 – 16:00 Uhr</span>
                  </p>
                  <p className="flex items-center gap-2 pt-2 text-xs text-[#C5B7A3]">
                    <MapPin className="h-4 w-4 text-[#C9A24B]" />
                    Marktplatz 7 · 80331 Musterstadt (Muster-Adresse)
                  </p>
                </div>
              </div>
              <div className="mt-6">
                <BookingDemoModal
                  salonName="Herrenzimmer 1924"
                  templateName="Ace Barbers"
                  services={MENU}
                  buttonLabel="Termin-Demo starten"
                  buttonClassName="w-full rounded-lg bg-[#C9A24B] py-3.5 text-xs font-bold tracking-[0.16em] uppercase text-[#12100E] transition hover:bg-[#DFBA64]"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#8C5230]/30 bg-[#0D0B09] py-8 text-center text-xs text-[#A18E79]">
        <p className="font-semibold text-[#F2ECE1]">
          Muster-Demo „Ace Barbers“ von MySalonify.de — kein realer Salonbetrieb.
        </p>
        <p className="mt-1">
          Alle Angaben dienen ausschließlich der Design-Vorschau.{" "}
          <Link href="/#demos" className="text-[#C9A24B] underline">
            Zurück zu allen 5 Demos
          </Link>
        </p>
      </footer>
    </div>
  );
}
