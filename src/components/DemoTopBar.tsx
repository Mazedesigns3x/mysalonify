import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";

const ALL_DEMOS = [
  { slug: "atelier-barbers", label: "Kronenklinge", href: "/demos/atelier-barbers" },
  { slug: "scissor", label: "Atelier Lichtblick", href: "/demos/scissor" },
  { slug: "strop", label: "Kiezschnitt", href: "/demos/strop" },
  { slug: "ace-barbers", label: "Berliner Klassik", href: "/demos/ace-barbers" },
  { slug: "silenus", label: "Nordkante", href: "/demos/silenus" },
];

interface DemoTopBarProps {
  currentSlug: string;
  templateName: string;
  sampleBrand: string;
  demoBanner?: string;
}

export function DemoTopBar({
  currentSlug,
  templateName,
  sampleBrand,
  demoBanner,
}: DemoTopBarProps) {
  return (
    <div className="sticky top-0 z-50 border-b border-white/10 bg-zinc-950/95 text-zinc-100 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-xs sm:px-6">
        <div className="flex items-center gap-3">
          <Link
            href="/#demos"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-medium text-white transition hover:bg-white/15"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Zurück zu MySalonify</span>
          </Link>
          <span className="hidden items-center gap-1.5 text-zinc-400 xl:inline-flex">
            <Sparkles className="h-3.5 w-3.5 text-amber-400" />
            <span>
              {demoBanner ||
                `Muster-Demo (${templateName}) · ${sampleBrand} — keine echte Filiale`}
            </span>
          </span>
        </div>

        <nav aria-label="Demo wechseln" className="hidden items-center gap-1 lg:flex">
          {ALL_DEMOS.map((demo) => {
            const active = demo.slug === currentSlug;
            return (
              <Link
                key={demo.slug}
                href={demo.href}
                className={`rounded-full px-2.5 py-1 transition ${
                  active
                    ? "bg-amber-400 font-semibold text-zinc-950"
                    : "text-zinc-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                {demo.label}
              </Link>
            );
          })}
        </nav>

        <Link
          href={`/?vorlage=${encodeURIComponent(sampleBrand)}#kontakt`}
          className="inline-flex items-center rounded-full bg-white px-3.5 py-1.5 font-semibold text-zinc-950 transition hover:bg-amber-300"
        >
          Design anfragen
        </Link>
      </div>
    </div>
  );
}
