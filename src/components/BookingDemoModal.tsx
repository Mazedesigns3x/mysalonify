"use client";

import { useState } from "react";
import { Calendar, CheckCircle2, Clock, Scissors, X } from "lucide-react";

interface ServiceItem {
  name: string;
  price: string;
  duration: string;
}

interface BookingDemoModalProps {
  salonName: string;
  templateName: string;
  services: ServiceItem[];
  buttonLabel?: string;
  buttonClassName?: string;
  demoNotice?: string;
}

export function BookingDemoModal({
  salonName,
  templateName,
  services,
  buttonLabel = "Termin buchen",
  buttonClassName = "",
  demoNotice,
}: BookingDemoModalProps) {
  const [open, setOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(services[0]?.name ?? "");
  const [selectedDay, setSelectedDay] = useState("Donnerstag");
  const [selectedTime, setSelectedTime] = useState("15:30");
  const [confirmed, setConfirmed] = useState(false);

  const days = ["Morgen", "Donnerstag", "Freitag", "Samstag"];
  const times = ["10:30", "12:00", "14:00", "15:30", "17:15", "18:30"];

  const noticeText =
    demoNotice ||
    "Auf Ihrer fertigen Salon-Website führt dieser Button direkt zu Ihrem bestehenden Buchungslink (z. B. Treatwell, Planity, Shore, Cal.com oder TIMIFY).";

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
          role="dialog"
          aria-modal="true"
          aria-label={`Terminbuchung ${salonName}`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="relative w-full max-w-lg rounded-2xl border border-stone-200 bg-white p-6 text-stone-900 shadow-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fenster schließen"
              className="absolute top-4 right-4 rounded-full p-2 text-stone-500 transition hover:bg-stone-100 hover:text-stone-900"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="pr-8">
              <span className="inline-flex items-center rounded-full bg-stone-100 px-3 py-1 text-[11px] font-semibold tracking-wider text-stone-700 uppercase">
                Online-Buchung · {templateName}
              </span>
              <h3 className="mt-2.5 text-xl font-bold tracking-tight text-stone-950">
                {salonName}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-stone-600">
                So einfach buchen Ihre Kundinnen und Kunden direkt am Smartphone.
              </p>
            </div>

            {confirmed ? (
              <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-center">
                <CheckCircle2 className="mx-auto h-9 w-9 text-emerald-700" />
                <p className="mt-2.5 text-base font-bold text-stone-950">
                  Wunschtermin vorgemerkt
                </p>
                <p className="mt-1 text-sm text-stone-700">
                  <strong>{selectedService}</strong> · {selectedDay} um{" "}
                  <strong>{selectedTime} Uhr</strong>
                </p>
                <p className="mt-3 text-xs leading-relaxed text-stone-600">
                  {noticeText}
                </p>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="mt-4 inline-flex items-center rounded-full bg-stone-950 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-stone-800"
                >
                  Zurück zur Vorschau
                </button>
              </div>
            ) : (
              <div className="mt-5 space-y-4">
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-stone-500 uppercase">
                    <Scissors className="h-3.5 w-3.5" /> 1. Leistung wählen
                  </label>
                  <div className="mt-2 grid max-h-44 gap-2 overflow-y-auto pr-1">
                    {services.slice(0, 5).map((svc) => (
                      <button
                        key={svc.name}
                        type="button"
                        onClick={() => setSelectedService(svc.name)}
                        className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${
                          selectedService === svc.name
                            ? "border-stone-950 bg-stone-950 text-white"
                            : "border-stone-200 bg-stone-50 text-stone-800 hover:border-stone-400"
                        }`}
                      >
                        <span className="font-medium">{svc.name}</span>
                        <span className="ml-3 shrink-0 text-xs opacity-80">
                          {svc.duration} · {svc.price}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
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
                              ? "border-stone-950 bg-stone-950 text-white"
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
                              ? "border-stone-950 bg-stone-950 text-white"
                              : "border-stone-200 bg-white text-stone-700 hover:bg-stone-100"
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <p className="rounded-xl bg-stone-100 p-3 text-xs leading-relaxed text-stone-600">
                  {noticeText}
                </p>

                <button
                  type="button"
                  onClick={() => setConfirmed(true)}
                  className="w-full rounded-full bg-stone-950 py-3 text-sm font-semibold text-white transition hover:bg-stone-800"
                >
                  Wunschtermin bestätigen
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
