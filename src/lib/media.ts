import manifestJson from "@/data/media-manifest.json";

export interface MediaSlot {
  id: string;
  group: string;
  section: string;
  src: string | null;
  alt: string;
  orientation: "landscape" | "portrait" | "square";
  query: string;
  fallbackQuery: string;
  fallbackColors: [string, string, string];
  fallbackLabel: string;
  fallbackSublabel: string;
}

type ManifestShape = {
  version: number;
  totalSlots: number;
  updatedAt: string;
  slots: Record<string, MediaSlot>;
};

const manifest = manifestJson as unknown as ManifestShape;

export function getMediaSlot(id: string): MediaSlot {
  const slot = manifest.slots[id];
  if (slot) return slot;
  return {
    id,
    group: "fallback",
    section: "Fallback",
    src: null,
    alt: "MySalonify Vorschau-Motiv",
    orientation: "landscape",
    query: "hair salon",
    fallbackQuery: "hair salon",
    fallbackColors: ["#18181B", "#27272A", "#C8A45D"],
    fallbackLabel: "MySalonify",
    fallbackSublabel: "Vorschau-Bild",
  };
}

export function getAllMediaSlots(): MediaSlot[] {
  return Object.values(manifest.slots);
}
