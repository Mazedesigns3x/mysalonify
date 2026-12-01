"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clipboard,
  ClipboardCheck,
  CreditCard,
  ExternalLink,
  FileText,
  Mail,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  DesignSlug,
  formatEur,
  getWhatsAppContactLink,
  isDesignSlug,
  isPackageId,
  PackageId,
  START_DESIGN_MAP,
  START_DESIGNS,
  START_PACKAGE_MAP,
  START_PACKAGES,
  StartStep,
  TAX_NOTE,
} from "@/lib/start-config";
import type { PublicPaymentConfig } from "@/lib/start-server";

interface OrderReceipt {
  reference: string;
  deliveryMode: "live" | "dry-run";
  effectivePaymentMode: "invoice" | "stripe";
  stripeCheckoutUrl: string | null;
  pricing: {
    packageId: PackageId;
    packageName: string;
    oneTimePriceEurNet: number;
    depositAmountEurNet: number;
    finalPaymentEurNet: number;
    monthlyPriceEurNet: number;
    monthlyLabel: string;
    promoNote: string;
    taxNote: string;
  };
  design: {
    slug: DesignSlug;
    name: string;
    sampleBrand: string;
  };
  resumeUrl: string;
  createdAt: string;
}

interface OnboardingReceipt {
  reference: string;
  deliveryMode: "live" | "dry-run";
  submittedAt: string;
  teamHandoffMarkdown: string;
  cockpitRowTsv: string;
}

interface StartDraftState {
  step: StartStep;
  design: DesignSlug;
  packageId: PackageId;
  reference: string;
  // Step 2 customer fields
  salonName: string;
  contactName: string;
  email: string;
  phone: string;
  city: string;
  confirmB2B: boolean;
  acceptLegal: boolean;
  // Step 3 / 16-field questionnaire fields
  approvalContactNote: string;
  streetAddress: string;
  openingHours: string;
  salonHighlight: string;
  servicesAndPrices: string;
  bookingToolOrLink: string;
  socialOrGoogleLink: string;
  reviewsLink: string;
  desiredDomain: string;
  colorPreference: "keep-design" | "custom-colors";
  customColors: string;
  mediaLinkOrNote: string;
  mediaViaWhatsApp: boolean;
  noPhotosYet: boolean;
  extraNotes: string;
  // Receipts
  orderReceipt: OrderReceipt | null;
  onboardingReceipt: OnboardingReceipt | null;
}

export interface StartInitialParams {
  design?: DesignSlug;
  packageId?: PackageId;
  step?: StartStep | null;
  ref?: string;
  salon?: string;
}

const STORAGE_KEY = "mysalonify_start_funnel_v1";

function buildDefaultState(initial: StartInitialParams): StartDraftState {
  return {
    step: initial.step ?? "1",
    design: initial.design ?? "atelier-barbers",
    packageId: initial.packageId ?? "kombi-premium",
    reference: initial.ref ?? "",
    salonName: initial.salon ?? "",
    contactName: "",
    email: "",
    phone: "",
    city: "",
    confirmB2B: false,
    acceptLegal: false,
    approvalContactNote: "",
    streetAddress: "",
    openingHours: "",
    salonHighlight: "",
    servicesAndPrices: "",
    bookingToolOrLink: "",
    socialOrGoogleLink: "",
    reviewsLink: "",
    desiredDomain: "",
    colorPreference: "keep-design",
    customColors: "",
    mediaLinkOrNote: "",
    mediaViaWhatsApp: true,
    noPhotosYet: false,
    extraNotes: "",
    orderReceipt: null,
    onboardingReceipt: null,
  };
}

// External sessionStorage-backed store so React 19 ESLint stays clean (no setState in useEffect)
// and SSR/hydration snapshots stay referentially stable.
type Listener = () => void;

function createDraftStore(initial: StartInitialParams) {
  const serverSnapshot = buildDefaultState(initial);
  let clientSnapshot: StartDraftState | null = null;
  const listeners = new Set<Listener>();

  function loadInitialClient(): StartDraftState {
    if (typeof window === "undefined") return serverSnapshot;
    let base = { ...serverSnapshot };
    try {
      const raw = window.sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<StartDraftState>;
        base = {
          ...base,
          ...parsed,
          design: isDesignSlug(parsed.design) ? parsed.design : base.design,
          packageId: isPackageId(parsed.packageId) ? parsed.packageId : base.packageId,
        };
      }
    } catch {
      // ignore corrupted storage
    }

    // Explicit URL query params always win over cached sessionStorage
    if (initial.design) base.design = initial.design;
    if (initial.packageId) base.packageId = initial.packageId;
    if (initial.step) base.step = initial.step;
    if (initial.ref) base.reference = initial.ref;
    if (initial.salon) base.salonName = initial.salon;

    return base;
  }

  return {
    subscribe(listener: Listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    getServerSnapshot() {
      return serverSnapshot;
    },
    getClientSnapshot() {
      if (!clientSnapshot) {
        clientSnapshot = loadInitialClient();
      }
      return clientSnapshot;
    },
    update(patch: Partial<StartDraftState> | ((prev: StartDraftState) => StartDraftState)) {
      const prev = clientSnapshot ?? loadInitialClient();
      const next = typeof patch === "function" ? patch(prev) : { ...prev, ...patch };
      clientSnapshot = next;
      try {
        window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // storage quota or private mode
      }
      listeners.forEach((l) => l());
    },
    reset() {
      clientSnapshot = { ...serverSnapshot, step: "1", orderReceipt: null, onboardingReceipt: null, reference: "" };
      try {
        window.sessionStorage.removeItem(STORAGE_KEY);
      } catch {
        // ignore
      }
      listeners.forEach((l) => l());
    },
  };
}

