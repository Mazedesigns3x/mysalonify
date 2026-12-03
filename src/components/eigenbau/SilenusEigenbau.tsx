"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown, Menu, X } from "lucide-react";
import { EigenbauDemoBar } from "./EigenbauDemoBar";

const SERVICES = [
  {
    name: "Klassischer Schnitt",
    price: "38 €",
    duration: "40 Min.",
    desc: "Präziser Haarschnitt mit Schere und Maschine, abgestimmt auf deine Gesichtsform.",
    src: "/mirror/framerusercontent.com/images/silenus_4AWOl6uWDc2mdS1ElHtONZjq4.jpg?width=4141&height=5176",
    alt: "Scherenschnitt im Barbershop",
  },
  {
    name: "Skin Fade",
    price: "42 €",
    duration: "45 Min.",
    desc: "Nahtloser Übergang bis auf die Haut mit sauber ausgearbeiteten Konturen.",
    src: "/mirror/framerusercontent.com/images/ghRwf9qkPWLJyTRkwlahslvGCD4.jpg?width=6016&height=4016",
    alt: "Barbier beim Skin Fade",
  },
  {
    name: "Bartpflege & Kontur",
    price: "28 €",
    duration: "30 Min.",
    desc: "Bart trimmen, harmonisch in Form bringen und Wangen- sowie Halslinie konturieren.",
    src: "/mirror/framerusercontent.com/images/hrqyp2KdeIxRsVmSCPA07UnQzUI.jpg?width=5472&height=3648",
    alt: "Bartpflege im Barbershop",
  },
  {
    name: "Rasur mit heißem Tuch",
    price: "36 €",
    duration: "35 Min.",
    desc: "Traditionelle Nassrasur mit heißer Kompresse, Rasiermesser und beruhigender Pflege.",
    src: "/mirror/framerusercontent.com/images/gQxI3XDiE5PbjunuubsFAmoWd8.jpg?width=3855&height=5782",
    alt: "Rasur mit heißem Tuch",
  },
  {
    name: "Kinderhaarschnitt",
    price: "25 €",
    duration: "30 Min.",
    desc: "Ruhiger, geduldiger Schnitt für Kinder unter zwölf Jahren.",
    src: "/mirror/framerusercontent.com/images/MbEMLW2CoAjWZdyu4I64M4MIak.jpg?width=4480&height=6720",
    alt: "Kinderhaarschnitt im Barbershop",
  },
  {
    name: "Haarschnitt & Bart",
    price: "60 €",
    duration: "65 Min.",
    desc: "Komplettpaket aus klassischem Schnitt oder Fade und vollständiger Bartpflege.",
    src: "/mirror/framerusercontent.com/images/B4LWnl6U8vcpHDdWeQ5pcU.jpg?width=4000&height=6000",
    alt: "Haarschnitt und Bartpflege",
  },
];

const TEAM = [
  {
    name: "Jonathan A.",
    role: "Inhaber & Barbier",
    src: "/mirror/framerusercontent.com/images/5zqX239zp8y8lsItmZ7Ey6Xsp4.png?width=1446&height=1920",
  },
  {
    name: "Andre S.",
    role: "Barbier",
    src: "/mirror/framerusercontent.com/images/DcIeyZdqKbC1oVLIiZpu7CZYbE.png?width=640&height=960",
  },
  {
    name: "Lucas L.",
    role: "Barbier",
    src: "/mirror/framerusercontent.com/images/GVSolBC2QUNzlIViXZEkI1ToPA.png?width=1200&height=1166",
  },
  {
    name: "Devon T.",
    role: "Barbier",
    src: "/mirror/framerusercontent.com/images/q7tIiRUSUirVXynFkYr8bHMgSw.jpg?width=673&height=1200",
  },
];

