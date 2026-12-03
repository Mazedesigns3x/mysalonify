"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Clock,
  MapPin,
  Menu,
  Phone,
  Scissors,
  Sparkles,
  UserCheck,
  X,
} from "lucide-react";
import { MotionReveal } from "./MotionReveal";
import { EigenbauDemoBar } from "./EigenbauDemoBar";

const NAV_ITEMS = [
  { label: "Startseite", href: "#startseite" },
  { label: "Leistungen", href: "#leistungen" },
  { label: "Über uns", href: "#ueber-uns" },
  { label: "Kontakt", href: "#kontakt" },
];

const TRUST_STATS = [
  { value: "4,5 ★", label: "Beispielwertung" },
  { value: "Demo", label: "Beispielstimmen" },
  { value: "ATELIER", label: "Beispielstandort" },
  { value: "SPONTAN", label: "Ohne Termin" },
];

const SERVICES = [
  {
    num: "01",
    title: "Haarschnitte",
    description:
      "Vom klassischen Schnitt bis zum modernen Look – passend zu deinem Stil.",
    image: "/mirror/framerusercontent.com/images/N2WiUItXHzq3pVso0NMy3nJfbw.jpg?width=1200&height=1800",
    alt: "Klassischer Haarschnitt im Atelier Barbers",
  },
  {
    num: "02",
    title: "Fades",
    description:
      "Ob Skin, Mid oder High Fade: Entscheidend ist ein sauberer Übergang.",
    image: "/mirror/framerusercontent.com/images/53DYlAWwI4qvVMYnEY4Fezm8GE.jpg?width=1200&height=1800",
    alt: "Präziser Fade und Taper",
  },
  {
    num: "03",
    title: "Bartpflege",
    description:
      "Bart in Form bringen und Wangen- und Halslinie sauber konturieren.",
    image: "/mirror/framerusercontent.com/images/L7O72RaIUlKcUL0Ee0w8GWHWTdw.jpg?width=1200&height=1798",
    alt: "Bart trimmen und konturieren",
  },
  {
    num: "04",
    title: "Styling",
    description:
      "Wachs, Clay oder Pomade: Dazu gibt’s Tipps fürs Styling zu Hause.",
    image: "/mirror/framerusercontent.com/images/KKaVDUSPNEebhUYqUAQHmKgYM.jpg?width=1200&height=1800",
    alt: "Haare stylen und in Form bringen",
  },
];

const STUDIO_FEATURES = [
  { icon: Scissors, text: "Schnitt passend zu deiner Gesichtsform" },
  { icon: Clock, text: "Spontaner Besuch als Beispiel" },
  { icon: MapPin, text: "Platz für deinen Standort" },
  { icon: Sparkles, text: "Haarschnitt und Bartpflege im Studio" },
];

const REVIEWS = [
  {
    quote:
      "Mein Schnitt war sauber ausgearbeitet, und ich wusste vorher, was er kostet.",
    author: "James R.",
  },
  {
    quote:
      "Ich bin spontan reingekommen. Besonders gut hat mir der weiche Übergang gefallen.",
    author: "Marcus T.",
  },
  {
    quote:
      "Ich wusste noch nicht, welchen Schnitt ich wollte. Wir haben gemeinsam einen Look gefunden, der zu mir passt.",
    author: "Daniel P.",
  },
];

function RollingGoldButton({
  label,
  variant = "solid",
  onClick,
  href,
  size = "md",
}: {
  label: string;
  variant?: "solid" | "outline";
  onClick?: () => void;
  href?: string;
  size?: "sm" | "md";
}) {
  const baseClass =
    variant === "solid"
      ? "bg-[#C9A84C] text-[#0D0D0D] hover:bg-[#d8b85e]"
      : "border border-[#C9A84C]/70 text-[#C9A84C] hover:border-[#C9A84C] hover:bg-[#C9A84C]/10";

  const sizeClass =
    size === "sm"
      ? "h-[38px] px-5 text-[12px] tracking-[0.12em]"
      : "h-[46px] px-7 text-[13px] tracking-[0.12em]";

  const content = (
    <span className="relative block h-[18px] overflow-hidden leading-[18px]">
      <span className="block transition-transform duration-300 ease-out group-hover:-translate-y-full">
        {label}
      </span>
      <span
        aria-hidden="true"
        className="block transition-transform duration-300 ease-out group-hover:-translate-y-full"
      >
        {label}
      </span>
    </span>
  );

  const classes = `group inline-flex items-center justify-center rounded-[2px] font-[family-name:var(--font-inter)] font-semibold uppercase transition-colors duration-200 ${baseClass} ${sizeClass}`;

  if (href) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={classes}>
      {content}
    </button>
  );
}

