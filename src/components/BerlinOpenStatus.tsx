"use client";

import { useEffect, useState } from "react";

export function BerlinOpenStatus() {
  const [status, setStatus] = useState<{ open: boolean; label: string }>({
    open: true,
    label: "Di–Sa · 10:00–21:00 Uhr",
  });

  useEffect(() => {
    function compute() {
      const now = new Date();
      const formatter = new Intl.DateTimeFormat("de-DE", {
        timeZone: "Europe/Berlin",
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
      const parts = formatter.formatToParts(now);
      const weekday = parts.find((p) => p.type === "weekday")?.value || "";
      const hour = Number(parts.find((p) => p.type === "hour")?.value || "12");
      const isClosedDay = weekday.startsWith("So") || weekday.startsWith("Mo");
      const isOpen = !isClosedDay && hour >= 10 && hour < 21;

      if (isOpen) {
        setStatus({ open: true, label: "Jetzt geöffnet · heute bis 21:00 Uhr" });
      } else if (isClosedDay) {
        setStatus({ open: false, label: "Aktuell geschlossen · Di ab 10:00 Uhr" });
      } else {
        setStatus({ open: false, label: "Aktuell geschlossen · öffnet um 10:00 Uhr" });
      }
    }
    compute();
  }, []);

  return (
    <span className="inline-flex items-center gap-2 border border-white/20 bg-zinc-900 px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-zinc-200">
      <span
        className={`h-2 w-2 rounded-full ${
          status.open ? "bg-emerald-400" : "bg-[#D95D39]"
        }`}
      />
      <span>{status.label}</span>
    </span>
  );
}
