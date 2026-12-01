import type { DemoData } from "@/data/content";

export function cleanSalonText(value: string): string {
  return value
    .replace(/\s*[–-]\s*Demo\b/gi, "")
    .replace(/\s*\((?:Musteradresse|Musterangabe|Demo|Muster-Stimme|Musterprofil)\)/gi, "")
    .replace(/\.demo\b/gi, ".berlin")
    .replace(/demo-([a-z0-9-]+)@mysalonify\.de/gi, "hallo@$1-salon.de")
    .replace(/DACH-Raum/gi, "Deutschland")
    .trim();
}

export function getCleanDemoData(demo: DemoData): DemoData {
  return {
    ...demo,
    hero: {
      ...demo.hero,
      primaryCta: cleanSalonText(demo.hero.primaryCta),
      secondaryCta: cleanSalonText(demo.hero.secondaryCta),
    },
    testimonials: {
      ...demo.testimonials,
      items: demo.testimonials.items.map((item) => ({
        ...item,
        author: cleanSalonText(item.author),
        quote: cleanSalonText(item.quote),
      })),
    },
    location: {
      street: cleanSalonText(demo.location.street),
      postalCode: demo.location.postalCode,
      city: demo.location.city,
      transitHint: cleanSalonText(demo.location.transitHint),
      phone: cleanSalonText(demo.location.phone),
      email: cleanSalonText(demo.location.email),
      instagram: cleanSalonText(demo.location.instagram),
    },
    bookingCta: {
      ...demo.bookingCta,
      buttonLabel: cleanSalonText(demo.bookingCta.buttonLabel),
      demoNotice:
        "Auf Ihrer fertigen Salon-Website führt dieser Button direkt zu Ihrem bestehenden Buchungslink (z. B. Treatwell, Planity, Shore, Cal.com oder TIMIFY).",
    },
  };
}
