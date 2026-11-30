import { NextResponse } from "next/server";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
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

function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\r\n/g, "\n").trim().slice(0, maxLen);
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      {
        error:
          "Zu viele Anfragen in kurzer Zeit. Bitte in ein paar Minuten erneut versuchen.",
      },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { error: "Ungültige Anfrage. Bitte Formular erneut absenden." },
      { status: 400 }
    );
  }

  // Stiller Honeypot-Schutz: Bots erhalten 200 OK ohne Mailversand
  if (cleanText(body.website, 120) || cleanText(body.honeypot, 120)) {
    return NextResponse.json({ ok: true, mode: "accepted" });
  }

  const name = cleanText(body.contactName ?? body.name, 120);
  const salonName = cleanText(body.salonName, 140);
  const email = cleanText(body.email, 160);
  const phone = cleanText(body.phoneOrWhatsApp ?? body.phone, 60);
  const template = cleanText(body.templateChoice ?? body.template, 120);
  const plan = cleanText(body.packageChoice ?? body.plan, 120);
  const bookingLink = cleanText(body.bookingLink, 300);
  const message = cleanText(body.message, 3000);

  if (name.length < 2) {
    return NextResponse.json(
      { error: "Bitte gib deinen Vor- und Nachnamen an (mind. 2 Zeichen)." },
      { status: 400 }
    );
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "Bitte gib eine gültige E-Mail-Adresse an." },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() || "MySalonify <hallo@mysalonify.de>";
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || "hallo@mysalonify.de";

  // Graceful Demo-Fallback im Preview ohne RESEND_API_KEY
  if (!apiKey) {
    console.info("[MySalonify /api/contact] Preview-Fallback aktiv (kein RESEND_API_KEY gesetzt):", {
      salonName: salonName || "(nicht angegeben)",
      template: template || "(offen)",
      plan: plan || "(offen)",
    });
    return NextResponse.json({
      ok: true,
      mode: "preview",
      message:
        "Vorschau-Modus aktiv: Ihre Anfrage wurde erfolgreich geprüft. Sobald RESEND_API_KEY im neuen Vercel-Projekt gesetzt ist, wird jede Anfrage live per E-Mail zugestellt.",
    });
  }

  try {
    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[MySalonify.de Anfrage] ${salonName || name}`,
        text: [
          "Neue Anfrage über MySalonify.de",
          "===============================",
          `Name: ${name}`,
          `Salon: ${salonName || "–"}`,
          `E-Mail: ${email}`,
          `Telefon / WhatsApp: ${phone || "–"}`,
          `Gewünschte Demo-Vorlage: ${template || "Noch offen"}`,
          `Paket-Interesse: ${plan || "Noch offen"}`,
          `Bestehender Buchungslink: ${bookingLink || "–"}`,
          "",
          "Nachricht:",
          message || "(keine zusätzliche Nachricht)",
        ].join("\n"),
      }),
    });

    if (!resendRes.ok) {
      return NextResponse.json(
        {
          error:
            "Die E-Mail konnte aktuell nicht zugestellt werden. Bitte versuche es später erneut.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      mode: "live",
      message:
        "Vielen Dank – Ihre Anfrage ist bei uns eingegangen. Wir melden uns persönlich innerhalb eines Werktags.",
    });
  } catch {
    return NextResponse.json(
      {
        error:
          "Verbindungsfehler beim E-Mail-Versand. Bitte versuche es gleich noch einmal.",
      },
      { status: 502 }
    );
  }
}
