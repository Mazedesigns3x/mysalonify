"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { mainSiteCopy } from "@/data/content";

interface ContactFormProps {
  defaultTemplate?: string;
  defaultPackage?: string;
}

export function ContactForm({
  defaultTemplate,
  defaultPackage,
}: ContactFormProps) {
  const { form } = mainSiteCopy.contact;
  const { fields } = form;

  const [salonName, setSalonName] = useState("");
  const [contactName, setContactName] = useState("");
  const [phoneOrWhatsApp, setPhoneOrWhatsApp] = useState("");
  const [email, setEmail] = useState("");
  const [templateOverride, setTemplateOverride] = useState<string | null>(null);
  const [packageOverride, setPackageOverride] = useState<string | null>(null);
  const [bookingLink, setBookingLink] = useState("");
  const [message, setMessage] = useState("");
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [responseMode, setResponseMode] = useState<"live" | "preview" | "accepted">("live");

  const matchedTemplate =
    defaultTemplate &&
    fields.templateChoice.options.find((opt) =>
      opt.toLowerCase().includes(defaultTemplate.toLowerCase())
    );
  const matchedPackage =
    defaultPackage &&
    fields.packageChoice.options.find((opt) =>
      opt.toLowerCase().includes(defaultPackage.toLowerCase())
    );

  const templateChoice =
    templateOverride ?? matchedTemplate ?? fields.templateChoice.options[0];
  const packageChoice =
    packageOverride ?? matchedPackage ?? fields.packageChoice.options[0];

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!privacyAccepted) {
      setStatus("error");
      setFeedback("Bitte bestätigen Sie kurz die Datenschutzerklärung.");
      return;
    }

    setStatus("sending");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          salonName,
          contactName,
          phoneOrWhatsApp,
          email,
          templateChoice,
          packageChoice,
          bookingLink,
          message,
          website: honeypot,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        mode?: "live" | "preview" | "accepted";
        message?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setStatus("error");
        setFeedback(data.error || form.errorMessage);
        return;
      }

      setStatus("success");
      setResponseMode(data.mode ?? "live");
      setFeedback(data.message || form.successMessage);
      setSalonName("");
      setContactName("");
      setPhoneOrWhatsApp("");
      setEmail("");
      setBookingLink("");
      setMessage("");
      setPrivacyAccepted(false);
    } catch {
      setStatus("error");
      setFeedback(form.errorMessage);
    }
  }

  const labelClass =
    "block text-[11px] leading-[20px] font-bold tracking-[0.04em] text-white uppercase";
  const inputClass =
    "mt-2 w-full rounded-[18px] border border-white/10 bg-white/10 px-4 py-3 text-[15px] text-white placeholder:text-white/40 transition outline-none focus:border-[#ADFFFF] focus:bg-white/[0.13]";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-salon" className={labelClass}>
            {fields.salonName.label}
          </label>
          <input
            id="contact-salon"
            name="salonName"
            type="text"
            placeholder={fields.salonName.placeholder}
            value={salonName}
            onChange={(e) => setSalonName(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="contact-name" className={labelClass}>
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
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-phone" className={labelClass}>
            {fields.phoneOrWhatsApp.label}
          </label>
          <input
            id="contact-phone"
            name="phoneOrWhatsApp"
            type="tel"
            placeholder={fields.phoneOrWhatsApp.placeholder}
            value={phoneOrWhatsApp}
            onChange={(e) => setPhoneOrWhatsApp(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="contact-email" className={labelClass}>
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
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-template" className={labelClass}>
            {fields.templateChoice.label}
          </label>
          <select
            id="contact-template"
            name="templateChoice"
            value={templateChoice}
            onChange={(e) => setTemplateOverride(e.target.value)}
            className={`${inputClass} [&>option]:bg-[#141414] [&>option]:text-white`}
          >
            {fields.templateChoice.options.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="contact-plan" className={labelClass}>
            {fields.packageChoice.label}
          </label>
          <select
            id="contact-plan"
            name="packageChoice"
            value={packageChoice}
            onChange={(e) => setPackageOverride(e.target.value)}
            className={`${inputClass} [&>option]:bg-[#141414] [&>option]:text-white`}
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
        <label htmlFor="contact-booking-link" className={labelClass}>
          {fields.bookingLink.label}
        </label>
        <input
          id="contact-booking-link"
          name="bookingLink"
          type="text"
          placeholder={fields.bookingLink.placeholder}
          value={bookingLink}
          onChange={(e) => setBookingLink(e.target.value)}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="contact-message" className={labelClass}>
          {fields.message.label}
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={3}
          placeholder={fields.message.placeholder}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={inputClass}
        />
      </div>

      <label className="flex items-start gap-2.5 text-[12px] leading-[18px] text-white/65">
        <input
          type="checkbox"
          checked={privacyAccepted}
          onChange={(e) => setPrivacyAccepted(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-white/25 bg-white/10 accent-[#ADFFFF]"
        />
        <span>
          {form.privacyCheckbox}{" "}
          <Link
            href="/datenschutz"
            className="text-[#ADFFFF] underline hover:opacity-80"
          >
            Datenschutzerklärung öffnen
          </Link>
        </span>
      </label>

      {status === "error" && (
        <div
          role="alert"
          className="rounded-[16px] border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200"
        >
          {feedback}
        </div>
      )}

      {status === "success" && (
        <div
          role="status"
          className={`flex items-start gap-2.5 rounded-[16px] border px-4 py-3 text-sm ${
            responseMode === "preview"
              ? "border-[#ADFFFF]/35 bg-[#ADFFFF]/10 text-[#ADFFFF]"
              : "border-emerald-400/35 bg-emerald-500/10 text-emerald-200"
          }`}
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
          <div>
            <p className="font-semibold text-white">{form.successTitle}</p>
            <p className="mt-0.5 text-xs text-white/80">{feedback}</p>
          </div>
        </div>
      )}

      {/* Exact 81ed1df Footer Submit Button: bg:#ADFFFF r:10px Unbounded 12px uppercase #0A0A0A */}
      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex h-[46px] w-full items-center justify-center gap-2 rounded-[10px] bg-[#ADFFFF] px-6 font-[family-name:var(--font-unbounded)] text-[12px] leading-[24px] font-normal tracking-[-0.1px] text-[#0A0A0A] uppercase transition hover:bg-[#c9ffff] disabled:opacity-60"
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
