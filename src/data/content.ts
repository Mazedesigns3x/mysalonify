import rawCopyData from "./mysalonify_copy_data.json";

export interface MainSiteImageSlot {
  slotId: string;
  section: string;
  orientation: "landscape" | "portrait" | "square";
  query: string;
  fallbackQuery: string;
  altDe: string;
}

export interface DemoImageSlot {
  slotId: string;
  role: string;
  orientation: "landscape" | "portrait" | "square";
  query: string;
  fallbackQuery: string;
  altDe: string;
}

export interface DemoShowcaseCard {
  id: "atelier-barbers" | "scissor" | "strop" | "ace-barbers" | "silenus";
  slug: string;
  templateBase: string;
  demoBrandName: string;
  style: string;
  targetSalon: string;
  shortDescription: string;
  highlights: string[];
}

export interface PricingOption {
  id: string;
  category: string;
  name: string;
  badge: string;
  recommended: boolean;
  oneTimePriceEurNet: number;
  oneTimeLabel: string;
  monthlyPriceEurNet: number;
  monthlyLabel: string;
  promoNote: string;
  features: string[];
  cta: string;
}

export interface DemoServiceItem {
  category: string;
  name: string;
  description: string;
  durationMinutes: number;
  priceEur: number;
  priceDisplay: string;
}

export interface DemoTeamMember {
  name: string;
  role: string;
  experience: string;
  specialty: string;
  bio: string;
}

export interface DemoTestimonialItem {
  author: string;
  service: string;
  quote: string;
}

export interface DemoData {
  id: "atelier-barbers" | "scissor" | "strop" | "ace-barbers" | "silenus";
  templateBase: string;
  slug: string;
  style: string;
  targetSalon: string;
  paletteHint: string;
  brand: {
    name: string;
    shortName: string;
    city: string;
    tagline: string;
  };
  demoBanner: string;
  footerDisclaimer: string;
  seo: {
    title: string;
    description: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subline: string;
    primaryCta: string;
    secondaryCta: string;
  };
  about: {
    eyebrow: string;
    headline: string;
    body: string;
    highlights: string[];
  };
  services: DemoServiceItem[];
  team: {
    eyebrow: string;
    headline: string;
    disclaimer: string;
    members: DemoTeamMember[];
  };
  testimonials: {
    eyebrow: string;
    headline: string;
    disclaimer: string;
    items: DemoTestimonialItem[];
  };
  hours: { day: string; hours: string }[];
  location: {
    street: string;
    postalCode: string;
    city: string;
    transitHint: string;
    phone: string;
    email: string;
    instagram: string;
  };
  bookingCta: {
    headline: string;
    subline: string;
    buttonLabel: string;
    demoNotice: string;
  };
  imageSlots: DemoImageSlot[];
}

export interface MySalonifyCopyRoot {
  meta: {
    version: string;
    createdAt: string;
    author: string;
    targetDomain: string;
    locale: string;
    currency: string;
    priceBasis: string;
    pilotScope: string;
    researchSources: {
      id: string;
      title: string;
      date: string;
      finding: string;
    }[];
  };
  mainSite: {
    seo: {
      title: string;
      description: string;
    };
    nav: {
      brandName: string;
      links: { label: string; href: string }[];
      primaryCta: string;
      secondaryCta: string;
    };
    hero: {
      eyebrow: string;
      headline: string;
      subline: string;
      primaryCta: string;
      secondaryCta: string;
      trustBar: string[];
    };
    painPoints: {
      eyebrow: string;
      headline: string;
      intro: string;
      items: {
        id: string;
        badge: string;
        title: string;
        body: string;
        impact: string;
      }[];
      sourceNote: string;
    };
    solution: {
      eyebrow: string;
      headline: string;
      subline: string;
      pillars: { title: string; description: string }[];
    };
    demoShowcase: {
      eyebrow: string;
      headline: string;
      subline: string;
      disclaimer: string;
      cardCta: string;
      selectCta: string;
      demos: DemoShowcaseCard[];
    };
    process: {
      eyebrow: string;
      headline: string;
      subline: string;
      steps: {
        step: string;
        title: string;
        duration: string;
        description: string;
      }[];
    };
    pricing: {
      eyebrow: string;
      headline: string;
      subline: string;
      pilotBadge: string;
      includedInEveryWebsite: string[];
      options: PricingOption[];
      footnote: string;
    };
    trustGuarantee: {
      eyebrow: string;
      headline: string;
      subline: string;
      promises: { title: string; description: string }[];
    };
    faq: {
      eyebrow: string;
      headline: string;
      items: { question: string; answer: string }[];
    };
    contact: {
      eyebrow: string;
      headline: string;
      subline: string;
      form: {
        fields: {
          salonName: { label: string; placeholder: string };
          contactName: { label: string; placeholder: string };
          phoneOrWhatsApp: { label: string; placeholder: string };
          email: { label: string; placeholder: string };
          templateChoice: { label: string; options: string[] };
          packageChoice: { label: string; options: string[] };
          bookingLink: { label: string; placeholder: string };
          message: { label: string; placeholder: string };
        };
        privacyCheckbox: string;
        submitButton: string;
        submittingLabel: string;
        successTitle: string;
        successMessage: string;
        errorMessage: string;
      };
    };
    footer: {
      tagline: string;
      copyright: string;
      legalLinks: { label: string; href: string }[];
      note: string;
    };
    imageSlots: MainSiteImageSlot[];
  };
  demos: DemoData[];
}

export const copyData: MySalonifyCopyRoot = rawCopyData as unknown as MySalonifyCopyRoot;
export const mainSiteCopy = copyData.mainSite;
export const allDemos = copyData.demos;

export const DEMO_HERO_SLOT_BY_ID: Record<DemoData["id"], string> = {
  "atelier-barbers": "d1-hero",
  scissor: "d2-hero",
  strop: "d3-hero",
  "ace-barbers": "d4-hero",
  silenus: "d5-hero",
};

export function getDemoById(id: DemoData["id"]): DemoData {
  const found = allDemos.find((d) => d.id === id);
  if (!found) {
    throw new Error(`Demo not found in mysalonify_copy_data.json: ${id}`);
  }
  return found;
}

export function groupServicesByCategory(services: DemoServiceItem[]) {
  const map = new Map<string, DemoServiceItem[]>();
  for (const svc of services) {
    const list = map.get(svc.category) ?? [];
    list.push(svc);
    map.set(svc.category, list);
  }
  return Array.from(map.entries()).map(([category, items]) => ({
    category,
    items,
  }));
}
