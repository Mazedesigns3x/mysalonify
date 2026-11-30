"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Loader2, Send } from "lucide-react";

const TEMPLATE_OPTIONS = [
  "Noch offen / Empfehlung gewünscht",
  "Atelier Barbers (Dark & Gold Barbershop)",
  "Scissor (Warm & Creme Friseur & Balayage)",
  "Strop (Dark Editorial Urban Barbershop)",
  "Ace Barbers (Klassischer Gentlemen's Barbershop)",
  "Silenus (Warm-Braun Grooming & Bart)",
];

const PLAN_OPTIONS = [
  "Kombi-Paket 399 € + Premium-Abo (49 €/Monat, 3 Monate frei)",
  "Kombi-Paket 399 € + Basic-Abo (29 €/Monat)",
  "Einzelkauf ohne Abo (699 € einmalig)",
  "Business VIP Warteliste (149 €/Monat)",
  "Erstmal unverbindlich beraten lassen",
];

function matchOption(
  queryValue: string | null,
  options: string[],
  fallback: string
): string {
  if (!queryValue) return fallback;
  return (
    options.find((opt) =>
      opt.toLowerCase().includes(queryValue.toLowerCase())
    ) || fallback
  );
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const [name, setName] = useState("");
  const [salonName, setSalonName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [templateOverride, setTemplateOverride] = useState<string | null>(null);
  const [planOverride, setPlanOverride] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot

  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [responseMode, setResponseMode] = useState<"live" | "preview" | null>(null);

  const template =
    templateOverride ??
    matchOption(searchParams.get("vorlage"), TEMPLATE_OPTIONS, TEMPLATE_OPTIONS[0]);
  const plan =
    planOverride ??
    matchOption(searchParams.get("paket"), PLAN_OPTIONS, PLAN_OPTIONS[0]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          salonName,
          email,
          phone,
          template,
          plan,
          message,
          website,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        mode?: "live" | "preview";
        message?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setStatus("error");
        setFeedback(
          data.error ||
            "Beim Senden ist ein Fehler aufgetreten. Bitte erneut versuchen."
        );
        return;
      }

      setStatus("success");
      setResponseMode(data.mode || "live");
      setFeedback(
        data.message ||
          "Vielen Dank! Wir melden uns werktags innerhalb von 24 Stunden."
      );
      setName("");
      setSalonName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Netzwerkfehler beim Senden. Bitte erneut versuchen.");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8"
      noValidate
    >
      {/* Unsichtbares Honeypot-Feld gegen Bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-semibold tracking-wide text-stone-700 uppercase"
          >
            Ihr Name *
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            placeholder="z. B. Ali Demir"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-stone-300 bg-stone-50/70 px-3.5 py-2.5 text-sm text-stone-900 transition outline-none focus:border-stone-900 focus:bg-white"
          />
        </div>

        <div>
          <label
            htmlFor="contact-salon"
            className="block text-xs font-semibold tracking-wide text-stone-700 uppercase"
          >
            Salonname &amp; Stadt
          </label>
          <input
            id="contact-salon"
            name="salonName"
            type="text"
            placeholder="z. B. Salon Schnittkunst, Köln"
            value={salonName}
            onChange={(e) => setSalonName(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-stone-300 bg-stone-50/70 px-3.5 py-2.5 text-sm text-stone-900 transition outline-none focus:border-stone-900 focus:bg-white"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold tracking-wide text-stone-700 uppercase"
          >
            E-Mail-Adresse *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            placeholder="name@ihr-salon.de"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-stone-300 bg-stone-50/70 px-3.5 py-2.5 text-sm text-stone-900 transition outline-none focus:border-stone-900 focus:bg-white"
          />
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block text-xs font-semibold tracking-wide text-stone-700 uppercase"
          >
            Telefon / WhatsApp (optional)
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            placeholder="+49 170 ..."
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-stone-300 bg-stone-50/70 px-3.5 py-2.5 text-sm text-stone-900 transition outline-none focus:border-stone-900 focus:bg-white"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-template"
            className="block text-xs font-semibold tracking-wide text-stone-700 uppercase"
          >
            Favorisierte Vorlage
          </label>
          <select
            id="contact-template"
            name="template"
            value={template}
            onChange={(e) => setTemplateOverride(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-stone-300 bg-stone-50/70 px-3.5 py-2.5 text-sm text-stone-900 transition outline-none focus:border-stone-900 focus:bg-white"
          >
            {TEMPLATE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-plan"
            className="block text-xs font-semibold tracking-wide text-stone-700 uppercase"
          >
            Paket-Interesse
          </label>
          <select
            id="contact-plan"
            name="plan"
            value={plan}
            onChange={(e) => setPlanOverride(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-stone-300 bg-stone-50/70 px-3.5 py-2.5 text-sm text-stone-900 transition outline-none focus:border-stone-900 focus:bg-white"
          >
            {PLAN_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold tracking-wide text-stone-700 uppercase"
        >
          Kurze Nachricht *
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          placeholder="Haben Sie schon eine Domain oder ein Buchungstool (z. B. Treatwell, Planity, Shore)? Wann möchten Sie starten?"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-stone-300 bg-stone-50/70 px-3.5 py-2.5 text-sm text-stone-900 transition outline-none focus:border-stone-900 focus:bg-white"
        />
      </div>

      <p className="text-xs leading-relaxed text-stone-500">
        Mit dem Absenden erklären Sie sich einverstanden, dass wir Ihre Angaben
        zur Bearbeitung Ihrer geschäftlichen Anfrage verarbeiten. Details finden
        Sie in unserer{" "}
        <Link href="/datenschutz" className="underline hover:text-stone-900">
          Datenschutzerklärung
        </Link>
        .
      </p>

      {status === "error" && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {feedback}
        </div>
      )}

      {status === "success" && (
        <div
          role="status"
          className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm ${
            responseMode === "preview"
              ? "border-amber-300 bg-amber-50 text-amber-950"
              : "border-emerald-200 bg-emerald-50 text-emerald-900"
          }`}
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-stone-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-stone-800 disabled:opacity-60"
      >
        {status === "sending" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Wird gesendet …</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            <span>Unverbindliche Anfrage absenden</span>
          </>
        )}
      </button>
    </form>
  );
}
