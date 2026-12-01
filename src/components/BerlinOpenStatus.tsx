"use client";

import { useSyncExternalStore } from "react";

interface OpenStatus {
  open: boolean;
  label: string;
}

const SERVER_SNAPSHOT: OpenStatus = {
  open: true,
  label: "MO–SA · 10:00–21:00 UHR",
};

let cachedSnapshot: OpenStatus | null = null;
let cachedMinute = -1;

function getBerlinStatus(): OpenStatus {
  const now = new Date();
  const minuteKey = Math.floor(now.getTime() / 60000);
  if (cachedSnapshot && cachedMinute === minuteKey) {
    return cachedSnapshot;
  }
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
  const isClosedDay = weekday.startsWith("So");
  const isOpen = !isClosedDay && hour >= 10 && hour < 21;

  cachedMinute = minuteKey;
  if (isOpen) {
    cachedSnapshot = { open: true, label: "JETZT GEÖFFNET · BIS 21:00 UHR" };
  } else if (isClosedDay) {
    cachedSnapshot = { open: false, label: "SONNTAG RUHETAG · MO AB 11:00 UHR" };
  } else {
    cachedSnapshot = { open: false, label: "AKTUELL GESCHLOSSEN · AB 10:00 UHR" };
  }
  return cachedSnapshot;
}

function subscribe(callback: () => void) {
  const id = setInterval(callback, 60000);
  return () => clearInterval(id);
}

export function BerlinOpenStatus() {
  const status = useSyncExternalStore(
    subscribe,
    getBerlinStatus,
    () => SERVER_SNAPSHOT
  );

  return (
    <span className="inline-flex items-center gap-2 border border-[#F1EBE3]/20 bg-[#14100D]/80 px-3 py-1.5 font-[family-name:var(--font-fragment-mono)] text-[11px] uppercase tracking-[0.08em] text-[#F1EBE3]">
      <span
        className={`h-2 w-2 rounded-full ${
          status.open ? "bg-emerald-400" : "bg-[#FF5A1F]"
        }`}
      />
      <span>{status.label}</span>
    </span>
  );
}
