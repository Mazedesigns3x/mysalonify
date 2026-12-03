"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Clock3,
  Columns2,
  ExternalLink,
  Layers,
  Monitor,
  Smartphone,
  Sparkles,
} from "lucide-react";

interface CompareItem {
  id: string;
  title: string;
  subtitle: string;
  originalUrl: string;
  eigenbauUrl: string;
  polished: boolean;
  statusText: string;
  note: string;
}

const COMPARE_PAGES: CompareItem[] = [
  {
    id: "home",
    title: "MySalonify Hauptseite",
    subtitle: "Landingpage · Hero, 5 Designs, Leistungen, Preise, Bento, FAQ & Footer",
    originalUrl: "/",
    eigenbauUrl: "/eigenbau",
    polished: true,
    statusText: "1:1 poliert (bereit zur Prüfung)",
    note: "Komplett eigener Next.js/React-Code mit Motion-Animationen, echten MySalonify-Preisen (399 €/699 € + 29/49/149 €) & /start-Verknüpfung.",
  },
  {
    id: "atelier-barbers",
    title: "Demo 1 · Atelier Barbers",
    subtitle: "Dark & Gold Barbershop · Bebas Neue + Playfair Display",
    originalUrl: "/demos/atelier-barbers",
    eigenbauUrl: "/eigenbau/demos/atelier-barbers",
    polished: true,
    statusText: "1:1 poliert (bereit zur Prüfung)",
    note: "Exakter Nachbau von Hero + Gold-Ring, Trust-Leiste, 4 Angebot-Karten, Studio-Sektion, Beispielstimmen, Standort & Mobile-Menü.",
  },
  {
    id: "scissor",
    title: "Demo 2 · Scissor",
    subtitle: "Helles Editorial-Studio für Schnitt & Farbe",
    originalUrl: "/demos/scissor",
    eigenbauUrl: "/eigenbau/demos/scissor",
    polished: true,
    statusText: "1:1 poliert (bereit zur Prüfung)",
    note: "1:1 Nachbau aller 11 Sektionen inkl. Hero-Karussell, 5 Expansions-Karten, 4 Leistungs-Akkordeons, Vorher/Nachher-Slider, 4er-Team, Lookbook & FAQ.",
  },
  {
    id: "strop",
    title: "Demo 3 · Strop",
    subtitle: "Obsidian & Signal-Orange Barbershop",
    originalUrl: "/demos/strop",
    eigenbauUrl: "/eigenbau/demos/strop",
    polished: true,
    statusText: "1:1 poliert (bereit zur Prüfung)",
    note: "1:1 Nachbau inkl. 4-Stühle-Panel, 6 Leistungen mit Fotos, 4 Aufsätzen (#3–#0), Cream-Inversion Team, 9 Looks, 8 Bewertungen & FAQ.",
  },
  {
    id: "ace-barbers",
    title: "Demo 4 · Ace Barbers",
    subtitle: "Kontraststarker Klassik-Herrensalon",
    originalUrl: "/demos/ace-barbers",
    eigenbauUrl: "/eigenbau/demos/ace-barbers",
    polished: true,
    statusText: "1:1 poliert (bereit zur Prüfung)",
    note: "1:1 Nachbau inkl. Playfair-Display Typografie, 8 Leistungen, 6er-Lightbox-Galerie, 6er-Team, 01–03 Highlights & 3-Schritte-Terminwahl.",
  },
  {
    id: "silenus",
    title: "Demo 5 · Silenus",
    subtitle: "Charcoal & Bronze Grooming & Bartkultur",
    originalUrl: "/demos/silenus",
    eigenbauUrl: "/eigenbau/demos/silenus",
    polished: true,
    statusText: "1:1 poliert (bereit zur Prüfung)",
    note: "1:1 Nachbau inkl. Bayon-Bronze-Typografie, 3-Foto-Story, 6 Bild-Leistungskarten, 4er-Team, Stimmen-Split, FAQ & Terminformular.",
  },
];