export function StartFunnelClient({
  initialParams,
  paymentConfig,
}: {
  initialParams: StartInitialParams;
  paymentConfig: PublicPaymentConfig;
}) {
  const [store] = useState(() => createDraftStore(initialParams));
  const draft = useSyncExternalStore(
    store.subscribe,
    store.getClientSnapshot,
    store.getServerSnapshot
  );

  const [honeypot, setHoneypot] = useState("");
  const [orderSubmitting, setOrderSubmitting] = useState(false);
  const [orderError, setOrderError] = useState("");
  const [orderFieldErrors, setOrderFieldErrors] = useState<Record<string, string>>({});
  const orderSubmitLockRef = useRef(false);

  const [onboardingSubmitting, setOnboardingSubmitting] = useState(false);
  const [onboardingError, setOnboardingError] = useState("");
  const [onboardingFieldErrors, setOnboardingFieldErrors] = useState<Record<string, string>>({});
  const onboardingSubmitLockRef = useRef(false);

  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const selectedDesign = START_DESIGN_MAP[draft.design];
  const selectedPackage = START_PACKAGE_MAP[draft.packageId];
  const kombiPackages = START_PACKAGES.filter((p) => p.group === "kombi");
  const einzelPackage = START_PACKAGE_MAP.einzelkauf;
  const activeStripeUrl = paymentConfig.stripeLinks[draft.packageId];
  const isStripeActiveForSelected =
    paymentConfig.configuredMode === "stripe" && Boolean(activeStripeUrl);

  const activeReference =
    draft.orderReceipt?.reference || draft.onboardingReceipt?.reference || draft.reference;

  function scrollTopSmooth() {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function goToStep(step: StartStep) {
    store.update({ step });
    scrollTopSmooth();
  }

  async function copyText(key: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((cur) => (cur === key ? null : cur)), 2200);
    } catch {
      // ignore clipboard error in restricted browser
    }
  }

  async function handleOrderSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (orderSubmitLockRef.current || orderSubmitting || draft.orderReceipt) return;

    const errs: Record<string, string> = {};
    if (draft.salonName.trim().length < 2) {
      errs.salonName = "Bitte gib den Namen deines Salons an.";
    }
    if (draft.contactName.trim().length < 2) {
      errs.contactName = "Bitte gib deinen Vor- und Nachnamen an.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(draft.email.trim())) {
      errs.email = "Bitte gib eine gültige E-Mail-Adresse an.";
    }
    if (draft.phone.replace(/[^\d+]/g, "").length < 6) {
      errs.phone = "Bitte gib deine Telefon- oder WhatsApp-Nummer an.";
    }
    if (draft.city.trim().length < 2) {
      errs.city = "Bitte gib deine Stadt an.";
    }
    if (!draft.confirmB2B) {
      errs.confirmB2B =
        "Bitte bestätige, dass du als Gewerbetreibender / Salon bestellst.";
    }
    if (!draft.acceptLegal) {
      errs.acceptLegal = "Bitte akzeptiere AGB und Datenschutz.";
    }

    if (Object.keys(errs).length > 0) {
      setOrderFieldErrors(errs);
      setOrderError(Object.values(errs)[0]);
      return;
    }

    setOrderFieldErrors({});
    setOrderError("");
    orderSubmitLockRef.current = true;
    setOrderSubmitting(true);

    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          design: draft.design,
          packageId: draft.packageId,
          salonName: draft.salonName,
          contactName: draft.contactName,
          email: draft.email,
          phone: draft.phone,
          city: draft.city,
          confirmB2B: draft.confirmB2B,
          acceptLegal: draft.acceptLegal,
          website: honeypot,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setOrderError(data.error || "Bestellung konnte nicht gesendet werden.");
        if (data.fieldErrors) setOrderFieldErrors(data.fieldErrors);
        orderSubmitLockRef.current = false;
        setOrderSubmitting(false);
        return;
      }

      const receipt: OrderReceipt = {
        reference: data.reference,
        deliveryMode: data.deliveryMode,
        effectivePaymentMode: data.effectivePaymentMode,
        stripeCheckoutUrl: data.stripeCheckoutUrl ?? null,
        pricing: data.pricing,
        design: data.design,
        resumeUrl: data.resumeUrl,
        createdAt: data.createdAt,
      };

      store.update({
        reference: data.reference,
        orderReceipt: receipt,
        step: "3",
      });
      scrollTopSmooth();
    } catch {
      setOrderError("Verbindungsfehler — bitte versuch es gleich noch einmal.");
      orderSubmitLockRef.current = false;
    } finally {
      setOrderSubmitting(false);
    }
  }

  async function handleOnboardingSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (onboardingSubmitLockRef.current || onboardingSubmitting || draft.onboardingReceipt) {
      return;
    }

    const errs: Record<string, string> = {};
    if (draft.salonName.trim().length < 2) {
      errs.salonName = "Bitte gib den Namen deines Salons an.";
    }
    if (draft.contactName.trim().length < 2) {
      errs.contactName = "Bitte gib den Ansprechpartner für die Freigabe an.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(draft.email.trim())) {
      errs.email = "Bitte gib eine gültige E-Mail-Adresse an.";
    }
    if (draft.phone.replace(/[^\d+]/g, "").length < 6) {
      errs.phone = "Bitte gib deine Telefon- oder WhatsApp-Nummer an.";
    }
    if (draft.streetAddress.trim().length < 3) {
      errs.streetAddress = "Bitte gib Straße und Hausnummer an.";
    }
    if (draft.city.trim().length < 2) {
      errs.city = "Bitte gib PLZ und Stadt an.";
    }
    if (draft.openingHours.trim().length < 3) {
      errs.openingHours = "Bitte gib eure Öffnungszeiten an.";
    }
    if (draft.servicesAndPrices.trim().length < 5) {
      errs.servicesAndPrices =
        "Bitte trag kurz eure wichtigsten Leistungen & Preise (oder einen Link) ein.";
    }

    if (Object.keys(errs).length > 0) {
      setOnboardingFieldErrors(errs);
      setOnboardingError(Object.values(errs)[0]);
      return;
    }

    setOnboardingFieldErrors({});
    setOnboardingError("");
    onboardingSubmitLockRef.current = true;
    setOnboardingSubmitting(true);

    try {
      const res = await fetch("/api/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reference: activeReference,
          design: draft.design,
          packageId: draft.packageId,
          salonName: draft.salonName,
          contactName: draft.contactName,
          approvalContactNote: draft.approvalContactNote,
          email: draft.email,
          phone: draft.phone,
          streetAddress: draft.streetAddress,
          city: draft.city,
          openingHours: draft.openingHours,
          salonHighlight: draft.salonHighlight,
          servicesAndPrices: draft.servicesAndPrices,
          bookingToolOrLink: draft.bookingToolOrLink,
          socialOrGoogleLink: draft.socialOrGoogleLink,
          reviewsLink: draft.reviewsLink,
          desiredDomain: draft.desiredDomain,
          colorPreference: draft.colorPreference,
          customColors: draft.customColors,
          mediaLinkOrNote: draft.mediaLinkOrNote,
          mediaViaWhatsApp: draft.mediaViaWhatsApp,
          noPhotosYet: draft.noPhotosYet,
          extraNotes: draft.extraNotes,
          website: honeypot,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setOnboardingError(data.error || "Fragebogen konnte nicht gesendet werden.");
        if (data.fieldErrors) setOnboardingFieldErrors(data.fieldErrors);
        onboardingSubmitLockRef.current = false;
        setOnboardingSubmitting(false);
        return;
      }

      store.update({
        reference: data.reference,
        onboardingReceipt: {
          reference: data.reference,
          deliveryMode: data.deliveryMode,
          submittedAt: data.submittedAt,
          teamHandoffMarkdown: data.teamHandoffMarkdown,
          cockpitRowTsv: data.cockpitRowTsv,
        },
        step: "fragebogen",
      });
      scrollTopSmooth();
    } catch {
      setOnboardingError("Verbindungsfehler — bitte versuch es gleich noch einmal.");
      onboardingSubmitLockRef.current = false;
    } finally {
      setOnboardingSubmitting(false);
    }
  }

  const orderContactLink = getWhatsAppContactLink(
    `Hallo MySalonify-Team! Ich habe gerade meine Salon-Website gestartet (Ref: ${activeReference || "neu"}). Salon: ${draft.salonName || "mein Salon"}, Design: ${selectedDesign.name}.`,
    `MySalonify Bestellung ${activeReference || ""}`
  );

  const photosContactLink = getWhatsAppContactLink(
    `Hallo MySalonify-Team! Hier sind meine Fotos & mein Logo für ${draft.salonName || "meinen Salon"} (Ref: ${activeReference || "offen"}, Design: ${selectedDesign.name}).`,
    `Fotos & Logo ${activeReference || ""} – ${draft.salonName || "Salon"}`
  );

  const fullResumeHref =
    draft.orderReceipt?.resumeUrl ||
    `/start?step=fragebogen${activeReference ? `&ref=${encodeURIComponent(activeReference)}` : ""}&design=${encodeURIComponent(draft.design)}&paket=${encodeURIComponent(draft.packageId)}${draft.salonName ? `&salon=${encodeURIComponent(draft.salonName)}` : ""}`;

  const stepNum =
    draft.step === "1" ? 1 : draft.step === "2" ? 2 : 3;

  return (
    <div className="mx-auto w-full max-w-[1160px] px-4 pt-6 pb-20 sm:px-6 lg:px-8 lg:pt-10">
      {/* Stepper Header */}
      <div className="mb-8 rounded-[26px] border border-white/10 bg-white/[0.04] p-4 sm:p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[11px] font-bold tracking-[0.08em] text-[#ADFFFF] uppercase">
              In 3 einfachen Schritten zur fertigen Salon-Website
            </p>
            <h1 className="mt-1 font-[family-name:var(--font-unbounded)] text-[22px] leading-[1.2] font-normal tracking-[-0.6px] text-white sm:text-[28px]">
              {draft.step === "1" && "1. Welches Design passt zu deinem Salon?"}
              {draft.step === "2" && "2. Paket wählen & kurz deine Daten eintragen"}
              {(draft.step === "3" || draft.step === "fragebogen") &&
                (draft.onboardingReceipt
                  ? "Alles da — wir starten!"
                  : draft.step === "3"
                    ? "3. Bestellung bestätigt & Fragebogen"
                    : "3. Kurzer Salon-Fragebogen (ca. 5 Min.)")}
            </h1>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            {[
              { id: "1" as StartStep, num: 1, label: "Design" },
              { id: "2" as StartStep, num: 2, label: "Paket & Daten" },
              { id: "fragebogen" as StartStep, num: 3, label: "Fragebogen" },
            ].map((item) => {
              const isCurrent = stepNum === item.num;
              const isDone = stepNum > item.num || Boolean(draft.onboardingReceipt);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goToStep(item.id)}
                  className={`flex min-h-[40px] items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-medium transition sm:px-3.5 ${
                    isCurrent
                      ? "bg-[#ADFFFF] text-[#0A0A0A] font-semibold"
                      : isDone
                        ? "border border-[#ADFFFF]/35 bg-[#ADFFFF]/10 text-[#ADFFFF]"
                        : "border border-white/10 bg-white/5 text-white/65 hover:text-white"
                  }`}
                >
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-black/15 text-[11px] font-bold">
                    {isDone && !isCurrent ? <Check className="h-3.5 w-3.5" /> : item.num}
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ======================== STEP 1: DESIGN WÄHLEN ======================== */}
      {draft.step === "1" && (
        <section aria-label="Schritt 1: Design wählen" className="space-y-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-2xl text-[15px] leading-[24px] text-white/75">
              Tippe dein Lieblings-Design an. Farben, Texte, Preise, Bilder und deinen Buchungslink passen wir danach komplett auf deinen Salon an.
            </p>
            <p className="text-[13px] font-medium text-[#ADFFFF]">
              Ausgewählt: <span data-testid="selected-design-label">{selectedDesign.name}</span>
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {START_DESIGNS.map((design, idx) => {
              const selected = draft.design === design.slug;
              return (
                <article
                  key={design.slug}
                  data-testid={`design-card-${design.slug}`}
                  className={`group flex flex-col overflow-hidden rounded-[26px] border transition-all ${
                    selected
                      ? "border-[#ADFFFF] bg-[#ADFFFF]/[0.08] shadow-[0_0_32px_rgba(173,255,255,0.16)]"
                      : "border-white/10 bg-white/[0.04] hover:border-white/25"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => store.update({ design: design.slug })}
                    className="relative block aspect-[16/10] w-full overflow-hidden bg-[#141414] text-left"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={design.previewImage}
                      alt={`Vorschau ${design.name} (${design.sampleBrand})`}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <span className="rounded-full bg-[#0A0A0A]/85 px-2.5 py-1 text-[11px] font-bold text-[#ADFFFF] backdrop-blur-md">
                        0{idx + 1} · {design.tag}
                      </span>
                    </div>
                    {selected && (
                      <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-[#ADFFFF] px-2.5 py-1 text-[11px] font-bold text-[#0A0A0A] shadow">
                        <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                        Gewählt
                      </span>
                    )}
                  </button>

                  <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                    <div className="space-y-1.5">
                      <h2 className="font-[family-name:var(--font-unbounded)] text-[18px] leading-[24px] font-normal text-white">
                        {design.name}
                      </h2>
                      <p className="text-[14px] leading-[21px] text-white/80">
                        {design.styleLine}
                      </p>
                      <p className="text-[12px] text-white/50">
                        Passt super für: {design.idealFor}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => store.update({ design: design.slug })}
                        className={`inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-full px-4 text-[12px] font-semibold transition ${
                          selected
                            ? "bg-[#ADFFFF] text-[#0A0A0A]"
                            : "bg-white/10 text-white hover:bg-white/15"
                        }`}
                      >
                        {selected ? (
                          <>
                            <Check className="h-4 w-4" />
                            Ausgewählt
                          </>
                        ) : (
                          "Auswählen"
                        )}
                      </button>
                      <a
                        href={design.demoHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-full border border-white/15 bg-white/5 px-3.5 text-[12px] font-medium text-white/85 transition hover:border-[#ADFFFF]/60 hover:text-[#ADFFFF]"
                      >
                        <span>Live ansehen</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Sticky/Bottom Continue Bar */}
          <div className="flex flex-col items-stretch justify-between gap-4 rounded-[26px] border border-[#ADFFFF]/30 bg-[#141414] p-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-[12px] font-bold tracking-[0.06em] text-[#ADFFFF] uppercase">
                Deine Auswahl
              </p>
              <p className="mt-0.5 text-[16px] font-semibold text-white">
                {selectedDesign.name}{" "}
                <span className="font-normal text-white/60">({selectedDesign.tag})</span>
              </p>
            </div>
            <button
              type="button"
              data-testid="step1-continue"
              onClick={() => goToStep("2")}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#ADFFFF] px-7 font-[family-name:var(--font-unbounded)] text-[12px] font-normal text-[#0A0A0A] uppercase transition hover:bg-[#c9ffff]"
            >
              <span>Weiter zu Paket &amp; Daten</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      )}

      {/* ======================== STEP 2: PAKET, KONTAKT & ZAHLUNG ======================== */}
      {draft.step === "2" && (
        <section aria-label="Schritt 2: Paket, Kontaktdaten und Zahlung">
          <form onSubmit={handleOrderSubmit} noValidate className="grid grid-cols-1 gap-6 lg:grid-cols-[1.25fr_0.75fr] lg:items-start">
            <div className="space-y-6">
              {/* Kombi-Pakete */}
              <div className="rounded-[26px] border border-white/10 bg-white/[0.04] p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#ADFFFF]/15 px-3 py-1 text-[11px] font-bold text-[#ADFFFF] uppercase">
                      <Sparkles className="h-3.5 w-3.5" />
                      Kombi-Angebot · Empfohlen
                    </span>
                    <h2 className="mt-2 font-[family-name:var(--font-unbounded)] text-[18px] font-normal text-white">
                      399 € einmalig + Betreuungspaket nach Wahl
                    </h2>
                  </div>
                  <p className="text-[12px] text-white/55">{TAX_NOTE}</p>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {kombiPackages.map((pkg) => {
                    const active = draft.packageId === pkg.id;
                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        data-testid={`pkg-${pkg.id}`}
                        onClick={() => store.update({ packageId: pkg.id })}
                        className={`flex flex-col justify-between rounded-[20px] border p-4 text-left transition ${
                          active
                            ? "border-[#ADFFFF] bg-[#ADFFFF]/12"
                            : "border-white/10 bg-[#111111] hover:border-white/25"
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[14px] font-bold text-white">
                              {pkg.id === "kombi-basic"
                                ? "Basic"
                                : pkg.id === "kombi-premium"
                                  ? "Premium"
                                  : "VIP"}
                            </span>
                            {pkg.badge && (
                              <span className="rounded-full bg-[#ADFFFF] px-2 py-0.5 text-[10px] font-bold text-[#0A0A0A]">
                                {pkg.badge}
                              </span>
                            )}
                          </div>
                          <p className="mt-2 font-[family-name:var(--font-unbounded)] text-[20px] text-[#ADFFFF]">
                            {formatEur(pkg.monthlyPriceEurNet)}
                            <span className="font-sans text-[12px] text-white/60"> /Monat</span>
                          </p>
                          <p className="mt-1 text-[12px] text-white/75">
                            + 399 € einmalig
                          </p>
                          <p className="mt-2 text-[12px] leading-[18px] text-white/60">
                            {pkg.promoNote}
                          </p>
                        </div>
                        <div className="mt-3 flex items-center gap-1.5 text-[12px] font-semibold text-[#ADFFFF]">
                          <span
                            className={`inline-flex h-4 w-4 items-center justify-center rounded-full border ${
                              active
                                ? "border-[#ADFFFF] bg-[#ADFFFF] text-[#0A0A0A]"
                                : "border-white/30"
                            }`}
                          >
                            {active && <Check className="h-3 w-3" strokeWidth={3} />}
                          </span>
                          <span>{active ? "Gewählt" : "Wählen"}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Einzelkauf Alternative */}
                <button
                  type="button"
                  data-testid="pkg-einzelkauf"
                  onClick={() => store.update({ packageId: "einzelkauf" })}
                  className={`mt-3 flex w-full flex-col justify-between gap-3 rounded-[20px] border p-4 text-left transition sm:flex-row sm:items-center ${
                    draft.packageId === "einzelkauf"
                      ? "border-[#ADFFFF] bg-[#ADFFFF]/12"
                      : "border-white/10 bg-[#111111] hover:border-white/25"
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[15px] font-bold text-white">
                        {einzelPackage.name}
                      </span>
                      <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-white/80">
                        Kein Abo
                      </span>
                    </div>
                    <p className="mt-1 text-[13px] text-white/65">
                      {einzelPackage.summary}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 sm:text-right">
                    <div>
                      <p className="font-[family-name:var(--font-unbounded)] text-[20px] text-[#ADFFFF]">
                        699 €
                      </p>
                      <p className="text-[11px] text-white/55">einmalig · 0 €/Monat</p>
                    </div>
                    <span
                      className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                        draft.packageId === "einzelkauf"
                          ? "border-[#ADFFFF] bg-[#ADFFFF] text-[#0A0A0A]"
                          : "border-white/30"
                      }`}
                    >
                      {draft.packageId === "einzelkauf" && (
                        <Check className="h-3.5 w-3.5" strokeWidth={3} />
                      )}
                    </span>
                  </div>
                </button>
              </div>

              {/* Zahlungsablauf */}
              <div className="rounded-[26px] border border-white/10 bg-white/[0.04] p-5 sm:p-6">
                <div className="flex items-center gap-2.5">
                  <CreditCard className="h-5 w-5 text-[#ADFFFF]" />
                  <h2 className="font-[family-name:var(--font-unbounded)] text-[17px] font-normal text-white">
                    {isStripeActiveForSelected
                      ? "Zahlung per Stripe-Checkout"
                      : "Fair & einfach: 50/50 per Rechnung"}
                  </h2>
                </div>
                {isStripeActiveForSelected ? (
                  <p className="mt-2.5 text-[14px] leading-[22px] text-white/75">
                    Direkt nach dem Absenden bekommst du deine Referenznummer und kannst die Anzahlung von{" "}
                    <strong className="text-white">
                      {formatEur(selectedPackage.depositAmountEurNet)} netto
                    </strong>{" "}
                    bequem mit einem Klick über Stripe bezahlen.
                  </p>
                ) : (
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-[18px] border border-[#ADFFFF]/25 bg-[#ADFFFF]/[0.06] p-4">
                      <p className="text-[11px] font-bold tracking-[0.06em] text-[#ADFFFF] uppercase">
                        50 % zum Start
                      </p>
                      <p
                        data-testid="deposit-amount"
                        className="mt-1 font-[family-name:var(--font-unbounded)] text-[22px] text-white"
                      >
                        {formatEur(selectedPackage.depositAmountEurNet)}
                      </p>
                      <p className="mt-1 text-[12px] text-white/70">
                        Per Rechnung / Überweisung nach deiner Bestellung — dann bauen wir deine Vorschau in 3 Werktagen.
                      </p>
                    </div>
                    <div className="rounded-[18px] border border-white/10 bg-[#111111] p-4">
                      <p className="text-[11px] font-bold tracking-[0.06em] text-white/55 uppercase">
                        50 % erst vor Livegang
                      </p>
                      <p className="mt-1 font-[family-name:var(--font-unbounded)] text-[22px] text-white">
                        {formatEur(selectedPackage.finalPaymentEurNet)}
                      </p>
                      <p className="mt-1 text-[12px] text-white/65">
                        Erst wenn dir deine fertige Salon-Website gefällt und wir sie online schalten.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Kontaktdaten */}
              <div className="rounded-[26px] border border-white/10 bg-white/[0.04] p-5 sm:p-6">
                <h2 className="font-[family-name:var(--font-unbounded)] text-[17px] font-normal text-white">
                  Deine Kontaktdaten
                </h2>
                <p className="mt-1 text-[13px] text-white/60">
                  Damit wir dir deine Rechnung, deine Vorschau und kurze Rückfragen direkt schicken können.
                </p>

                {/* Honeypot */}
                <input
                  type="text"
                  name="website"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label htmlFor="order-salonName" className="mb-1.5 block text-[13px] font-medium text-white/85">
                      Salonname *
                    </label>
                    <input
                      id="order-salonName"
                      name="salonName"
                      type="text"
                      required
                      placeholder="z. B. Haarwerk Mitte oder Barbershop Nord"
                      value={draft.salonName}
                      onChange={(e) => store.update({ salonName: e.target.value })}
                      className="min-h-[46px] w-full rounded-[14px] border border-white/15 bg-[#111111] px-4 text-[15px] text-white placeholder:text-white/35 focus:border-[#ADFFFF] focus:outline-none"
                    />
                    {orderFieldErrors.salonName && (
                      <p className="mt-1 text-[12px] text-rose-400">{orderFieldErrors.salonName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="order-contactName" className="mb-1.5 block text-[13px] font-medium text-white/85">
                      Ansprechpartner (Vor- &amp; Nachname) *
                    </label>
                    <input
                      id="order-contactName"
                      name="contactName"
                      type="text"
                      required
                      placeholder="z. B. Ali Kaya"
                      value={draft.contactName}
                      onChange={(e) => store.update({ contactName: e.target.value })}
                      className="min-h-[46px] w-full rounded-[14px] border border-white/15 bg-[#111111] px-4 text-[15px] text-white placeholder:text-white/35 focus:border-[#ADFFFF] focus:outline-none"
                    />
                    {orderFieldErrors.contactName && (
                      <p className="mt-1 text-[12px] text-rose-400">{orderFieldErrors.contactName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="order-city" className="mb-1.5 block text-[13px] font-medium text-white/85">
                      Stadt *
                    </label>
                    <input
                      id="order-city"
                      name="city"
                      type="text"
                      required
                      placeholder="z. B. Berlin"
                      value={draft.city}
                      onChange={(e) => store.update({ city: e.target.value })}
                      className="min-h-[46px] w-full rounded-[14px] border border-white/15 bg-[#111111] px-4 text-[15px] text-white placeholder:text-white/35 focus:border-[#ADFFFF] focus:outline-none"
                    />
                    {orderFieldErrors.city && (
                      <p className="mt-1 text-[12px] text-rose-400">{orderFieldErrors.city}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="order-email" className="mb-1.5 block text-[13px] font-medium text-white/85">
                      E-Mail *
                    </label>
                    <input
                      id="order-email"
                      name="email"
                      type="email"
                      required
                      placeholder="name@mein-salon.de"
                      value={draft.email}
                      onChange={(e) => store.update({ email: e.target.value })}
                      className="min-h-[46px] w-full rounded-[14px] border border-white/15 bg-[#111111] px-4 text-[15px] text-white placeholder:text-white/35 focus:border-[#ADFFFF] focus:outline-none"
                    />
                    {orderFieldErrors.email && (
                      <p className="mt-1 text-[12px] text-rose-400">{orderFieldErrors.email}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="order-phone" className="mb-1.5 block text-[13px] font-medium text-white/85">
                      Telefon / WhatsApp *
                    </label>
                    <input
                      id="order-phone"
                      name="phone"
                      type="tel"
                      required
                      placeholder="z. B. 0176 12345678"
                      value={draft.phone}
                      onChange={(e) => store.update({ phone: e.target.value })}
                      className="min-h-[46px] w-full rounded-[14px] border border-white/15 bg-[#111111] px-4 text-[15px] text-white placeholder:text-white/35 focus:border-[#ADFFFF] focus:outline-none"
                    />
                    {orderFieldErrors.phone && (
                      <p className="mt-1 text-[12px] text-rose-400">{orderFieldErrors.phone}</p>
                    )}
                  </div>
                </div>

                {/* Pflicht-Checkboxen */}
                <div className="mt-5 space-y-3 border-t border-white/10 pt-5">
                  <label className="flex cursor-pointer items-start gap-3 text-[13px] leading-[20px] text-white/85">
                    <input
                      type="checkbox"
                      name="confirmB2B"
                      checked={draft.confirmB2B}
                      onChange={(e) => store.update({ confirmB2B: e.target.checked })}
                      className="mt-0.5 h-5 w-5 shrink-0 accent-[#ADFFFF]"
                    />
                    <span>
                      Ich bestelle als Gewerbetreibender / Salon (B2B). *
                    </span>
                  </label>
                  {orderFieldErrors.confirmB2B && (
                    <p className="text-[12px] text-rose-400">{orderFieldErrors.confirmB2B}</p>
                  )}

                  <label className="flex cursor-pointer items-start gap-3 text-[13px] leading-[20px] text-white/85">
                    <input
                      type="checkbox"
                      name="acceptLegal"
                      checked={draft.acceptLegal}
                      onChange={(e) => store.update({ acceptLegal: e.target.checked })}
                      className="mt-0.5 h-5 w-5 shrink-0 accent-[#ADFFFF]"
                    />
                    <span>
                      Ich akzeptiere die{" "}
                      <Link href="/agb" target="_blank" className="text-[#ADFFFF] underline">
                        AGB
                      </Link>{" "}
                      und habe die{" "}
                      <Link href="/datenschutz" target="_blank" className="text-[#ADFFFF] underline">
                        Datenschutzerklärung
                      </Link>{" "}
                      gelesen (
                      <Link href="/impressum" target="_blank" className="text-white/70 underline">
                        Impressum
                      </Link>
                      ). *
                    </span>
                  </label>
                  {orderFieldErrors.acceptLegal && (
                    <p className="text-[12px] text-rose-400">{orderFieldErrors.acceptLegal}</p>
                  )}
                </div>

                {orderError && (
                  <div
                    role="alert"
                    data-testid="order-error"
                    className="mt-4 rounded-[14px] border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-[13px] text-rose-200"
                  >
                    {orderError}
                  </div>
                )}

                <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="button"
                    onClick={() => goToStep("1")}
                    className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-5 text-[13px] font-medium text-white/85 transition hover:border-white/30"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>Design ändern</span>
                  </button>

                  <button
                    type="submit"
                    data-testid="order-submit"
                    disabled={orderSubmitting || Boolean(draft.orderReceipt)}
                    className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[#ADFFFF] px-7 font-[family-name:var(--font-unbounded)] text-[12px] font-normal text-[#0A0A0A] uppercase transition hover:bg-[#c9ffff] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <span>
                      {orderSubmitting
                        ? "Wird gesendet..."
                        : draft.orderReceipt
                          ? "Bereits bestellt"
                          : "Verbindlich starten & weiter zum Fragebogen"}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Sticky Summary */}
            <aside className="rounded-[26px] border border-[#ADFFFF]/25 bg-[#141414] p-5 lg:sticky lg:top-6 sm:p-6">
              <p className="text-[11px] font-bold tracking-[0.08em] text-[#ADFFFF] uppercase">
                Deine Übersicht
              </p>

              <div className="mt-4 overflow-hidden rounded-[18px] border border-white/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selectedDesign.previewImage}
                  alt={`Ausgewähltes Design ${selectedDesign.name}`}
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </div>

              <div className="mt-4 flex items-center justify-between border-b border-white/10 pb-3">
                <div>
                  <p className="text-[12px] text-white/55">Design</p>
                  <p className="text-[15px] font-semibold text-white">{selectedDesign.name}</p>
                </div>
                <button
                  type="button"
                  onClick={() => goToStep("1")}
                  className="text-[12px] font-medium text-[#ADFFFF] underline"
                >
                  Ändern
                </button>
              </div>

              <dl className="mt-4 space-y-2.5 text-[14px]">
                <div className="flex items-start justify-between gap-2">
                  <dt className="text-white/65">Paket</dt>
                  <dd data-testid="summary-package-name" className="text-right font-semibold text-white">
                    {selectedPackage.name}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-white/65">Website einmalig</dt>
                  <dd data-testid="summary-onetime" className="font-semibold text-white">
                    {formatEur(selectedPackage.oneTimePriceEurNet)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-white/65">Betreuung</dt>
                  <dd data-testid="summary-monthly" className="font-semibold text-white">
                    {selectedPackage.monthlyPriceEurNet > 0
                      ? `${formatEur(selectedPackage.monthlyPriceEurNet)} / Monat`
                      : "0 € / Monat"}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-white/10 pt-3">
                  <dt className="font-semibold text-[#ADFFFF]">50 % Anzahlung zum Start</dt>
                  <dd
                    data-testid="summary-deposit"
                    className="font-[family-name:var(--font-unbounded)] text-[18px] text-[#ADFFFF]"
                  >
                    {formatEur(selectedPackage.depositAmountEurNet)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2 text-[12px] text-white/55">
                  <dt>50 % erst vor Livegang</dt>
                  <dd>{formatEur(selectedPackage.finalPaymentEurNet)}</dd>
                </div>
              </dl>

              <p className="mt-3 text-[12px] text-white/50">{TAX_NOTE}</p>

              <div className="mt-4 rounded-[16px] border border-white/10 bg-white/[0.03] p-3.5 text-[12px] leading-[19px] text-white/75">
                <p className="flex items-center gap-1.5 font-semibold text-white">
                  <ShieldCheck className="h-4 w-4 text-[#ADFFFF]" />
                  Was passiert direkt danach?
                </p>
                <p className="mt-1">
                  Sofort nach dem Klick bekommst du deine Referenznummer und füllst direkt hier (in ca. 5 Min., ganz ohne Google-Login) die Infos zu deinem Salon aus.
                </p>
              </div>
            </aside>
          </form>
        </section>
      )}

      {/* ======================== STEP 3: BESTÄTIGUNG & 16-FELDER-FRAGEBOGEN ======================== */}
      {(draft.step === "3" || draft.step === "fragebogen") && (
        <div className="space-y-8">
          {/* Bestätigungskarte nach Bestellung (oder kompakter Ref-Banner bei Direkt-Resume) */}
          {draft.orderReceipt && !draft.onboardingReceipt && (
            <section
              aria-label="Bestellbestätigung"
              data-testid="order-confirmation"
              className="rounded-[28px] border border-[#ADFFFF]/35 bg-gradient-to-br from-[#ADFFFF]/12 via-[#141414] to-[#111111] p-6 sm:p-8"
            >
              <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                <div className="space-y-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ADFFFF] px-3 py-1 text-[11px] font-bold text-[#0A0A0A] uppercase">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Bestellung eingegangen
                  </span>
                  <h2 className="font-[family-name:var(--font-unbounded)] text-[22px] leading-[1.2] font-normal text-white sm:text-[26px]">
                    Danke, {draft.contactName || "wir sind startklar"}!
                  </h2>
                  <p className="max-w-xl text-[15px] leading-[23px] text-white/80">
                    Deine Referenznummer ist{" "}
                    <strong
                      data-testid="order-reference"
                      className="rounded-md bg-white/10 px-2 py-0.5 font-mono text-[#ADFFFF]"
                    >
                      {draft.orderReceipt.reference}
                    </strong>
                    . Wir schicken dir jetzt die 50 %-Anzahlungsrechnung über{" "}
                    <strong className="text-white">
                      {formatEur(draft.orderReceipt.pricing.depositAmountEurNet)} netto
                    </strong>
                    .
                  </p>
                </div>

                <div className="rounded-[20px] border border-white/10 bg-[#0A0A0A]/75 p-4 text-[13px] lg:min-w-[290px]">
                  <p className="text-[11px] font-bold tracking-[0.06em] text-[#ADFFFF] uppercase">
                    Zusammenfassung
                  </p>
                  <p className="mt-1.5 font-semibold text-white">
                    Design: {draft.orderReceipt.design.name}
                  </p>
                  <p className="text-white/80">{draft.orderReceipt.pricing.packageName}</p>
                  <p className="mt-1 text-white/75">
                    50 % Anzahlung:{" "}
                    <strong className="text-[#ADFFFF]">
                      {formatEur(draft.orderReceipt.pricing.depositAmountEurNet)}
                    </strong>{" "}
                    ({draft.orderReceipt.pricing.taxNote})
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {draft.orderReceipt.effectivePaymentMode === "stripe" &&
                  draft.orderReceipt.stripeCheckoutUrl && (
                    <a
                      href={draft.orderReceipt.stripeCheckoutUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#ADFFFF] px-6 font-[family-name:var(--font-unbounded)] text-[11px] text-[#0A0A0A] uppercase transition hover:bg-[#c9ffff]"
                    >
                      <CreditCard className="h-4 w-4" />
                      <span>Jetzt per Stripe zahlen</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}

                <a
                  href="#fragebogen-form"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#ADFFFF] px-6 font-[family-name:var(--font-unbounded)] text-[11px] text-[#0A0A0A] uppercase transition hover:bg-[#c9ffff]"
                >
                  <span>Jetzt Fragebogen ausfüllen (ca. 5 Min.)</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href={orderContactLink.href}
                  target={orderContactLink.isWhatsApp ? "_blank" : undefined}
                  rel={orderContactLink.isWhatsApp ? "noopener noreferrer" : undefined}
                  data-testid="order-whatsapp-link"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 text-[13px] font-medium text-white transition hover:border-[#ADFFFF]/60 hover:text-[#ADFFFF]"
                >
                  {orderContactLink.isWhatsApp ? (
                    <MessageCircle className="h-4 w-4 text-[#ADFFFF]" />
                  ) : (
                    <Mail className="h-4 w-4 text-[#ADFFFF]" />
                  )}
                  <span>
                    {orderContactLink.isWhatsApp
                      ? "Direkt per WhatsApp schreiben"
                      : "Direkt per E-Mail schreiben"}
                  </span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    const absolute =
                      typeof window !== "undefined"
                        ? `${window.location.origin}${fullResumeHref}`
                        : fullResumeHref;
                    copyText("resume", absolute);
                  }}
                  data-testid="copy-resume-link"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 text-[12px] font-medium text-white/85 transition hover:border-[#ADFFFF]/60"
                >
                  {copiedKey === "resume" ? (
                    <>
                      <ClipboardCheck className="h-4 w-4 text-[#ADFFFF]" />
                      <span>Link kopiert!</span>
                    </>
                  ) : (
                    <>
                      <Clipboard className="h-4 w-4 text-white/65" />
                      <span>Direkt-Weiter-Link kopieren</span>
                    </>
                  )}
                </button>
              </div>
            </section>
          )}

          {/* ======================== ABSCHLUSS-SCREEN NACH FRAGEBOGEN ======================== */}
          {draft.onboardingReceipt ? (
            <section
              aria-label="Fragebogen abgeschlossen"
              data-testid="onboarding-complete"
              className="space-y-6 rounded-[28px] border border-[#ADFFFF]/40 bg-gradient-to-br from-[#ADFFFF]/15 via-[#141414] to-[#0E0E0E] p-6 sm:p-8"
            >
              <div className="space-y-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ADFFFF] px-3.5 py-1 text-[11px] font-bold text-[#0A0A0A] uppercase">
                  <CheckCircle2 className="h-4 w-4" />
                  Fragebogen vollständig eingegangen
                </span>
                <h2 className="font-[family-name:var(--font-unbounded)] text-[26px] leading-[1.15] font-normal text-white sm:text-[34px]">
                  Alles da — wir starten!
                </h2>
                <p className="max-w-2xl text-[15px] leading-[24px] text-white/85">
                  Deine Angaben für <strong className="text-white">{draft.salonName}</strong> (Referenz{" "}
                  <strong
                    data-testid="onboarding-reference"
                    className="rounded bg-white/10 px-2 py-0.5 font-mono text-[#ADFFFF]"
                  >
                    {draft.onboardingReceipt.reference}
                  </strong>
                  ) sind sicher bei uns angekommen. In maximal 3 Werktagen nach Anzahlung bekommst du deine fertige Vorschau zum Prüfen.
                </p>
              </div>

              <div className="rounded-[22px] border border-white/15 bg-[#0A0A0A]/80 p-5">
                <p className="text-[14px] font-semibold text-white">
                  Letzter kurzer Schritt (falls du eigene Fotos oder ein Logo hast):
                </p>
                <p className="mt-1 text-[13px] leading-[20px] text-white/75">
                  Schick uns deine Salon-Fotos (Eingang, Raum, Team, 3–5 Schnitte) und dein Logo einfach direkt in unseren Chat — kein Login, kein Upload-Stress.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <a
                    href={photosContactLink.href}
                    target={photosContactLink.isWhatsApp ? "_blank" : undefined}
                    rel={photosContactLink.isWhatsApp ? "noopener noreferrer" : undefined}
                    data-testid="complete-whatsapp-link"
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#ADFFFF] px-6 font-[family-name:var(--font-unbounded)] text-[11px] text-[#0A0A0A] uppercase transition hover:bg-[#c9ffff]"
                  >
                    {photosContactLink.isWhatsApp ? (
                      <MessageCircle className="h-4 w-4" />
                    ) : (
                      <Mail className="h-4 w-4" />
                    )}
                    <span>
                      {photosContactLink.isWhatsApp
                        ? "Fotos & Logo per WhatsApp schicken"
                        : "Fotos & Logo per E-Mail schicken"}
                    </span>
                  </a>

                  <Link
                    href="/"
                    className="inline-flex min-h-[48px] items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-5 text-[13px] font-medium text-white/85 transition hover:border-white/35"
                  >
                    <span>Zurück zur Startseite</span>
                  </Link>
                </div>
              </div>

              {/* Aufklappbarer Übergabe-Block fürs Team */}
              <details
                data-testid="team-handoff-details"
                className="rounded-[20px] border border-white/10 bg-[#0D0D0D] p-4 sm:p-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-[14px] font-semibold text-white/90">
                  <span className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-[#ADFFFF]" />
                    Übergabe-Block fürs Team (Markdown &amp; Cockpit-Zeile)
                  </span>
                  <span className="text-[12px] text-[#ADFFFF]">Aufklappen</span>
                </summary>

                <div className="mt-4 space-y-4 border-t border-white/10 pt-4">
                  <div>
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <p className="text-[12px] font-bold tracking-[0.06em] text-white/60 uppercase">
                        Markdown-Übergabe
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          copyText("md", draft.onboardingReceipt!.teamHandoffMarkdown)
                        }
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 text-[12px] text-[#ADFFFF] hover:bg-white/10"
                      >
                        {copiedKey === "md" ? (
                          <>
                            <ClipboardCheck className="h-3.5 w-3.5" />
                            Kopiert
                          </>
                        ) : (
                          <>
                            <Clipboard className="h-3.5 w-3.5" />
                            Markdown kopieren
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="max-h-64 overflow-x-auto rounded-[14px] border border-white/10 bg-black/60 p-3.5 text-[12px] leading-[18px] text-white/80">
                      {draft.onboardingReceipt.teamHandoffMarkdown}
                    </pre>
                  </div>

                  <div>
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <p className="text-[12px] font-bold tracking-[0.06em] text-white/60 uppercase">
                        1-Zeilen-Tab-Export fürs Gründer-Cockpit
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          copyText("tsv", draft.onboardingReceipt!.cockpitRowTsv)
                        }
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 text-[12px] text-[#ADFFFF] hover:bg-white/10"
                      >
                        {copiedKey === "tsv" ? (
                          <>
                            <ClipboardCheck className="h-3.5 w-3.5" />
                            Kopiert
                          </>
                        ) : (
                          <>
                            <Clipboard className="h-3.5 w-3.5" />
                            Cockpit-Zeile kopieren
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="overflow-x-auto rounded-[14px] border border-white/10 bg-black/60 p-3 text-[12px] text-[#ADFFFF]">
                      {draft.onboardingReceipt.cockpitRowTsv}
                    </pre>
                  </div>
                </div>
              </details>
            </section>
          ) : (
            /* ======================== 16-FELDER-FRAGEBOGEN ======================== */
            <form
              id="fragebogen-form"
              data-testid="onboarding-form"
              onSubmit={handleOnboardingSubmit}
              noValidate
              className="space-y-6"
            >
              {/* Resume Header Banner wenn direkt via ?step=fragebogen geöffnet */}
              {!draft.orderReceipt && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-[20px] border border-[#ADFFFF]/30 bg-[#ADFFFF]/[0.07] px-5 py-4">
                  <div>
                    <p className="text-[12px] font-bold tracking-[0.06em] text-[#ADFFFF] uppercase">
                      Direkt-Fragebogen · ganz ohne Google-Login
                    </p>
                    <p className="mt-0.5 text-[14px] text-white/85">
                      {activeReference ? (
                        <>
                          Referenznummer:{" "}
                          <strong
                            data-testid="resume-reference"
                            className="rounded bg-white/10 px-2 py-0.5 font-mono text-[#ADFFFF]"
                          >
                            {activeReference}
                          </strong>{" "}
                          — füll die kurzen Felder aus, wir legen direkt los.
                        </>
                      ) : (
                        "Füll kurz die wichtigsten Infos zu deinem Salon aus — dauert am Handy nur ca. 5 Minuten."
                      )}
                    </p>
                  </div>
                </div>
              )}

              {/* Abschnitt 1: Design & Ansprechpartner (Felder 1–6) */}
              <div className="rounded-[26px] border border-white/10 bg-white/[0.04] p-5 sm:p-6">
                <p className="text-[11px] font-bold tracking-[0.08em] text-[#ADFFFF] uppercase">
                  Abschnitt 1 von 5
                </p>
                <h2 className="mt-1 font-[family-name:var(--font-unbounded)] text-[18px] font-normal text-white">
                  Design &amp; Ansprechpartner
                </h2>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {/* Feld 1: Gewähltes Design */}
                  <div className="sm:col-span-2">
                    <label htmlFor="ob-design" className="mb-1.5 block text-[13px] font-medium text-white/85">
                      1. Gewähltes Salon-Design *
                    </label>
                    <select
                      id="ob-design"
                      name="design"
                      value={draft.design}
                      onChange={(e) => {
                        if (isDesignSlug(e.target.value)) {
                          store.update({ design: e.target.value });
                        }
                      }}
                      className="min-h-[46px] w-full rounded-[14px] border border-white/15 bg-[#111111] px-4 text-[15px] text-white focus:border-[#ADFFFF] focus:outline-none"
                    >
                      {START_DESIGNS.map((d) => (
                        <option key={d.slug} value={d.slug} className="bg-[#111111] text-white">
                          {d.name} ({d.tag}) — {d.sampleBrand}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Feld 2: Salonname */}
                  <div>
                    <label htmlFor="ob-salonName" className="mb-1.5 block text-[13px] font-medium text-white/85">
                      2. Salonname *
                    </label>
                    <input
                      id="ob-salonName"
                      name="salonName"
                      type="text"
                      required
                      value={draft.salonName}
                      onChange={(e) => store.update({ salonName: e.target.value })}
                      placeholder="Wie heißt dein Salon?"
                      className="min-h-[46px] w-full rounded-[14px] border border-white/15 bg-[#111111] px-4 text-[15px] text-white placeholder:text-white/35 focus:border-[#ADFFFF] focus:outline-none"
                    />
                    {onboardingFieldErrors.salonName && (
                      <p className="mt-1 text-[12px] text-rose-400">{onboardingFieldErrors.salonName}</p>
                    )}
                  </div>

                  {/* Feld 3: Ansprechpartner für Freigabe */}
                  <div>
                    <label htmlFor="ob-contactName" className="mb-1.5 block text-[13px] font-medium text-white/85">
                      3. Ansprechpartner für Freigabe *
                    </label>
                    <input
                      id="ob-contactName"
                      name="contactName"
                      type="text"
                      required
                      value={draft.contactName}
                      onChange={(e) => store.update({ contactName: e.target.value })}
                      placeholder="Vor- und Nachname"
                      className="min-h-[46px] w-full rounded-[14px] border border-white/15 bg-[#111111] px-4 text-[15px] text-white placeholder:text-white/35 focus:border-[#ADFFFF] focus:outline-none"
                    />
                    {onboardingFieldErrors.contactName && (
                      <p className="mt-1 text-[12px] text-rose-400">{onboardingFieldErrors.contactName}</p>
                    )}
                  </div>

                  {/* Feld 4: E-Mail */}
                  <div>
                    <label htmlFor="ob-email" className="mb-1.5 block text-[13px] font-medium text-white/85">
                      4. E-Mail *
                    </label>
                    <input
                      id="ob-email"
                      name="email"
                      type="email"
                      required
                      value={draft.email}
                      onChange={(e) => store.update({ email: e.target.value })}
                      placeholder="name@mein-salon.de"
                      className="min-h-[46px] w-full rounded-[14px] border border-white/15 bg-[#111111] px-4 text-[15px] text-white placeholder:text-white/35 focus:border-[#ADFFFF] focus:outline-none"
                    />
                    {onboardingFieldErrors.email && (
                      <p className="mt-1 text-[12px] text-rose-400">{onboardingFieldErrors.email}</p>
                    )}
                  </div>

                  {/* Feld 5: Telefon / WhatsApp */}
                  <div>
                    <label htmlFor="ob-phone" className="mb-1.5 block text-[13px] font-medium text-white/85">
                      5. Telefon / WhatsApp *
                    </label>
                    <input
                      id="ob-phone"
                      name="phone"
                      type="tel"
                      required
                      value={draft.phone}
                      onChange={(e) => store.update({ phone: e.target.value })}
                      placeholder="0176 12345678"
                      className="min-h-[46px] w-full rounded-[14px] border border-white/15 bg-[#111111] px-4 text-[15px] text-white placeholder:text-white/35 focus:border-[#ADFFFF] focus:outline-none"
                    />
                    {onboardingFieldErrors.phone && (
                      <p className="mt-1 text-[12px] text-rose-400">{onboardingFieldErrors.phone}</p>
                    )}
                  </div>

                  {/* Feld 6: Beste Uhrzeit für Rückfragen & Freigabe */}
                  <div className="sm:col-span-2">
                    <label htmlFor="ob-approvalContactNote" className="mb-1.5 block text-[13px] font-medium text-white/85">
                      6. Beste Uhrzeit für kurze Rückfragen &amp; Freigabe (optional)
                    </label>
                    <input
                      id="ob-approvalContactNote"
                      name="approvalContactNote"
                      type="text"
                      value={draft.approvalContactNote}
                      onChange={(e) => store.update({ approvalContactNote: e.target.value })}
                      placeholder="z. B. WhatsApp jederzeit oder Mo–Fr ab 18 Uhr"
                      className="min-h-[46px] w-full rounded-[14px] border border-white/15 bg-[#111111] px-4 text-[15px] text-white placeholder:text-white/35 focus:border-[#ADFFFF] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Abschnitt 2: Salon-Infos & Adresse (Felder 7–10) */}
              <div className="rounded-[26px] border border-white/10 bg-white/[0.04] p-5 sm:p-6">
                <p className="text-[11px] font-bold tracking-[0.08em] text-[#ADFFFF] uppercase">
                  Abschnitt 2 von 5
                </p>
                <h2 className="mt-1 font-[family-name:var(--font-unbounded)] text-[18px] font-normal text-white">
                  Salon-Infos &amp; Adresse
                </h2>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {/* Feld 7: Straße & Hausnummer */}
                  <div>
                    <label htmlFor="ob-streetAddress" className="mb-1.5 block text-[13px] font-medium text-white/85">
                      7. Straße &amp; Hausnummer *
                    </label>
                    <input
                      id="ob-streetAddress"
                      name="streetAddress"
                      type="text"
                      required
                      value={draft.streetAddress}
                      onChange={(e) => store.update({ streetAddress: e.target.value })}
                      placeholder="z. B. Torstraße 112"
                      className="min-h-[46px] w-full rounded-[14px] border border-white/15 bg-[#111111] px-4 text-[15px] text-white placeholder:text-white/35 focus:border-[#ADFFFF] focus:outline-none"
                    />
                    {onboardingFieldErrors.streetAddress && (
                      <p className="mt-1 text-[12px] text-rose-400">{onboardingFieldErrors.streetAddress}</p>
                    )}
                  </div>

                  {/* Feld 8: PLZ & Stadt */}
                  <div>
                    <label htmlFor="ob-city" className="mb-1.5 block text-[13px] font-medium text-white/85">
                      8. PLZ &amp; Stadt *
                    </label>
                    <input
                      id="ob-city"
                      name="city"
                      type="text"
                      required
                      value={draft.city}
                      onChange={(e) => store.update({ city: e.target.value })}
                      placeholder="z. B. 10119 Berlin"
                      className="min-h-[46px] w-full rounded-[14px] border border-white/15 bg-[#111111] px-4 text-[15px] text-white placeholder:text-white/35 focus:border-[#ADFFFF] focus:outline-none"
                    />
                    {onboardingFieldErrors.city && (
                      <p className="mt-1 text-[12px] text-rose-400">{onboardingFieldErrors.city}</p>
                    )}
                  </div>

                  {/* Feld 9: Öffnungszeiten */}
                  <div className="sm:col-span-2">
                    <label htmlFor="ob-openingHours" className="mb-1.5 block text-[13px] font-medium text-white/85">
                      9. Öffnungszeiten *
                    </label>
                    <textarea
                      id="ob-openingHours"
                      name="openingHours"
                      rows={3}
                      required
                      value={draft.openingHours}
                      onChange={(e) => store.update({ openingHours: e.target.value })}
                      placeholder="z. B. Di–Fr 09:00–19:00, Sa 09:00–16:00, So & Mo geschlossen"
                      className="w-full rounded-[14px] border border-white/15 bg-[#111111] p-4 text-[15px] text-white placeholder:text-white/35 focus:border-[#ADFFFF] focus:outline-none"
                    />
                    {onboardingFieldErrors.openingHours && (
                      <p className="mt-1 text-[12px] text-rose-400">{onboardingFieldErrors.openingHours}</p>
                    )}
                  </div>

                  {/* Feld 10: Besonderheit */}
                  <div className="sm:col-span-2">
                    <label htmlFor="ob-salonHighlight" className="mb-1.5 block text-[13px] font-medium text-white/85">
                      10. Gibt es etwas, das neue Kunden sofort über deinen Salon wissen sollen? (optional)
                    </label>
                    <textarea
                      id="ob-salonHighlight"
                      name="salonHighlight"
                      rows={2}
                      value={draft.salonHighlight}
                      onChange={(e) => store.update({ salonHighlight: e.target.value })}
                      placeholder="z. B. Spezialist für Skin-Fades & Bartpflege, Balayage-Experten, Parkplätze vor der Tür, auch ohne Termin..."
                      className="w-full rounded-[14px] border border-white/15 bg-[#111111] p-4 text-[15px] text-white placeholder:text-white/35 focus:border-[#ADFFFF] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Abschnitt 3: Leistungen & Preise (Feld 11) */}
              <div className="rounded-[26px] border border-white/10 bg-white/[0.04] p-5 sm:p-6">
                <p className="text-[11px] font-bold tracking-[0.08em] text-[#ADFFFF] uppercase">
                  Abschnitt 3 von 5
                </p>
                <h2 className="mt-1 font-[family-name:var(--font-unbounded)] text-[18px] font-normal text-white">
                  Leistungen &amp; Preise
                </h2>

                <div className="mt-4">
                  {/* Feld 11 */}
                  <label htmlFor="ob-servicesAndPrices" className="mb-1.5 block text-[13px] font-medium text-white/85">
                    11. Eure wichtigsten Leistungen &amp; Preise (einfach eintippen oder Link zur Preisliste) *
                  </label>
                  <textarea
                    id="ob-servicesAndPrices"
                    name="servicesAndPrices"
                    rows={5}
                    required
                    value={draft.servicesAndPrices}
                    onChange={(e) => store.update({ servicesAndPrices: e.target.value })}
                    placeholder={
                      "z. B.\nHerrenschnitt / Fade – 32 €\nBartrasur & Kontur – 22 €\nKombi Schnitt + Bart – 49 €\n(oder einfach den Link zu deiner aktuellen Preisliste / Foto per WhatsApp)"
                    }
                    className="w-full rounded-[14px] border border-white/15 bg-[#111111] p-4 text-[15px] text-white placeholder:text-white/35 focus:border-[#ADFFFF] focus:outline-none"
                  />
                  {onboardingFieldErrors.servicesAndPrices && (
                    <p className="mt-1 text-[12px] text-rose-400">
                      {onboardingFieldErrors.servicesAndPrices}
                    </p>
                  )}
                </div>
              </div>

              {/* Abschnitt 4: Terminbuchung & Online-Links (Felder 12–15) */}
              <div className="rounded-[26px] border border-white/10 bg-white/[0.04] p-5 sm:p-6">
                <p className="text-[11px] font-bold tracking-[0.08em] text-[#ADFFFF] uppercase">
                  Abschnitt 4 von 5
                </p>
                <h2 className="mt-1 font-[family-name:var(--font-unbounded)] text-[18px] font-normal text-white">
                  Terminbuchung &amp; Online-Links
                </h2>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {/* Feld 12: Buchungstool / Link */}
                  <div className="sm:col-span-2">
                    <label htmlFor="ob-bookingToolOrLink" className="mb-1.5 block text-[13px] font-medium text-white/85">
                      12. Wie buchen deine Kunden bisher? (Link zu Treatwell, Planity, Shore, WhatsApp oder Telefon)
                    </label>
                    <input
                      id="ob-bookingToolOrLink"
                      name="bookingToolOrLink"
                      type="text"
                      value={draft.bookingToolOrLink}
                      onChange={(e) => store.update({ bookingToolOrLink: e.target.value })}
                      placeholder="z. B. https://planity.com/... oder telefonisch / WhatsApp"
                      className="min-h-[46px] w-full rounded-[14px] border border-white/15 bg-[#111111] px-4 text-[15px] text-white placeholder:text-white/35 focus:border-[#ADFFFF] focus:outline-none"
                    />
                  </div>

                  {/* Feld 13: Instagram / Google Maps */}
                  <div>
                    <label htmlFor="ob-socialOrGoogleLink" className="mb-1.5 block text-[13px] font-medium text-white/85">
                      13. Instagram- oder Google-Maps-Link (optional)
                    </label>
                    <input
                      id="ob-socialOrGoogleLink"
                      name="socialOrGoogleLink"
                      type="text"
                      value={draft.socialOrGoogleLink}
                      onChange={(e) => store.update({ socialOrGoogleLink: e.target.value })}
                      placeholder="z. B. @meinbarbershop oder Google-Link"
                      className="min-h-[46px] w-full rounded-[14px] border border-white/15 bg-[#111111] px-4 text-[15px] text-white placeholder:text-white/35 focus:border-[#ADFFFF] focus:outline-none"
                    />
                  </div>

                  {/* Feld 14: Bewertungs-Link */}
                  <div>
                    <label htmlFor="ob-reviewsLink" className="mb-1.5 block text-[13px] font-medium text-white/85">
                      14. Link zu Google-/Treatwell-Bewertungen (optional)
                    </label>
                    <input
                      id="ob-reviewsLink"
                      name="reviewsLink"
                      type="text"
                      value={draft.reviewsLink}
                      onChange={(e) => store.update({ reviewsLink: e.target.value })}
                      placeholder="Link oder Screenshots einfach per WhatsApp"
                      className="min-h-[46px] w-full rounded-[14px] border border-white/15 bg-[#111111] px-4 text-[15px] text-white placeholder:text-white/35 focus:border-[#ADFFFF] focus:outline-none"
                    />
                  </div>

                  {/* Feld 15: Wunsch-Domain */}
                  <div className="sm:col-span-2">
                    <label htmlFor="ob-desiredDomain" className="mb-1.5 block text-[13px] font-medium text-white/85">
                      15. Wunsch-Domain oder vorhandene Domain (optional)
                    </label>
                    <input
                      id="ob-desiredDomain"
                      name="desiredDomain"
                      type="text"
                      value={draft.desiredDomain}
                      onChange={(e) => store.update({ desiredDomain: e.target.value })}
                      placeholder="z. B. www.mein-salon-berlin.de (falls schon vorhanden, gern dazuschreiben)"
                      className="min-h-[46px] w-full rounded-[14px] border border-white/15 bg-[#111111] px-4 text-[15px] text-white placeholder:text-white/35 focus:border-[#ADFFFF] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Abschnitt 5: Farben, Logo, Fotos & Wünsche (Feld 16) */}
              <div className="rounded-[26px] border border-white/10 bg-white/[0.04] p-5 sm:p-6">
                <p className="text-[11px] font-bold tracking-[0.08em] text-[#ADFFFF] uppercase">
                  Abschnitt 5 von 5
                </p>
                <h2 className="mt-1 font-[family-name:var(--font-unbounded)] text-[18px] font-normal text-white">
                  16. Farben, Logo, Fotos &amp; sonstige Wünsche
                </h2>

                <div className="mt-4 space-y-5">
                  {/* Farbwahl */}
                  <fieldset>
                    <legend className="mb-2 text-[13px] font-medium text-white/85">
                      Welche Farben sollen wir nutzen?
                    </legend>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <label
                        className={`flex cursor-pointer items-center gap-3 rounded-[16px] border p-4 transition ${
                          draft.colorPreference === "keep-design"
                            ? "border-[#ADFFFF] bg-[#ADFFFF]/10 text-white"
                            : "border-white/15 bg-[#111111] text-white/75"
                        }`}
                      >
                        <input
                          type="radio"
                          name="colorPreference"
                          value="keep-design"
                          checked={draft.colorPreference === "keep-design"}
                          onChange={() => store.update({ colorPreference: "keep-design" })}
                          className="h-4 w-4 accent-[#ADFFFF]"
                        />
                        <span className="text-[14px] font-medium">
                          Farben des gewählten Designs behalten
                        </span>
                      </label>

                      <label
                        className={`flex cursor-pointer items-center gap-3 rounded-[16px] border p-4 transition ${
                          draft.colorPreference === "custom-colors"
                            ? "border-[#ADFFFF] bg-[#ADFFFF]/10 text-white"
                            : "border-white/15 bg-[#111111] text-white/75"
                        }`}
                      >
                        <input
                          type="radio"
                          name="colorPreference"
                          value="custom-colors"
                          checked={draft.colorPreference === "custom-colors"}
                          onChange={() => store.update({ colorPreference: "custom-colors" })}
                          className="h-4 w-4 accent-[#ADFFFF]"
                        />
                        <span className="text-[14px] font-medium">
                          Eigene Salonfarben nutzen
                        </span>
                      </label>
                    </div>
                  </fieldset>

                  {draft.colorPreference === "custom-colors" && (
                    <div>
                      <label htmlFor="ob-customColors" className="mb-1.5 block text-[13px] font-medium text-white/85">
                        Welche Wunschfarben gehören zu deinem Salon? (optional)
                      </label>
                      <input
                        id="ob-customColors"
                        name="customColors"
                        type="text"
                        value={draft.customColors}
                        onChange={(e) => store.update({ customColors: e.target.value })}
                        placeholder="z. B. Dunkelgrün & Gold, oder wie auf unserem Logo"
                        className="min-h-[46px] w-full rounded-[14px] border border-white/15 bg-[#111111] px-4 text-[15px] text-white placeholder:text-white/35 focus:border-[#ADFFFF] focus:outline-none"
                      />
                    </div>
                  )}

                  {/* Fotos & Logo ohne Upload-Zwang */}
                  <div className="rounded-[18px] border border-white/10 bg-[#111111] p-4 space-y-3">
                    <p className="text-[14px] font-semibold text-white">
                      Logo &amp; Fotos vom Salon (Eingang, Raum, Team, 3–5 fertige Schnitte)
                    </p>
                    <p className="text-[13px] leading-[20px] text-white/70">
                      Kein komplizierter Datei-Upload nötig: Schick uns Fotos, Logo &amp; Bewertungs-Screenshots einfach direkt per WhatsApp — oder füge hier optional einen Link (z. B. Instagram / Drive) ein.
                    </p>

                    <input
                      id="ob-mediaLinkOrNote"
                      name="mediaLinkOrNote"
                      type="text"
                      value={draft.mediaLinkOrNote}
                      onChange={(e) => store.update({ mediaLinkOrNote: e.target.value })}
                      placeholder="Optional: Link zu Fotos / Logo (z. B. Google Drive, Dropbox, Instagram)"
                      className="min-h-[46px] w-full rounded-[14px] border border-white/15 bg-[#0A0A0A] px-4 text-[14px] text-white placeholder:text-white/35 focus:border-[#ADFFFF] focus:outline-none"
                    />

                    <div className="flex flex-col gap-2.5 pt-1">
                      <label className="flex cursor-pointer items-center gap-3 text-[13px] text-white/85">
                        <input
                          type="checkbox"
                          name="mediaViaWhatsApp"
                          checked={draft.mediaViaWhatsApp}
                          onChange={(e) => store.update({ mediaViaWhatsApp: e.target.checked })}
                          className="h-5 w-5 shrink-0 accent-[#ADFFFF]"
                        />
                        <span>Fotos &amp; Logo schicke ich einfach direkt per WhatsApp</span>
                      </label>

                      <label className="flex cursor-pointer items-center gap-3 text-[13px] text-white/85">
                        <input
                          type="checkbox"
                          name="noPhotosYet"
                          checked={draft.noPhotosYet}
                          onChange={(e) => store.update({ noPhotosYet: e.target.checked })}
                          className="h-5 w-5 shrink-0 accent-[#ADFFFF]"
                        />
                        <span>
                          Ich habe noch keine eigenen Fotos — nutzt erstmal passende Bilder (tauschen wir später kostenlos)
                        </span>
                      </label>
                    </div>
                  </div>

                  {/* Sonstige Wünsche */}
                  <div>
                    <label htmlFor="ob-extraNotes" className="mb-1.5 block text-[13px] font-medium text-white/85">
                      Sonstige Wünsche oder Hinweise? (optional)
                    </label>
                    <textarea
                      id="ob-extraNotes"
                      name="extraNotes"
                      rows={3}
                      value={draft.extraNotes}
                      onChange={(e) => store.update({ extraNotes: e.target.value })}
                      placeholder="z. B. Gutscheine erwähnen, Sprachen im Team (Deutsch/Türkisch/Arabisch/Englisch), bestimmter Wunschtermin..."
                      className="w-full rounded-[14px] border border-white/15 bg-[#111111] p-4 text-[15px] text-white placeholder:text-white/35 focus:border-[#ADFFFF] focus:outline-none"
                    />
                  </div>
                </div>

                {onboardingError && (
                  <div
                    role="alert"
                    data-testid="onboarding-error"
                    className="mt-4 rounded-[14px] border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-[13px] text-rose-200"
                  >
                    {onboardingError}
                  </div>
                )}

                <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="button"
                    onClick={() => goToStep("2")}
                    className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-5 text-[13px] font-medium text-white/85 transition hover:border-white/30"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>Zurück zu Paket &amp; Daten</span>
                  </button>

                  <button
                    type="submit"
                    data-testid="onboarding-submit"
                    disabled={onboardingSubmitting}
                    className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[#ADFFFF] px-7 font-[family-name:var(--font-unbounded)] text-[12px] font-normal text-[#0A0A0A] uppercase transition hover:bg-[#c9ffff] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <span>
                      {onboardingSubmitting ? "Wird gesendet..." : "Fragebogen absenden & starten"}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  );
}
