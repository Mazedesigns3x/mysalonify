"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Menu, X } from "lucide-react";
import { EigenbauDemoBar } from "./EigenbauDemoBar";

const SERVICES = [
  {
    name: "Klassischer Schnitt",
    desc: "Ein präziser Schnitt, passend zu deinem Stil und deiner Gesichtsform.",
    price: "35 €",
  },
  {
    name: "Skin Fade",
    desc: "Fließender Übergang bis auf die Haut, mit klaren Konturen.",
    price: "40 €",
  },
  {
    name: "Bartpflege & Kontur",
    desc: "Der Bart wird gekürzt, in Form gebracht und sauber konturiert.",
    price: "25 €",
  },
  {
    name: "Rasur mit heißem Tuch",
    desc: "Klassische Rasur mit Rasiermesser und heißem Tuch.",
    price: "30 €",
  },
  {
    name: "Haarschnitt & Bart",
    desc: "Haarschnitt und Bartpflege in einem Termin.",
    price: "55 €",
  },
  {
    name: "Kinderhaarschnitt",
    desc: "Haarschnitte für Kinder unter zwölf Jahren.",
    price: "25 €",
  },
  {
    name: "Haarschnitt ab 65",
    desc: "Ein Haarschnitt für Herren ab 65 Jahren.",
    price: "25 €",
  },
  {
    name: "Komplettpflege",
    desc: "Haarschnitt, Bartpflege, Rasur mit heißem Tuch, Haarwäsche und Styling.",
    price: "75 €",
  },
];

const GALLERY = [
  {
    src: "/mirror/framerusercontent.com/images/TYqZ8x5tIASfU3qRXhmwCFbzjYU.jpg?width=3648&height=4560",
    alt: "Barbier beim Haareschneiden",
  },
  {
    src: "/mirror/framerusercontent.com/images/caZWAVPXD8Q4H5wB6rupPOYnm0.jpg?width=5304&height=6630",
    alt: "Schwarz-silberner Barbierstuhl",
  },
  {
    src: "/mirror/framerusercontent.com/images/JJToa6MSvZnYv8pjAl6OQ2NTjfE.jpg?width=2726&height=4096",
    alt: "Präzise Schnittarbeit",
  },
  {
    src: "/mirror/framerusercontent.com/images/CnULkIwDyD6TOhH5vOyMffKcU.jpg?width=2617&height=4096",
    alt: "Barbershop Detail",
  },
  {
    src: "/mirror/framerusercontent.com/images/FcP1z0QjmtC53kIgCty1OJy0gU.png?width=2448&height=2820",
    alt: "Klassisches Handwerk",
  },
  {
    src: "/mirror/framerusercontent.com/images/ZDPSPRvdSGfcknqHpm2GooCk.jpg?width=4000&height=6000",
    alt: "Terminbuchung mobil",
  },
];

const REVIEWS = [
  {
    date: "18.04.2026",
    quote: "Der Übergang ist sauber geschnitten.",
    author: "Marcus T.",
  },
  {
    date: "27.05.2026",
    quote: "Der neue Schnitt fühlt sich gut an.",
    author: "Daniel R.",
  },
  {
    date: "09.06.2026",
    quote: "Die Konturen sind genau wie gewünscht.",
    author: "Elias V.",
  },
];

