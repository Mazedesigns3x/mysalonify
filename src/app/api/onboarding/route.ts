import { NextResponse } from "next/server";
import {
  isDesignSlug,
  isPackageId,
  isValidReferenceCode,
  START_DESIGN_MAP,
  START_PACKAGE_MAP,
} from "@/lib/start-config";
import {
  cleanInput,
  dispatchNotification,
  generateSecureReferenceCode,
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

function sanitizeTsvCell(value: string): string {
  return value.replace(/[\t\r\n]+/g, " ").trim() || "-";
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
      { ok: false, error: "Ungültige Anfrage. Bitte sende den Fragebogen noch einmal ab." },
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

  const rawRef = cleanInput(body.reference, 32).toUpperCase();
  const reference = isValidReferenceCode(rawRef)
    ? rawRef
    : generateSecureReferenceCode();

  const rawDesign = cleanInput(body.design, 40).toLowerCase();
  const rawPackage = cleanInput(body.packageId, 40).toLowerCase();
  const salonName = cleanInput(body.salonName, 140);
  const contactName = cleanInput(body.contactName, 120);
  const approvalContactNote = cleanInput(body.approvalContactNote, 180);
  const email = cleanInput(body.email, 160);
  const phone = cleanInput(body.phone, 60);
  const streetAddress = cleanInput(body.streetAddress, 180);
  const city = cleanInput(body.city, 120);
  const openingHours = cleanInput(body.openingHours, 500);
  const salonHighlight = cleanInput(body.salonHighlight, 600);
  const servicesAndPrices = cleanInput(body.servicesAndPrices, 3000);
  const bookingToolOrLink = cleanInput(body.bookingToolOrLink, 400);
  const socialOrGoogleLink = cleanInput(body.socialOrGoogleLink, 500);
  const reviewsLink = cleanInput(body.reviewsLink, 400);
  const desiredDomain = cleanInput(body.desiredDomain, 200);
  const colorPreference =
    cleanInput(body.colorPreference, 30) === "custom-colors"
      ? "custom-colors"
      : "keep-design";
  const customColors = cleanInput(body.customColors, 200);
  const mediaLinkOrNote = cleanInput(body.mediaLinkOrNote, 400);
  const mediaViaWhatsApp = body.mediaViaWhatsApp === true;
  const noPhotosYet = body.noPhotosYet === true;
  const extraNotes = cleanInput(body.extraNotes, 1500);

  const fieldErrors: Record<string, string> = {};

  if (!isDesignSlug(rawDesign)) {
    fieldErrors.design = "Bitte wähle eins der 5 Salon-Designs aus.";
  }
  if (salonName.length < 2) {
    fieldErrors.salonName = "Bitte gib den Namen deines Salons an.";
  }
  if (contactName.length < 2) {
    fieldErrors.contactName = "Bitte gib den Ansprechpartner für die Freigabe an.";
  }
  if (!EMAIL_RE.test(email)) {
    fieldErrors.email = "Bitte gib eine gültige E-Mail-Adresse an.";
  }
  if (phone.replace(/[^\d+]/g, "").length < 6) {
    fieldErrors.phone = "Bitte gib deine Telefon- oder WhatsApp-Nummer an.";
  }
  if (streetAddress.length < 3) {
    fieldErrors.streetAddress = "Bitte gib Straße und Hausnummer deines Salons an.";
  }
  if (city.length < 2) {
    fieldErrors.city = "Bitte gib PLZ und Stadt an.";
  }
  if (openingHours.length < 3) {
    fieldErrors.openingHours = "Bitte gib eure Öffnungszeiten kurz an.";
  }
  if (servicesAndPrices.length < 5) {
    fieldErrors.servicesAndPrices =
      "Bitte trag kurz eure wichtigsten Leistungen & Preise (oder einen Link) ein.";
  }

  if (Object.keys(fieldErrors).length > 0 || !isDesignSlug(rawDesign)) {
    return NextResponse.json(
      {
        ok: false,
        error: Object.values(fieldErrors)[0] || "Bitte prüfe die markierten Felder.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const design = START_DESIGN_MAP[rawDesign];
  const pkgLabel = isPackageId(rawPackage) ? START_PACKAGE_MAP[rawPackage].name : "Offen / direkt";
  const submittedAt = new Date().toISOString();
  const dateDe = new Intl.DateTimeFormat("de-DE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(new Date());

  const colorSummary =
    colorPreference === "custom-colors"
      ? `Eigene Salonfarben${customColors ? `: ${customColors}` : ""}`
      : "Farben des gewählten Designs behalten";

  const mediaFlags = [
    mediaViaWhatsApp ? "Fotos/Logo kommen per WhatsApp" : null,
    noPhotosYet ? "Noch keine eigenen Fotos (erstmal passende Bilder nutzen)" : null,
    mediaLinkOrNote ? `Link/Hinweis: ${mediaLinkOrNote}` : null,
  ]
    .filter(Boolean)
    .join(" | ");

  const teamHandoffMarkdown = [
    `### Onboarding-Übergabe: ${salonName} (${reference})`,
    `- **Datum:** ${dateDe}`,
    `- **Referenz:** ${reference}`,
    `- **Gewähltes Design:** ${design.name} (${design.sampleBrand}) [\`${design.slug}\`]`,
    `- **Paket:** ${pkgLabel}`,
    `- **Ansprechpartner:** ${contactName}${approvalContactNote ? ` (${approvalContactNote})` : ""}`,
    `- **Kontakt:** ${phone} | ${email}`,
    `- **Adresse:** ${streetAddress}, ${city}`,
    `- **Öffnungszeiten:** ${openingHours}`,
    `- **Besonderheit:** ${salonHighlight || "—"}`,
    `- **Leistungen & Preise:**\n  ${servicesAndPrices.replace(/\n/g, "\n  ")}`,
    `- **Terminbuchung:** ${bookingToolOrLink || "—"}`,
    `- **Instagram / Google Maps:** ${socialOrGoogleLink || "—"}`,
    `- **Bewertungen:** ${reviewsLink || "—"}`,
    `- **Wunsch-Domain:** ${desiredDomain || "—"}`,
    `- **Farben:** ${colorSummary}`,
    `- **Fotos & Logo:** ${mediaFlags || "Per WhatsApp nachreichen"}`,
    `- **Sonstige Hinweise:** ${extraNotes || "—"}`,
  ].join("\n");

  const cockpitRowTsv = [
    dateDe,
    reference,
    salonName,
    city,
    contactName,
    phone,
    email,
    design.name,
    pkgLabel,
    bookingToolOrLink || "-",
    colorSummary,
    mediaFlags || "WhatsApp offen",
  ]
    .map(sanitizeTsvCell)
    .join("\t");

  const { deliveryMode, webhookStatus } = await dispatchNotification({
    tag: "/api/onboarding",
    subject: `[MySalonify Fragebogen ${reference}] ${salonName} – Material eingegangen`,
    text: `${teamHandoffMarkdown}\n\n--- Cockpit 1-Zeile (TSV) ---\n${cockpitRowTsv}`,
    replyTo: email,
    webhookPayload: {
      reference,
      submittedAt,
      design: design.slug,
      designName: design.name,
      packageId: isPackageId(rawPackage) ? rawPackage : null,
      salonName,
      contactName,
      approvalContactNote,
      email,
      phone,
      streetAddress,
      city,
      openingHours,
      salonHighlight,
      servicesAndPrices,
      bookingToolOrLink,
      socialOrGoogleLink,
      reviewsLink,
      desiredDomain,
      colorPreference,
      customColors,
      mediaLinkOrNote,
      mediaViaWhatsApp,
      noPhotosYet,
      extraNotes,
    },
  });

  return NextResponse.json({
    ok: true,
    reference,
    deliveryMode,
    webhookStatus,
    submittedAt,
    teamHandoffMarkdown,
    cockpitRowTsv,
  });
}
