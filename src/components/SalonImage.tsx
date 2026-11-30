import { getMediaSlot } from "@/lib/media";

interface SalonImageProps {
  slotId: string;
  className?: string;
  aspectClass?: string;
  showCaptionOnFallback?: boolean;
  priority?: boolean;
}

export function SalonImage({
  slotId,
  className = "",
  aspectClass = "aspect-[16/10]",
  showCaptionOnFallback = true,
}: SalonImageProps) {
  const slot = getMediaSlot(slotId);
  const [c1, c2, accent] = slot.fallbackColors;
  const isLight =
    c1.toUpperCase().startsWith("#F") || c1.toUpperCase().startsWith("#E");

  if (slot.src) {
    return (
      <div className={`relative overflow-hidden ${aspectClass} ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={slot.src}
          alt={slot.alt}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={slot.alt}
      className={`relative overflow-hidden select-none ${aspectClass} ${className}`}
      style={{
        background: `radial-gradient(circle at 80% 18%, ${accent}38 0%, transparent 52%), linear-gradient(135deg, ${c1} 0%, ${c2} 100%)`,
      }}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 800 500"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
      >
        <defs>
          <pattern
            id={`grid-${slot.id}`}
            width="48"
            height="48"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 48 0 L 0 0 0 48"
              fill="none"
              stroke={accent}
              strokeOpacity="0.24"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="800" height="500" fill={`url(#grid-${slot.id})`} />
        <circle
          cx="640"
          cy="110"
          r="170"
          fill="none"
          stroke={accent}
          strokeOpacity="0.28"
          strokeWidth="1.2"
        />
        <circle
          cx="140"
          cy="410"
          r="120"
          fill="none"
          stroke={accent}
          strokeOpacity="0.18"
          strokeWidth="1"
        />
      </svg>

      {showCaptionOnFallback && (
        <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[10px] font-semibold tracking-[0.18em] uppercase ${
                isLight
                  ? "border-stone-900/15 bg-white/75 text-stone-800"
                  : "border-white/15 bg-black/30 text-white/80"
              }`}
            >
              Bildslot · {slot.id}
            </span>
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: accent }}
            />
          </div>

          <div>
            <p
              className={`text-lg font-semibold tracking-tight sm:text-xl ${
                isLight ? "text-stone-900" : "text-white"
              }`}
            >
              {slot.fallbackLabel}
            </p>
            <p
              className={`mt-1 text-xs tracking-wide ${
                isLight ? "text-stone-600" : "text-white/65"
              }`}
            >
              {slot.fallbackSublabel} · Bereit für Pixabay/Pexels-Pull
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