const TEAM = [
  {
    name: "Oliver Hayes",
    role: "Gründer & Barbiermeister",
    src: "/mirror/framerusercontent.com/images/vB0myCHB8cAqFLLqAuJHjA0qfUA.png?width=1254&height=1254",
    avatar: "/mirror/framerusercontent.com/images/dbh9AKiytNdmxlpq9qoAwpNIqkU.png?width=1086&height=752",
  },
  {
    name: "Marcus Steele",
    role: "Erfahrener Barbier",
    src: "/mirror/framerusercontent.com/images/3ty78jQZ3ZY1oaL0ggGEqrtRrU.png?width=1254&height=1254",
    avatar: "/mirror/framerusercontent.com/images/3ty78jQZ3ZY1oaL0ggGEqrtRrU.png?width=1254&height=1254",
  },
  {
    name: "Sophia Bennett",
    role: "Barbierin & Stylistin",
    src: "/mirror/framerusercontent.com/images/za3aMJNz15qI1iSgfTV4gkA63Dk.png?width=1254&height=1254",
    avatar: "/mirror/framerusercontent.com/images/za3aMJNz15qI1iSgfTV4gkA63Dk.png?width=1254&height=1254",
  },
  {
    name: "Isabella Hayes",
    role: "Barbierin für Schnitt & Pflege",
    src: "/mirror/framerusercontent.com/images/KBmbYDB8CH9x1kUJd0DxZ4ycYo.png?width=1880&height=2768",
    avatar: "/mirror/framerusercontent.com/images/KBmbYDB8CH9x1kUJd0DxZ4ycYo.png?width=1880&height=2768",
  },
  {
    name: "Ethan Brooks",
    role: "Barbier",
    src: "/mirror/framerusercontent.com/images/AAmPUqVEkHn2tzJtDCTS4ZilCE.png?width=1254&height=1254",
    avatar: "/mirror/framerusercontent.com/images/AAmPUqVEkHn2tzJtDCTS4ZilCE.png?width=1254&height=1254",
  },
  {
    name: "Victoria Blake",
    role: "Barbierin für Schnitt & Pflege",
    src: "/mirror/framerusercontent.com/images/q1kfNZPCa1ufJAU5l90jFsiGgc.png?width=1254&height=1254",
    avatar: "/mirror/framerusercontent.com/images/q1kfNZPCa1ufJAU5l90jFsiGgc.png?width=1254&height=1254",
  },
];

const HIGHLIGHTS = [
  { num: "01", label: "Haarschnitt" },
  { num: "02", label: "Bartpflege" },
  { num: "03", label: "Rasur" },
];

const TIME_SLOTS = ["10:00 Uhr", "11:30 Uhr", "14:00 Uhr", "16:30 Uhr", "18:00 Uhr"];

