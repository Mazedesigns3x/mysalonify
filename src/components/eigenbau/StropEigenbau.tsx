"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUp, ArrowUpRight, Check, ChevronDown, Menu, X } from "lucide-react";
import { EigenbauDemoBar } from "./EigenbauDemoBar";
import { BerlinOpenStatus } from "@/components/BerlinOpenStatus";

const BARBERS = [
  {
    num: "01",
    name: "Dario M.",
    specialty: "Übergänge · Taper",
    bio: "Spezialisiert auf saubere Skin Fades, niedrige Taper und präzise Nackenkonturen.",
    src: "/mirror/framerusercontent.com/images/HTVkyJsLRkvPhz5zjAueTZJvdE.jpg?width=1122&height=1402",
  },
  {
    num: "02",
    name: "Kenji A.",
    specialty: "Scherenschnitte",
    bio: "Klassische Scherenschnitte mit natürlicher Form, die auch nach Wochen sauber rauswachsen.",
    src: "/mirror/framerusercontent.com/images/0ZtXoLqo14i5VG3oPsukDFRZ0.jpg?width=1122&height=1402",
  },
  {
    num: "03",
    name: "Abe R.",
    specialty: "Bartpflege · Rasuren",
    bio: "Bart-Architektur passend zur Gesichtsform, Konturen mit Messer und heißem Tuch.",
    src: "/mirror/framerusercontent.com/images/0OPDZd1SIgbCgmcjKMHqKdHUGok.jpg?width=1122&height=1402",
  },
  {
    num: "04",
    name: "Luca P.",
    specialty: "Rasuren · Kinderschnitte",
    bio: "Ruhige Hand bei traditionellen Nassrasuren und entspannte Kinderhaarschnitte ohne Hektik.",
    src: "/mirror/framerusercontent.com/images/YuoCs31tqDsv7Cbrtma9XLXRyoI.jpg?width=1122&height=1402",
  },
];

const SERVICES = [
  {
    num: "01",
    name: "Übergang bis auf die Haut",
    desc: "Von Aufsatz Nr. 3 bis auf die Haut, mit einem sauberen Übergang und präzisen Konturen.",
    duration: "45 min",
    price: "48 €",
    src: "/mirror/framerusercontent.com/images/rqlc0Nfujd9ODTDHtpfwBVynDfo.jpg?width=1536&height=1024",
  },
  {
    num: "02",
    name: "Klassischer Schnitt",
    desc: "Oben kurz, an den Seiten sauber abgestuft. Der Schnitt wächst gut heraus und die Nackenkontur wird sauber ausgearbeitet.",
    duration: "40 min",
    price: "42 €",
    src: "/mirror/framerusercontent.com/images/XPI2jBiUkipyVkMDz72cojBgKuM.jpg?width=1536&height=1024",
  },
  {
    num: "03",
    name: "Bart in Form bringen",
    desc: "Der Bart wird passend zur Gesichtsform getrimmt. Wangen und Hals werden konturiert, zum Abschluss gibt es ein heißes Tuch.",
    duration: "25 min",
    price: "28 €",
    src: "/mirror/framerusercontent.com/images/dxciIXigs6NoRMLRN1VfKWajT4.jpg?width=1536&height=1024",
  },
  {
    num: "04",
    name: "Rasur mit heißem Tuch",
    desc: "Rasur mit dem Rasiermesser in zwei Durchgängen: erst ein heißes Tuch, zum Abschluss ein kaltes.",
    duration: "35 min",
    price: "38 €",
    src: "/mirror/framerusercontent.com/images/cQikaDvdBmebexcTqClo.jpg?width=1536&height=1024",
  },
  {
    num: "05",
    name: "Haarschnitt + Bart",
    desc: "Klassischer Haarschnitt und Bartpflege in einem Termin.",
    duration: "60 min",
    price: "64 €",
    src: "/mirror/framerusercontent.com/images/vNgRoQWvtB3bDVd2rrgwktEDjM.jpg?width=1536&height=1024",
  },
  {
    num: "06",
    name: "Kinderhaarschnitt",
    desc: "Haarschnitt für Kinder unter zwölf Jahren. Eine Begleitperson bleibt dabei, und für den ersten Schnitt nehmen wir uns Zeit.",
    duration: "30 min",
    price: "30 €",
    src: "/mirror/framerusercontent.com/images/vCQdcVo0EdqsuxFPvnUcJX6Cok.jpg?width=1536&height=1024",
  },
];

const GUARDS = [
  {
    code: "#3",
    mm: "10 mm",
    desc: "Oben bleibt die Länge. Erst wird mit der Schere geformt, dann kommen die Seiten dran.",
    fill: "100%",
  },
  {
    code: "#2",
    mm: "6 mm",
    desc: "An den oberen Seiten wird der Übergang zum längeren Haar sichtbar.",
    fill: "72%",
  },
  {
    code: "#1",
    mm: "3 mm",
    desc: "Verbindet den Nacken mit den Seiten. Hier entsteht der weiche Übergang.",
    fill: "44%",
  },
  {
    code: "#0",
    mm: "0 mm",
    desc: "Zum Schluss bekommen Nacken und Konturen mit Rasiermesser und kaltem Tuch den Feinschliff.",
    fill: "16%",
  },
];