export function VergleichClient() {
  const [selectedId, setSelectedId] = useState<string>("home");
  const [viewMode, setViewMode] = useState<"side-by-side" | "tabs">("side-by-side");
  const [activeTab, setActiveTab] = useState<"eigenbau" | "original">("eigenbau");
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");

  const current =
    COMPARE_PAGES.find((p) => p.id === selectedId) ?? COMPARE_PAGES[0];

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0A0A0A]/92 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1520px] flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="font-[family-name:var(--font-inter)] text-[20px] font-extrabold tracking-[-0.045em] text-[#ADFFFF]">
              MySalonify
            </span>
            <span className="rounded-full border border-[#ADFFFF]/35 bg-[#ADFFFF]/10 px-2.5 py-0.5 text-[11px] font-bold tracking-[0.06em] text-[#ADFFFF] uppercase">
              Interner Vergleich · noindex
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/85 transition hover:border-white/35 hover:text-white"
            >
              <span>Original (/)</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <Link
              href="/eigenbau"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#ADFFFF] px-3.5 py-1.5 text-xs font-bold text-[#0A0A0A] transition hover:bg-[#ccffff]"
            >
              <span>Eigenbau öffnen</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/start"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/85 transition hover:border-[#ADFFFF]/60 hover:text-[#ADFFFF]"
            >
              <span>Bestell-Flow (/start)</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1520px] space-y-10 px-4 py-8 sm:px-8 sm:py-10">
        {/* Intro */}
        <section className="rounded-[26px] border border-white/10 bg-white/[0.04] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl space-y-3">
              <p className="inline-flex items-center gap-1.5 rounded-full bg-[#ADFFFF]/15 px-3 py-1 text-[11px] font-bold tracking-[0.06em] text-[#ADFFFF] uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                Paket 1 · Qualität vor Masse
              </p>
              <h1 className="font-[family-name:var(--font-unbounded)] text-2xl leading-tight font-normal tracking-[-0.04em] text-white sm:text-4xl">
                Original-Vorschau (Framer) vs. Eigenbau (100 % eigener Code)
              </h1>
              <p className="text-sm leading-relaxed text-white/75 sm:text-base">
                Hier kannst du alle 6 Seiten direkt miteinander vergleichen. Die{" "}
                <strong className="text-white">Hauptseite</strong> und{" "}
                <strong className="text-white">Atelier Barbers</strong> sind bereits 1:1
                nachgebaut und poliert — komplett ohne Framer-Code, ohne{" "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs text-[#ADFFFF]">
                  /mirror/
                </code>
                -Dateien und mit 0 € Framer-Kosten. Nach deiner Freigabe polieren wir die
                übrigen 4 Designs in Paket 2.
              </p>
            </div>

            <div className="grid shrink-0 grid-cols-2 gap-3 sm:flex">
              <div className="rounded-2xl border border-[#ADFFFF]/25 bg-[#ADFFFF]/10 px-4 py-3">
                <p className="font-[family-name:var(--font-unbounded)] text-xl font-semibold text-[#ADFFFF]">
                  2 / 6
                </p>
                <p className="mt-0.5 text-[11px] text-white/80">1:1 poliert (Paket 1)</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                <p className="font-[family-name:var(--font-unbounded)] text-xl font-semibold text-white">
                  0 €
                </p>
                <p className="mt-0.5 text-[11px] text-white/70">Framer-Kosten im Eigenbau</p>
              </div>
            </div>
          </div>
        </section>

        {/* Overview Table / Cards of all 6 pages */}
        <section aria-label="Übersicht aller 6 Seiten" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-[family-name:var(--font-unbounded)] text-lg font-normal text-white sm:text-xl">
              Alle 6 Seiten im Überblick
            </h2>
            <span className="text-xs text-white/55">
              Klick auf eine Karte lädt sie direkt unten im Live-Vergleich
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {COMPARE_PAGES.map((item) => {
              const isSelected = item.id === current.id;
              return (
                <article
                  key={item.id}
                  onClick={() => setSelectedId(item.id)}
                  className={`cursor-pointer rounded-[22px] border p-5 transition-all ${
                    isSelected
                      ? "border-[#ADFFFF]/60 bg-[#ADFFFF]/[0.08] shadow-[0_0_32px_rgba(173,255,255,0.08)]"
                      : "border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.05]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-[family-name:var(--font-unbounded)] text-base font-normal text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs text-white/60">{item.subtitle}</p>
                    </div>
                  </div>

                  <div className="mt-3">
                    {item.polished ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-400/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {item.statusText}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/30 bg-amber-300/10 px-2.5 py-1 text-[11px] font-medium text-amber-200">
                        <Clock3 className="h-3.5 w-3.5" />
                        {item.statusText}
                      </span>
                    )}
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-white/70">{item.note}</p>

                  <div
                    className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/10 pt-3.5"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <a
                      href={item.originalUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-white/90 transition hover:border-white/40 hover:text-white"
                    >
                      <span>Original-Vorschau (Framer)</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>

                    <Link
                      href={item.eigenbauUrl}
                      target="_blank"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#ADFFFF] px-3 py-1.5 text-[11px] font-bold text-[#0A0A0A] transition hover:bg-[#ccffff]"
                    >
                      <span>Eigenbau (eigener Code)</span>
                      <ExternalLink className="h-3 w-3" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedId(item.id);
                        document
                          .getElementById("live-vergleich")
                          ?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="ml-auto rounded-full border border-[#ADFFFF]/35 px-2.5 py-1.5 text-[11px] font-semibold text-[#ADFFFF] transition hover:bg-[#ADFFFF]/15"
                    >
                      Hier vergleichen ↓
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Interactive Side-by-Side / 1-Click Tab Viewer */}
        <section
          id="live-vergleich"
          className="scroll-mt-20 space-y-4 rounded-[26px] border border-white/10 bg-[#121212] p-4 sm:p-6"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-4 xl:flex-row xl:items-center">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-[family-name:var(--font-unbounded)] text-base font-normal text-white sm:text-lg">
                  Live-Vergleich: {current.title}
                </h2>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    current.polished
                      ? "bg-emerald-400/15 text-emerald-300"
                      : "bg-amber-300/15 text-amber-200"
                  }`}
                >
                  {current.statusText}
                </span>
              </div>
              <p className="text-xs text-white/60">
                Original: <code className="text-white/85">{current.originalUrl}</code> ·
                Eigenbau: <code className="text-[#ADFFFF]">{current.eigenbauUrl}</code>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* View mode */}
              <div className="inline-flex rounded-full border border-white/10 bg-black/50 p-1">
                <button
                  type="button"
                  onClick={() => setViewMode("side-by-side")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                    viewMode === "side-by-side"
                      ? "bg-[#ADFFFF] text-[#0A0A0A]"
                      : "text-white/75 hover:text-white"
                  }`}
                >
                  <Columns2 className="h-3.5 w-3.5" />
                  <span>Nebeneinander</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("tabs")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                    viewMode === "tabs"
                      ? "bg-[#ADFFFF] text-[#0A0A0A]"
                      : "text-white/75 hover:text-white"
                  }`}
                >
                  <Layers className="h-3.5 w-3.5" />
                  <span>1-Klick-Umschalter</span>
                </button>
              </div>

              {/* Viewport */}
              <div className="inline-flex rounded-full border border-white/10 bg-black/50 p-1">
                <button
                  type="button"
                  onClick={() => setDevice("desktop")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                    device === "desktop"
                      ? "bg-white/15 text-white"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  <Monitor className="h-3.5 w-3.5" />
                  <span>Desktop</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDevice("mobile")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                    device === "mobile"
                      ? "bg-white/15 text-white"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" />
                  <span>Handy (390px)</span>
                </button>
              </div>
            </div>
          </div>

          {/* Quick Page Selector Pills */}
          <div className="flex flex-wrap gap-1.5">
            {COMPARE_PAGES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                  item.id === current.id
                    ? "bg-[#ADFFFF] font-bold text-[#0A0A0A]"
                    : "border border-white/10 bg-white/5 text-white/75 hover:border-white/25 hover:text-white"
                }`}
              >
                {item.title}
              </button>
            ))}
          </div>

          {/* Tab Bar when in 1-Click Tab mode */}
          {viewMode === "tabs" && (
            <div className="flex items-center justify-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => setActiveTab("original")}
                className={`rounded-full px-5 py-2 text-xs font-bold transition ${
                  activeTab === "original"
                    ? "bg-amber-300 text-[#0A0A0A]"
                    : "border border-white/15 bg-white/5 text-white/80 hover:text-white"
                }`}
              >
                Original-Vorschau (Framer) · {current.originalUrl}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("eigenbau")}
                className={`rounded-full px-5 py-2 text-xs font-bold transition ${
                  activeTab === "eigenbau"
                    ? "bg-[#ADFFFF] text-[#0A0A0A]"
                    : "border border-white/15 bg-white/5 text-white/80 hover:text-white"
                }`}
              >
                Eigenbau (100 % eigener Code) · {current.eigenbauUrl}
              </button>
            </div>
          )}

          {/* Iframe Container */}
          {viewMode === "side-by-side" ? (
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {/* Left: Original */}
              <div className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-black">
                <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs">
                  <span className="font-semibold text-amber-200">
                    Original-Vorschau (Framer)
                  </span>
                  <a
                    href={current.originalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-white/70 hover:text-white"
                  >
                    <span>Vollbild</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
                <div className="flex justify-center bg-[#080808] p-2">
                  <iframe
                    key={`orig-${current.id}`}
                    src={current.originalUrl}
                    title={`Original-Vorschau ${current.title}`}
                    className={`h-[760px] rounded-xl border border-white/10 bg-[#0A0A0A] transition-all ${
                      device === "mobile" ? "w-[390px]" : "w-full"
                    }`}
                  />
                </div>
              </div>

              {/* Right: Eigenbau */}
              <div className="flex flex-col overflow-hidden rounded-2xl border border-[#ADFFFF]/30 bg-black">
                <div className="flex items-center justify-between border-b border-[#ADFFFF]/20 bg-[#ADFFFF]/[0.07] px-4 py-2.5 text-xs">
                  <span className="font-semibold text-[#ADFFFF]">
                    Eigenbau (100 % eigener Code)
                  </span>
                  <Link
                    href={current.eigenbauUrl}
                    target="_blank"
                    className="inline-flex items-center gap-1 text-[#ADFFFF] hover:underline"
                  >
                    <span>Vollbild</span>
                    <ExternalLink className="h-3 w-3" />
                  </Link>
                </div>
                <div className="flex justify-center bg-[#080808] p-2">
                  <iframe
                    key={`eig-${current.id}`}
                    src={current.eigenbauUrl}
                    title={`Eigenbau ${current.title}`}
                    className={`h-[760px] rounded-xl border border-white/10 bg-[#0A0A0A] transition-all ${
                      device === "mobile" ? "w-[390px]" : "w-full"
                    }`}
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="flex justify-center rounded-2xl border border-white/10 bg-[#080808] p-3">
              <div className={device === "mobile" ? "w-[390px]" : "w-full"}>
                <iframe
                  key={`tab-orig-${current.id}`}
                  src={current.originalUrl}
                  title={`Original-Vorschau ${current.title}`}
                  className={`h-[800px] w-full rounded-xl border border-white/10 bg-[#0A0A0A] ${
                    activeTab === "original" ? "block" : "hidden"
                  }`}
                />
                <iframe
                  key={`tab-eig-${current.id}`}
                  src={current.eigenbauUrl}
                  title={`Eigenbau ${current.title}`}
                  className={`h-[800px] w-full rounded-xl border border-[#ADFFFF]/30 bg-[#0A0A0A] ${
                    activeTab === "eigenbau" ? "block" : "hidden"
                  }`}
                />
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
