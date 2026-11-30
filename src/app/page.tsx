import { Suspense } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Zap,
} from "lucide-react";
import { siteCopy } from "@/data/content";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SalonImage } from "@/components/SalonImage";
import { DemoGallerySection } from "@/components/DemoGallerySection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ContactForm } from "@/components/ContactForm";

export default function HomePage() {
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
                <span>{siteCopy.hero.badge}</span>
              </div>

              <h1 className="mt-6 font-serif text-4xl leading-[1.12] font-semibold tracking-tight text-stone-950 sm:text-5xl lg:text-[3.35rem]">
                {siteCopy.hero.headline}
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-stone-600 sm:text-lg">
                {siteCopy.hero.subheadline}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="#demos"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-stone-950 px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-stone-800"
                >
                  <span>{siteCopy.hero.primaryCta}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="#kontakt"
                  className="inline-flex items-center justify-center rounded-full border border-stone-300 bg-white px-7 py-3.5 text-sm font-semibold text-stone-900 transition hover:border-stone-900"
                >
                  {siteCopy.hero.secondaryCta}
                </Link>
              </div>

              <ul className="mt-8 grid gap-2.5 text-sm text-stone-700 sm:grid-cols-2">
                {siteCopy.hero.trustPoints.map((point) => (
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
                  slotId="home-hero"
                  aspectClass="aspect-[4/3]"
                  className="rounded-[1.45rem]"
                />
                <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-2xl bg-stone-50 p-3">
                    <p className="text-lg font-bold text-stone-950">5</p>
                    <p className="text-[11px] font-medium text-stone-500">
                      Live-Vorlagen
                    </p>
                  </div>
                  <div className="rounded-2xl bg-stone-50 p-3">
                    <p className="text-lg font-bold text-stone-950">3 Tage</p>
                    <p className="text-[11px] font-medium text-stone-500">
                      Erste Vorschau
                    </p>
                  </div>
                  <div className="rounded-2xl bg-amber-50 p-3">
                    <p className="text-lg font-bold text-amber-950">ab 399 €</p>
                    <p className="text-[11px] font-medium text-amber-900/80">
                      Kombi-Start
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WARUM MYSALONIFY (EHRLICHE TECHNISCHE VORTEILE) */}
        <section className="border-b border-stone-200/80 bg-white py-14">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
            <div className="flex items-start gap-4 rounded-2xl border border-stone-200/80 bg-[#FAF8F5] p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-stone-900 text-amber-400">
                <Smartphone className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-sm font-bold text-stone-950">
                  Für Smartphone-Kunden gebaut
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-stone-600">
                  Preise, Öffnungszeiten und Buchungsbutton sind auf dem Handy
                  sofort im Daumenbereich erreichbar — ohne Pinch-Zoom.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-stone-200/80 bg-[#FAF8F5] p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-stone-900 text-amber-400">
                <Zap className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-sm font-bold text-stone-950">
                  Sauberer Code statt Baukasten-Ballast
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-stone-600">
                  Keine langsamen Fremd-Skripte, keine versteckten Fremd-Badges —
                  lokal gehostete Schriften und kurze Ladezeiten.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-stone-200/80 bg-[#FAF8F5] p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-stone-900 text-amber-400">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-sm font-bold text-stone-950">
                  100 % Fair & ohne Lock-in
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-stone-600">
                  Ihre Domain gehört Ihnen. Endet ein Pflege-Abo regulär,
                  erhalten Sie auf Wunsch kostenfrei Ihren Website-Export.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ALLE 5 LIVE-DEMOS */}
        <DemoGallerySection
          eyebrow={siteCopy.demosSection.eyebrow}
          title={siteCopy.demosSection.title}
          subtitle={siteCopy.demosSection.subtitle}
          items={siteCopy.demosSection.items}
        />

        {/* PREISE & PFLEGE-ABOS */}
        <section
          id="preise"
          className="scroll-mt-20 border-y border-stone-200/80 bg-white py-20 sm:py-28"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-bold tracking-[0.2em] text-amber-800 uppercase">
                {siteCopy.pricing.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl lg:text-5xl">
                {siteCopy.pricing.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-stone-600">
                {siteCopy.pricing.subtitle}
              </p>
            </div>

            {/* Einmalpakete: 399 € vs 699 € */}
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              {siteCopy.pricing.setupPlans.map((plan) => (
                <div
                  key={plan.id}
                  className={`flex flex-col justify-between rounded-3xl border p-7 sm:p-9 ${
                    plan.highlighted
                      ? "border-stone-900 bg-stone-950 text-white shadow-xl"
                      : "border-stone-200 bg-[#FAF8F5] text-stone-900"
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          plan.highlighted
                            ? "bg-amber-400 text-stone-950"
                            : "bg-stone-200 text-stone-800"
                        }`}
                      >
                        {plan.badge}
                      </span>
                    </div>

                    <h3 className="mt-4 text-2xl font-bold">{plan.name}</h3>
                    <div className="mt-4 flex items-baseline gap-2">
                      <span className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                        {plan.price}
                      </span>
                    </div>
                    <p
                      className={`mt-1.5 text-sm ${
                        plan.highlighted ? "text-stone-300" : "text-stone-600"
                      }`}
                    >
                      {plan.priceNote}
                    </p>
                    <p
                      className={`mt-2 text-xs font-medium ${
                        plan.highlighted ? "text-amber-300" : "text-amber-800"
                      }`}
                    >
                      {plan.paymentSplit}
                    </p>

                    <ul className="mt-6 space-y-2.5 text-sm">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <Check
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              plan.highlighted
                                ? "text-amber-400"
                                : "text-emerald-700"
                            }`}
                          />
                          <span
                            className={
                              plan.highlighted ? "text-stone-200" : "text-stone-700"
                            }
                          >
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link
                      href={`/?paket=${encodeURIComponent(plan.name)}#kontakt`}
                      className={`inline-flex flex-1 items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition ${
                        plan.highlighted
                          ? "bg-amber-400 text-stone-950 hover:bg-amber-300"
                          : "bg-stone-950 text-white hover:bg-stone-800"
                      }`}
                    >
                      <span>{plan.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>

                    {plan.highlighted && stripePaymentUrl && (
                      <a
                        href={stripePaymentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/25 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                      >
                        <span>Direkt starten</span>
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Pflege-Abos: Basic 29 € / Premium 49 € / VIP 149 € */}
            <div className="mt-16">
              <div className="max-w-3xl">
                <h3 className="font-serif text-2xl font-semibold text-stone-950 sm:text-3xl">
                  {siteCopy.pricing.carePlansTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600 sm:text-base">
                  {siteCopy.pricing.carePlansSubtitle}
                </p>
              </div>

              <div className="mt-8 grid gap-6 lg:grid-cols-3">
                {siteCopy.pricing.carePlans.map((care) => (
                  <div
                    key={care.id}
                    className={`flex flex-col justify-between rounded-3xl border p-6 sm:p-7 ${
                      care.highlighted
                        ? "border-amber-500 bg-amber-50/60 shadow-md"
                        : "border-stone-200 bg-white"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-xl font-bold text-stone-950">
                          {care.name}
                        </h4>
                        {care.highlighted && (
                          <span className="rounded-full bg-stone-950 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
                            Beliebt
                          </span>
                        )}
                      </div>
                      <div className="mt-3 flex items-baseline gap-1">
                        <span className="text-3xl font-extrabold text-stone-950">
                          {care.price}
                        </span>
                        <span className="text-sm text-stone-500">
                          {care.period}
                        </span>
                      </div>
                      <p className="mt-2 rounded-lg bg-stone-900/5 px-2.5 py-1.5 text-xs font-semibold text-stone-800">
                        {care.promo}
                      </p>
                      <p className="mt-3 text-sm text-stone-600">
                        {care.description}
                      </p>

                      <ul className="mt-5 space-y-2 text-xs leading-relaxed text-stone-700 sm:text-sm">
                        {care.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      href={`/?paket=${encodeURIComponent(care.name)}#kontakt`}
                      className={`mt-6 inline-flex items-center justify-center rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                        care.highlighted
                          ? "bg-stone-950 text-white hover:bg-stone-800"
                          : "border border-stone-300 bg-white text-stone-900 hover:border-stone-900"
                      }`}
                    >
                      {care.name} anfragen
                    </Link>
                  </div>
                ))}
              </div>

              <p className="mt-6 rounded-2xl border border-stone-200 bg-[#FAF8F5] p-4 text-xs leading-relaxed text-stone-600">
                <strong>Transparenz-Hinweis:</strong>{" "}
                {siteCopy.pricing.transparencyNote} Details finden Sie jederzeit
                in unseren{" "}
                <Link href="/agb" className="underline hover:text-stone-950">
                  B2B-AGB
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        {/* ABLAUF */}
        <section id="ablauf" className="scroll-mt-20 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-bold tracking-[0.2em] text-amber-800 uppercase">
                {siteCopy.process.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl">
                {siteCopy.process.title}
              </h2>
              <p className="mt-3 text-base text-stone-600">
                {siteCopy.process.subtitle}
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {siteCopy.process.steps.map((step) => (
                <div
                  key={step.number}
                  className="rounded-3xl border border-stone-200 bg-white p-7 shadow-sm"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-stone-950 font-mono text-sm font-bold text-amber-400">
                    {step.number}
                  </span>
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

        {/* FAQ */}
        <section
          id="faq"
          className="scroll-mt-20 border-t border-stone-200/80 bg-white py-20 sm:py-28"
        >
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-xs font-bold tracking-[0.2em] text-amber-800 uppercase">
                {siteCopy.faq.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl">
                {siteCopy.faq.title}
              </h2>
            </div>

            <div className="mt-10">
              <FaqAccordion items={siteCopy.faq.items} />
            </div>
          </div>
        </section>

        {/* KONTAKT */}
        <section
          id="kontakt"
          className="scroll-mt-20 border-t border-stone-200/80 bg-[#FAF8F5] py-20 sm:py-28"
        >
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold tracking-[0.2em] text-amber-800 uppercase">
                {siteCopy.contact.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl">
                {siteCopy.contact.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-stone-600">
                {siteCopy.contact.subtitle}
              </p>

              <ul className="mt-6 space-y-3 text-sm text-stone-700">
                {siteCopy.contact.directPoints.map((pt) => (
                  <li key={pt} className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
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
                {siteCopy.brand.b2bNotice}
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
