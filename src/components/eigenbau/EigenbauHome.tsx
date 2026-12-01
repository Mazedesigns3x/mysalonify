"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  CalendarCheck2,
  Check,
  Globe,
  Headphones,
  Layers,
  Mail,
  MapPin,
  Menu,
  MessageSquareText,
  Plus,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";
import { MotionReveal } from "./MotionReveal";
import { EigenbauComparePill } from "./EigenbauComparePill";

const NAV_LINKS = [
  { label: "Start", href: "#start" },
  { label: "Designs", href: "#designs" },
  { label: "Leistungen", href: "#leistungen" },
  { label: "Preise", href: "#preise" },
  { label: "Warum wir", href: "#warum-wir" },
  { label: "FAQ", href: "#faq" },
];

interface DesignCardItem {
  slug: string;
  name: string;
  description: string;
  previewImage: string;
  metric1Title: string;
  metric1Sub: string;
  metric2Title: string;
  metric2Sub: string;
  polished?: boolean;
}

const DESIGN_CARDS_LEFT: DesignCardItem[] = [
  {
    slug: "atelier-barbers",
    name: "Atelier Barbers",
    description:
      "Dunkel & edel mit Gold-Akzent. Starke Wirkung sofort oben für moderne Barbershops.",
    previewImage: "/images/preview-atelier-barbers.jpg",
    metric1Title: "Dark & Gold",
    metric1Sub: "Große Bilder",
    metric2Title: "Premium",
    metric2Sub: "Direktbuchung",
    polished: true,
  },
  {
    slug: "strop",
    name: "Strop",
    description:
      "Schwarz, warm und typografisch. Schnitte, Team und Galerie auf einer Seite.",
    previewImage: "/images/preview-strop.jpg",
    metric1Title: "Editorial",
    metric1Sub: "Dunkles Design",
    metric2Title: "Galerie",
    metric2Sub: "Looks im Fokus",
  },
  {
    slug: "ace-barbers",
    name: "Ace Barbers",
    description:
      "Ein markanter Auftritt mit Leistungen, Team und einem sichtbaren Terminbereich.",
    previewImage: "/images/preview-ace-barbers.jpg",
    metric1Title: "Klassisch",
    metric1Sub: "Kontraststark",
    metric2Title: "Team",
    metric2Sub: "Persönlicher Auftritt",
  },
];

const DESIGN_CARDS_RIGHT: DesignCardItem[] = [
  {
    slug: "scissor",
    name: "Scissor",
    description:
      "Ein Studio-Design für Schnitt und Farbe mit Vorher-Nachher-Vergleich.",
    previewImage: "/images/preview-scissor.jpg",
    metric1Title: "Studio",
    metric1Sub: "Schnitt & Farbe",
    metric2Title: "Vergleich",
    metric2Sub: "Vorher & nachher",
  },
  {
    slug: "silenus",
    name: "Silenus",
    description:
      "Ein ruhiger Auftritt mit großen Bildern und einer klaren Leistungsübersicht.",
    previewImage: "/images/preview-silenus.jpg",
    metric1Title: "Markant",
    metric1Sub: "Große Bilder",
    metric2Title: "Leistungen",
    metric2Sub: "Klar gegliedert",
  },
];

const STAT_CIRCLES = [
  { value: "5", label: "Salon-Designs sofort startklar", offset: "lg:translate-y-12" },
  { value: "7 Tage", label: "Durchschnittlich bis zum Go-Live", offset: "lg:translate-y-0" },
  { value: "399 €", label: "Einrichtung im Kombi-Angebot", offset: "lg:translate-y-12" },
  { value: "100 %", label: "Mobil optimiert & DSGVO-ready", offset: "lg:translate-y-0" },
];

const VALUE_CARDS = [
  {
    icon: Sparkles,
    title: "Speziell für Salons",
    body: "Jedes Design ist gezielt für Friseursalons und Barbershops aufgebaut — mit Fokus auf Buchungen.",
  },
  {
    icon: Layers,
    title: "Auf deinen Salon angepasst",
    body: "Deine Farben, deine Leistungen, deine Preise und dein Team — sauber umgesetzt statt Baukasten.",
  },
  {
    icon: ShieldCheck,
    title: "Kein Technik-Stress",
    body: "Du füllst kurz unseren Fragebogen aus — wir bauen, hosten und pflegen deine Website komplett für dich.",
  },
];

const VALUE_PILLS = [
  "Online-Terminbuchung",
  "Persönlicher Support",
  "Starker Handy-Auftritt",
  "Transparente Preise",
];

const SERVICES = [
  {
    icon: Layers,
    title: "Salon-Website",
    body: "Wähle eins von 5 modernen Salon-Designs. Wir passen Texte, Preise, Team und Bilder komplett auf deinen Salon an.",
  },
  {
    icon: CalendarCheck2,
    title: "Online-Terminbuchung",
    body: "Wir binden deinen Buchungslink (z. B. Treatwell, Planity, Shore oder Cal.com) prominent ein — Kunden buchen 24/7.",
  },
  {
    icon: Globe,
    title: "Google-Sichtbarkeit",
    body: "Schnelle Ladezeiten, klare Struktur und starke Darstellung auf dem Smartphone, damit Neukunden dich sofort finden.",
  },
  {
    icon: Wrench,
    title: "Betreuung & Updates",
    body: "Hosting, SSL-Sicherheit sowie schnelle Preis-, Text- und Foto-Updates erledigen wir laufend für dich.",
  },
];

const KOMBI_PLANS = [
  {
    id: "kombi-basic",
    name: "Kombi + Basic",
    price: "29",
    suffix: "/Monat (+ 399 € Einr.)",
    recommended: false,
    features: [
      "Komplette Salon-Website im Wunsch-Design",
      "Sicheres Hosting & SSL-Zertifikat inklusive",
      "Laufende Technik- & Sicherheits-Updates",
      "Kleine Text- & Preisänderungen inklusive",
    ],
  },
  {
    id: "kombi-premium",
    name: "Kombi + Premium",
    price: "49",
    suffix: "/Monat (+ 399 € Einr.)",
    recommended: true,
    badge: "Empfohlen",
    features: [
      "Komplette Salon-Website im Wunsch-Design",
      "Monate 1–3 gratis bei 12 Monaten Laufzeit",
      "Schnelle Änderungen per WhatsApp & E-Mail",
      "Neue Fotos, Angebote & Aktionen laufend",
      "Hosting, SSL & persönliche Betreuung",
    ],
  },
  {
    id: "kombi-vip",
    name: "Kombi + VIP",
    price: "149",
    suffix: "/Monat (+ 399 € Einr.)",
    recommended: false,
    features: [
      "Alles aus Premium mit Prioritäts-Umsetzung",
      "Laufende Pflege deines Google-Profils",
      "Regelmäßige Saison- & Aktions-Updates",
      "Unterstützung bei Aktionen & Angeboten",
      "Persönlicher Ansprechpartner für deinen Salon",
      "Schnelle Umsetzung ohne Warteschlange",
      "Einzelkauf ohne Abo alternativ für 699 €",
    ],
  },
];

