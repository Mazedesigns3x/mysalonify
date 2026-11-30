"use client";

import { useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { SalonImage } from "./SalonImage";

interface BeforeAfterSliderProps {
  beforeSlotId: string;
  afterSlotId: string;
  beforeLabel?: string;
  afterLabel?: string;
}

export function BeforeAfterSlider({
  beforeSlotId,
  afterSlotId,
  beforeLabel = "Vorher",
  afterLabel = "Nachher · Soft Balayage",
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(52);

  return (
    <div className="space-y-3">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[#DFCBB5] bg-[#EFE6DC] shadow-sm select-none">
        {/* Nachher (unten, voll sichtbar rechts) */}
        <div className="absolute inset-0">
          <SalonImage
            slotId={afterSlotId}
            aspectClass="h-full w-full"
            className="h-full w-full"
          />
        </div>

        {/* Vorher (oben, links beschnitten) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <SalonImage
            slotId={beforeSlotId}
            aspectClass="h-full w-full"
            className="h-full w-full"
          />
        </div>

        {/* Trennlinie & Griff */}
        <div
          className="pointer-events-none absolute inset-y-0 z-20 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.4)]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#2A211C] text-white shadow-lg">
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>

        {/* Badges */}
        <span className="pointer-events-none absolute bottom-4 left-4 z-20 rounded-full bg-[#2A211C]/85 px-3 py-1 text-xs font-semibold text-[#FAF6F0] backdrop-blur-sm">
          {beforeLabel}
        </span>
        <span className="pointer-events-none absolute right-4 bottom-4 z-20 rounded-full bg-[#FAF6F0]/90 px-3 py-1 text-xs font-semibold text-[#2A211C] backdrop-blur-sm">
          {afterLabel}
        </span>

        {/* Unsichtbarer nativer Range-Input für perfekte Touch- & Tastatur-Bedienung */}
        <input
          type="range"
          min={5}
          max={95}
          value={position}
          aria-label="Vorher-Nachher-Vergleich verschieben"
          onChange={(e) => setPosition(Number(e.target.value))}
          className="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <p className="text-center text-xs text-[#6D5544]">
        Regler nach links oder rechts ziehen, um den Vorher/Nachher-Effekt zu testen.
      </p>
    </div>
  );
}