export function AceBarbersEigenbau() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const [bookingStep, setBookingStep] = useState<1 | 2 | 3>(1);
  const [selectedBarber, setSelectedBarber] = useState(TEAM[0].name);
  const [selectedService, setSelectedService] = useState(SERVICES[0].name);
  const [selectedTime, setSelectedTime] = useState(TIME_SLOTS[2]);

  const currentBarberObj = TEAM.find((t) => t.name === selectedBarber) ?? TEAM[0];

  return (
    <div className="min-h-screen bg-[#060607] text-white font-[family-name:var(--font-inter)] selection:bg-white selection:text-[#060607]">
      <EigenbauDemoBar slug="ace-barbers" designName="Ace Barbers" statusLabel="1:1 Eigenbau" />

      {/* MONOCHROME LUXURY NAVBAR */}
      <header className="sticky top-0 z-40 border-b border-white/14 bg-[#060607]/92 backdrop-blur-md">
        <div className="mx-auto flex h-[78px] max-w-[1360px] items-center justify-between px-5 sm:px-8">
          <a
            href="#top"
            className="font-[family-name:var(--font-playfair)] text-[24px] tracking-[0.04em] text-white"
          >
            Ace Barbers
          </a>

          <nav className="hidden items-center gap-9 text-[12px] tracking-[0.16em] uppercase text-[#B9BBC1] md:flex">
            <a href="#termin" className="transition hover:text-white">
              Termin wählen
            </a>
            <a href="#leistungen" className="transition hover:text-white">
              Leistungen
            </a>
            <a href="#galerie" className="transition hover:text-white">
              Galerie
            </a>
            <a href="#team" className="transition hover:text-white">
              Team
            </a>
            <a href="#kontakt" className="transition hover:text-white">
              Kontakt
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#termin"
              className="hidden border border-white px-6 py-2.5 text-[11px] font-medium tracking-[0.16em] uppercase text-white transition hover:bg-white hover:text-[#060607] sm:inline-flex"
            >
              Termin wählen
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Menü öffnen"
              className="inline-flex h-10 w-10 items-center justify-center border border-white/25 text-white md:hidden"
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
              className="overflow-hidden border-t border-white/14 bg-[#060607] md:hidden"
            >
              <div className="flex flex-col gap-3 px-5 py-5 text-[12px] tracking-[0.16em] uppercase text-[#B9BBC1]">
                {[
                  { label: "Termin wählen", href: "#termin" },
                  { label: "Leistungen", href: "#leistungen" },
                  { label: "Galerie", href: "#galerie" },
                  { label: "Team", href: "#team" },
                  { label: "Kontakt", href: "#kontakt" },
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-1 hover:text-white"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main id="top">
        {/* FULL-BLEED HIGH-CONTRAST HERO */}
        <section className="relative flex min-h-[720px] items-center justify-center overflow-hidden bg-[#060607] lg:min-h-[820px]">
          <div className="absolute inset-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/mirror/framerusercontent.com/images/hae2t7K3Z51MFlc6V84cJ14G2g.png?width=3840&height=2048"
              alt="Ace Barbers Studio"
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#060607]/65 via-[#060607]/50 to-[#060607]" />
          </div>

          <div className="relative z-10 mx-auto max-w-5xl px-5 text-center sm:px-8">
            <h1 className="font-[family-name:var(--font-playfair)] text-[46px] leading-[1.05] font-normal tracking-[-0.01em] text-white sm:text-[72px] lg:text-[92px]">
              Wenn Stil auf Handwerk trifft
            </h1>
            <div className="mt-10 flex justify-center">
              <a
                href="#termin"
                className="bg-white px-9 py-4 text-[12px] font-semibold tracking-[0.18em] uppercase text-[#060607] transition hover:bg-[#B9BBC1]"
              >
                Termin wählen
              </a>
            </div>
          </div>
        </section>

        {/* LEISTUNGEN — 8 Services */}
        <section id="leistungen" className="scroll-mt-20 bg-[#060607] py-20 lg:py-28">
          <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
            <h2 className="font-[family-name:var(--font-playfair)] text-[44px] leading-[1.05] font-normal tracking-[0.04em] text-white sm:text-[72px]">
              Leistungen
            </h2>

            <div className="mt-12 divide-y divide-white/15 border-y border-white/15">
              {SERVICES.map((svc) => (
                <div
                  key={svc.name}
                  className="flex flex-col justify-between gap-4 py-8 sm:flex-row sm:items-end"
                >
                  <div className="max-w-xl">
                    <h3 className="font-[family-name:var(--font-playfair)] text-[26px] font-normal text-white sm:text-[32px]">
                      {svc.name}
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-[#B9BBC1]">{svc.desc}</p>
                  </div>
                  <div className="flex shrink-0 items-baseline gap-2.5 sm:text-right">
                    <span className="font-[family-name:var(--font-playfair)] text-[20px] text-[#9A9A9A] sm:text-[24px]">
                      Ab
                    </span>
                    <span className="font-[family-name:var(--font-playfair)] text-[36px] leading-none font-normal text-white sm:text-[48px]">
                      {svc.price}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* GALERIE — 6-Image Sharp Grid */}
        <section id="galerie" className="scroll-mt-20 bg-[#060607] py-20 lg:py-28">
          <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
            <h2 className="font-[family-name:var(--font-playfair)] text-[44px] leading-[1.05] font-normal tracking-[0.04em] text-white sm:text-[72px]">
              Galerie
            </h2>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {GALLERY.map((img) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => setLightboxSrc(img.src)}
                  className="group relative aspect-[4/5] overflow-hidden bg-[#141416] text-left"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* BEISPIELSTIMMEN */}
        <section className="border-y border-white/14 bg-[#0E0E0F] py-20 lg:py-28">
          <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <h2 className="font-[family-name:var(--font-playfair)] text-[44px] leading-[1.05] font-normal tracking-[0.03em] text-white sm:text-[72px]">
                Beispielstimmen
              </h2>
              <p className="text-[12px] tracking-[0.18em] uppercase text-[#9A9A9A]">
                Fiktive Bewertungen
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {REVIEWS.map((r) => (
                <figure
                  key={r.author}
                  className="flex flex-col justify-between border border-white/14 bg-[#060607] p-8"
                >
                  <div>
                    <p className="text-[12px] tracking-[0.16em] uppercase text-[#9A9A9A]">
                      {r.date}
                    </p>
                    <blockquote className="mt-5 font-[family-name:var(--font-playfair)] text-[26px] leading-[1.28] font-normal text-white">
                      &ldquo;{r.quote}&rdquo;
                    </blockquote>
                  </div>
                  <figcaption className="mt-8 border-t border-white/12 pt-4 text-[12px] tracking-[0.14em] uppercase text-[#B9BBC1]">
                    {r.author}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* DAS TEAM — 6 Portraits */}
        <section id="team" className="scroll-mt-20 bg-[#060607] py-20 lg:py-28">
          <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
            <h2 className="font-[family-name:var(--font-playfair)] text-[44px] leading-[1.05] font-normal tracking-[0.04em] text-white sm:text-[72px]">
              Das Team
            </h2>

            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {TEAM.map((member) => (
                <article key={member.name} className="group">
                  <div className="aspect-[3/4] overflow-hidden bg-[#141416]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={member.src}
                      alt={member.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-4 border-t border-white/15 pt-4">
                    <h3 className="font-[family-name:var(--font-playfair)] text-[28px] font-normal text-white">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-[12px] tracking-[0.14em] uppercase text-[#B9BBC1]">
                      {member.role}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* AUF EINEN BLICK — 01 / 02 / 03 */}
        <section className="border-y border-white/14 bg-[#0E0E0F] py-20 lg:py-28">
          <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
            <h2 className="font-[family-name:var(--font-playfair)] text-[44px] leading-[1.05] font-normal tracking-[0.03em] text-white sm:text-[72px]">
              Auf einen Blick
            </h2>

            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {HIGHLIGHTS.map((item) => (
                <div key={item.num} className="border-t border-white/20 pt-6">
                  <p className="font-[family-name:var(--font-playfair)] text-[72px] leading-none font-normal text-white">
                    {item.num}
                  </p>
                  <p className="mt-4 text-[14px] tracking-[0.18em] uppercase text-[#B9BBC1]">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DEIN NÄCHSTER SCHNITT — Interactive 3-Step Booking Widget */}
        <section id="termin" className="scroll-mt-20 bg-[#060607] py-20 lg:py-28">
          <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-[family-name:var(--font-playfair)] text-[44px] leading-[1.02] font-normal text-white sm:text-[72px]">
                Dein nächster Schnitt
              </h2>
              <p className="mt-4 text-[15px] text-[#B9BBC1]">
                Probiere aus, wie die Terminwahl aussehen könnte. Es wird nichts gebucht.
              </p>
            </div>

            <div
              role="region"
              aria-label="Teammitglied wählen"
              className="mx-auto mt-12 max-w-xl border border-white/16 bg-[#0E0E0F] p-7 sm:p-10"
            >
              <div className="flex items-center justify-between border-b border-white/12 pb-4 text-[11px] tracking-[0.16em] uppercase text-[#9A9A9A]">
                <span>Schritt {bookingStep} von 3</span>
                <span>
                  {bookingStep === 1
                    ? "Teammitglied"
                    : bookingStep === 2
                    ? "Leistung & Zeit"
                    : "Bestätigung (Vorschau)"}
                </span>
              </div>

              {bookingStep === 1 && (
                <div className="mt-6">
                  <p className="font-[family-name:var(--font-playfair)] text-[24px] text-white">
                    Wähle dein Teammitglied
                  </p>
                  <div className="mt-5 flex items-center gap-4 border border-white/14 bg-[#060607] p-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={currentBarberObj.avatar}
                      alt={currentBarberObj.name}
                      className="h-14 w-14 object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <label htmlFor="ace-barber-select" className="sr-only">
                        Teammitglied
                      </label>
                      <select
                        id="ace-barber-select"
                        value={selectedBarber}
                        onChange={(e) => setSelectedBarber(e.target.value)}
                        className="w-full bg-transparent text-[16px] font-medium text-white outline-none"
                      >
                        {TEAM.map((t) => (
                          <option key={t.name} value={t.name} className="bg-[#060607] text-white">
                            {t.name}
                          </option>
                        ))}
                      </select>
                      <p className="text-[12px] text-[#9A9A9A]">{currentBarberObj.role}</p>
                    </div>
                  </div>
                </div>
              )}

              {bookingStep === 2 && (
                <div className="mt-6 space-y-5">
                  <div>
                    <label className="block text-[11px] tracking-[0.16em] uppercase text-[#9A9A9A]">
                      Leistung
                    </label>
                    <select
                      value={selectedService}
                      onChange={(e) => setSelectedService(e.target.value)}
                      className="mt-2 w-full border border-white/18 bg-[#060607] px-4 py-3 text-[14px] text-white outline-none"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.name} value={s.name} className="bg-[#060607]">
                          {s.name} (Ab {s.price})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <p className="text-[11px] tracking-[0.16em] uppercase text-[#9A9A9A]">
                      Beispielzeit
                    </p>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      {TIME_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedTime(slot)}
                          className={`border py-2.5 text-[12px] transition ${
                            selectedTime === slot
                              ? "border-white bg-white text-[#060607] font-semibold"
                              : "border-white/18 text-[#B9BBC1] hover:border-white/50"
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {bookingStep === 3 && (
                <div className="mt-6 border border-white/16 bg-[#060607] p-6">
                  <div className="flex items-center gap-2.5 text-white">
                    <Check className="h-5 w-5" />
                    <p className="font-[family-name:var(--font-playfair)] text-[22px]">
                      Vorschau abgeschlossen
                    </p>
                  </div>
                  <p className="mt-3 text-[14px] leading-relaxed text-[#B9BBC1]">
                    Auswahl: <strong className="text-white">{selectedService}</strong> bei{" "}
                    <strong className="text-white">{selectedBarber}</strong> ({selectedTime}). Es
                    wurde kein echter Termin gebucht.
                  </p>
                </div>
              )}

              <div className="mt-8 flex items-center justify-between gap-4">
                <button
                  type="button"
                  disabled={bookingStep === 1}
                  onClick={() => setBookingStep((s) => (s > 1 ? ((s - 1) as 1 | 2 | 3) : 1))}
                  className="border border-white/25 px-6 py-3 text-[12px] tracking-[0.14em] uppercase text-white transition hover:border-white disabled:opacity-35"
                >
                  Zurück
                </button>
                {bookingStep < 3 ? (
                  <button
                    type="button"
                    onClick={() => setBookingStep((s) => ((s + 1) as 1 | 2 | 3))}
                    className="bg-white px-7 py-3 text-[12px] font-semibold tracking-[0.14em] uppercase text-[#060607] transition hover:bg-[#B9BBC1]"
                  >
                    Weiter
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setBookingStep(1)}
                    className="bg-white px-7 py-3 text-[12px] font-semibold tracking-[0.14em] uppercase text-[#060607] transition hover:bg-[#B9BBC1]"
                  >
                    Neu starten
                  </button>
                )}
              </div>
            </div>

            {/* Wide Editorial Photo */}
            <div className="mt-16 overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/mirror/framerusercontent.com/images/xvZxZiCA9K8FJnao0z32fBRF4s.png?width=2832&height=1894"
                alt="Ace Barbers Atmosphäre"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer id="kontakt" className="scroll-mt-20 border-t border-white/14 bg-[#060607] pt-16 pb-24">
        <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <p className="font-[family-name:var(--font-playfair)] text-[32px] text-white">
                Ace Barbers
              </p>
              <p className="mt-3 text-[14px] leading-relaxed text-[#B9BBC1]">
                Bei Ace Barbers geht es um saubere Schnitte, gepflegte Bärte und deinen eigenen
                Stil. Klassische Techniken treffen auf moderne Schnitte: vom Haarschnitt über die
                Bartpflege bis zur Rasur mit heißem Tuch.
              </p>
            </div>

            <div className="space-y-2 text-[14px] text-[#B9BBC1]">
              <p className="text-[11px] tracking-[0.18em] uppercase text-white">Standort &amp; Kontakt</p>
              <p>Beispielstandort · keine echte Filiale</p>
              <p>Keine echte Telefonnummer</p>
            </div>

            <div className="space-y-1.5 text-[14px] text-[#B9BBC1]">
              <p className="text-[11px] tracking-[0.18em] uppercase text-white">Beispielzeiten</p>
              <p>Mo–Fr: 9:00–20:30 Uhr</p>
              <p>Sa: 10:00–18:30 Uhr</p>
              <p>So: geschlossen</p>
            </div>
          </div>

          <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/12 pt-6 text-[12px] text-[#9A9A9A] sm:flex-row">
            <p>© 2026 Ace Barbers · Designvorschau von MySalonify</p>
            <div className="flex flex-wrap gap-6 uppercase tracking-[0.12em]">
              <a href="#leistungen" className="hover:text-white">
                Leistungen
              </a>
              <a href="#galerie" className="hover:text-white">
                Galerie
              </a>
              <a href="#team" className="hover:text-white">
                Team
              </a>
              <a href="#termin" className="hover:text-white">
                Termin
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* LIGHTBOX */}
      <AnimatePresence>
        {lightboxSrc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxSrc(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          >
            <button
              type="button"
              onClick={() => setLightboxSrc(null)}
              aria-label="Schließen"
              className="absolute top-5 right-5 border border-white/25 p-2 text-white hover:bg-white hover:text-[#060607]"
            >
              <X className="h-5 w-5" />
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={lightboxSrc}
              alt="Galerie-Ansicht"
              className="max-h-[85vh] max-w-[92vw] object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