export function AtelierBarbersEigenbau() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("#startseite");
  const [modalTopic, setModalTopic] = useState<string | null>(null);

  return (
    <div className="min-h-screen overflow-x-clip bg-[#0D0D0D] text-[#F5F0E8]">
      {/* STICKY HEADER (68px height matching Framer Desktop & Mobile) */}
      <header className="sticky top-0 z-40 h-[68px] border-b border-white/[0.06] bg-[#0A0A0A]/95 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-[1100px] items-center justify-between px-5 sm:px-8 lg:px-[60px]">
          <a
            href="#startseite"
            onClick={() => setActiveNav("#startseite")}
            className="font-[family-name:var(--font-bebas)] text-[22px] leading-[26px] tracking-[0.14em] text-[#F5F0E8] uppercase transition-opacity hover:opacity-85"
          >
            Atelier <span className="text-[#C9A84C]">Barbers</span>
          </a>

          <nav
            aria-label="Atelier Barbers Navigation"
            className="hidden items-center gap-9 md:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setActiveNav(item.href)}
                  className={`font-[family-name:var(--font-inter)] text-[14px] leading-[17px] font-medium transition-colors ${
                    isActive
                      ? "text-[#C9A84C]"
                      : "text-[#F5F0E8] hover:text-[#C9A84C]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="hidden md:block">
            <RollingGoldButton
              label="Anrufen"
              variant="solid"
              size="sm"
              onClick={() => setModalTopic("Telefonische Terminanfrage")}
            />
          </div>

          <button
            type="button"
            aria-label={mobileOpen ? "Menü schließen" : "Menü öffnen"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[3px] border border-[#C9A84C]/35 text-[#C9A84C] transition hover:bg-[#C9A84C]/10 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Smooth Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-b border-white/10 bg-[#0A0A0A]/98 backdrop-blur-xl md:hidden"
            >
              <div className="flex flex-col gap-2 px-5 py-5">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      setActiveNav(item.href);
                      setMobileOpen(false);
                    }}
                    className={`rounded-[3px] px-3 py-2.5 text-[15px] font-medium transition ${
                      activeNav === item.href
                        ? "bg-[#C9A84C]/10 text-[#C9A84C]"
                        : "text-[#F5F0E8] hover:bg-white/5 hover:text-[#C9A84C]"
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
                <div className="pt-2">
                  <RollingGoldButton
                    label="Anrufen"
                    variant="solid"
                    size="sm"
                    onClick={() => {
                      setMobileOpen(false);
                      setModalTopic("Telefonische Terminanfrage");
                    }}
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        {/* SECTION 1 — HERO (760px desktop height, full-bleed dark salon photo + framed portrait + gold ring) */}
        <section
          id="startseite"
          className="relative flex min-h-[680px] items-center overflow-hidden bg-[#0D0D0D] py-16 lg:h-[760px] lg:py-0"
        >
          {/* Full-Bleed Background Barber Image (100% own clean image) */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/mirror/framerusercontent.com/images/odHeYERnwVXDnc8B02KIbADP4.jpg?width=2400&height=1594"
            alt="Barbier bei einem präzisen Haarschnitt"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-35"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0D0D0D] via-[#0D0D0D]/82 to-[#0D0D0D]/55"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0D0D0D] to-transparent"
          />

          <div className="relative z-10 mx-auto grid w-full max-w-[1100px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-[460px_1fr] lg:gap-[60px] lg:px-[60px]">
            {/* Hero Left */}
            <div className="flex flex-col items-start">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-center gap-3.5"
              >
                <span className="h-[1px] w-9 bg-[#C9A84C]" />
                <p className="font-[family-name:var(--font-inter)] text-[13px] leading-[16px] font-medium tracking-[0.06em] text-[#F5F0E8]/65">
                  Barbershop · Designvorschau
                </p>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="mt-5 font-[family-name:var(--font-bebas)] text-[40px] leading-[40px] font-normal tracking-[5px] text-[#F5F0E8] sm:text-[58px] sm:leading-[58px] lg:text-[72px] lg:leading-[72px]"
              >
                ATELIER
              </motion.h1>

              <motion.h2
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="mt-3 font-[family-name:var(--font-bebas)] text-[26px] leading-[26px] font-normal tracking-[4px] text-[#C9A84C] lg:text-[32px] lg:leading-[32px]"
              >
                BARBERS
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="mt-5 flex items-center gap-2 font-[family-name:var(--font-inter)] text-[14px] leading-[17px] text-[#F5F0E8]/55"
              >
                <MapPin className="h-4 w-4 shrink-0 text-[#C9A84C]" />
                <span>Beispielstandort · keine echte Filiale</span>
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="mt-5 max-w-[460px] font-[family-name:var(--font-inter)] text-[16px] leading-[27px] text-[#F5F0E8]/65 lg:text-[18px] lg:leading-[30.6px]"
              >
                Präzise Schnitte, saubere Konturen. Vom klassischen Haarschnitt bis zum
                Fade.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
                className="mt-8 flex flex-wrap items-center gap-4"
              >
                <RollingGoldButton
                  label="Anrufen"
                  variant="solid"
                  onClick={() => setModalTopic("Telefonische Terminanfrage")}
                />
                <RollingGoldButton label="Anfahrt" variant="outline" href="#kontakt" />
              </motion.div>
            </div>

            {/* Hero Right Visual: Framed Portrait + Signature Gold Ring */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto flex w-full max-w-[460px] items-center justify-center lg:justify-end"
            >
              {/* Signature Gold Ring behind top-left */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[26px] left-[8px] z-0 h-[170px] w-[170px] rounded-full border border-[#C9A84C]/35 sm:h-[200px] sm:w-[200px] lg:left-[0px]"
              />

              <div className="relative z-10 h-[400px] w-full max-w-[350px] overflow-hidden rounded-[3px] border border-white/10 bg-[#141414] shadow-[0_24px_60px_rgba(0,0,0,0.65)] lg:h-[460px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/mirror/framerusercontent.com/images/1b4YIzAnOouRo2k0mAp3rCFB5Q.jpg?width=2240&height=3360"
                  alt="Innenansicht eines Barbershops"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/90 via-transparent to-[#0D0D0D]/15"
                />
                <div className="absolute right-5 bottom-5 left-5 flex items-center justify-between border-t border-white/10 pt-3.5">
                  <div>
                    <p className="text-[11px] tracking-[0.16em] text-[#C9A84C]">★★★★★</p>
                    <p className="mt-1 font-[family-name:var(--font-inter)] text-[12px] font-medium text-[#C9A84C]">
                      Beispielbewertungen
                    </p>
                  </div>
                  <span className="font-[family-name:var(--font-bebas)] text-[22px] tracking-[0.08em] text-[#F5F0E8]">
                    4,5
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* SECTION 2 — TRUST STRIP (102px desktop, #1A1A1A) */}
        <section className="border-y border-white/[0.06] bg-[#1A1A1A] py-6 lg:py-0">
          <div className="mx-auto grid max-w-[1100px] grid-cols-2 gap-6 px-5 sm:px-8 lg:h-[102px] lg:grid-cols-4 lg:items-center lg:gap-4 lg:px-[60px]">
            {TRUST_STATS.map((stat, idx) => (
              <MotionReveal
                key={stat.label}
                delay={idx * 0.05}
                y={14}
                className="flex flex-col items-center justify-center text-center"
              >
                <p className="font-[family-name:var(--font-bebas)] text-[32px] leading-[34px] font-normal tracking-[0.06em] text-[#C9A84C] lg:text-[36px] lg:leading-[36px]">
                  {stat.value}
                </p>
                <p className="mt-1 font-[family-name:var(--font-inter)] text-[12px] leading-[15px] font-medium text-[#AAAAAA]">
                  {stat.label}
                </p>
              </MotionReveal>
            ))}
          </div>
        </section>

        {/* SECTION 3 — SERVICES / SCHNITT & BART (4 Tall 230x400 Image Cards) */}
        <section
          id="leistungen"
          className="scroll-mt-16 bg-[#0D0D0D] py-20 lg:py-[112px]"
        >
          <div className="mx-auto max-w-[1100px] px-5 sm:px-8 lg:px-[60px]">
            <MotionReveal className="flex flex-col items-center text-center">
              <p className="font-[family-name:var(--font-inter)] text-[11px] leading-[18px] font-semibold tracking-[0.24em] text-[#C9A84C] uppercase">
                Unser Angebot
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-[29px] leading-[32px] font-bold text-[#F5F0E8] sm:text-[40px] sm:leading-[44px] lg:text-[52px] lg:leading-[57.2px]">
                Schnitt &amp; Bart
              </h2>
              <p className="mt-4 max-w-[460px] font-[family-name:var(--font-inter)] text-[15px] leading-[26px] text-[#AAAAAA] lg:text-[17px] lg:leading-[29px]">
                Schnitte und Bartpflege, abgestimmt auf deinen Stil.
              </p>
            </MotionReveal>

            <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {SERVICES.map((srv, idx) => (
                <MotionReveal key={srv.num} delay={idx * 0.07}>
                  <button
                    type="button"
                    onClick={() => setModalTopic(srv.title)}
                    className="group relative flex h-[400px] w-full flex-col justify-between overflow-hidden rounded-[3px] border border-white/[0.08] bg-[#141414] p-[22px] text-left transition-all duration-300 hover:border-[#C9A84C]/55"
                  >
                    {/* Background Photo */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={srv.image}
                      alt={srv.alt}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-b from-[#0D0D0D]/75 via-[#0D0D0D]/25 to-[#0D0D0D]/95"
                    />

                    {/* Top Number */}
                    <span className="relative z-10 font-[family-name:var(--font-bebas)] text-[42px] leading-[42px] font-normal tracking-[0.04em] text-[#C9A84C]">
                      {srv.num}
                    </span>

                    {/* Bottom Info */}
                    <div className="relative z-10 space-y-2.5">
                      <h3 className="font-[family-name:var(--font-playfair)] text-[25px] leading-[28px] font-bold text-[#F5F0E8]">
                        {srv.title}
                      </h3>
                      <p className="font-[family-name:var(--font-inter)] text-[13px] leading-[20px] text-[#F5F0E8]/72">
                        {srv.description}
                      </p>
                      <span className="inline-flex items-center gap-1.5 pt-1 font-[family-name:var(--font-inter)] text-[12px] font-semibold tracking-[0.06em] text-[#C9A84C] uppercase transition-transform duration-200 group-hover:translate-x-1">
                        <span>Anfragen</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </button>
                </MotionReveal>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4 — EXPERIENCE / IM STUDIO (2-Column Split + 2x2 Feature Cards + Studio Photo) */}
        <section
          id="ueber-uns"
          className="scroll-mt-16 border-t border-white/[0.05] bg-[#0D0D0D] py-20 lg:py-[112px]"
        >
          <div className="mx-auto grid max-w-[1100px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_460px] lg:gap-[80px] lg:px-[60px]">
            {/* Left */}
            <MotionReveal className="flex flex-col items-start">
              <div className="flex items-center gap-3.5">
                <span className="h-[1px] w-9 bg-[#C9A84C]" />
                <p className="font-[family-name:var(--font-inter)] text-[11px] leading-[18px] font-semibold tracking-[0.24em] text-[#C9A84C] uppercase">
                  Im Studio
                </p>
              </div>

              <h2 className="mt-6 font-[family-name:var(--font-playfair)] text-[26px] leading-[29px] font-bold text-[#F5F0E8] lg:text-[34px] lg:leading-[37.4px]">
                Klare Schnitte. Saubere Konturen.
              </h2>

              <p className="mt-6 font-[family-name:var(--font-inter)] text-[16px] leading-[27px] text-[#AAAAAA] lg:text-[17px] lg:leading-[29.75px]">
                Bei Atelier Barbers geht es um saubere Schnitte und ein Ergebnis, das zu
                dir passt. Dafür nehmen wir uns Zeit.
              </p>

              {/* 2x2 Feature Grid */}
              <div className="mt-8 grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
                {STUDIO_FEATURES.map((feat) => {
                  const Icon = feat.icon;
                  return (
                    <div
                      key={feat.text}
                      className="flex flex-col gap-3 rounded-[3px] border border-white/[0.07] bg-[#141414] p-5 transition-colors hover:border-[#C9A84C]/35"
                    >
                      <Icon className="h-5 w-5 text-[#C9A84C]" />
                      <p className="font-[family-name:var(--font-inter)] text-[15px] leading-[23px] text-[#F5F0E8]/80 lg:text-[16px] lg:leading-[24px]">
                        {feat.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </MotionReveal>

            {/* Right Image with Floating Hours Badge */}
            <MotionReveal delay={0.1}>
              <div className="relative h-[400px] w-full overflow-hidden rounded-[3px] border border-white/[0.08] bg-[#141414] lg:h-[480px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/mirror/framerusercontent.com/images/8kU6qS7pkNXrrBcNtOdv1qorU.jpg?width=4798&height=3199"
                  alt="Einblick in den Barbershop"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/80 via-transparent to-transparent"
                />
                <div className="absolute bottom-6 left-6 rounded-[3px] border border-[#C9A84C]/35 bg-[#0D0D0D]/90 px-4 py-3 backdrop-blur-md">
                  <p className="font-[family-name:var(--font-inter)] text-[11px] leading-[13px] font-semibold tracking-[0.14em] text-[#C9A84C] uppercase">
                    Beispiel: Mo–Sa
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-inter)] text-[13px] leading-[16px] text-[#F5F0E8]">
                    Spontan vorbeikommen
                  </p>
                </div>
              </div>
            </MotionReveal>
          </div>
        </section>

        {/* SECTION 5 — REVIEWS / BEISPIELSTIMMEN */}
        <section className="border-t border-white/[0.05] bg-[#0D0D0D] py-20 lg:py-[112px]">
          <div className="mx-auto max-w-[1100px] px-5 sm:px-8 lg:px-[60px]">
            <MotionReveal className="flex flex-col items-center text-center">
              <p className="font-[family-name:var(--font-inter)] text-[11px] leading-[18px] font-semibold tracking-[0.24em] text-[#C9A84C] uppercase">
                Beispielstimmen
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-[26px] leading-[29px] font-bold text-[#F5F0E8] lg:text-[38px] lg:leading-[41.8px]">
                So könnte Feedback aussehen
              </h2>
            </MotionReveal>

            <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
              {REVIEWS.map((rev, idx) => (
                <MotionReveal key={rev.author} delay={idx * 0.08} className="h-full">
                  <figure className="flex h-full flex-col justify-between rounded-[3px] border border-white/[0.07] bg-[#141414] p-7 transition-colors duration-300 hover:border-[#C9A84C]/35">
                    <div>
                      <p className="text-[15px] leading-[18px] tracking-[0.1em] text-[#C9A84C]">
                        ★★★★★
                      </p>
                      <blockquote className="mt-5 font-[family-name:var(--font-inter)] text-[15px] leading-[24px] text-[#F5F0E8]/82">
                        {rev.quote}
                      </blockquote>
                    </div>

                    <figcaption className="mt-6 border-t border-white/[0.06] pt-4">
                      <p className="font-[family-name:var(--font-inter)] text-[14px] leading-[17px] font-semibold text-[#F5F0E8]/95">
                        {rev.author}
                      </p>
                      <p className="mt-1 font-[family-name:var(--font-inter)] text-[12px] leading-[14px] text-[#F5F0E8]/42">
                        Fiktive Bewertung
                      </p>
                    </figcaption>
                  </figure>
                </MotionReveal>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 6 — LOCATION & KONTAKT (2-Column Split + Dark Map Visual) */}
        <section
          id="kontakt"
          className="scroll-mt-16 border-t border-white/[0.05] bg-[#0D0D0D] py-20 lg:py-[112px]"
        >
          <div className="mx-auto grid max-w-[1100px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_420px] lg:gap-[80px] lg:px-[60px]">
            {/* Left Info */}
            <MotionReveal className="flex flex-col items-start">
              <div className="flex items-center gap-3.5">
                <span className="h-[1px] w-9 bg-[#C9A84C]" />
                <p className="font-[family-name:var(--font-inter)] text-[11px] leading-[18px] font-semibold tracking-[0.24em] text-[#C9A84C] uppercase">
                  Dein Besuch
                </p>
              </div>

              <h2 className="mt-6 font-[family-name:var(--font-playfair)] text-[26px] leading-[29px] font-bold text-[#F5F0E8] lg:text-[34px] lg:leading-[37.4px]">
                Hier findest du uns
              </h2>

              <div className="mt-10 w-full space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[3px] border border-[#C9A84C]/30 bg-[#141414] text-[#C9A84C]">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-[family-name:var(--font-inter)] text-[11px] leading-[13px] font-semibold tracking-[0.14em] text-[#C9A84C] uppercase">
                      Adresse
                    </p>
                    <p className="mt-1.5 font-[family-name:var(--font-inter)] text-[16px] leading-[22px] text-[#F5F0E8]">
                      Beispieladresse
                    </p>
                    <p className="font-[family-name:var(--font-inter)] text-[16px] leading-[22px] text-[#F5F0E8]/75">
                      Keine echte Filiale
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[3px] border border-[#C9A84C]/30 bg-[#141414] text-[#C9A84C]">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-[family-name:var(--font-inter)] text-[11px] leading-[13px] font-semibold tracking-[0.14em] text-[#C9A84C] uppercase">
                      Telefon
                    </p>
                    <button
                      type="button"
                      onClick={() => setModalTopic("Telefonnummer im echten Salon")}
                      className="mt-1.5 font-[family-name:var(--font-inter)] text-[17px] leading-[24px] font-semibold text-[#F5F0E8] transition hover:text-[#C9A84C]"
                    >
                      Nicht aktiv
                    </button>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[3px] border border-[#C9A84C]/30 bg-[#141414] text-[#C9A84C]">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-[family-name:var(--font-inter)] text-[11px] leading-[13px] font-semibold tracking-[0.14em] text-[#C9A84C] uppercase">
                      Öffnungszeiten
                    </p>
                    <p className="mt-1.5 font-[family-name:var(--font-inter)] text-[14px] leading-[22px] text-[#F5F0E8]">
                      Beispiel: Mo–Fr 10–18 Uhr · Sa 10–16 Uhr · So geschlossen
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-9">
                <RollingGoldButton
                  label="Karte öffnen"
                  variant="outline"
                  onClick={() => setModalTopic("Standort & Google-Maps-Einbindung")}
                />
              </div>
            </MotionReveal>

            {/* Right Map Visual */}
            <MotionReveal delay={0.1}>
              <div className="relative h-[380px] w-full overflow-hidden rounded-[3px] border border-white/10 bg-[#141414] lg:h-[470px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/mirror/framerusercontent.com/images/PaN26fmUFDFXpMRknfRImO1iv0.jpg?width=6187&height=8249"
                  alt="Kartenansicht eines Beispielstandorts"
                  className="h-full w-full object-cover opacity-45 grayscale contrast-125"
                />
                {/* Subtle Dark Map Grid Overlay */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(201,168,76,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.08) 1px, transparent 1px)",
                    backgroundSize: "42px 42px",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-[#0D0D0D]/30 to-[#0D0D0D]/40"
                />

                {/* Center Gold Location Pin */}
                <div className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#C9A84C]/60 bg-[#0D0D0D]/90 text-[#C9A84C] shadow-[0_0_32px_rgba(201,168,76,0.35)]">
                    <MapPin className="h-6 w-6" />
                  </span>
                </div>

                {/* Bottom Caption */}
                <div className="absolute right-5 bottom-5 left-5 flex items-center gap-3 rounded-[3px] border border-white/10 bg-[#0D0D0D]/90 px-4 py-3 backdrop-blur-md">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#C9A84C]" />
                  <p className="font-[family-name:var(--font-inter)] text-[14px] text-[#F5F0E8]">
                    Atelier Barbers · Beispielstandort
                  </p>
                </div>
              </div>
            </MotionReveal>
          </div>
        </section>
      </main>

      {/* FOOTER (matching Framer 208px height + extra bottom padding for floating demo bar) */}
      <footer className="border-t border-white/[0.06] bg-[#0A0A0A] pt-12 pb-24">
        <div className="mx-auto max-w-[1100px] px-5 sm:px-8 lg:px-[60px]">
          <div className="flex flex-col justify-between gap-6 border-b border-white/[0.06] pb-8 sm:flex-row sm:items-start">
            <div>
              <p className="font-[family-name:var(--font-inter)] text-[16px] leading-[19px] font-medium tracking-[0.14em] text-[#F5F0E8] uppercase">
                ATELIER
              </p>
              <p className="mt-1.5 font-[family-name:var(--font-inter)] text-[13px] leading-[18px] text-[#F5F0E8]/65">
                Barbershop · Designvorschau
              </p>
            </div>

            <div className="sm:text-right">
              <p className="font-[family-name:var(--font-inter)] text-[13px] leading-[18px] text-[#F5F0E8]/50">
                Beispielstandort · keine echte Filiale
              </p>
              <button
                type="button"
                onClick={() => setModalTopic("Kontakt im echten Salon")}
                className="mt-1 font-[family-name:var(--font-inter)] text-[13px] leading-[16px] font-semibold text-[#C9A84C] hover:underline"
              >
                Nicht aktiv
              </button>
            </div>
          </div>

          <p className="pt-6 font-[family-name:var(--font-inter)] text-[14px] leading-[19px] text-[#AAAAAA]">
            © 2026 Atelier Barbers · Designvorschau
          </p>
        </div>
      </footer>

      {/* Interactive Demo Notice Modal (no dead links!) */}
      <AnimatePresence>
        {modalTopic && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setModalTopic(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-[6px] border border-[#C9A84C]/40 bg-[#141414] p-6 text-[#F5F0E8] shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-2.5 text-[#C9A84C]">
                  <UserCheck className="h-5 w-5" />
                  <p className="text-[11px] font-semibold tracking-[0.18em] uppercase">
                    Designvorschau · Atelier Barbers
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Schließen"
                  onClick={() => setModalTopic(null)}
                  className="rounded p-1 text-[#AAAAAA] transition hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <h3 className="mt-4 font-[family-name:var(--font-playfair)] text-2xl font-bold text-[#F5F0E8]">
                {modalTopic}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#AAAAAA]">
                Hier verknüpfen wir für deinen Salon direkt deine echte Telefonnummer,
                Google Maps sowie dein Buchungssystem (z. B. Treatwell, Planity, Shore,
                Cal.com oder WhatsApp).
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="/start?design=atelier-barbers"
                  className="inline-flex h-11 items-center justify-center rounded-[2px] bg-[#C9A84C] px-5 text-xs font-semibold tracking-[0.12em] text-[#0D0D0D] uppercase transition hover:bg-[#d8b85e]"
                >
                  Dieses Design wählen →
                </a>
                <button
                  type="button"
                  onClick={() => setModalTopic(null)}
                  className="inline-flex h-11 items-center justify-center rounded-[2px] border border-white/15 px-4 text-xs font-medium text-[#F5F0E8]/80 transition hover:bg-white/5"
                >
                  Schließen
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Bottom Demo Bar */}
      <EigenbauDemoBar
        slug="atelier-barbers"
        designName="Atelier Barbers"
        statusLabel="1:1 Eigenbau"
      />
    </div>
  );
}
