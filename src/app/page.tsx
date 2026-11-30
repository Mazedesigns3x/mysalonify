import { Suspense } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { mainSiteCopy } from "@/data/content";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SalonImage } from "@/components/SalonImage";
import { DemoGallerySection } from "@/components/DemoGallerySection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ContactForm } from "@/components/ContactForm";

export default function HomePage() {
  const {
    hero,
    painPoints,
    solution,
    demoShowcase,
    process: processCopy,
    pricing,
    trustGuarantee,
    faq,
    contact,
  } = mainSiteCopy;

  const stripePaymentUrl =
    process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK_URL?.trim() || "";
  const whatsappNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/[^0-9]/g, "") || "";

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-stone-900">
      <SiteHeader />

      <main>
        {/* HERO SECTION */}
        <section className="relative overflow-hidden border-b border-stone-200/80 pt-12 pb-20 sm:pt-20 sm:pb-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/80 bg-amber-50 px-3.5 py-1.5 text-xs font-semibold text-amber-950">
                <Sparkles className="h-3.5 w-3.5 text-amber-700" />
                <span>{hero.eyebrow}</span>
              </div>

              <h1 className="mt-6 font-serif text-4xl leading-[1.12] font-semibold tracking-tight text-stone-950 sm:text-5xl lg:text-[3.35rem]">
                {hero.headline}
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-stone-600 sm:text-lg">
                {hero.subline}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="#demos"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-stone-950 px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-stone-800"
                >
                  <span>{hero.primaryCta}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="#kontakt"
                  className="inline-flex items-center justify-center rounded-full border border-stone-300 bg-white px-7 py-3.5 text-sm font-semibold text-stone-900 transition hover:border-stone-900"
                >
                  {hero.secondaryCta}
                </Link>
              </div>

              <ul className="mt-8 grid gap-2.5 text-sm text-stone-700 sm:grid-cols-2">
                {hero.trustBar.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-[2rem] border border-stone-200 bg-white p-3 shadow-xl">
                <SalonImage
                  slotId="main-hero"
                  aspectClass="aspect-[4/3]"
                  className="rounded-[1.45rem]"
                />
                <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-2xl bg-stone-50 p-3">
                    <p className="text-lg font-bold text-stone-950">5</p>
                    <p className="text-[11px] font-medium text-stone-500">
                      Live-Demos
                    </p>
                  </div>
                  <div className="rounded-2xl bg-stone-50 p-3">
                    <p className="text-lg font-bold text-stone-950">3 Tage</p>
                    <p className="text-[11px] font-medium text-stone-500">
                      Handy-Vorschau
                    </p>
                  </div>
                  <div className="rounded-2xl bg-amber-50 p-3">
                    <p className="text-lg font-bold text-amber-950">ab 399 €</p>
                    <p className="text-[11px] font-medium text-amber-900/80">
                      Pilot-Kombi
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PAIN POINTS (MIT BELEGTEN BRANCHENQUELLEN) */}
        <section className="border-b border-stone-200/80 bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-xs font-bold tracking-[0.2em] text-amber-800 uppercase">
                  {painPoints.eyebrow}
                </p>
                <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl">
                  {painPoints.headline}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-stone-600">
                  {painPoints.intro}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 lg:col-span-5">
                <SalonImage
                  slotId="main-pain-phone"
                  aspectClass="aspect-[4/3]"
                  className="rounded-2xl border border-stone-200"
                />
                <SalonImage
                  slotId="main-pain-craft"
                  aspectClass="aspect-[4/3]"
                  className="rounded-2xl border border-stone-200"
                />
              </div>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {painPoints.items.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between rounded-3xl border border-stone-200 bg-[#FAF8F5] p-6 sm:p-7"
                >
                  <div>
                    <span className="inline-block rounded-full bg-stone-900 px-3 py-1 text-[11px] font-semibold text-amber-300">
                      {item.badge}
                    </span>
                    <h3 className="mt-4 text-lg font-bold text-stone-950">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-stone-600">
                      {item.body}
                    </p>
                  </div>
                  <p className="mt-4 border-t border-stone-200/80 pt-3 text-xs font-semibold text-amber-900">
                    Folge: {item.impact}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-6 text-xs leading-relaxed text-stone-500">
              {painPoints.sourceNote}
            </p>
          </div>
        </section>

        {/* DIE LÖSUNG */}
        <section className="border-b border-stone-200/80 bg-[#FAF8F5] py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold tracking-[0.2em] text-amber-800 uppercase">
                {solution.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl">
                {solution.headline}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-stone-600">
                {solution.subline}
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {solution.pillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm"
                  >
                    <h3 className="text-sm font-bold text-stone-950">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-stone-600">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[2rem] border border-stone-200 bg-white p-3 shadow-lg">
                <SalonImage
                  slotId="main-solution-mobile"
                  aspectClass="aspect-[4/5]"
                  className="rounded-[1.45rem]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ALLE 5 LIVE-DEMOS */}
        <DemoGallerySection
          eyebrow={demoShowcase.eyebrow}
          headline={demoShowcase.headline}
          subline={demoShowcase.subline}
          disclaimer={demoShowcase.disclaimer}
          cardCta={demoShowcase.cardCta}
          selectCta={demoShowcase.selectCta}
          demos={demoShowcase.demos}
        />

        {/* ABLAUF */}
        <section
          id="ablauf"
          className="scroll-mt-20 border-t border-stone-200/80 bg-white py-20 sm:py-28"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-xs font-bold tracking-[0.2em] text-amber-800 uppercase">
                  {processCopy.eyebrow}
                </p>
                <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl">
                  {processCopy.headline}
                </h2>
                <p className="mt-3 text-base text-stone-600">
                  {processCopy.subline}
                </p>
              </div>
              <div className="lg:col-span-5">
                <SalonImage
                  slotId="main-process"
                  aspectClass="aspect-[16/10]"
                  className="rounded-3xl border border-stone-200"
                />
              </div>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {processCopy.steps.map((step) => (
                <div
                  key={step.step}
                  className="rounded-3xl border border-stone-200 bg-[#FAF8F5] p-7"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-stone-950 font-mono text-sm font-bold text-amber-400">
                      {step.step}
                    </span>
                    <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-950">
                      {step.duration}
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-stone-950">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-stone-600">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PREISE & PFLEGE-ABOS */}
        <section
          id="preise"
          className="scroll-mt-20 border-y border-stone-200/80 bg-[#FAF8F5] py-20 sm:py-28"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-bold tracking-[0.2em] text-amber-800 uppercase">
                {pricing.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl lg:text-5xl">
                {pricing.headline}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-stone-600">
                {pricing.subline}
              </p>
              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-50 px-4 py-1.5 text-xs font-semibold text-amber-950">
                <Sparkles className="h-3.5 w-3.5 text-amber-700" />
                <span>{pricing.pilotBadge}</span>
              </div>
            </div>

            {/* Immer inklusive */}
            <div className="mt-8 rounded-3xl border border-stone-200 bg-white p-6 sm:p-7">
              <p className="text-xs font-bold tracking-[0.18em] text-stone-500 uppercase">
                In jeder MySalonify-Website enthalten
              </p>
              <ul className="mt-4 grid gap-3 text-sm text-stone-700 md:grid-cols-2 lg:grid-cols-3">
                {pricing.includedInEveryWebsite.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Alle 4 Preisoptionen (Basic 29 €, Premium 49 €, VIP 149 €, Einzelkauf 699 €) */}
            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {pricing.options.map((opt) => (
                <div
                  key={opt.id}
                  className={`flex flex-col justify-between rounded-3xl border p-6 sm:p-7 ${
                    opt.recommended
                      ? "border-stone-900 bg-stone-950 text-white shadow-xl"
                      : "border-stone-200 bg-white text-stone-900 shadow-sm"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[11px] font-bold tracking-wider uppercase ${
                          opt.recommended ? "text-amber-300" : "text-stone-500"
                        }`}
                      >
                        {opt.category}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          opt.recommended
                            ? "bg-amber-400 text-stone-950"
                            : "bg-stone-100 text-stone-800"
                        }`}
                      >
                        {opt.badge}
                      </span>
                    </div>

                    <h3 className="mt-4 text-xl font-bold">{opt.name}</h3>
                    <p className="mt-4 text-3xl font-extrabold tracking-tight">
                      {opt.oneTimePriceEurNet} €
                    </p>
                    <p
                      className={`text-xs ${
                        opt.recommended ? "text-stone-300" : "text-stone-500"
                      }`}
                    >
                      {opt.oneTimeLabel}
                    </p>
                    <p
                      className={`mt-2 rounded-xl px-3 py-2 text-xs font-semibold ${
                        opt.recommended
                          ? "bg-white/10 text-amber-300"
                          : "bg-amber-50 text-amber-950"
                      }`}
                    >
                      {opt.monthlyLabel}
                    </p>
                    <p
                      className={`mt-2.5 text-xs leading-relaxed ${
                        opt.recommended ? "text-stone-300" : "text-stone-600"
                      }`}
                    >
                      {opt.promoNote}
                    </p>

                    <ul className="mt-5 space-y-2.5 text-xs leading-relaxed">
                      {opt.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <Check
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              opt.recommended
                                ? "text-amber-400"
                                : "text-emerald-700"
                            }`}
                          />
                          <span
                            className={
                              opt.recommended ? "text-stone-200" : "text-stone-700"
                            }
                          >
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 space-y-2">
                    <Link
                      href={`/?paket=${encodeURIComponent(opt.name)}#kontakt`}
                      className={`inline-flex w-full items-center justify-center gap-1.5 rounded-full px-5 py-3 text-sm font-semibold transition ${
                        opt.recommended
                          ? "bg-amber-400 text-stone-950 hover:bg-amber-300"
                          : "bg-stone-950 text-white hover:bg-stone-800"
                      }`}
                    >
                      <span>{opt.cta}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>

                    {opt.recommended && stripePaymentUrl && (
                      <a
                        href={stripePaymentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-white/25 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-white/10"
                      >
                        <span>Direkt über Stripe starten</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-6 rounded-2xl border border-stone-200 bg-white p-4 text-xs leading-relaxed text-stone-600">
              {pricing.footnote} Details finden Sie in unseren{" "}
              <Link href="/agb" className="underline hover:text-stone-950">
                B2B-AGB
              </Link>
              .
            </p>
          </div>
        </section>

        {/* VERTRAUEN & GARANTIE */}
        <section className="border-b border-stone-200/80 bg-white py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-5">
              <SalonImage
                slotId="main-trust"
                aspectClass="aspect-[4/3]"
                className="rounded-3xl border border-stone-200 shadow-md"
              />
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-bold tracking-[0.2em] text-amber-800 uppercase">
                {trustGuarantee.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl">
                {trustGuarantee.headline}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-stone-600">
                {trustGuarantee.subline}
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {trustGuarantee.promises.map((p) => (
                  <div
                    key={p.title}
                    className="rounded-2xl border border-stone-200 bg-[#FAF8F5] p-5"
                  >
                    <div className="flex items-center gap-2 text-stone-950">
                      <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-700" />
                      <h3 className="text-sm font-bold">{p.title}</h3>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-stone-600">
                      {p.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-20 bg-[#FAF8F5] py-20 sm:py-28">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-xs font-bold tracking-[0.2em] text-amber-800 uppercase">
                {faq.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl">
                {faq.headline}
              </h2>
            </div>

            <div className="mt-10">
              <FaqAccordion items={faq.items} />
            </div>
          </div>
        </section>

        {/* KONTAKT */}
        <section
          id="kontakt"
          className="scroll-mt-20 border-t border-stone-200/80 bg-white py-20 sm:py-28"
        >
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold tracking-[0.2em] text-amber-800 uppercase">
                {contact.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl">
                {contact.headline}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-stone-600">
                {contact.subline}
              </p>

              <ul className="mt-6 space-y-3 text-sm text-stone-700">
                {hero.trustBar.slice(0, 3).map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              {whatsappNumber && (
                <div className="mt-7">
                  <a
                    href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                      "Hallo MySalonify-Team, ich interessiere mich für eine neue Salon-Website."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-emerald-600 bg-emerald-50 px-5 py-2.5 text-sm font-semibold text-emerald-900 transition hover:bg-emerald-100"
                  >
                    <span>Direkt per WhatsApp schreiben</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              )}

              <p className="mt-6 text-xs text-stone-500">
                B2B-Angebot ausschließlich für gewerbliche Kunden (§ 14 BGB).
              </p>
            </div>

            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="rounded-3xl border border-stone-200 bg-white p-8 text-sm text-stone-500">
                    Kontaktformular wird geladen …
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
