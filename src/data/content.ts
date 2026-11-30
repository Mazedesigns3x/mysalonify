import rawCopyData from "./mysalonify_copy_data.json";

export interface DemoSummaryItem {
  slug: string;
  href: string;
  templateName: string;
  sampleBrand: string;
  category: string;
  styleTag: string;
  imageSlot: string;
  summary: string;
  highlights: string[];
  accentClass: string;
}

export interface SetupPlan {
  id: string;
  name: string;
  badge: string;
  price: string;
  priceNote: string;
  paymentSplit: string;
  highlighted: boolean;
  features: string[];
  ctaLabel: string;
}

export interface CarePlan {
  id: string;
  name: string;
  price: string;
  period: string;
  promo: string;
  highlighted: boolean;
  description: string;
  features: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface MySalonifyCopyData {
  brand: {
    name: string;
    domain: string;
    tagline: string;
    emailPlaceholder: string;
    b2bNotice: string;
  };
  hero: {
    badge: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    trustPoints: string[];
  };
  demosSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: DemoSummaryItem[];
  };
  pricing: {
    eyebrow: string;
    title: string;
    subtitle: string;
    setupPlans: SetupPlan[];
    carePlansTitle: string;
    carePlansSubtitle: string;
    carePlans: CarePlan[];
    transparencyNote: string;
  };
  process: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: ProcessStep[];
  };
  faq: {
    eyebrow: string;
    title: string;
    items: FaqItem[];
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    directPoints: string[];
  };
}

export const siteCopy: MySalonifyCopyData = rawCopyData as MySalonifyCopyData;
