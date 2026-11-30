"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { mainSiteCopy } from "@/data/content";

function matchOption(
  queryValue: string | null,
  options: string[],
  fallback: string
): string {
  if (!queryValue) return fallback;
  const q = queryValue.toLowerCase();
  return (
    options.find((opt) => opt.toLowerCase().includes(q)) ||
    options.find((opt) => q.split(/\s+/).some((w) => w.length > 3 && opt.toLowerCase().includes(w))) ||
    fallback
  );
}

export function ContactForm() {
  const { form } = mainSiteCopy.contact;
  const { fields } = form;
  const searchParams = useSearchParams();

  const [contactName, setContactName] = useState("");
  const [salonName, setSalonName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneOrWhatsApp, setPhoneOrWhatsApp] = useState("");
  const [bookingLink, setBookingLink] = useState("");
  const [templateOverride, setTemplateOverride] = useState<string | null>(null);
  const [packageOverride, setPackageOverride] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [website, setWebsite] = useState(""); // Honeypot

  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [responseMode, setResponseMode] = useState<"live" | "preview" | null>(null);

  const templateChoice =
    templateOverride ??
    matchOption(
      searchParams.get("vorlage"),
      fields.templateChoice.options,
      fields.templateChoice.options[0]
    );
  const packageChoice =
    packageOverride ??
    matchOption(
      searchParams.get("paket"),
      fields.packageChoice.options,
      fields.packageChoice.options[0]
    );

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!privacyAccepted) {
      setStatus("error");
      setFeedback("Bitte bestätigen Sie kurz den Datenschutzhinweis.");
      return;
    }

    setStatus("sending");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contactName,
          salonName,
          email,
          phoneOrWhatsApp,
          templateChoice,
          packageChoice,
          bookingLink,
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
        setFeedback(data.error || form.errorMessage);
        return;
      }

      setStatus("success");
      setResponseMode(data.mode || "live");
      setFeedback(data.message || form.successMessage);
      setContactName("");
      setSalonName("");
      setEmail("");
      setPhoneOrWhatsApp("");
      setBookingLink("");
      setMessage("");
      setPrivacyAccepted(false);
    } catch {
      setStatus("error");
      setFeedback(form.errorMessage);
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
            htmlFor="contact-salon"
            className="block text-xs font-semibold tracking-wide text-stone-700 uppercase"
          >
            {fields.salonName.label}
          </label>
          <input
            id="contact-salon"
            name="salonName"
            type="text"
            placeholder={fields.salonName.placeholder}
            value={salonName}
            onChange={(e) => setSalonName(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-stone-300 bg-stone-50/70 px-3.5 py-2.5 text-sm text-stone-900 transition outline-none focus:border-stone-900 focus:bg-white"
          />
        </div>

        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-semibold tracking-wide text-stone-700 uppercase"
          >
            {fields.contactName.label} *
          </label>
          <input
            id="contact-name"
            name="contactName"
            type="text"
            required
            placeholder={fields.contactName.placeholder}
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-stone-300 bg-stone-50/70 px-3.5 py-2.5 text-sm text-stone-900 transition outline-none focus:border-stone-900 focus:bg-white"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-phone"
            className="block text-xs font-semibold tracking-wide text-stone-700 uppercase"
          >
            {fields.phoneOrWhatsApp.label}
          </label>
          <input
            id="contact-phone"
            name="phoneOrWhatsApp"
            type="tel"
            placeholder={fields.phoneOrWhatsApp.placeholder}
            value={phoneOrWhatsApp}
            onChange={(e) => setPhoneOrWhatsApp(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-stone-300 bg-stone-50/70 px-3.5 py-2.5 text-sm text-stone-900 transition outline-none focus:border-stone-900 focus:bg-white"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold tracking-wide text-stone-700 uppercase"
          >
            {fields.email.label} *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            placeholder={fields.email.placeholder}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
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
            {fields.templateChoice.label}
          </label>
          <select
            id="contact-template"
            name="templateChoice"
            value={templateChoice}
            onChange={(e) => setTemplateOverride(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-stone-300 bg-stone-50/70 px-3.5 py-2.5 text-sm text-stone-900 transition outline-none focus:border-stone-900 focus:bg-white"
          >
            {fields.templateChoice.options.map((opt) => (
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
            {fields.packageChoice.label}
          </label>
          <select
            id="contact-plan"
            name="packageChoice"
            value={packageChoice}
            onChange={(e) => setPackageOverride(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-stone-300 bg-stone-50/70 px-3.5 py-2.5 text-sm text-stone-900 transition outline-none focus:border-stone-900 focus:bg-white"
          >
            {fields.packageChoice.options.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-booking-link"
          className="block text-xs font-semibold tracking-wide text-stone-700 uppercase"
        >
          {fields.bookingLink.label}
        </label>
        <input
          id="contact-booking-link"
          name="bookingLink"
          type="text"
          placeholder={fields.bookingLink.placeholder}
          value={bookingLink}
          onChange={(e) => setBookingLink(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-stone-300 bg-stone-50/70 px-3.5 py-2.5 text-sm text-stone-900 transition outline-none focus:border-stone-900 focus:bg-white"
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold tracking-wide text-stone-700 uppercase"
        >
          {fields.message.label}
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={3}
          placeholder={fields.message.placeholder}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-stone-300 bg-stone-50/70 px-3.5 py-2.5 text-sm text-stone-900 transition outline-none focus:border-stone-900 focus:bg-white"
        />
      </div>

      <label className="flex items-start gap-2.5 text-xs leading-relaxed text-stone-600">
        <input
          type="checkbox"
          checked={privacyAccepted}
          onChange={(e) => setPrivacyAccepted(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-stone-300 text-stone-950"
        />
        <span>
          {form.privacyCheckbox}{" "}
          <Link href="/datenschutz" className="underline hover:text-stone-950">
            Datenschutzerklärung öffnen
          </Link>
        </span>
      </label>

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
          <div>
            <p className="font-semibold">{form.successTitle}</p>
            <p className="mt-0.5 text-xs opacity-90">{feedback}</p>
          </div>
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
            <span>{form.submittingLabel}</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            <span>{form.submitButton}</span>
          </>
        )}
      </button>
    </form>
  );
}