const REVIEWS = [
  {
    name: "James M.",
    quote:
      "Der Übergang ist sauber geschnitten. Mein Barbier hat sich auch für die Konturen Zeit genommen.",
    avatar:
      "/mirror/framerusercontent.com/images/BIY5osAhJGxk35JHUCh9nq0Wro.jpg?width=2304&height=3456",
  },
  {
    name: "Ryan S.",
    quote:
      "Die Rasur mit heißem Tuch war entspannend, und der Bart ist wieder in Form.",
    avatar:
      "/mirror/framerusercontent.com/images/gXtCqmqyeK0GXgChs5SAYht1yHc.jpg?width=3024&height=4032",
  },
  {
    name: "Jonathan L.",
    quote:
      "Mein Sohn konnte in Ruhe ankommen und ging mit einem neuen Haarschnitt und einem Lächeln nach Hause.",
    avatar:
      "/mirror/framerusercontent.com/images/mFouIfn9BnhU2c8KrFUwRctPg.jpg?width=4000&height=6000",
  },
];

const FAQS = [
  {
    q: "Welche Leistungen bietet ihr an?",
    a: "In diesem Beispiel findest du Haarschnitte, Bartpflege, Rasuren mit heißem Tuch und Kinderhaarschnitte.",
  },
  {
    q: "Kann ich ohne Termin vorbeikommen?",
    a: "Spontane Besuche sind möglich, solange ein Platz frei ist. Für feste Wunschzeiten empfehlen wir die Online-Terminwahl.",
  },
  {
    q: "Schneidet ihr auch Kindern und Senioren die Haare?",
    a: "Ja, wir nehmen uns für jeden Gast die nötige Ruhe – egal ob erster Kinderhaarschnitt oder klassischer Herrenschnitt.",
  },
  {
    q: "Was, wenn ich noch nicht weiß, welcher Schnitt zu mir passt?",
    a: "Vor jedem Schnitt sprechen wir kurz am Spiegel über Haarstruktur, Aufwand im Alltag und passende Übergänge.",
  },
  {
    q: "Wie kann ich bezahlen?",
    a: "Im fertigen Studio-Setup sind Karte, mobile Zahlung und Barzahlung ganz nach deinen Vorgaben möglich.",
  },
];

