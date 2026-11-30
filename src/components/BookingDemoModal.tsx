"use client";

import { useState } from "react";
import Link from "next/link";
import { Calendar, CheckCircle2, Clock, X } from "lucide-react";

interface BookingDemoModalProps {
  salonName: string;
  templateName: string;
  services: { name: string; price: string; duration: string }[];
  buttonLabel?: string;
  buttonClassName?: string;
}

export function BookingDemoModal({
  salonName,
  templateName,
  services,
  buttonLabel = "Termin buchen",
  buttonClassName = "inline-flex items-center justify-center rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-amber-300",
}: BookingDemoModalProps) {
  const [open, setOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(services[0]?.name || "");
  const [selectedDay, setSelectedDay] = useState("Donnerstag");
  const [selectedTime, setSelectedTime] = useState("14:30");
  const [confirmed, setConfirmed] = useState(false);

  const days = ["Mittwoch", "Donnerstag", "Freitag", "Samstag"];
  const times = ["10:30", "12:00", "14:30", "16:15", "17:45"];

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setConfirmed(false);
          setOpen(true);
        }}
        className={buttonClassName}
      >
        {buttonLabel}
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-demo-title"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-stone-200 bg-white p-6 text-stone-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-stone-200 pb-4">
              <div>
                <span className="inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-900">
                  Interaktive Buchungs-Demo · MySalonify
                </span>
                <h3
                  id="booking-demo-title"
                  className="mt-1.5 text-xl font-bold text-stone-900"
                >
                  {salonName} — Terminvorschau
                </h3>
              </div>
              <button
                type="button"
                aria-label="Modal schließen"
                onClick={() => setOpen(false)}
                className="rounded-lg p-1.5 text-stone-500 transition hover:bg-stone-100 hover:text-stone-900"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {confirmed ? (
              <div className="py-6 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
                <h4 className="mt-3 text-lg font-bold text-stone-900">
                  Muster-Auswahl simuliert!
                </h4>
                <p className="mt-2 text-sm text-stone-600">
                  Ausgewählt: <strong>{selectedService}</strong> am{" "}
                  <strong>{selectedDay}</strong> um <strong>{selectedTime} Uhr</strong>.
                </p>
                <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-left text-xs leading-relaxed text-amber-950">
                  <strong>Hinweis für Salon-Inhaber:</strong> Auf Ihrer echten
                  Website verknüpfen wir diesen Button direkt mit Ihrem bestehenden
                  Buchungssystem (z. B. Treatwell, Planity, Shore, TIMIFY) oder
                  Ihrem WhatsApp-Geschäftskonto — ganz ohne doppelte Kalender.
                </div>
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <Link
                    href={`/?vorlage=${encodeURIComponent(templateName)}#kontakt`}
                    className="rounded-full bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-stone-700"
                  >
                    Dieses Design für meinen Salon anfragen
                  </Link>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="rounded-full border border-stone-300 px-4 py-2.5 text-sm font-medium text-stone-700 hover:bg-stone-100"
                  >
                    Schließen
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-4 space-y-4">
                <div>
                  <label className="block text-xs font-semibold tracking-wider text-stone-500 uppercase">
                    1. Leistung wählen
                  </label>
                  <div className="mt-2 grid gap-2">
                    {services.slice(0, 4).map((svc) => (
                      <button
                        key={svc.name}
                        type="button"
                        onClick={() => setSelectedService(svc.name)}
                        className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${
                          selectedService === svc.name
                            ? "border-stone-900 bg-stone-900 text-white"
                            : "border-stone-200 bg-stone-50 text-stone-800 hover:border-stone-400"
                        }`}
                      >
                        <span>
                          <span className="font-semibold">{svc.name}</span>
                          <span className="ml-2 text-xs opacity-70">{svc.duration}</span>
                        </span>
                        <span className="font-semibold">{svc.price}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-stone-500 uppercase">
                      <Calendar className="h-3.5 w-3.5" /> 2. Wunschtag
                    </label>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {days.map((day) => (
                        <button
                          key={day}
                          type="button"
                          onClick={() => setSelectedDay(day)}
                          className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
                            selectedDay === day
                              ? "border-stone-900 bg-stone-900 text-white"
                              : "border-stone-200 bg-white text-stone-700 hover:bg-stone-100"
                          }`}
                        >
                          {day}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-stone-500 uppercase">
                      <Clock className="h-3.5 w-3.5" /> 3. Uhrzeit
                    </label>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {times.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setSelectedTime(t)}
                          className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
                            selectedTime === t
                              ? "border-stone-900 bg-stone-900 text-white"
                              : "border-stone-200 bg-white text-stone-700 hover:bg-stone-100"
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <p className="rounded-xl bg-stone-100 p-3 text-xs text-stone-600">
                  <strong>Demo-Hinweis:</strong> Es wird kein echter Termin
                  gebucht. Auf Ihrer fertigen Website verlinkt dieser Button auf
                  Treatwell, Planity, Shore, TIMIFY oder WhatsApp.
                </p>

                <button
                  type="button"
                  onClick={() => setConfirmed(true)}
                  className="w-full rounded-full bg-stone-900 py-3 text-sm font-semibold text-white transition hover:bg-stone-800"
                >
                  Buchungs-Flow testen
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
