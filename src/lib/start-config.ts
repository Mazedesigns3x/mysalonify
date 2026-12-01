export type DesignSlug =
  | "atelier-barbers"
  | "scissor"
  | "strop"
  | "ace-barbers"
  | "silenus";

export type PackageId =
  | "kombi-basic"
  | "kombi-premium"
  | "kombi-vip"
  | "einzelkauf";

export type PaymentMode = "invoice" | "stripe";

export type StartStep = "1" | "2" | "3" | "fragebogen";

export const TAX_NOTE = "Alle Preise netto (B2B).";

export const DEFAULT_CONTACT_EMAIL = "Mysalonify@gmail.com";

export interface StartDesignOption {
  slug: DesignSlug;
  name: string;
  sampleBrand: string;
  tag: string;
  styleLine: string;
  idealFor: string;
  previewImage: string;
  demoHref: string;
}

export const START_DESIGNS: StartDesignOption[] = [
  {
    slug: "atelier-barbers",
    name: "Atelier Barbers",
    sampleBrand: "Kronenklinge Barber Atelier",
    tag: "Dark & Gold",
    styleLine: "Dunkel & edel mit Gold-Akzent — starke Wirkung sofort oben.",
    idealFor: "Premium-Barbershops & gehobene Herrensalons",
    previewImage: "/images/preview-atelier-barbers.jpg",
    demoHref: "/demos/atelier-barbers",
  },
  {
    slug: "scissor",
    name: "Scissor",
    sampleBrand: "Atelier Lichtblick Haarkunst",
    tag: "Hell & Warm",
    styleLine: "Hell, freundlich & ruhig — mit Vorher/Nachher-Vergleich.",
    idealFor: "Damen-, Color-, Balayage- & Boutique-Salons",
    previewImage: "/images/preview-scissor.jpg",
    demoHref: "/demos/scissor",
  },
  {
    slug: "strop",
    name: "Strop",
    sampleBrand: "Kiezschnitt Barbershop",
    tag: "Urban & Direkt",
    styleLine: "Modern, kontraststark & klar — mit Live-Status & Fade-Guide.",
    idealFor: "Moderne City- & Kiez-Barbershops",
    previewImage: "/images/preview-strop.jpg",
    demoHref: "/demos/strop",
  },
  {
    slug: "ace-barbers",
    name: "Ace Barbers",
    sampleBrand: "Herrensalon Berliner Klassik",
    tag: "Klassisch & Edel",
    styleLine: "Zeitloses Schwarz-Weiß — ruhig, übersichtlich & seriös.",
    idealFor: "Klassische Herrensalons & Traditionsbetriebe",
    previewImage: "/images/preview-ace-barbers.jpg",
    demoHref: "/demos/ace-barbers",
  },
  {
    slug: "silenus",
    name: "Silenus",
    sampleBrand: "Nordkante Grooming & Bartkultur",
    tag: "Modern & Markant",
    styleLine: "Kräftiges Dunkel mit warmem Bronze-Ton & klaren Services.",
    idealFor: "Grooming-Studios & moderne Barber-Teams",
    previewImage: "/images/preview-silenus.jpg",
    demoHref: "/demos/silenus",
  },
];

export const START_DESIGN_MAP: Record<DesignSlug, StartDesignOption> =
  START_DESIGNS.reduce(
    (acc, item) => {
      acc[item.slug] = item;
      return acc;
    },
    {} as Record<DesignSlug, StartDesignOption>
  );

export interface StartPackageOption {
  id: PackageId;
  group: "kombi" | "einzelkauf";
  name: string;
  shortLabel: string;
  badge?: string;
  oneTimePriceEurNet: number;
  depositAmountEurNet: number;
  finalPaymentEurNet: number;
  monthlyPriceEurNet: number;
  monthlyLabel: string;
  promoNote: string;
  summary: string;
  features: string[];
  stripeEnvKey:
    | "STRIPE_PAYMENT_LINK_KOMBI_BASIC"
    | "STRIPE_PAYMENT_LINK_KOMBI_PREMIUM"
    | "STRIPE_PAYMENT_LINK_KOMBI_VIP"
    | "STRIPE_PAYMENT_LINK_EINZELKAUF";
}

