import { NextResponse } from "next/server";
import {
  formatEur,
  isDesignSlug,
  isPackageId,
  START_DESIGN_MAP,
  START_PACKAGE_MAP,
  TAX_NOTE,
} from "@/lib/start-config";
import {
  cleanInput,
  dispatchNotification,
  generateSecureReferenceCode,
  getStripeCheckoutUrlForPackage,
} from "@/lib/start-server";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 25;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (ipHits.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX) {
    ipHits.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipHits.set(ip, recent);
  return false;
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Zu viele Anfragen in kurzer Zeit. Bitte warte kurz und versuch es noch einmal.",
      },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Ungültige Anfrage. Bitte sende das Formular noch einmal ab." },
      { status: 400 }
    );
  }

  if (cleanInput(body.website, 120) || cleanInput(body.honeypot, 120)) {
    return NextResponse.json({
      ok: true,
      reference: generateSecureReferenceCode(),
      deliveryMode: "dry-run",
    });
  }

  const rawDesign = cleanInput(body.design, 40).toLowerCase();
  const rawPackage = cleanInput(body.packageId ?? body.paket, 40).toLowerCase();
  const salonName = cleanInput(body.salonName, 140);
  const contactName = cleanInput(body.contactName, 120);
  const email = cleanInput(body.email, 160);
  const phone = cleanInput(body.phone, 60);
  const city = cleanInput(body.city, 100);
  const confirmB2B = body.confirmB2B === true;
  const acceptLegal = body.acceptLegal === true;

  const fieldErrors: Record<string, string> = {};

  if (!isDesignSlug(rawDesign)) {
    fieldErrors.design = "Bitte wähle eins der 5 Salon-Designs aus.";
  }
  if (!isPackageId(rawPackage)) {
    fieldErrors.packageId = "Bitte wähle ein gültiges Paket aus.";
  }
  if (salonName.length < 2) {
    fieldErrors.salonName = "Bitte gib den Namen deines Salons an.";
  }
  if (contactName.length < 2) {
    fieldErrors.contactName = "Bitte gib deinen Vor- und Nachnamen an.";
  }
  if (!EMAIL_RE.test(email)) {
    fieldErrors.email = "Bitte gib eine gültige E-Mail-Adresse an.";
  }
  if (phone.replace(/[^\d+]/g, "").length < 6) {
    fieldErrors.phone = "Bitte gib deine Telefon- oder WhatsApp-Nummer an.";
  }
  if (city.length < 2) {
    fieldErrors.city = "Bitte gib deine Stadt an.";
  }
  if (!confirmB2B) {
    fieldErrors.confirmB2B =
      "Bitte bestätige, dass du als Gewerbetreibender / Salon bestellst.";
  }
  if (!acceptLegal) {
    fieldErrors.acceptLegal = "Bitte akzeptiere AGB und Datenschutz.";
  }

  if (Object.keys(fieldErrors).length > 0 || !isDesignSlug(rawDesign) || !isPackageId(rawPackage)) {
    return NextResponse.json(
      {
        ok: false,
        error: Object.values(fieldErrors)[0] || "Bitte prüfe deine Angaben.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  // Server-authoritative pricing (any client-sent prices are strictly ignored)
  const design = START_DESIGN_MAP[rawDesign];
  const pkg = START_PACKAGE_MAP[rawPackage];
  const reference = generateSecureReferenceCode();
  const stripeCheckoutUrl = getStripeCheckoutUrlForPackage(pkg.id);
  const effectivePaymentMode = stripeCheckoutUrl ? "stripe" : "invoice";
  const createdAt = new Date().toISOString();

  const pricing = {
    packageId: pkg.id,
    packageName: pkg.name,
    oneTimePriceEurNet: pkg.oneTimePriceEurNet,
    depositAmountEurNet: pkg.depositAmountEurNet,
    finalPaymentEurNet: pkg.finalPaymentEurNet,
    monthlyPriceEurNet: pkg.monthlyPriceEurNet,
    monthlyLabel: pkg.monthlyLabel,
    promoNote: pkg.promoNote,
    taxNote: TAX_NOTE,
  };

  const mailText = [
    `Neue MySalonify Bestellung (${reference})`,
    "==========================================",
    `Referenz: ${reference}`,
    `Zeitpunkt: ${createdAt}`,
    "",
    `Salon: ${salonName}`,
    `Ansprechpartner: ${contactName}`,
    `E-Mail: ${email}`,
    `Telefon / WhatsApp: ${phone}`,
    `Stadt: ${city}`,
    "",
    `Gewähltes Design: ${design.name} (${design.sampleBrand}) [${design.slug}]`,
    `Paket: ${pkg.name} [${pkg.id}]`,
    `Einmalpreis: ${formatEur(pkg.oneTimePriceEurNet)} netto`,
    `50 % Anzahlung zum Start: ${formatEur(pkg.depositAmountEurNet)} netto`,
    `50 % Restzahlung vor Livegang: ${formatEur(pkg.finalPaymentEurNet)} netto`,
    `Betreuung: ${pkg.monthlyLabel} (${pkg.promoNote})`,
    `Zahlungsart: ${effectivePaymentMode === "stripe" ? "Stripe Payment Link" : "50/50 per Rechnung/Überweisung"}`,
    `Hinweis: ${TAX_NOTE}`,
    "",
    "B2B bestätigt: Ja | AGB & Datenschutz akzeptiert: Ja",
  ].join("\n");

  const { deliveryMode, webhookStatus } = await dispatchNotification({
    tag: "/api/order",
    subject: `[MySalonify Bestellung ${reference}] ${salonName} – ${design.name}`,
    text: mailText,
    replyTo: email,
    webhookPayload: {
      reference,
      salonName,
      contactName,
      email,
      phone,
      city,
      design: design.slug,
      designName: design.name,
      pricing,
      effectivePaymentMode,
      createdAt,
    },
  });

  const resumeUrl = `/start?step=fragebogen&ref=${encodeURIComponent(reference)}&design=${encodeURIComponent(design.slug)}&paket=${encodeURIComponent(pkg.id)}&salon=${encodeURIComponent(salonName)}`;

  return NextResponse.json({
    ok: true,
    reference,
    deliveryMode,
    webhookStatus,
    effectivePaymentMode,
    stripeCheckoutUrl,
    pricing,
    design: {
      slug: design.slug,
      name: design.name,
      sampleBrand: design.sampleBrand,
    },
    customer: {
      salonName,
      contactName,
      email,
      phone,
      city,
    },
    resumeUrl,
    createdAt,
  });
}