const FLOATING_TAGS = [
  { label: "Modernes Design", rotate: "-rotate-6" },
  { label: "Auf deinen Salon", rotate: "rotate-3" },
  { label: "Zuverlässig", rotate: "-rotate-2" },
  { label: "Kurzer Fragebogen", rotate: "rotate-6" },
  { label: "Mobil zuerst", rotate: "-rotate-3" },
  { label: "Volle Stühle", rotate: "rotate-2" },
  { label: "Persönlich", rotate: "-rotate-6" },
  { label: "Schnelle Ladezeit", rotate: "rotate-3" },
  { label: "DSGVO-ready", rotate: "-rotate-2" },
  { label: "DACH-Raum", rotate: "rotate-4" },
  { label: "Direkter Support", rotate: "-rotate-3" },
];

const FAQS = [
  {
    q: "Wie schnell ist meine Salon-Website online?",
    a: "Sobald du dein Design gewählt und unseren 5-Minuten-Fragebogen ausgefüllt hast, steht deine fertige Website in der Regel innerhalb von 7 Tagen live.",
  },
  {
    q: "Was kostet MySalonify genau?",
    a: "Im Kombi-Angebot zahlst du einmalig 399 € Einrichtung plus dein Betreuungspaket (Basic 29 €/Monat, Premium 49 €/Monat — Monate 1–3 gratis bei 12 Monaten Laufzeit — oder VIP 149 €/Monat). Ohne Abo gibt es den Einzelkauf für einmalig 699 € (alle Preise netto, B2B).",
  },
  {
    q: "Kann ich mein bestehendes Buchungssystem einbinden?",
    a: "Ja! Egal ob Treatwell, Planity, Shore, Fresha, Cal.com oder WhatsApp-Anfrage — wir verknüpfen alle Termin-Buttons direkt mit deinem Wunschsystem.",
  },
  {
    q: "Was muss ich als Salon-Inhaber selbst liefern?",
    a: "Nur das Nötigste über unseren kurzen Fragebogen: Salonname, Adresse, Öffnungszeiten, Preisliste und — falls vorhanden — eigene Fotos oder Logo. Den Rest übernehmen wir komplett.",
  },
  {
    q: "Gehört die Domain weiterhin mir?",
    a: "Ja, zu 100 %. Deine Domain bleibt immer in deinem Eigentum. Wenn du noch keine hast, helfen wir dir bei der Einrichtung auf deinen Namen.",
  },
  {
    q: "Was passiert, wenn ich später Preise oder Öffnungszeiten ändern möchte?",
    a: "In unseren Betreuungspaketen schickst du uns einfach kurz per WhatsApp oder E-Mail deine Änderung — wir setzen sie schnell und unkompliziert für dich um.",
  },
  {
    q: "Gibt es eine 50/50-Zahlung statt Vorkasse?",
    a: "Ja! Du zahlst 50 % zum Projektstart und die restlichen 50 % erst, wenn deine Website fertig abgestimmt ist und live geht.",
  },
];