const NINE_LOOKS = [
  {
    title: "Übergang bis auf die Haut",
    barber: "Dario M.",
    guard: "#3 → #0",
    src: "/mirror/framerusercontent.com/images/3JYN5njQMSS68r9etSpzRLs6Y4g.jpg?width=1122&height=1402",
  },
  {
    title: "Taper-Schnitt",
    barber: "Dario M.",
    guard: "#2 → #1",
    src: "/mirror/framerusercontent.com/images/GXvYhXCaJol1n8GGawK622Cn8wE.jpg?width=1122&height=1402",
  },
  {
    title: "Klassischer Schnitt",
    barber: "Kenji A.",
    guard: "#3",
    src: "/mirror/framerusercontent.com/images/QUXarG9cAvJJIyhr1dxP5lFo.jpg?width=1122&height=1402",
  },
  {
    title: "Scherenschnitt",
    barber: "Kenji A.",
    guard: "Schere",
    src: "/mirror/framerusercontent.com/images/3uwTFOy52H5HwNuAYB9TRwEZJ1k.jpg?width=1122&height=1402",
  },
  {
    title: "Bart in Form bringen",
    barber: "Abe R.",
    guard: "Messer & Tuch",
    src: "/mirror/framerusercontent.com/images/cw5tzcoWZax4GT2MhCCOGdJ21U.jpg?width=1122&height=1402",
  },
  {
    title: "Rasur mit heißem Tuch",
    barber: "Luca P.",
    guard: "2 Durchgänge",
    src: "/mirror/framerusercontent.com/images/2hepEYO5THYyOhFgEDU99q9MPU.jpg?width=1122&height=1402",
  },
  {
    title: "Haarschnitt + Bart",
    barber: "Abe R.",
    guard: "#3",
    src: "/mirror/framerusercontent.com/images/jtG2DFVD6KkiIAnJsVjYbWq83Xk.jpg?width=1122&height=1402",
  },
  {
    title: "Kinderhaarschnitt",
    barber: "Luca P.",
    guard: "#3 → #1",
    src: "/mirror/framerusercontent.com/images/hYIncNSNlam8WlmV60tHzDqGIeA.jpg?width=1122&height=1402",
  },
  {
    title: "Konturenschnitt",
    barber: "Dario M.",
    guard: "#0",
    src: "/mirror/framerusercontent.com/images/P5yQKRQEZsURXdMtxJY0p6H7nw.jpg?width=1122&height=1402",
  },
];

const REVIEWS = [
  {
    quote: "Der Übergang war sauber, und die Nackenkontur hat direkt gepasst.",
    author: "Marcus T.",
    service: "Übergang bis auf die Haut",
    barber: "Dario M.",
  },
  {
    quote: "Beim Scherenschnitt hat sich Kenji Zeit genommen. Auch beim Rauswachsen blieb die Form schön.",
    author: "Joel S.",
    service: "Klassischer Schnitt",
    barber: "Kenji A.",
  },
  {
    quote: "Abe hat den Bart in Form gebracht und mit einem heißen Tuch gearbeitet. Den Preis kannte ich vorher.",
    author: "Ravi P.",
    service: "Bart in Form bringen",
    barber: "Abe R.",
  },
  {
    quote: "Luca hat meinem Sohn die Haare geschnitten und ihn in Ruhe ankommen lassen.",
    author: "Dana K.",
    service: "Kinderhaarschnitt",
    barber: "Luca P.",
  },
  {
    quote: "Rasiermesser und ein kaltes Tuch zum Abschluss. Luca hat eine ruhige Hand.",
    author: "Ben W.",
    service: "Rasur mit heißem Tuch",
    barber: "Luca P.",
  },
  {
    quote: "Schnitt und Bartpflege bei Abe. Auch der späte Termin hat pünktlich angefangen.",
    author: "Tomas L.",
    service: "Haarschnitt + Bart",
    barber: "Abe R.",
  },
  {
    quote: "Dario hat die Seiten sauber ausgeblendet und mir den verwendeten Aufsatz gezeigt.",
    author: "Nico B.",
    service: "Taper-Schnitt",
    barber: "Dario M.",
  },
  {
    quote: "Kenji hat erst gefragt, was für mich im Alltag praktisch ist. Der Scherenschnitt passt dazu.",
    author: "Sam O.",
    service: "Scherenschnitt",
    barber: "Kenji A.",
  },
];

const HOURS = [
  { day: "Montag", time: "10:00–23:00" },
  { day: "Dienstag", time: "10:00–23:00" },
  { day: "Mittwoch", time: "10:00–23:00" },
  { day: "Donnerstag", time: "10:00–23:00" },
  { day: "Freitag", time: "10:00–23:00" },
  { day: "Samstag", time: "10:00–23:00" },
  { day: "Sonntag", time: "10:00–23:00" },
];

