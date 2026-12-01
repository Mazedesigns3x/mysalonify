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
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-[#DCD2C4] bg-[#E5D9CA] select-none">
        {/* Nachher */}
        <div className="absolute inset-0">
          <SalonImage
            slotId={afterSlotId}
            aspectClass="h-full w-full"
            className="h-full w-full"
          />
        </div>

        {/* Vorher */}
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
          className="pointer-events-none absolute inset-y-0 z-20 w-[2px] bg-[#F7F5F0] shadow-[0_0_16px_rgba(31,28,25,0.45)]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#F7F5F0] bg-[#1F1C19] text-[#F7F5F0] shadow-lg">
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>

        {/* Badges */}
        <span className="pointer-events-none absolute bottom-4 left-4 z-20 rounded-[2px] bg-[#1F1C19]/85 px-3 py-1 text-xs font-medium tracking-wide text-[#F7F5F0] backdrop-blur-sm">
          {beforeLabel}
        </span>
        <span className="pointer-events-none absolute right-4 bottom-4 z-20 rounded-[2px] bg-[#F7F5F0]/92 px-3 py-1 text-xs font-medium tracking-wide text-[#1F1C19] backdrop-blur-sm">
          {afterLabel}
        </span>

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
      <p className="text-xs text-[#6B635B]">
        Ziehen Sie den Regler nach links oder rechts, um Vorher und Nachher direkt zu vergleichen.
      </p>
    </div>
  );
}