export function SilenusEigenbau() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedService, setExpandedService] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    barber: "",
    message: "",
  });

  return (
    <div className="min-h-screen bg-[#141414] text-[#DEDEDE] font-[family-name:var(--font-inter)] selection:bg-[#BB9D81] selection:text-[#141414]">
      <EigenbauDemoBar slug="silenus" designName="Silenus" statusLabel="1:1 Eigenbau" />

      {/* TOP NAV */}
      <header className="sticky top-0 z-40 border-b border-[#3B3B3B]/60 bg-[#0D0D0D]/95 backdrop-blur-md">
        <div className="mx-auto flex h-[82px] max-w-[1320px] items-center justify-between px-5 sm:px-8">
          <a
            href="#top"
            className="font-[family-name:var(--font-bayon)] text-[28px] tracking-[0.06em] uppercase text-[#BB9D81]"
          >
            Silenus
          </a>

          <nav className="hidden items-center gap-8 text-[13px] font-medium tracking-[0.12em] uppercase text-[#B0AEAE] md:flex">
            <a href="#ueber" className="transition hover:text-[#BB9D81]">
              Über uns
            </a>
            <a href="#leistungen" className="transition hover:text-[#BB9D81]">
              Leistungen
            </a>
            <a href="#team" className="transition hover:text-[#BB9D81]">
              Team
            </a>
            <a href="#stimmen" className="transition hover:text-[#BB9D81]">
              Stimmen
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#kontakt"
              className="hidden bg-[#BB9D81] px-6 py-2.5 font-[family-name:var(--font-bayon)] text-[16px] tracking-[0.06em] uppercase text-[#141414] transition hover:bg-[#cbb197] sm:inline-flex"
            >
              Termin wählen
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Menü öffnen"
              className="inline-flex h-10 w-10 items-center justify-center border border-[#3B3B3B] text-[#BB9D81] md:hidden"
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
              className="overflow-hidden border-t border-[#3B3B3B]/60 bg-[#0D0D0D] md:hidden"
            >
              <div className="flex flex-col gap-3 px-5 py-5 text-[13px] tracking-[0.12em] uppercase text-[#B0AEAE]">
                {[
                  { label: "Über uns", href: "#ueber" },
                  { label: "Leistungen", href: "#leistungen" },
                  { label: "Team", href: "#team" },
                  { label: "Stimmen", href: "#stimmen" },
                  { label: "FAQ", href: "#faq" },
                  { label: "Termin wählen", href: "#kontakt" },
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-1 hover:text-[#BB9D81]"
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
        {/* DRAMATIC FULL-BLEED HERO */}
        <section className="relative flex min-h-[760px] flex-col justify-end overflow-hidden bg-[#0D0D0D] lg:min-h-[840px]">
          <div className="absolute inset-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/mirror/framerusercontent.com/images/1DN01gMmLPJ1N9HE2lOGJEuI18.jpg?width=5888&height=3925"
              alt="Barbier beim Haareschneiden"
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0D0D0D]/40 via-[#0D0D0D]/30 to-[#141414]" />
          </div>

          <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 pb-14 sm:px-8 sm:pb-16">
            <p className="text-[12px] font-medium tracking-[0.22em] uppercase text-[#DEDEDE]/80">
              Silenus Designvorschau
            </p>
            <h1 className="mt-3 max-w-4xl font-[family-name:var(--font-bayon)] text-[52px] leading-[1.02] uppercase text-[#BB9D81] sm:text-[68px] lg:text-[72px]">
              Saubere Schnitte. Zeitloser Stil.
            </h1>
            <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-[#DEDEDE]/85">
              Haarschnitte, Bartpflege und klassische Rasuren – abgestimmt auf deinen Stil.
            </p>
          </div>
        </section>

        {/* ÜBER UNS — 3-Photo Editorial Composition + 2020 / London */}
        <section id="ueber" className="scroll-mt-20 bg-[#141414] py-20 lg:py-28">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h5 className="font-[family-name:var(--font-bayon)] text-[18px] tracking-[0.08em] uppercase text-[#BB9D81]">
                  Über uns
                </h5>
                <div className="mt-6 flex gap-10 border-t border-[#3B3B3B] pt-5">
                  <div>
                    <p className="text-[11px] tracking-[0.16em] uppercase text-[#B0AEAE]">
                      Beispieljahr
                    </p>
                    <p className="mt-1 font-[family-name:var(--font-bayon)] text-[26px] text-[#BB9D81]">
                      2020
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] tracking-[0.16em] uppercase text-[#B0AEAE]">
                      Beispielort
                    </p>
                    <p className="mt-1 font-[family-name:var(--font-bayon)] text-[26px] text-[#BB9D81]">
                      London
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-8">
                <p className="text-[22px] leading-[1.45] font-normal text-[#DEDEDE] sm:text-[28px]">
                  Bei Silenus geht es um saubere Schnitte und Zeit für die Details. Ob klassischer
                  Haarschnitt, fließender Übergang oder Rasur mit heißem Tuch: Hier findest du
                  einen Look, der zu dir passt.
                </p>
                <div className="mt-7">
                  <a
                    href="#kontakt"
                    className="inline-flex bg-[#BB9D81] px-7 py-3 font-[family-name:var(--font-bayon)] text-[16px] tracking-[0.06em] uppercase text-[#141414] transition hover:bg-[#cbb197]"
                  >
                    Termin wählen
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-14 grid items-end gap-5 md:grid-cols-12">
              <div className="overflow-hidden border border-[#3B3B3B] md:col-span-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/mirror/framerusercontent.com/images/silenus_kO7bJslT0xTr5Pxkcx1tXNclUg.jpg?width=3044&height=4048"
                  alt="Barbier beim Haareschneiden"
                  className="h-[380px] w-full object-cover sm:h-[480px]"
                />
              </div>
              <div className="overflow-hidden border border-[#3B3B3B] md:col-span-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/mirror/framerusercontent.com/images/M7X8WMUlcKJqOexLV5nnOY8.jpg?width=5760&height=3840"
                  alt="Schwarz-silbernes Messer neben Münzen"
                  className="h-[260px] w-full object-cover sm:h-[300px]"
                />
              </div>
              <div className="overflow-hidden border border-[#3B3B3B] md:col-span-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/mirror/framerusercontent.com/images/SVFokPDglY1nE1zVYLe7LJS0.jpg?width=4000&height=6000"
                  alt="Barbier bei der Konturarbeit"
                  className="h-[340px] w-full object-cover sm:h-[400px]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* LEISTUNGEN — 3x2 Image Cards (1:1 Silenus) */}
        <section
          id="leistungen"
          className="scroll-mt-20 border-y border-[#3B3B3B]/60 bg-[#0D0D0D] py-20 lg:py-28"
        >
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div>
                <h5 className="font-[family-name:var(--font-bayon)] text-[18px] tracking-[0.08em] uppercase text-[#BB9D81]">
                  Leistungen
                </h5>
                <h2 className="mt-2 font-[family-name:var(--font-bayon)] text-[48px] leading-[1.05] uppercase text-[#BB9D81] sm:text-[64px]">
                  Schnitt, Bart &amp; Rasur
                </h2>
              </div>
              <p className="max-w-md text-[15px] leading-relaxed text-[#B0AEAE]">
                Vom klassischen Schnitt bis zur Rasur mit heißem Tuch: Wähle die Pflege, die zu dir
                passt.
              </p>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((svc) => {
                const isOpen = expandedService === svc.name;
                return (
                  <article
                    key={svc.name}
                    onClick={() => setExpandedService(isOpen ? null : svc.name)}
                    className="group relative cursor-pointer overflow-hidden border border-[#3B3B3B] bg-[#141414]"
                  >
                    <div className="aspect-[4/5] overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={svc.src}
                        alt={svc.alt}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/92 via-[#0D0D0D]/25 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6">
                      <div className="flex items-baseline justify-between gap-3">
                        <h4 className="font-[family-name:var(--font-bayon)] text-[26px] uppercase text-[#BB9D81]">
                          {svc.name}
                        </h4>
                        <span className="font-[family-name:var(--font-bayon)] text-[22px] text-[#DEDEDE]">
                          {svc.price}
                        </span>
                      </div>
                      <p className="mt-1 text-[12px] uppercase tracking-wider text-[#B0AEAE]">
                        {svc.duration}
                      </p>
                      {isOpen && (
                        <p className="mt-3 border-t border-[#BB9D81]/30 pt-3 text-[13px] leading-relaxed text-[#DEDEDE]/90">
                          {svc.desc}
                        </p>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* TEAM — 4 Barbers */}
        <section id="team" className="scroll-mt-20 bg-[#141414] py-20 lg:py-28">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div>
                <h5 className="font-[family-name:var(--font-bayon)] text-[18px] tracking-[0.08em] uppercase text-[#BB9D81]">
                  Team
                </h5>
                <h2 className="mt-2 font-[family-name:var(--font-bayon)] text-[48px] leading-[1.05] uppercase text-[#BB9D81] sm:text-[64px]">
                  Unser Beispielteam
                </h2>
              </div>
              <p className="max-w-md text-[15px] text-[#B0AEAE]">
                So könntest du das Team und seine Schwerpunkte vorstellen.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {TEAM.map((m) => (
                <article
                  key={m.name}
                  className="group overflow-hidden border border-[#3B3B3B] bg-[#0D0D0D]"
                >
                  <div className="aspect-[3/4] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={m.src}
                      alt={m.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-[family-name:var(--font-bayon)] text-[28px] uppercase text-[#BB9D81]">
                      {m.name}
                    </h3>
                    <p className="mt-0.5 text-[12px] uppercase tracking-wider text-[#B0AEAE]">
                      {m.role}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* STIMMEN — Split Portrait + 3 Avatar Review Cards */}
        <section
          id="stimmen"
          className="scroll-mt-20 border-y border-[#3B3B3B]/60 bg-[#0D0D0D] py-20 lg:py-28"
        >
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
            <h5 className="font-[family-name:var(--font-bayon)] text-[18px] tracking-[0.08em] uppercase text-[#BB9D81]">
              Stimmen
            </h5>
            <h2 className="mt-2 font-[family-name:var(--font-bayon)] text-[48px] leading-[1.05] uppercase text-[#BB9D81] sm:text-[64px]">
              Beispielstimmen
            </h2>
            <p className="mt-2 max-w-lg text-[15px] text-[#B0AEAE]">
              Fiktive Rückmeldungen, die zeigen, wie Kundenstimmen hier aussehen können.
            </p>

            <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-12">
              <div className="overflow-hidden border border-[#3B3B3B] lg:col-span-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/mirror/framerusercontent.com/images/ouXgMBeBD7BxuwhuUe5uBBGU.jpg?width=640&height=959"
                  alt="Barbershop Stimmung"
                  className="h-full max-h-[620px] w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-between gap-5 lg:col-span-7">
                {REVIEWS.map((r) => (
                  <figure
                    key={r.name}
                    className="flex flex-col justify-between border border-[#3B3B3B] bg-[#141414] p-7"
                  >
                    <blockquote className="text-[16px] leading-relaxed text-[#DEDEDE]">
                      &ldquo;{r.quote}&rdquo;
                    </blockquote>
                    <figcaption className="mt-5 flex items-center gap-3.5 border-t border-[#3B3B3B] pt-4">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={r.avatar}
                        alt={r.name}
                        className="h-12 w-12 rounded-full object-cover"
                      />
                      <span className="font-[family-name:var(--font-bayon)] text-[22px] uppercase text-[#BB9D81]">
                        {r.name}
                      </span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-20 bg-[#141414] py-20 lg:py-28">
          <div className="mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h5 className="font-[family-name:var(--font-bayon)] text-[18px] tracking-[0.08em] uppercase text-[#BB9D81]">
                FAQ
              </h5>
              <h2 className="mt-2 font-[family-name:var(--font-bayon)] text-[48px] leading-[1.05] uppercase text-[#BB9D81] sm:text-[64px]">
                Häufige Fragen
              </h2>
              <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-[#B0AEAE]">
                Antworten zu Leistungen, Terminen und zum Besuch im Barbershop.
              </p>
              <div className="mt-7">
                <a
                  href="#kontakt"
                  className="inline-flex border border-[#BB9D81] px-6 py-3 font-[family-name:var(--font-bayon)] text-[16px] tracking-[0.06em] uppercase text-[#BB9D81] transition hover:bg-[#BB9D81] hover:text-[#141414]"
                >
                  Zum Kontaktbereich
                </a>
              </div>
            </div>

            <div className="divide-y divide-[#3B3B3B] border-y border-[#3B3B3B] lg:col-span-7">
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
                      <h4 className="font-[family-name:var(--font-bayon)] text-[22px] tracking-[0.02em] uppercase text-[#BB9D81] sm:text-[24px]">
                        {item.q}
                      </h4>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#BB9D81] transition-transform duration-300 ${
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
                          className="overflow-hidden pt-3 text-[15px] leading-relaxed text-[#B0AEAE]"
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

        {/* TERMINWAHL & KONTAKTFORMULAR */}
        <section
          id="kontakt"
          className="scroll-mt-20 border-t border-[#3B3B3B]/60 bg-[#0D0D0D] py-20 lg:py-28"
        >
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
            <h5 className="font-[family-name:var(--font-bayon)] text-[18px] tracking-[0.08em] uppercase text-[#BB9D81]">
              Terminwahl
            </h5>
            <h2 className="mt-2 font-[family-name:var(--font-bayon)] text-[48px] leading-[1.05] uppercase text-[#BB9D81] sm:text-[64px]">
              Termin wählen
            </h2>
            <p className="mt-2 max-w-lg text-[15px] text-[#B0AEAE]">
              Hier siehst du, wie eine Terminanfrage aussehen kann. Die Vorschau versendet keine
              Anfragen.
            </p>

            <div className="mt-12 grid gap-10 lg:grid-cols-12">
              <div className="space-y-8 border border-[#3B3B3B] bg-[#141414] p-8 lg:col-span-5">
                <div>
                  <h4 className="font-[family-name:var(--font-bayon)] text-[24px] uppercase text-[#BB9D81]">
                    Beispielstandort
                  </h4>
                  <p className="mt-2 text-[14px] text-[#DEDEDE]">Musteradresse</p>
                  <p className="text-[13px] text-[#B0AEAE]">Keine echte Filiale</p>
                </div>

                <div className="border-t border-[#3B3B3B] pt-6">
                  <h4 className="font-[family-name:var(--font-bayon)] text-[24px] uppercase text-[#BB9D81]">
                    Beispielzeiten
                  </h4>
                  <p className="mt-2 text-[14px] text-[#DEDEDE]">Montag bis Sonntag</p>
                  <p className="text-[14px] text-[#B0AEAE]">08:00–17:00 Uhr</p>
                </div>

                <div className="border-t border-[#3B3B3B] pt-6">
                  <h4 className="font-[family-name:var(--font-bayon)] text-[24px] uppercase text-[#BB9D81]">
                    Kontaktbeispiel
                  </h4>
                  <p className="mt-2 text-[14px] text-[#DEDEDE]">kontakt@beispiel.invalid</p>
                  <p className="text-[13px] text-[#B0AEAE]">Keine echte Telefonnummer</p>
                </div>
              </div>

              <div className="border border-[#3B3B3B] bg-[#141414] p-8 lg:col-span-7">
                {submitted ? (
                  <div className="py-6">
                    <div className="flex items-center gap-2.5 text-[#BB9D81]">
                      <Check className="h-5 w-5" />
                      <p className="font-[family-name:var(--font-bayon)] text-[24px] uppercase">
                        Vorschau-Anfrage vorgemerkt
                      </p>
                    </div>
                    <p className="mt-3 text-[14px] leading-relaxed text-[#B0AEAE]">
                      Dies ist eine Designvorschau von MySalonify – es wurden keine Daten
                      versendet.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-6 bg-[#BB9D81] px-6 py-3 font-[family-name:var(--font-bayon)] text-[16px] uppercase text-[#141414]"
                    >
                      Zurücksetzen
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSubmitted(true);
                    }}
                    className="grid gap-5 sm:grid-cols-2"
                  >
                    <div>
                      <label className="block font-[family-name:var(--font-bayon)] text-[16px] uppercase text-[#BB9D81]">
                        Name
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Dein Name"
                        className="mt-1.5 w-full border border-[#3B3B3B] bg-[#0D0D0D] px-4 py-3 text-[14px] text-white outline-none focus:border-[#BB9D81]"
                      />
                    </div>
                    <div>
                      <label className="block font-[family-name:var(--font-bayon)] text-[16px] uppercase text-[#BB9D81]">
                        E-Mail-Adresse
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="kontakt@beispiel.invalid"
                        className="mt-1.5 w-full border border-[#3B3B3B] bg-[#0D0D0D] px-4 py-3 text-[14px] text-white outline-none focus:border-[#BB9D81]"
                      />
                    </div>
                    <div>
                      <label className="block font-[family-name:var(--font-bayon)] text-[16px] uppercase text-[#BB9D81]">
                        Telefonnummer
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+49 170 0000000"
                        className="mt-1.5 w-full border border-[#3B3B3B] bg-[#0D0D0D] px-4 py-3 text-[14px] text-white outline-none focus:border-[#BB9D81]"
                      />
                    </div>
                    <div>
                      <label className="block font-[family-name:var(--font-bayon)] text-[16px] uppercase text-[#BB9D81]">
                        Leistungen
                      </label>
                      <select
                        value={form.service}
                        onChange={(e) => setForm({ ...form, service: e.target.value })}
                        className="mt-1.5 w-full border border-[#3B3B3B] bg-[#0D0D0D] px-4 py-3 text-[14px] text-white outline-none focus:border-[#BB9D81]"
                      >
                        <option value="">Leistung wählen …</option>
                        {SERVICES.map((s) => (
                          <option key={s.name} value={s.name}>
                            {s.name} ({s.price})
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block font-[family-name:var(--font-bayon)] text-[16px] uppercase text-[#BB9D81]">
                        Barbier
                      </label>
                      <select
                        value={form.barber}
                        onChange={(e) => setForm({ ...form, barber: e.target.value })}
                        className="mt-1.5 w-full border border-[#3B3B3B] bg-[#0D0D0D] px-4 py-3 text-[14px] text-white outline-none focus:border-[#BB9D81]"
                      >
                        <option value="">Barbier wählen …</option>
                        {TEAM.map((t) => (
                          <option key={t.name} value={t.name}>
                            {t.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block font-[family-name:var(--font-bayon)] text-[16px] uppercase text-[#BB9D81]">
                        Nachricht
                      </label>
                      <textarea
                        rows={3}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Wunschtag oder besondere Hinweise..."
                        className="mt-1.5 w-full border border-[#3B3B3B] bg-[#0D0D0D] px-4 py-3 text-[14px] text-white outline-none focus:border-[#BB9D81]"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <button
                        type="submit"
                        className="w-full bg-[#BB9D81] py-3.5 font-[family-name:var(--font-bayon)] text-[18px] tracking-[0.06em] uppercase text-[#141414] transition hover:bg-[#cbb197] sm:w-auto sm:px-10"
                      >
                        Termin anfragen (Vorschau)
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-[#3B3B3B]/60 bg-[#0D0D0D] pt-14 pb-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="grid gap-10 border-b border-[#3B3B3B] pb-12 md:grid-cols-3">
            <div>
              <p className="font-[family-name:var(--font-bayon)] text-[28px] uppercase text-[#BB9D81]">
                Silenus
              </p>
              <p className="mt-2 max-w-xs text-[14px] text-[#B0AEAE]">
                Haarschnitt, Bartpflege und Rasur – passend zu deinem Stil.
              </p>
            </div>

            <div>
              <p className="font-[family-name:var(--font-bayon)] text-[20px] uppercase text-[#BB9D81]">
                Übersicht
              </p>
              <div className="mt-3 flex flex-col gap-2 text-[14px] text-[#B0AEAE]">
                <a href="#top" className="hover:text-[#BB9D81]">
                  Startseite
                </a>
                <a href="#leistungen" className="hover:text-[#BB9D81]">
                  Leistungen
                </a>
                <a href="#team" className="hover:text-[#BB9D81]">
                  Team
                </a>
                <a href="#faq" className="hover:text-[#BB9D81]">
                  FAQ
                </a>
              </div>
            </div>

            <div>
              <p className="font-[family-name:var(--font-bayon)] text-[20px] uppercase text-[#BB9D81]">
                Newsletter (Vorschau)
              </p>
              <p className="mt-2 text-[13px] text-[#B0AEAE]">
                Beispiel für einen Newsletter. In der Vorschau ist keine Anmeldung möglich.
              </p>
              <div className="mt-4 flex gap-2">
                <input
                  type="email"
                  disabled
                  placeholder="kontakt@beispiel.invalid"
                  className="min-w-0 flex-1 border border-[#3B3B3B] bg-[#141414] px-3 py-2 text-[13px] text-[#B0AEAE]"
                />
                <button
                  type="button"
                  disabled
                  className="bg-[#BB9D81]/40 px-4 py-2 font-[family-name:var(--font-bayon)] text-[14px] uppercase text-[#141414]"
                >
                  Vorschau
                </button>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-2 text-[12px] text-[#B0AEAE] sm:flex-row">
            <p>© 2026 Silenus · Designvorschau von MySalonify</p>
            <p>Texte, Preise &amp; Bilder werden individuell auf deinen Salon angepasst.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