const FAQS = [
  {
    q: "Kann ich ohne Termin kommen?",
    a: "Ja, spontane Besuche sind jederzeit willkommen. Wenn alle Stühle belegt sind, nennen wir dir direkt die nächste freie Zeit.",
  },
  {
    q: "Was passiert, wenn ich zu spät komme?",
    a: "Bis 10 Minuten Verspätung versuchen wir deinen Termin normal zu halten. Danach geben wir den Platz weiter, damit niemand warten muss.",
  },
  {
    q: "Schneidet ihr auch Kindern die Haare?",
    a: "Ja, für Kinder unter zwölf Jahren bieten wir einen eigenen Schnitt mit ruhigem Ablauf an.",
  },
  {
    q: "Wie sage ich einen Termin ab?",
    a: "Bis 24 Stunden vorher einfach über den Bestätigungslink verschieben oder absagen.",
  },
  {
    q: "Wie kann ich bezahlen?",
    a: "Im fertigen Studio-Setup sind Karte, Apple Pay, Google Pay und Barzahlung frei konfigurierbar.",
  },
  {
    q: "Ist Trinkgeld üblich?",
    a: "Trinkgeld ist immer freiwillig – wir freuen uns natürlich, wenn du mit dem Schnitt zufrieden bist.",
  },
];