function CyanCtaButton({
  href,
  label,
  fullWidth = false,
  size = "md",
}: {
  href: string;
  label: string;
  fullWidth?: boolean;
  size?: "sm" | "md";
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center justify-center gap-3 rounded-[40px] bg-[#ADFFFF] font-[family-name:var(--font-unbounded)] font-normal tracking-[-0.1px] text-[#0A0A0A] uppercase transition-all duration-300 hover:bg-[#ccffff] hover:shadow-[0_0_28px_rgba(173,255,255,0.35)] ${
        size === "sm"
          ? "h-[46px] px-5 text-[11px]"
          : "h-[54px] pr-2.5 pl-6 text-[11px] sm:text-[12px]"
      } ${fullWidth ? "w-full" : ""}`}
    >
      <span>{label}</span>
      <span
        className={`inline-flex shrink-0 items-center justify-center rounded-full bg-[#0A0A0A] text-[#ADFFFF] transition-transform duration-300 group-hover:rotate-45 ${
          size === "sm" ? "h-7 w-7" : "h-9 w-9"
        }`}
      >
        <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
      </span>
    </Link>
  );
}

function DesignCard({
  card,
  delay = 0,
}: {
  card: DesignCardItem;
  delay?: number;
}) {
  return (
    <MotionReveal delay={delay}>
      <article className="group flex flex-col gap-[10px]">
        <Link
          href={`/eigenbau/demos/${card.slug}`}
          className="relative block aspect-[4/3] w-full overflow-hidden rounded-[30px] border border-white/10 bg-[#141414]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={card.previewImage}
            alt={`${card.name} – Designvorschau`}
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0A0A0A]/80 via-[#0A0A0A]/20 to-transparent"
          />
          {card.polished && (
            <span className="absolute top-4 left-4 rounded-full border border-[#ADFFFF]/40 bg-[#0A0A0A]/85 px-3 py-1 text-[10px] font-bold tracking-[0.06em] text-[#ADFFFF] uppercase backdrop-blur-md">
              1:1 poliert
            </span>
          )}
          <span className="absolute right-5 bottom-5 flex h-[48px] w-[48px] items-center justify-center rounded-full bg-[#ADFFFF] text-[#0A0A0A] shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-45">
            <ArrowUpRight className="h-5 w-5" strokeWidth={2.2} />
          </span>
        </Link>

        {/* Framer-style Glass Content Card */}
        <div className="flex flex-col gap-6 rounded-[30px] border border-white/[0.06] bg-white/5 p-5 transition-colors duration-300 group-hover:border-[#ADFFFF]/30 sm:p-6">
          <div className="space-y-2">
            <span className="inline-flex rounded-[39px] bg-white/10 px-3 py-0.5 text-[11px] leading-[22px] font-bold tracking-[0.04em] text-[#ADFFFF] uppercase">
              Designvorschau
            </span>
            <h3 className="font-[family-name:var(--font-unbounded)] text-[20px] leading-[26px] font-normal tracking-[-0.1px] text-white">
              {card.name}
            </h3>
            <p className="text-[15px] leading-[23px] text-white/80 sm:text-[16px] sm:leading-[24px]">
              {card.description}
            </p>
          </div>

          {/* 2-Column Signature Cyan Highlight Row (matches Framer Project Slide) */}
          <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-5">
            <div>
              <p className="font-[family-name:var(--font-unbounded)] text-[22px] leading-[28px] font-semibold tracking-[-1px] text-[#ADFFFF] sm:text-[32px] sm:leading-[34px] xl:text-[38px] xl:leading-[38px]">
                {card.metric1Title}
              </p>
              <p className="mt-1.5 text-[14px] leading-[20px] text-white/80 sm:text-[15px]">
                {card.metric1Sub}
              </p>
            </div>
            <div>
              <p className="font-[family-name:var(--font-unbounded)] text-[22px] leading-[28px] font-semibold tracking-[-1px] text-[#ADFFFF] sm:text-[32px] sm:leading-[34px] xl:text-[38px] xl:leading-[38px]">
                {card.metric2Title}
              </p>
              <p className="mt-1.5 text-[14px] leading-[20px] text-white/80 sm:text-[15px]">
                {card.metric2Sub}
              </p>
            </div>
          </div>

          {/* Clean Direct Links */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <Link
              href={`/eigenbau/demos/${card.slug}`}
              className="inline-flex h-[40px] items-center gap-1.5 rounded-full bg-[#ADFFFF] px-4 font-[family-name:var(--font-unbounded)] text-[10px] font-normal text-[#0A0A0A] uppercase transition hover:bg-[#ccffff] sm:text-[11px]"
            >
              <span>Live ansehen</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href={`/start?design=${encodeURIComponent(card.slug)}`}
              className="inline-flex h-[40px] items-center rounded-full border border-white/15 bg-white/5 px-4 font-[family-name:var(--font-unbounded)] text-[10px] font-normal text-white uppercase transition hover:border-[#ADFFFF]/60 hover:text-[#ADFFFF] sm:text-[11px]"
            >
              Dieses Design wählen
            </Link>
          </div>
        </div>
      </article>
    </MotionReveal>
  );
}

export function EigenbauHome() {
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("#start");
  const [pricingMode, setPricingMode] = useState<"kombi" | "einzel">("kombi");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [footerName, setFooterName] = useState("");
  const [footerEmail, setFooterEmail] = useState("");
  const [footerNote, setFooterNote] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function handleFooterStart(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (footerName.trim()) params.set("salon", footerName.trim());
    if (footerEmail.trim()) params.set("email", footerEmail.trim());
    const qs = params.toString();
    router.push(qs ? `/start?${qs}` : "/start");
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-[#0A0A0A] text-white">
      {/* FIXED NAVBAR */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-white/[0.06] bg-[#0A0A0A]/85 backdrop-blur-md"
            : "bg-transparent backdrop-blur-[4px]"
        }`}
      >
        <nav
          aria-label="Hauptnavigation"
          className="mx-auto flex h-[64px] max-w-[1440px] items-center justify-between px-5 lg:grid lg:h-[74px] lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:px-10"
        >
          <a
            href="#start"
            onClick={() => setActiveNav("#start")}
            className="justify-self-start font-[family-name:var(--font-inter)] text-[20px] leading-none font-extrabold tracking-[-0.045em] text-[#ADFFFF] transition-opacity hover:opacity-85 sm:text-[21px]"
          >
            MySalonify
          </a>

          {/* Center Floating Pill Nav */}
          <div className="hidden items-center justify-self-center rounded-[160px] border border-white/[0.08] bg-[#0A0A0A]/95 p-[7px] shadow-[0_8px_32px_rgba(0,0,0,0.45)] lg:flex">
            {NAV_LINKS.map((item) => {
              const active = activeNav === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setActiveNav(item.href)}
                  className={`flex h-[40px] items-center justify-center rounded-[30px] px-[16px] font-[family-name:var(--font-unbounded)] text-[11px] leading-[24px] font-normal tracking-[-0.1px] uppercase transition-colors duration-200 xl:px-[18px] xl:text-[12px] ${
                    active
                      ? "bg-white/10 text-[#ADFFFF]"
                      : "text-white hover:bg-white/[0.08] hover:text-[#ADFFFF]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          {/* Right CTA */}
          <div className="hidden justify-self-end lg:flex">
            <Link
              href="/start"
              className="inline-flex h-[42px] items-center justify-center rounded-[30px] bg-[#ADFFFF] px-5 font-[family-name:var(--font-unbounded)] text-[11px] font-normal tracking-[-0.1px] text-[#0A0A0A] uppercase transition hover:bg-[#ccffff]"
            >
              Jetzt starten
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={mobileOpen ? "Menü schließen" : "Menü öffnen"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-[40px] w-[40px] items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#ADFFFF] transition hover:bg-white/10 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        {/* Smooth Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-white/10 bg-[#0A0A0A]/98 backdrop-blur-xl lg:hidden"
            >
              <div className="flex flex-col gap-1.5 px-5 py-5">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      setActiveNav(item.href);
                      setMobileOpen(false);
                    }}
                    className="rounded-[18px] px-4 py-3 font-[family-name:var(--font-unbounded)] text-[12px] tracking-[-0.1px] text-white uppercase transition hover:bg-white/10 hover:text-[#ADFFFF]"
                  >
                    {item.label}
                  </a>
                ))}
                <Link
                  href="/start"
                  onClick={() => setMobileOpen(false)}
                  className="mt-3 flex h-[46px] items-center justify-center rounded-[30px] bg-[#ADFFFF] font-[family-name:var(--font-unbounded)] text-[12px] font-normal text-[#0A0A0A] uppercase"
                >
                  Jetzt starten
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        {/* SECTION 1 — HERO (matches Framer Section - Hero 1360px rhythm + ambient glow + ticker + media stage) */}
        <section
          id="start"
          className="relative flex flex-col items-center overflow-hidden pt-[112px] lg:pt-[150px]"
        >
          {/* Ambient Cyan Background Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[220px] bottom-0 z-0"
            style={{
              background:
                "radial-gradient(ellipse 72% 52% at 50% 52%, rgba(173, 255, 255, 0.24) 0%, rgba(104, 185, 185, 0.08) 48%, transparent 76%)",
            }}
          />

          <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-col items-center px-5 text-center lg:px-10">
            {/* Eyebrow */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center justify-center gap-2 text-[11px] leading-[22px] font-bold tracking-[0.04em] text-white uppercase"
            >
              <span className="rounded-[5px] bg-[#ADFFFF] px-2 py-0.5 text-[11px] leading-[18px] font-bold text-[#0A0A0A]">
                MySalonify
              </span>
              <span>Für Friseursalons und Barbershops</span>
            </motion.p>

            {/* Signature H1 with rotated #ADFFFF highlight & glowing circular salon photo */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 max-w-[960px] font-[family-name:var(--font-unbounded)] text-[36px] leading-[38px] font-normal tracking-[-2px] text-white sm:text-[52px] sm:leading-[52px] lg:text-[70px] lg:leading-[63px] lg:tracking-[-3px]"
            >
              <span className="sr-only">Leere Stühle bringen keinen Umsatz.</span>
              <span
                aria-hidden="true"
                className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-2 sm:gap-x-3.5 sm:gap-y-3"
              >
                <span>Leere</span>
                <span>Stühle</span>
                <span className="inline-flex rotate-[2.2deg] items-center rounded-[6px] bg-[#ADFFFF] px-3 py-1 text-[#0A0A0A] lg:px-4 lg:py-1.5">
                  <span className="-rotate-[2.2deg]">bringen</span>
                </span>
                <span className="basis-full h-0" />
                <span>keinen</span>
                <span className="inline-flex h-[48px] w-[48px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#ADFFFF] p-[3px] shadow-[0_0_28px_rgba(173,255,255,0.4)] sm:h-[68px] sm:w-[68px] lg:h-[84px] lg:w-[84px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/main-pain-craft.jpg"
                    alt=""
                    className="h-full w-full -rotate-[10deg] scale-110 rounded-full object-cover"
                  />
                </span>
                <span>Umsatz.</span>
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-[600px] text-[15px] leading-[24px] font-normal text-white/85 sm:text-[18px] sm:leading-[27px]"
            >
              Dein Salon hat Potenzial. Wir helfen dir, es besser zu nutzen: mit einer
              Website, die Vertrauen schafft, digitaler Sichtbarkeit und einem
              Buchungssystem, das rund um die Uhr für volle Stühle sorgt.
            </motion.p>

            {/* Hero CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
            >
              <CyanCtaButton
                href="/start"
                label="Mehr Buchungen für meinen Salon"
              />
              <a
                href="#designs"
                className="inline-flex h-[54px] items-center justify-center rounded-[40px] border border-white/15 bg-[#0A0A0A]/75 px-6 font-[family-name:var(--font-unbounded)] text-[11px] font-normal tracking-[-0.1px] text-white uppercase backdrop-blur-md transition hover:border-[#ADFFFF]/60 hover:text-[#ADFFFF] sm:text-[12px]"
              >
                5 Designs ansehen
              </a>
            </motion.div>
          </div>

          {/* Hero Visual Media Stage + Iconic Giant Marquee Ticker */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="relative mt-10 flex h-[340px] w-full items-center justify-center overflow-hidden sm:h-[520px] lg:mt-12 lg:h-[760px]"
          >
            {/* Giant Background Marquee Ticker */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-1/2 z-10 -translate-y-1/2 overflow-hidden opacity-90 select-none"
            >
              <div className="ms-marquee-track flex items-center gap-12 whitespace-nowrap font-[family-name:var(--font-unbounded)] text-[44px] leading-none font-normal tracking-[-2px] text-white/90 sm:text-[72px] lg:text-[96px]">
                <span>MySalonify • Für Friseursalons und Barbershops •</span>
                <span>MySalonify • Für Friseursalons und Barbershops •</span>
              </div>
            </div>

            {/* Clean Own Hero Salon Photo (0% Framer assets) */}
            <div className="relative z-20 mx-auto h-full w-full max-w-[1360px] px-4 lg:px-10">
              <div className="relative h-full w-full overflow-hidden rounded-t-[30px] border-x border-t border-white/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/main-hero.jpg"
                  alt="Moderner Barbershop und Friseursalon – MySalonify"
                  className="h-full w-full object-cover object-center opacity-85"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/25 to-[#0A0A0A]/45"
                />
              </div>
            </div>
          </motion.div>
        </section>

        {/* SECTION 2 — WEBSITE-DESIGNS (Staggered 2-Column Masonry Grid) */}
        <section
          id="designs"
          className="scroll-mt-20 mx-auto max-w-[1440px] px-5 pt-[72px] pb-[80px] lg:px-10 lg:pt-[100px] lg:pb-[110px]"
        >
          <div className="flex flex-col items-center gap-12 lg:gap-14">
            <MotionReveal className="flex flex-col items-center text-center">
              <span className="inline-flex rounded-[39px] bg-white/10 px-3.5 py-1 text-[11px] leading-[22px] font-bold tracking-[0.04em] text-[#ADFFFF] uppercase">
                Designs
              </span>
              <h2 className="mt-3 font-[family-name:var(--font-unbounded)] text-[28px] leading-[31px] font-normal tracking-[-1.8px] text-white lg:text-[40px] lg:leading-[44px]">
                Website-Designs
              </h2>
            </MotionReveal>

            <div className="grid w-full max-w-[1360px] grid-cols-1 items-start gap-[30px] lg:grid-cols-2">
              <div className="flex flex-col gap-[36px]">
                {DESIGN_CARDS_LEFT.map((card, i) => (
                  <DesignCard key={card.slug} card={card} delay={i * 0.06} />
                ))}
              </div>

              <div className="flex flex-col gap-[36px] lg:pt-[140px]">
                {DESIGN_CARDS_RIGHT.map((card, i) => (
                  <DesignCard key={card.slug} card={card} delay={i * 0.08} />
                ))}

                {/* Balance CTA Card under right column */}
                <MotionReveal delay={0.14}>
                  <div className="flex flex-col justify-between gap-6 rounded-[30px] border border-[#ADFFFF]/25 bg-gradient-to-br from-[#ADFFFF]/14 via-white/5 to-white/[0.02] p-7 sm:p-8">
                    <div className="space-y-2.5">
                      <span className="inline-flex rounded-[39px] bg-[#ADFFFF] px-3 py-1 text-[11px] font-bold tracking-[0.04em] text-[#0A0A0A] uppercase">
                        Individuell für deinen Salon
                      </span>
                      <h3 className="font-[family-name:var(--font-unbounded)] text-[22px] leading-[28px] font-normal text-white">
                        Dein Favorit ist dabei? In 5 Minuten starten.
                      </h3>
                      <p className="text-[15px] leading-[23px] text-white/75">
                        Wähle Design und Paket, beantworte kurz ein paar Fragen zu deinem
                        Salon — wir setzen alles fix und fertig für dich um.
                      </p>
                    </div>
                    <div>
                      <CyanCtaButton href="/start" label="Design direkt wählen" size="sm" />
                    </div>
                  </div>
                </MotionReveal>
              </div>
            </div>

            <CyanCtaButton href="/start" label="Design direkt wählen" />
          </div>
        </section>

        {/* SECTION 3 — ABOUT / KENNZAHLEN & WERTE (4 Overlapping Circles + 3 Value Cards + 4 Pills) */}
        <section
          id="why-us"
          className="mx-auto max-w-[1440px] px-5 py-[64px] lg:px-10 lg:py-[100px]"
        >
          <div className="mx-auto flex max-w-[1360px] flex-col items-center gap-16 lg:gap-24">
            {/* 4 Overlapping Translucent Stat Circles */}
            <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:flex lg:items-center lg:justify-center lg:gap-0">
              {STAT_CIRCLES.map((stat, idx) => (
                <MotionReveal
                  key={stat.label}
                  delay={idx * 0.07}
                  className={`${idx > 0 ? "lg:-ml-5" : ""} ${stat.offset}`}
                >
                  <div className="flex h-[165px] w-[165px] flex-col items-center justify-center rounded-full border border-white/10 bg-white/5 px-4 text-center backdrop-blur-sm transition-all duration-300 hover:border-[#ADFFFF]/40 hover:bg-white/[0.08] sm:h-[187px] sm:w-[187px]">
                    <p className="font-[family-name:var(--font-unbounded)] text-[28px] leading-[32px] font-normal tracking-[-1.2px] text-white sm:text-[36px] sm:leading-[40px]">
                      {stat.value}
                    </p>
                    <p className="mt-2 text-[12px] leading-[17px] text-white/75 sm:text-[13px] sm:leading-[19px]">
                      {stat.label}
                    </p>
                  </div>
                </MotionReveal>
              ))}
            </div>

            {/* 3 Value Cards */}
            <div className="w-full space-y-6">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {VALUE_CARDS.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <MotionReveal key={item.title} delay={idx * 0.07}>
                      <div className="flex h-full flex-col justify-between gap-6 rounded-[20px] border border-white/[0.08] bg-white/[0.03] p-6 transition-colors duration-300 hover:border-[#ADFFFF]/35">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#ADFFFF]/12 text-[#ADFFFF]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="space-y-2">
                          <h3 className="font-[family-name:var(--font-unbounded)] text-[18px] leading-[25px] font-normal text-white sm:text-[20px]">
                            {item.title}
                          </h3>
                          <p className="text-[15px] leading-[23px] text-white/75 sm:text-[16px] sm:leading-[24px]">
                            {item.body}
                          </p>
                        </div>
                      </div>
                    </MotionReveal>
                  );
                })}
              </div>

              {/* 4 Horizontal Feature Pills */}
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                {VALUE_PILLS.map((pill) => (
                  <span
                    key={pill}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[14px] text-white/85"
                  >
                    <Check className="h-4 w-4 text-[#ADFFFF]" />
                    <span>{pill}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4 — LEISTUNGEN (2x2 Dark Surface Grid #1F1D1D) */}
        <section
          id="leistungen"
          className="scroll-mt-20 mx-auto max-w-[1440px] px-5 py-[64px] lg:px-10 lg:py-[100px]"
        >
          <div className="mx-auto flex max-w-[1360px] flex-col gap-10">
            <MotionReveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <span className="inline-flex rounded-[39px] bg-white/10 px-3.5 py-1 text-[11px] leading-[22px] font-bold tracking-[0.04em] text-[#ADFFFF] uppercase">
                  Leistungen
                </span>
                <h2 className="mt-3 font-[family-name:var(--font-unbounded)] text-[28px] leading-[31px] font-normal tracking-[-1.8px] text-white lg:text-[40px] lg:leading-[44px]">
                  Alles für volle Stühle
                </h2>
              </div>
              <CyanCtaButton href="#preise" label="Jetzt Paket wählen" size="sm" />
            </MotionReveal>

            <div className="grid grid-cols-1 gap-[10px] md:grid-cols-2">
              {SERVICES.map((srv, idx) => {
                const Icon = srv.icon;
                return (
                  <MotionReveal key={srv.title} delay={idx * 0.06}>
                    <Link
                      href="/start"
                      className="group flex min-h-[290px] flex-col justify-between rounded-[30px] border border-white/[0.06] bg-[#1F1D1D] p-7 transition-all duration-300 hover:border-[#ADFFFF]/40 hover:bg-[#252323] sm:min-h-[340px] sm:p-8"
                    >
                      <div className="space-y-5">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ADFFFF]/12 text-[#ADFFFF] transition-transform duration-300 group-hover:scale-105">
                          <Icon className="h-6 w-6" />
                        </div>
                        <h3 className="font-[family-name:var(--font-unbounded)] text-[20px] leading-[26px] font-normal text-white">
                          {srv.title}
                        </h3>
                      </div>

                      <div className="mt-8 space-y-5">
                        <p className="max-w-[560px] text-[15px] leading-[24px] text-white/80 sm:text-[16px]">
                          {srv.body}
                        </p>
                        <span className="inline-flex items-center gap-2 font-[family-name:var(--font-unbounded)] text-[11px] font-normal text-white uppercase transition-colors group-hover:text-[#ADFFFF] sm:text-[12px]">
                          <span>Jetzt starten</span>
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </Link>
                  </MotionReveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 5 — PREISE (Exact MySalonify Pricing: 399 € Kombi + 29/49/149 € vs. 699 € Einzelkauf) */}
        <section
          id="preise"
          className="scroll-mt-20 mx-auto max-w-[1440px] px-5 py-[64px] lg:px-10 lg:py-[100px]"
        >
          <div className="mx-auto flex max-w-[1360px] flex-col items-center gap-10">
            <MotionReveal className="flex flex-col items-center text-center">
              <span className="inline-flex rounded-[39px] bg-white/10 px-3.5 py-1 text-[11px] leading-[22px] font-bold tracking-[0.04em] text-[#ADFFFF] uppercase">
                Preise
              </span>
              <h2 className="mt-3 max-w-[540px] font-[family-name:var(--font-unbounded)] text-[28px] leading-[31px] font-normal tracking-[-1.8px] text-white lg:text-[40px] lg:leading-[44px]">
                Klare Pakete für deinen Salon
              </h2>
            </MotionReveal>

            {/* Toggle Switch */}
            <div className="flex flex-col items-center gap-3">
              <div
                role="tablist"
                aria-label="Preismodell wählen"
                className="inline-flex items-center rounded-[35px] border border-white/10 bg-white/5 p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={pricingMode === "kombi"}
                  onClick={() => setPricingMode("kombi")}
                  className={`relative rounded-[30px] px-4 py-2 text-[11px] font-bold tracking-[0.03em] uppercase transition-colors sm:px-5 ${
                    pricingMode === "kombi"
                      ? "bg-[#ADFFFF] text-[#0A0A0A]"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  Kombi (399 € + Abo)
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={pricingMode === "einzel"}
                  onClick={() => setPricingMode("einzel")}
                  className={`relative rounded-[30px] px-4 py-2 text-[11px] font-bold tracking-[0.03em] uppercase transition-colors sm:px-5 ${
                    pricingMode === "einzel"
                      ? "bg-[#ADFFFF] text-[#0A0A0A]"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  Einzelkauf (699 €)
                </button>
              </div>
              <p className="text-center text-[14px] text-white/80 sm:text-[15px]">
                Alle Preise netto (B2B) ·{" "}
                <span className="font-semibold text-[#ADFFFF]">Monate 1–3 gratis</span>{" "}
                im Premium-Abo (12 Mon.)
              </p>
            </div>

            {/* Pricing Cards */}
            {pricingMode === "kombi" ? (
              <div className="grid w-full grid-cols-1 gap-[10px] lg:grid-cols-3">
                {KOMBI_PLANS.map((plan, idx) => (
                  <MotionReveal key={plan.id} delay={idx * 0.06} className="h-full">
                    <article
                      className={`relative flex h-full flex-col justify-between gap-7 overflow-hidden rounded-[30px] p-6 transition-all duration-300 sm:p-7 ${
                        plan.recommended
                          ? "border border-[#ADFFFF]/50 bg-white/[0.12] shadow-[0_0_40px_rgba(173,255,255,0.08)]"
                          : "border border-white/[0.08] bg-white/10 hover:border-white/25"
                      }`}
                    >
                      {plan.recommended && plan.badge && (
                        <span className="absolute top-0 right-0 rounded-bl-[16px] bg-[#ADFFFF] px-4 py-1.5 text-[11px] font-bold tracking-[0.04em] text-[#0A0A0A] uppercase">
                          {plan.badge}
                        </span>
                      )}

                      <div className="space-y-6">
                        <div className="space-y-3">
                          <span className="inline-flex rounded-[40px] bg-white/10 px-4 py-1 font-[family-name:var(--font-unbounded)] text-[11px] leading-[22px] font-normal text-white uppercase">
                            {plan.name}
                          </span>
                          <div className="flex flex-wrap items-baseline gap-1.5 pt-1">
                            <span className="font-[family-name:var(--font-unbounded)] text-[16px] font-medium text-white">
                              €
                            </span>
                            <span className="font-[family-name:var(--font-unbounded)] text-[46px] leading-[40px] font-semibold tracking-[-2.5px] text-[#ADFFFF] sm:text-[50px]">
                              {plan.price}
                            </span>
                            <span className="text-[14px] text-white/85 sm:text-[15px]">
                              {plan.suffix}
                            </span>
                          </div>
                        </div>

                        <ul className="space-y-3 border-t border-white/10 pt-5">
                          {plan.features.map((feat) => (
                            <li
                              key={feat}
                              className="flex items-start gap-2.5 text-[15px] leading-[22px] text-white/90"
                            >
                              <Check className="mt-1 h-4 w-4 shrink-0 text-[#ADFFFF]" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <CyanCtaButton
                        href={`/start?paket=${encodeURIComponent(plan.id)}`}
                        label="Paket wählen"
                        size="sm"
                        fullWidth
                      />
                    </article>
                  </MotionReveal>
                ))}
              </div>
            ) : (
              <div className="grid w-full grid-cols-1 gap-[12px] lg:grid-cols-[1fr_1.25fr]">
                <article className="relative flex flex-col justify-between gap-7 rounded-[30px] border border-[#ADFFFF]/45 bg-white/[0.12] p-7">
                  <div className="space-y-4">
                    <span className="inline-flex rounded-[40px] bg-white/10 px-4 py-1 font-[family-name:var(--font-unbounded)] text-[11px] font-normal text-white uppercase">
                      Einzelkauf ohne Abo
                    </span>
                    <div className="flex flex-wrap items-baseline gap-2 pt-1">
                      <span className="font-[family-name:var(--font-unbounded)] text-[16px] font-medium text-white">
                        €
                      </span>
                      <span className="font-[family-name:var(--font-unbounded)] text-[50px] leading-[42px] font-semibold tracking-[-2.5px] text-[#ADFFFF]">
                        699
                      </span>
                      <span className="text-[15px] text-white/85">
                        einmalig netto (0 €/Monat)
                      </span>
                    </div>
                    <p className="text-[15px] leading-[23px] text-white/80">
                      Volle Salon-Website im Wunsch-Design ohne monatliche Bindung.
                      50 % zum Start, 50 % erst bei Abnahme.
                    </p>
                  </div>
                  <CyanCtaButton
                    href="/start?paket=einzelkauf"
                    label="Einzelkauf wählen"
                    size="sm"
                    fullWidth
                  />
                </article>

                <div className="flex flex-col justify-between gap-6 rounded-[30px] border border-white/10 bg-[#1F1D1D] p-7">
                  <div className="space-y-4">
                    <span className="inline-flex rounded-[39px] bg-white/10 px-3 py-1 text-[11px] font-bold text-[#ADFFFF] uppercase">
                      Alles inklusive
                    </span>
                    <h3 className="font-[family-name:var(--font-unbounded)] text-[22px] leading-[28px] font-normal text-white">
                      Dieselbe Qualität — einmalig bezahlt, volle Freiheit.
                    </h3>
                    <ul className="space-y-3 pt-2">
                      {[
                        "Wunsch-Design komplett auf deinen Salon angepasst",
                        "Buchungslink (Treatwell, Planity, Shore, Cal.com o. ä.) eingebunden",
                        "Smartphone-optimiert, schnell & DSGVO-ready",
                        "Deine Domain bleibt zu 100 % in deinem Eigentum",
                        "Später jederzeit optional mit Pflegepaket ergänzbar",
                      ].map((row) => (
                        <li
                          key={row}
                          className="flex items-start gap-2.5 text-[15px] leading-[22px] text-white/85"
                        >
                          <Check className="mt-1 h-4 w-4 shrink-0 text-[#ADFFFF]" />
                          <span>{row}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPricingMode("kombi")}
                    className="w-fit rounded-full border border-white/15 px-5 py-2.5 font-[family-name:var(--font-unbounded)] text-[11px] text-white/85 uppercase transition hover:border-[#ADFFFF] hover:text-[#ADFFFF]"
                  >
                    ← Zurück zu den Kombi-Paketen (ab 399 €)
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* SECTION 6 — WARUM MYSALONIFY / SPECIALITIES BENTO (Exact 2x2 Asymmetric Bento) */}
        <section
          id="warum-wir"
          className="scroll-mt-20 mx-auto max-w-[1440px] px-5 py-[64px] lg:px-10 lg:py-[100px]"
        >
          <div className="mx-auto flex max-w-[1360px] flex-col gap-10">
            <MotionReveal className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
              <div>
                <span className="inline-flex rounded-[39px] bg-white/10 px-3.5 py-1 text-[11px] leading-[22px] font-bold tracking-[0.04em] text-[#ADFFFF] uppercase">
                  Warum MySalonify
                </span>
                <h2 className="mt-3 font-[family-name:var(--font-unbounded)] text-[28px] leading-[31px] font-normal tracking-[-1.8px] text-white lg:text-[40px] lg:leading-[44px]">
                  Gemacht für deinen Salon-Alltag
                </h2>
              </div>
              <p className="max-w-[460px] text-[16px] leading-[25px] text-white/80 lg:text-[18px] lg:leading-[27px]">
                Klare Abläufe, direkte Kommunikation und Ergebnisse, die man auf dem
                Handy sofort sieht.
              </p>
            </MotionReveal>

            <div className="flex flex-col gap-[10px]">
              {/* Row 1: Photo Card (1.85fr) + Dark Stat Card (1fr) */}
              <div className="grid grid-cols-1 gap-[10px] lg:grid-cols-[1.85fr_1fr]">
                <MotionReveal>
                  <div className="relative flex min-h-[380px] flex-col justify-end overflow-hidden rounded-[30px] border border-white/10 p-7 sm:min-h-[450px] sm:p-8">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/main-process.jpg"
                      alt="Salon-Website schnell umgesetzt"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/92 via-[#0A0A0A]/55 to-[#0A0A0A]/25"
                    />
                    <div className="relative z-10 space-y-2">
                      <p className="font-[family-name:var(--font-unbounded)] text-[56px] leading-[1.05] font-normal tracking-[-2.5px] text-white sm:text-[84px] lg:text-[96px]">
                        7 Tage
                      </p>
                      <p className="font-[family-name:var(--font-unbounded)] text-[18px] leading-[25px] font-normal text-white sm:text-[20px]">
                        Vom Design zur fertigen Website
                      </p>
                      <p className="max-w-[700px] pt-2 text-[15px] leading-[23px] text-white/85 sm:text-[16px]">
                        Kein monatelanges Agentur-Projekt: Du wählst dein Design, füllst
                        kurz den Fragebogen aus und gehst innerhalb einer Woche live.
                      </p>
                    </div>
                  </div>
                </MotionReveal>

                <MotionReveal delay={0.08}>
                  <div className="flex min-h-[340px] flex-col justify-between rounded-[30px] border border-white/[0.06] bg-[#1F1D1D] p-7 sm:min-h-[450px] sm:p-8">
                    <div className="space-y-2">
                      <p className="font-[family-name:var(--font-unbounded)] text-[56px] leading-[1.05] font-normal tracking-[-2.5px] text-white sm:text-[78px] xl:text-[88px]">
                        399 €
                      </p>
                      <p className="font-[family-name:var(--font-unbounded)] text-[18px] leading-[25px] font-normal text-white sm:text-[20px]">
                        Einrichtung im Kombi-Paket
                      </p>
                    </div>
                    <p className="text-[15px] leading-[24px] text-white/80 sm:text-[16px]">
                      Faire B2B-Preise ohne Agentur-Aufschläge — wahlweise mit Betreuung
                      ab 29 €/Monat oder als Einzelkauf für 699 € ohne Abo.
                    </p>
                  </div>
                </MotionReveal>
              </div>

              {/* Row 2: Image + Cyan Floating Tag Cloud (0.92fr) + Full Cyan Stat Card (1fr) */}
              <div className="grid grid-cols-1 gap-[10px] lg:grid-cols-[0.92fr_1fr]">
                <MotionReveal>
                  <div className="relative flex min-h-[380px] flex-col items-center justify-center overflow-hidden rounded-[30px] border border-white/10 p-6 sm:min-h-[450px] sm:p-8">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/main-solution-mobile.jpg"
                      alt="Mobil optimierte Salon-Website"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#0A0A0A]/58"
                    />
                    <div className="relative z-10 flex max-w-[440px] flex-wrap items-center justify-center gap-2.5">
                      {FLOATING_TAGS.map((tag, i) => (
                        <motion.span
                          key={tag.label}
                          whileHover={{ scale: 1.06, y: -3 }}
                          transition={{ type: "spring", stiffness: 360, damping: 22 }}
                          className={`inline-flex cursor-default rounded-[20px] bg-[#ADFFFF] px-4 py-2 text-[14px] font-medium text-[#0A0A0A] shadow-[0_8px_22px_rgba(0,0,0,0.35)] ${
                            i % 2 === 0 ? tag.rotate : tag.rotate
                          }`}
                        >
                          {tag.label}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </MotionReveal>

                <MotionReveal delay={0.08}>
                  <div className="flex min-h-[340px] flex-col justify-between rounded-[30px] bg-[#ADFFFF] p-7 text-[#0A0A0A] sm:min-h-[450px] sm:p-8">
                    <div className="space-y-1">
                      <p className="font-[family-name:var(--font-unbounded)] text-[18px] leading-[25px] font-normal text-[#0A0A0A] sm:text-[20px]">
                        Ohne Technik-Stress
                      </p>
                      <p className="font-[family-name:var(--font-unbounded)] text-[52px] leading-[1.05] font-normal tracking-[-2.5px] text-[#0A0A0A] sm:text-[80px] xl:text-[92px]">
                        5 Designs
                      </p>
                    </div>
                    <p className="max-w-[580px] text-[15px] leading-[24px] text-[#0A0A0A]/85 sm:text-[16px]">
                      Fünf getestete Design-Vorlagen für Barbershops, Herren- und
                      Damensalons — jede direkt live testbar und individuell anpassbar.
                    </p>
                  </div>
                </MotionReveal>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 7 — FAQ (Smooth Animated Accordion) */}
        <section
          id="faq"
          className="scroll-mt-20 mx-auto max-w-[1440px] px-5 py-[64px] lg:px-10 lg:py-[100px]"
        >
          <div className="mx-auto flex max-w-[1000px] flex-col items-center gap-12">
            <MotionReveal className="flex flex-col items-center text-center">
              <span className="inline-flex rounded-[39px] bg-white/10 px-3.5 py-1 text-[11px] leading-[22px] font-bold tracking-[0.04em] text-[#ADFFFF] uppercase">
                Häufige Fragen
              </span>
              <h2 className="mt-3 font-[family-name:var(--font-unbounded)] text-[28px] leading-[31px] font-normal tracking-[-1.8px] text-white lg:text-[40px] lg:leading-[44px]">
                Kurz &amp; klar beantwortet
              </h2>
            </MotionReveal>

            <div className="flex w-full flex-col gap-3">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className={`overflow-hidden rounded-[22px] border transition-colors duration-200 ${
                      isOpen
                        ? "border-[#ADFFFF]/35 bg-white/[0.07]"
                        : "border-white/[0.08] bg-white/[0.03] hover:border-white/20"
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                    >
                      <span className="font-[family-name:var(--font-unbounded)] text-[14px] leading-[22px] font-light text-white sm:text-[16px] sm:leading-[24px]">
                        {item.q}
                      </span>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          isOpen
                            ? "rotate-45 border-[#ADFFFF] bg-[#ADFFFF] text-[#0A0A0A]"
                            : "border-white/15 bg-white/5 text-[#ADFFFF]"
                        }`}
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="px-5 pb-5 text-[15px] leading-[24px] text-white/75 sm:px-6 sm:pb-6">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* SECTION 8 — FOOTER & CTA (Iconic Giant Display + Quick-Start Form + Contact Glass Card) */}
      <footer className="mx-auto max-w-[1440px] px-5 pt-10 pb-24 lg:px-10 lg:pt-16">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-8">
          {/* Top CTA + Form Row */}
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
            <MotionReveal>
              <div className="select-none">
                <p className="font-[family-name:var(--font-unbounded)] text-[62px] leading-[0.86] font-normal tracking-[-3px] text-white sm:text-[104px] xl:text-[142px]">
                  Jetzt
                </p>
                <p className="font-[family-name:var(--font-unbounded)] text-[62px] leading-[0.95] font-normal tracking-[-3px] text-[#ADFFFF] sm:text-[104px] xl:text-[142px]">
                  starten
                </p>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.08}>
              <form
                onSubmit={handleFooterStart}
                className="flex flex-col gap-4 rounded-[30px] border border-white/[0.08] bg-white/5 p-6 sm:p-8"
              >
                <label className="flex flex-col gap-2">
                  <span className="text-[11px] font-bold tracking-[0.06em] text-white/80 uppercase">
                    Salonname
                  </span>
                  <input
                    type="text"
                    value={footerName}
                    onChange={(e) => setFooterName(e.target.value)}
                    placeholder="z. B. Salon Schnittwerk"
                    className="h-[48px] rounded-[16px] border border-white/10 bg-[#0A0A0A]/80 px-4 text-sm text-white placeholder:text-white/35 focus:border-[#ADFFFF]/60 focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-2">
                  <span className="text-[11px] font-bold tracking-[0.06em] text-white/80 uppercase">
                    E-Mail
                  </span>
                  <input
                    type="email"
                    value={footerEmail}
                    onChange={(e) => setFooterEmail(e.target.value)}
                    placeholder="kontakt@dein-salon.de"
                    className="h-[48px] rounded-[16px] border border-white/10 bg-[#0A0A0A]/80 px-4 text-sm text-white placeholder:text-white/35 focus:border-[#ADFFFF]/60 focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-2">
                  <span className="text-[11px] font-bold tracking-[0.06em] text-white/80 uppercase">
                    Kurz-Notiz (optional)
                  </span>
                  <textarea
                    rows={3}
                    value={footerNote}
                    onChange={(e) => setFooterNote(e.target.value)}
                    placeholder="Welches Design gefällt dir? Welches Buchungssystem nutzt du?"
                    className="rounded-[16px] border border-white/10 bg-[#0A0A0A]/80 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#ADFFFF]/60 focus:outline-none"
                  />
                </label>

                <button
                  type="submit"
                  className="mt-1 inline-flex h-[50px] w-full items-center justify-center gap-2 rounded-[30px] bg-[#ADFFFF] font-[family-name:var(--font-unbounded)] text-[12px] font-normal text-[#0A0A0A] uppercase transition hover:bg-[#ccffff]"
                >
                  <span>Weiter zu /start</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </form>
            </MotionReveal>
          </div>

          {/* Middle Contact & Navigation Glass Card */}
          <div className="grid grid-cols-1 gap-8 rounded-[30px] border border-white/[0.08] bg-white/5 p-6 lg:grid-cols-[1.25fr_1fr] lg:p-8">
            <div className="flex flex-col gap-3">
              <a
                href="#faq"
                className="flex items-center gap-4 rounded-[22px] border border-white/[0.06] bg-white/5 px-5 py-5 transition hover:border-[#ADFFFF]/35"
              >
                <MessageSquareText className="h-5 w-5 shrink-0 text-[#ADFFFF]" />
                <span className="text-[15px] text-white">Häufige Fragen &amp; Ablauf</span>
              </a>
              <a
                href="mailto:Mysalonify@gmail.com"
                className="flex items-center gap-4 rounded-[22px] border border-white/[0.06] bg-white/5 px-5 py-5 transition hover:border-[#ADFFFF]/35"
              >
                <Mail className="h-5 w-5 shrink-0 text-[#ADFFFF]" />
                <span className="text-[15px] text-white">Mysalonify@gmail.com</span>
              </a>
              <Link
                href="/start"
                className="flex items-center gap-4 rounded-[22px] border border-white/[0.06] bg-white/5 px-5 py-5 transition hover:border-[#ADFFFF]/35"
              >
                <MapPin className="h-5 w-5 shrink-0 text-[#ADFFFF]" />
                <span className="text-[15px] text-white">
                  DACH-Raum · Deutschland, Österreich &amp; Schweiz
                </span>
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:pl-6">
              <div>
                <p className="font-[family-name:var(--font-unbounded)] text-[14px] font-medium text-[#ADFFFF]">
                  Navigation
                </p>
                <ul className="mt-4 space-y-2.5 text-[15px] text-white/80">
                  {NAV_LINKS.map((item) => (
                    <li key={item.href}>
                      <a href={item.href} className="transition hover:text-[#ADFFFF]">
                        {item.label}
                      </a>
                    </li>
                  ))}
                  <li>
                    <Link href="/start" className="transition hover:text-[#ADFFFF]">
                      Jetzt starten
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <p className="font-[family-name:var(--font-unbounded)] text-[14px] font-medium text-[#ADFFFF]">
                  Salon-Designs
                </p>
                <ul className="mt-4 space-y-2.5 text-[15px] text-white/80">
                  <li>
                    <Link
                      href="/eigenbau/demos/atelier-barbers"
                      className="transition hover:text-[#ADFFFF]"
                    >
                      Atelier Barbers
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/eigenbau/demos/scissor"
                      className="transition hover:text-[#ADFFFF]"
                    >
                      Scissor
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/eigenbau/demos/strop"
                      className="transition hover:text-[#ADFFFF]"
                    >
                      Strop
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/eigenbau/demos/ace-barbers"
                      className="transition hover:text-[#ADFFFF]"
                    >
                      Ace Barbers
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/eigenbau/demos/silenus"
                      className="transition hover:text-[#ADFFFF]"
                    >
                      Silenus
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom Legal & Support Strip */}
          <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-[13px] text-white/65 sm:flex-row">
            <p className="font-medium text-[#ADFFFF]">© 2026 MySalonify · DACH</p>
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
              <span className="inline-flex items-center gap-1.5 text-white/60">
                <Smartphone className="h-3.5 w-3.5 text-[#ADFFFF]" />
                <span>100 % eigener Next.js-Code</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-white/60">
                <Headphones className="h-3.5 w-3.5 text-[#ADFFFF]" />
                <span>Persönlicher DACH-Support</span>
              </span>
              <Link href="/vergleich" className="transition hover:text-[#ADFFFF]">
                Vergleich
              </Link>
              <Link href="/impressum" className="transition hover:text-[#ADFFFF]">
                Impressum
              </Link>
              <Link href="/datenschutz" className="transition hover:text-[#ADFFFF]">
                Datenschutz
              </Link>
              <Link href="/agb" className="transition hover:text-[#ADFFFF]">
                AGB
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating 1-Click Comparison Pill */}
      <EigenbauComparePill />
    </div>
  );
}