export const START_PACKAGES: StartPackageOption[] = [
  {
    id: "kombi-basic",
    group: "kombi",
    name: "Kombi-Angebot + Basic",
    shortLabel: "Basic · 29 €/Monat",
    oneTimePriceEurNet: 399,
    depositAmountEurNet: 199.5,
    finalPaymentEurNet: 199.5,
    monthlyPriceEurNet: 29,
    monthlyLabel: "+ 29 €/Monat Betreuung",
    promoNote: "Sicheres Hosting, SSL & kleine Änderungen inklusive",
    summary: "Fertige Salon-Website + sicheres Hosting, SSL & kleine Änderungen.",
    features: [
      "Komplette Salon-Website im Wunsch-Design",
      "Hosting, SSL-Zertifikat & laufende Technik-Updates",
      "Kleine Text- & Preis-Änderungen inklusive",
    ],
    stripeEnvKey: "STRIPE_PAYMENT_LINK_KOMBI_BASIC",
  },
  {
    id: "kombi-premium",
    group: "kombi",
    name: "Kombi-Angebot + Premium",
    shortLabel: "Premium · 49 €/Monat",
    badge: "Empfohlen",
    oneTimePriceEurNet: 399,
    depositAmountEurNet: 199.5,
    finalPaymentEurNet: 199.5,
    monthlyPriceEurNet: 49,
    monthlyLabel: "+ 49 €/Monat Betreuung",
    promoNote: "Pilot-Vorteil: Monate 1–3 gratis bei 12 Monaten Laufzeit",
    summary: "Unsere beliebteste Wahl: Hosting + laufende Pflege, Fotos & Aktionen.",
    features: [
      "Komplette Salon-Website im Wunsch-Design",
      "Monate 1–3 gratis bei 12 Monaten Laufzeit",
      "Schnelle Änderungen per WhatsApp (Preise, Fotos, Angebote)",
    ],
    stripeEnvKey: "STRIPE_PAYMENT_LINK_KOMBI_PREMIUM",
  },
  {
    id: "kombi-vip",
    group: "kombi",
    name: "Kombi-Angebot + VIP",
    shortLabel: "VIP · 149 €/Monat",
    badge: "Rundum-Service",
    oneTimePriceEurNet: 399,
    depositAmountEurNet: 199.5,
    finalPaymentEurNet: 199.5,
    monthlyPriceEurNet: 149,
    monthlyLabel: "+ 149 €/Monat Betreuung",
    promoNote: "Priorität & aktive laufende Optimierung für deinen Salon",
    summary: "Alles aus Premium plus Google-Profil-Pflege & Prioritäts-Umsetzung.",
    features: [
      "Alles aus Premium inklusive Prioritäts-Support",
      "Laufende Pflege von Google-Unternehmensprofil & Aktionen",
      "Regelmäßige Saison- & Kampagnen-Updates auf der Website",
    ],
    stripeEnvKey: "STRIPE_PAYMENT_LINK_KOMBI_VIP",
  },
  {
    id: "einzelkauf",
    group: "einzelkauf",
    name: "Einzelkauf ohne Abo",
    shortLabel: "Einmalig 699 € · 0 €/Monat",
    badge: "Ohne Abo",
    oneTimePriceEurNet: 699,
    depositAmountEurNet: 349.5,
    finalPaymentEurNet: 349.5,
    monthlyPriceEurNet: 0,
    monthlyLabel: "0 €/Monat · kein laufendes Abo",
    promoNote: "Einmal zahlen, komplett deine Website ohne Monatskosten",
    summary: "Exakt dieselbe Qualität — einmalig bezahlt, danach keine laufende Gebühr.",
    features: [
      "Komplette Salon-Website im Wunsch-Design",
      "Einrichtung auf deiner Wunsch-Domain inklusive",
      "Kein Abo, keine laufende monatliche Gebühr",
    ],
    stripeEnvKey: "STRIPE_PAYMENT_LINK_EINZELKAUF",
  },
];

export const START_PACKAGE_MAP: Record<PackageId, StartPackageOption> =
  START_PACKAGES.reduce(
    (acc, item) => {
      acc[item.id] = item;
      return acc;
    },
    {} as Record<PackageId, StartPackageOption>
  );

export function isDesignSlug(value: unknown): value is DesignSlug {
  return typeof value === "string" && value in START_DESIGN_MAP;
}

export function parseDesignSlug(
  value: string | undefined | null,
  fallback: DesignSlug = "atelier-barbers"
): DesignSlug {
  if (!value) return fallback;
  const normalized = value.trim().toLowerCase();
  if (isDesignSlug(normalized)) return normalized;
  return fallback;
}

export function isPackageId(value: unknown): value is PackageId {
  return typeof value === "string" && value in START_PACKAGE_MAP;
}

export function parsePackageId(
  value: string | undefined | null,
  fallback: PackageId = "kombi-premium"
): PackageId {
  if (!value) return fallback;
  const normalized = value.trim().toLowerCase();
  if (isPackageId(normalized)) return normalized;
  if (normalized.includes("basic")) return "kombi-basic";
  if (normalized.includes("vip")) return "kombi-vip";
  if (normalized.includes("einzel")) return "einzelkauf";
  if (normalized.includes("premium") || normalized.includes("kombi")) {
    return "kombi-premium";
  }
  return fallback;
}

export function parseStartStep(value: string | undefined | null): StartStep | null {
  if (!value) return null;
  const v = value.trim().toLowerCase();
  if (v === "1" || v === "2" || v === "3" || v === "fragebogen") {
    return v;
  }
  return null;
}

export function formatEur(amount: number): string {
  const hasCents = Math.abs(amount % 1) > 0.001;
  return (
    new Intl.NumberFormat("de-DE", {
      minimumFractionDigits: hasCents ? 2 : 0,
      maximumFractionDigits: hasCents ? 2 : 0,
    }).format(amount) + " €"
  );
}

const REF_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function isValidReferenceCode(value: unknown): value is string {
  return (
    typeof value === "string" &&
    /^MS-2026-[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{4}$/.test(value.trim().toUpperCase())
  );
}

export function generateReferenceCode(): string {
  let suffix = "";
  for (let i = 0; i < 4; i++) {
    const idx = Math.floor(Math.random() * REF_ALPHABET.length);
    suffix += REF_ALPHABET[idx];
  }
  return `MS-2026-${suffix}`;
}

export function getWhatsAppContactLink(
  message: string,
  subject = "MySalonify Bestellung"
): { href: string; isWhatsApp: boolean } {
  const rawNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");
  if (rawNumber.length >= 8) {
    return {
      href: `https://wa.me/${rawNumber}?text=${encodeURIComponent(message)}`,
      isWhatsApp: true,
    };
  }
  return {
    href: `mailto:${DEFAULT_CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`,
    isWhatsApp: false,
  };
}