export function StropEigenbau() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeGuard, setActiveGuard] = useState(0);
  const [selectedBarber, setSelectedBarber] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [bookingModal, setBookingModal] = useState<{
    open: boolean;
    service: string;
    barber: string;
  }>({
    open: false,
    service: "Übergang bis auf die Haut (48 €)",
    barber: "Dario M.",
  });
  const [bookingDone, setBookingDone] = useState(false);

  const openBooking = (service?: string, barber?: string) => {
    setBookingDone(false);
    setBookingModal({
      open: true,
      service: service ?? "Übergang bis auf die Haut (48 €)",
      barber: barber ?? "Dario M.",
    });
  };

  return (
    <div className="min-h-screen bg-[#0B0807] text-[#F1EBE3] font-[family-name:var(--font-inter-tight)] selection:bg-[#FF5A1F] selection:text-[#0B0807]">
      <EigenbauDemoBar slug="strop" designName="Strop" statusLabel="1:1 Eigenbau" />

      {/* STICKY EDITORIAL NAV */}
      <header className="sticky top-0 z-40 border-b border-[#F1EBE3]/12 bg-[#0B0807]/92 backdrop-blur-md">
        <div className="mx-auto flex h-[76px] max-w-[1360px] items-center justify-between px-5 sm:px-8">
          <a href="#top" className="inline-flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF5A1F]" />
            <span className="text-[22px] font-medium tracking-[-0.03em] text-[#F1EBE3]">
              Strop<sup className="ml-0.5 text-[11px] text-[#A49B92]">®</sup>
            </span>
          </a>

          <nav className="hidden items-center gap-8 font-[family-name:var(--font-fragment-mono)] text-[12px] uppercase tracking-[0.08em] text-[#A49B92] md:flex">
            <a href="#top" className="transition hover:text-[#F1EBE3]">
              Startseite
            </a>
            <a href="#leistungen" className="transition hover:text-[#F1EBE3]">
              Leistungen
            </a>
            <a href="#team" className="transition hover:text-[#F1EBE3]">
              Team
            </a>
            <a href="#galerie" className="transition hover:text-[#F1EBE3]">
              Galerie
            </a>
            <a href="#faq" className="transition hover:text-[#F1EBE3]">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => openBooking()}
              className="hidden bg-[#FF5A1F] px-5 py-2.5 font-[family-name:var(--font-fragment-mono)] text-[12px] uppercase tracking-[0.06em] text-[#0B0807] transition hover:bg-[#ff723f] sm:inline-flex"
            >
              Termin wählen →
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Menü"
              className="inline-flex h-10 w-10 items-center justify-center border border-[#F1EBE3]/20 text-[#F1EBE3] md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-[#F1EBE3]/12 bg-[#0B0807] md:hidden"
            >
              <div className="flex flex-col gap-3 px-5 py-5 font-[family-name:var(--font-fragment-mono)] text-[12px] uppercase tracking-[0.08em]">
                {[
                  { label: "Startseite", href: "#top" },
                  { label: "Leistungen", href: "#leistungen" },
                  { label: "Aufsätze", href: "#aufsaetze" },
                  { label: "Team", href: "#team" },
                  { label: "Galerie", href: "#galerie" },
                  { label: "Besuch", href: "#besuch" },
                  { label: "FAQ", href: "#faq" },
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-1 text-[#A49B92] hover:text-[#F1EBE3]"
                  >
                    {item.label}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openBooking();
                  }}
                  className="mt-2 bg-[#FF5A1F] px-5 py-3 text-center text-[#0B0807]"
                >
                  Termin wählen →
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main id="top">
        {/* HERO STAGE */}
        <section className="relative flex min-h-[780px] flex-col justify-between overflow-hidden bg-[#0B0807] lg:min-h-[850px]">
          <div className="absolute inset-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/mirror/framerusercontent.com/images/rSlFX2VjXQcadbspIwEHD30S4.jpg?width=1536&height=1024"
              alt="Strop Barbershop Atmosphäre"
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B0807]/95 via-[#0B0807]/72 to-[#0B0807]/50" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0807] via-transparent to-[#0B0807]/55" />
          </div>

          {/* Top Monospace Bar */}
          <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-wrap items-center justify-between gap-3 px-5 pt-6 sm:px-8">
            <span className="font-[family-name:var(--font-fragment-mono)] text-[11px] uppercase tracking-[0.12em] text-[#A49B92]">
              Barbershop · Designvorschau
            </span>
            <BerlinOpenStatus />
          </div>

          {/* Hero Main Grid */}
          <div className="relative z-10 mx-auto grid w-full max-w-[1360px] items-end gap-10 px-5 py-12 sm:px-8 lg:grid-cols-12 lg:py-16">
            <div className="lg:col-span-7">
              <h1 className="text-[48px] leading-[0.9] font-medium tracking-[-0.04em] text-[#F1EBE3] sm:text-[82px] lg:text-[118px]">
                Saubere Übergänge,
                <br />
                bis spät am Abend.
              </h1>

              <p className="mt-6 max-w-[520px] text-[16px] leading-relaxed text-[#F1EBE3]/78 sm:text-[18px]">
                Deutsche Designvorschau für einen Barbershop mit Leistungen, Team, Galerie und
                Terminbereich.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => openBooking()}
                  className="bg-[#FF5A1F] px-7 py-4 font-[family-name:var(--font-fragment-mono)] text-[12px] font-medium uppercase tracking-[0.08em] text-[#0B0807] transition hover:bg-[#ff723f]"
                >
                  Termin wählen →
                </button>
                <span className="font-[family-name:var(--font-fragment-mono)] text-[12px] uppercase tracking-[0.08em] text-[#A49B92]">
                  Beispiel: Schnitt ab 42 € · 40 Min.
                </span>
              </div>
            </div>

            {/* THE CHAIRS PANEL (4 Barbers 1:1) */}
            <div className="lg:col-span-5">
              <div className="border border-[#F1EBE3]/16 bg-[#14100D]/90 p-5 backdrop-blur-md sm:p-6">
                <div className="flex items-center justify-between border-b border-[#F1EBE3]/12 pb-3 font-[family-name:var(--font-fragment-mono)] text-[11px] uppercase tracking-[0.12em]">
                  <span className="text-[#F1EBE3]">Das Team</span>
                  <span className="text-[#FF5A1F]">4 Stühle · Heute</span>
                </div>

                <div className="divide-y divide-[#F1EBE3]/12">
                  {BARBERS.map((barber) => (
                    <div
                      key={barber.num}
                      className="flex items-center justify-between gap-4 py-3.5"
                    >
                      <div className="flex items-baseline gap-4 min-w-0">
                        <span className="font-[family-name:var(--font-fragment-mono)] text-[12px] text-[#FF5A1F]">
                          {barber.num}
                        </span>
                        <div className="min-w-0">
                          <h4 className="truncate text-[18px] font-medium text-[#F1EBE3]">
                            {barber.name}
                          </h4>
                          <p className="truncate text-[12px] text-[#A49B92]">{barber.specialty}</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => openBooking(undefined, barber.name)}
                        className="shrink-0 border border-[#F1EBE3]/18 px-3 py-1.5 font-[family-name:var(--font-fragment-mono)] text-[10px] uppercase tracking-wider text-[#F1EBE3] transition hover:border-[#FF5A1F] hover:bg-[#FF5A1F] hover:text-[#0B0807]"
                      >
                        Termin
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Meta Bar */}
          <div className="relative z-10 border-t border-[#F1EBE3]/12 bg-[#0B0807]/85">
            <div className="mx-auto grid max-w-[1360px] grid-cols-2 gap-3 px-5 py-4 font-[family-name:var(--font-fragment-mono)] text-[11px] uppercase tracking-[0.08em] text-[#A49B92] sm:px-8 lg:grid-cols-4">
              <span>Beispielzeiten · 10:00–23:00</span>
              <span>Beispielstandort</span>
              <span>Ohne Termin willkommen</span>
              <span className="text-[#FF5A1F]">Beispielstudio</span>
            </div>
          </div>
        </section>

        {/* #1 · DIE LEISTUNGEN */}
        <section id="leistungen" className="scroll-mt-20 bg-[#0B0807] py-20 lg:py-28">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
            <p className="font-[family-name:var(--font-fragment-mono)] text-[12px] uppercase tracking-[0.14em] text-[#FF5A1F]">
              #1 · Die Leistungen
            </p>
            <div className="mt-4">
              <h2 className="text-[40px] leading-[0.95] font-medium tracking-[-0.04em] text-[#F1EBE3] sm:text-[64px] lg:text-[80px]">
                Sechs Leistungen.
              </h2>
              <p className="text-[40px] leading-[0.95] font-medium tracking-[-0.04em] text-[#A49B92] sm:text-[64px] lg:text-[80px]">
                Preise und Dauer auf einen Blick.
              </p>
            </div>
            <p className="mt-5 max-w-lg text-[15px] text-[#A49B92]">
              So können Leistungen und Beispielpreise auf deiner Website aussehen.
            </p>

            <div className="mt-14 divide-y divide-[#F1EBE3]/14 border-y border-[#F1EBE3]/14">
              {SERVICES.map((svc) => (
                <div
                  key={svc.num}
                  className="group grid items-center gap-5 py-6 transition hover:bg-[#14100D] sm:px-4 lg:grid-cols-12"
                >
                  <span className="font-[family-name:var(--font-fragment-mono)] text-[12px] text-[#FF5A1F] lg:col-span-1">
                    {svc.num}
                  </span>

                  <div className="lg:col-span-5">
                    <h3 className="text-[28px] leading-[1.05] font-medium tracking-[-0.03em] text-[#F1EBE3] sm:text-[42px] lg:text-[50px]">
                      {svc.name}
                    </h3>
                    <p className="mt-2 max-w-md text-[14px] leading-relaxed text-[#A49B92]">
                      {svc.desc}
                    </p>
                  </div>

                  <div className="hidden overflow-hidden lg:col-span-2 lg:block">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={svc.src}
                      alt={svc.name}
                      className="h-24 w-full object-cover opacity-85 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-4 lg:col-span-4 lg:justify-end">
                    <span className="font-[family-name:var(--font-fragment-mono)] text-[12px] uppercase tracking-wider text-[#A49B92]">
                      {svc.duration}
                    </span>
                    <span className="text-[26px] font-medium tracking-[-0.02em] text-[#F1EBE3] sm:text-[30px]">
                      {svc.price}
                    </span>
                    <button
                      type="button"
                      onClick={() => openBooking(`${svc.name} (${svc.price})`)}
                      className="border border-[#F1EBE3]/20 px-3.5 py-2 font-[family-name:var(--font-fragment-mono)] text-[11px] uppercase tracking-wider text-[#F1EBE3] transition hover:border-[#FF5A1F] hover:bg-[#FF5A1F] hover:text-[#0B0807]"
                    >
                      Termin ↗
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* #2 · DER ÜBERGANG — Split with Close-up Image + 4 Interactive Guards */}
        <section
          id="aufsaetze"
          className="scroll-mt-20 border-t border-[#F1EBE3]/12 bg-[#0B0807] py-20 lg:py-28"
        >
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
            <p className="font-[family-name:var(--font-fragment-mono)] text-[12px] uppercase tracking-[0.14em] text-[#FF5A1F]">
              #2 · Der Übergang
            </p>
            <div className="mt-4">
              <h2 className="text-[40px] leading-[0.95] font-medium tracking-[-0.04em] text-[#F1EBE3] sm:text-[64px] lg:text-[80px]">
                Vier Aufsätze.
              </h2>
              <p className="text-[40px] leading-[0.95] font-medium tracking-[-0.04em] text-[#A49B92] sm:text-[64px] lg:text-[80px]">
                Ein sauberer Übergang.
              </p>
            </div>
            <p className="mt-5 max-w-lg text-[15px] text-[#A49B92]">
              Vom Oberkopf bis zum Nacken: Das bewirkt jeder Aufsatz.
            </p>

            <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-12">
              <div className="overflow-hidden border border-[#F1EBE3]/14 bg-[#14100D] lg:col-span-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/mirror/framerusercontent.com/images/3JYN5njQMSS68r9etSpzRLs6Y4g.jpg?width=1122&height=1402"
                  alt="Skin Fade Nahaufnahme"
                  className="h-full max-h-[650px] w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-between gap-4 lg:col-span-7">
                {GUARDS.map((g, idx) => {
                  const active = activeGuard === idx;
                  return (
                    <button
                      key={g.code}
                      type="button"
                      onClick={() => setActiveGuard(idx)}
                      className={`w-full border p-6 text-left transition ${
                        active
                          ? "border-[#FF5A1F] bg-[#14100D]"
                          : "border-[#F1EBE3]/14 bg-[#0B0807] hover:border-[#F1EBE3]/30"
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="text-[42px] leading-none font-medium tracking-[-0.04em] text-[#F1EBE3] sm:text-[54px]">
                          {g.code}
                        </span>
                        <span className="font-[family-name:var(--font-fragment-mono)] text-[13px] text-[#FF5A1F]">
                          {g.mm}
                        </span>
                      </div>
                      <div className="mt-4 h-1.5 w-full bg-[#F1EBE3]/10">
                        <div className="h-full bg-[#FF5A1F]" style={{ width: g.fill }} />
                      </div>
                      <p className="mt-4 text-[15px] leading-relaxed text-[#A49B92]">{g.desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* #3 · DAS TEAM — Cream Contrast Inversion (#F1EBE3 bg, #0B0807 text) */}
        <section
          id="team"
          className="scroll-mt-20 bg-[#F1EBE3] py-20 text-[#0B0807] lg:py-28"
        >
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
            <p className="font-[family-name:var(--font-fragment-mono)] text-[12px] uppercase tracking-[0.14em] text-[#FF5A1F]">
              #3 · Das Team
            </p>
            <div className="mt-4">
              <h2 className="text-[40px] leading-[0.95] font-medium tracking-[-0.04em] text-[#0B0807] sm:text-[64px] lg:text-[80px]">
                Vier Barbiere.
              </h2>
              <p className="text-[40px] leading-[0.95] font-medium tracking-[-0.04em] text-[#5F5750] sm:text-[64px] lg:text-[80px]">
                Finde deinen Stil.
              </p>
            </div>
            <p className="mt-5 max-w-lg text-[15px] text-[#5F5750]">
              Wähle ein Teammitglied, um seine Schwerpunkte zu entdecken.
            </p>

            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {BARBERS.map((barber) => {
                const isSelected = selectedBarber === barber.name;
                return (
                  <article
                    key={barber.num}
                    onClick={() =>
                      setSelectedBarber(isSelected ? null : barber.name)
                    }
                    className={`group cursor-pointer overflow-hidden bg-[#14100D] text-[#F1EBE3] transition ${
                      isSelected ? "ring-2 ring-[#FF5A1F]" : ""
                    }`}
                  >
                    <div className="aspect-[4/5] overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={barber.src}
                        alt={barber.name}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="border-t border-[#F1EBE3]/12 p-5">
                      <p className="font-[family-name:var(--font-fragment-mono)] text-[11px] uppercase tracking-[0.1em] text-[#FF5A1F]">
                        {barber.num} · {barber.specialty}
                      </p>
                      <h3 className="mt-1.5 text-[28px] font-medium tracking-[-0.03em] text-[#F1EBE3]">
                        {barber.name}
                      </h3>
                      <p className="mt-2 text-[13px] leading-relaxed text-[#A49B92]">
                        {barber.bio}
                      </p>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openBooking(undefined, barber.name);
                        }}
                        className="mt-4 inline-flex items-center gap-1 font-[family-name:var(--font-fragment-mono)] text-[11px] uppercase tracking-wider text-[#FF5A1F] hover:underline"
                      >
                        Termin bei {barber.name} <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* #4 · FRISCH GESCHNITTEN — 9 Looks */}
        <section id="galerie" className="scroll-mt-20 bg-[#0B0807] py-20 lg:py-28">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
            <p className="font-[family-name:var(--font-fragment-mono)] text-[12px] uppercase tracking-[0.14em] text-[#FF5A1F]">
              #4 · Frisch geschnitten
            </p>
            <div className="mt-4">
              <h2 className="text-[40px] leading-[0.95] font-medium tracking-[-0.04em] text-[#F1EBE3] sm:text-[64px] lg:text-[80px]">
                Neun Looks
              </h2>
              <p className="text-[40px] leading-[0.95] font-medium tracking-[-0.04em] text-[#A49B92] sm:text-[64px] lg:text-[80px]">
                für deinen nächsten Schnitt.
              </p>
            </div>
            <p className="mt-5 max-w-lg text-[15px] text-[#A49B92]">
              Zu jedem Look siehst du den Schnitt und die verwendeten Aufsätze.
            </p>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {NINE_LOOKS.map((look) => (
                <figure
                  key={look.title}
                  className="group overflow-hidden border border-[#F1EBE3]/12 bg-[#14100D]"
                >
                  <div className="aspect-[4/5] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={look.src}
                      alt={look.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="flex items-center justify-between gap-3 border-t border-[#F1EBE3]/12 p-4">
                    <div>
                      <h4 className="text-[18px] font-medium text-[#F1EBE3]">{look.title}</h4>
                      <p className="font-[family-name:var(--font-fragment-mono)] text-[11px] text-[#A49B92]">
                        {look.barber}
                      </p>
                    </div>
                    <span className="border border-[#FF5A1F]/40 bg-[#FF5A1F]/12 px-2.5 py-1 font-[family-name:var(--font-fragment-mono)] text-[11px] text-[#FF5A1F]">
                      {look.guard}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* #5 · BEISPIELBEWERTUNGEN — 8 Reviews */}
        <section className="border-t border-[#F1EBE3]/12 bg-[#0B0807] py-20 lg:py-28">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="font-[family-name:var(--font-fragment-mono)] text-[12px] uppercase tracking-[0.14em] text-[#FF5A1F]">
                  #5 · Beispielbewertungen
                </p>
                <h2 className="mt-4 text-[40px] leading-[0.95] font-medium tracking-[-0.04em] text-[#F1EBE3] sm:text-[64px] lg:text-[80px]">
                  So könnten Stimmen klingen.
                </h2>
                <p className="text-[40px] leading-[0.95] font-medium tracking-[-0.04em] text-[#A49B92] sm:text-[64px] lg:text-[80px]">
                  Beispiele für Kundenfeedback.
                </p>
              </div>
              <div className="border border-[#F1EBE3]/14 bg-[#14100D] px-6 py-4">
                <div className="flex items-baseline gap-3">
                  <span className="text-[40px] font-medium leading-none text-[#F1EBE3]">4,9</span>
                  <span className="text-[16px] text-[#FF5A1F]">★★★★★</span>
                </div>
                <p className="mt-1 font-[family-name:var(--font-fragment-mono)] text-[11px] uppercase tracking-wider text-[#A49B92]">
                  Nur Beispielinhalt
                </p>
              </div>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {REVIEWS.map((r) => (
                <figure
                  key={r.author}
                  className="flex flex-col justify-between border border-[#F1EBE3]/12 border-l-2 border-l-[#FF5A1F] bg-[#14100D] p-6"
                >
                  <blockquote className="text-[15px] leading-relaxed text-[#F1EBE3]/90">
                    &ldquo;{r.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-6 border-t border-[#F1EBE3]/10 pt-4">
                    <h4 className="text-[16px] font-medium text-[#F1EBE3]">{r.author}</h4>
                    <div className="mt-1 flex items-center justify-between font-[family-name:var(--font-fragment-mono)] text-[11px] text-[#A49B92]">
                      <span>{r.service}</span>
                      <span className="text-[#FF5A1F]">{r.barber}</span>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* #6 · DEIN BESUCH */}
        <section
          id="besuch"
          className="scroll-mt-20 border-t border-[#F1EBE3]/12 bg-[#14100D] py-20 lg:py-28"
        >
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
            <p className="font-[family-name:var(--font-fragment-mono)] text-[12px] uppercase tracking-[0.14em] text-[#FF5A1F]">
              #6 · Dein Besuch
            </p>
            <div className="mt-4">
              <h2 className="text-[40px] leading-[0.95] font-medium tracking-[-0.04em] text-[#F1EBE3] sm:text-[64px] lg:text-[80px]">
                Dein Barbershop,
              </h2>
              <p className="text-[40px] leading-[0.95] font-medium tracking-[-0.04em] text-[#A49B92] sm:text-[64px] lg:text-[80px]">
                deine Adresse.
              </p>
            </div>
            <p className="mt-5 max-w-lg text-[15px] text-[#A49B92]">
              Hier stehen später eure Adresse, Öffnungszeiten und Hinweise zur Buchung.
            </p>

            <div className="mt-12 grid gap-8 lg:grid-cols-12">
              <div className="overflow-hidden border border-[#F1EBE3]/14 lg:col-span-7">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/mirror/framerusercontent.com/images/OhTi7Z0ZwaUoMVyFg3SDlrn88fk.jpg?width=3200&height=2400"
                  alt="Barbershop Innenansicht"
                  className="h-full max-h-[460px] w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-between border border-[#F1EBE3]/14 bg-[#0B0807] p-7 lg:col-span-5">
                <div>
                  <BerlinOpenStatus />
                  <dl className="mt-6 divide-y divide-[#F1EBE3]/10 border-y border-[#F1EBE3]/10 font-[family-name:var(--font-fragment-mono)] text-[12px]">
                    {HOURS.map((h) => (
                      <div key={h.day} className="flex justify-between py-2.5">
                        <dt className="text-[#A49B92]">{h.day}</dt>
                        <dd className="text-[#F1EBE3]">{h.time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => openBooking()}
                    className="w-full bg-[#FF5A1F] px-7 py-4 font-[family-name:var(--font-fragment-mono)] text-[12px] font-medium uppercase tracking-[0.08em] text-[#0B0807] transition hover:bg-[#ff723f]"
                  >
                    Termin wählen →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* #7 · HÄUFIGE FRAGEN */}
        <section id="faq" className="scroll-mt-20 border-t border-[#F1EBE3]/12 bg-[#0B0807] py-20 lg:py-28">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
            <p className="font-[family-name:var(--font-fragment-mono)] text-[12px] uppercase tracking-[0.14em] text-[#FF5A1F]">
              #7 · Häufige Fragen
            </p>
            <div className="mt-4">
              <h2 className="text-[40px] leading-[0.95] font-medium tracking-[-0.04em] text-[#F1EBE3] sm:text-[64px] lg:text-[80px]">
                Was Kunden wissen wollen.
              </h2>
              <p className="text-[40px] leading-[0.95] font-medium tracking-[-0.04em] text-[#A49B92] sm:text-[64px] lg:text-[80px]">
                Kurz beantwortet.
              </p>
            </div>

            <div className="mt-12 divide-y divide-[#F1EBE3]/14 border-y border-[#F1EBE3]/14">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 text-left"
                    >
                      <h3 className="text-[20px] font-medium text-[#F1EBE3] sm:text-[24px]">
                        {item.q}
                      </h3>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#FF5A1F] transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.p
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden pt-3 max-w-2xl text-[15px] leading-relaxed text-[#A49B92]"
                        >
                          {item.a}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-[#F1EBE3]/14 bg-[#14100D] pt-16 pb-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-8 border-b border-[#F1EBE3]/12 pb-12 sm:flex-row sm:items-end">
            <div>
              <p className="text-[42px] font-medium tracking-[-0.04em] text-[#F1EBE3] sm:text-[64px]">
                Strop<sup className="ml-0.5 text-[20px] text-[#FF5A1F]">®</sup>
              </p>
              <p className="mt-2 font-[family-name:var(--font-fragment-mono)] text-[12px] text-[#A49B92]">
                Beispielzeiten · 10:00–23:00 · Beispielstandort · keine echte Filiale
              </p>
            </div>
            <a
              href="#top"
              className="inline-flex w-fit items-center gap-2 border border-[#F1EBE3]/20 px-5 py-3 font-[family-name:var(--font-fragment-mono)] text-[11px] uppercase tracking-wider text-[#F1EBE3] transition hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
            >
              <span>Zurück nach oben</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-4 font-[family-name:var(--font-fragment-mono)] text-[11px] text-[#A49B92] sm:flex-row sm:items-center">
            <p>© 2026 Strop · Designvorschau von MySalonify</p>
            <div className="flex flex-wrap gap-6 uppercase">
              <a href="#leistungen" className="hover:text-[#F1EBE3]">
                Leistungen
              </a>
              <a href="#team" className="hover:text-[#F1EBE3]">
                Team
              </a>
              <a href="#galerie" className="hover:text-[#F1EBE3]">
                Galerie
              </a>
              <a href="#faq" className="hover:text-[#F1EBE3]">
                FAQ
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* INTERACTIVE BOOKING PREVIEW MODAL */}
      <AnimatePresence>
        {bookingModal.open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setBookingModal((prev) => ({ ...prev, open: false }))}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md border border-[#F1EBE3]/20 bg-[#14100D] p-7 text-[#F1EBE3]"
            >
              <div className="flex items-center justify-between border-b border-[#F1EBE3]/12 pb-4">
                <p className="font-[family-name:var(--font-fragment-mono)] text-[11px] uppercase tracking-[0.12em] text-[#FF5A1F]">
                  Strop · Terminvorschau
                </p>
                <button
                  type="button"
                  onClick={() => setBookingModal((prev) => ({ ...prev, open: false }))}
                  aria-label="Schließen"
                  className="text-[#A49B92] hover:text-[#F1EBE3]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {bookingDone ? (
                <div className="py-6">
                  <div className="flex items-center gap-2 text-[#FF5A1F]">
                    <Check className="h-5 w-5" />
                    <p className="font-medium text-[#F1EBE3]">Vorschau-Termin vorgemerkt</p>
                  </div>
                  <p className="mt-3 text-[14px] leading-relaxed text-[#A49B92]">
                    Dies ist eine Designvorschau von MySalonify – es wurde kein echter Termin
                    gebucht. Im Live-Salon wird hier dein Buchungssystem angebunden.
                  </p>
                  <button
                    type="button"
                    onClick={() => setBookingModal((prev) => ({ ...prev, open: false }))}
                    className="mt-6 w-full bg-[#FF5A1F] py-3 font-[family-name:var(--font-fragment-mono)] text-[12px] uppercase tracking-wider text-[#0B0807]"
                  >
                    Schließen
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setBookingDone(true);
                  }}
                  className="mt-5 space-y-4"
                >
                  <div>
                    <label className="block font-[family-name:var(--font-fragment-mono)] text-[11px] uppercase text-[#A49B92]">
                      Leistung
                    </label>
                    <select
                      value={bookingModal.service}
                      onChange={(e) =>
                        setBookingModal((prev) => ({ ...prev, service: e.target.value }))
                      }
                      className="mt-1.5 w-full border border-[#F1EBE3]/20 bg-[#0B0807] px-3 py-2.5 text-[14px] text-[#F1EBE3]"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.num}>{`${s.name} (${s.price})`}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block font-[family-name:var(--font-fragment-mono)] text-[11px] uppercase text-[#A49B92]">
                      Barbier
                    </label>
                    <select
                      value={bookingModal.barber}
                      onChange={(e) =>
                        setBookingModal((prev) => ({ ...prev, barber: e.target.value }))
                      }
                      className="mt-1.5 w-full border border-[#F1EBE3]/20 bg-[#0B0807] px-3 py-2.5 text-[14px] text-[#F1EBE3]"
                    >
                      {BARBERS.map((b) => (
                        <option key={b.num}>{b.name}</option>
                      ))}
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-[#FF5A1F] py-3.5 font-[family-name:var(--font-fragment-mono)] text-[12px] font-medium uppercase tracking-wider text-[#0B0807] transition hover:bg-[#ff723f]"
                  >
                    Termin anfragen (Vorschau) →
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
