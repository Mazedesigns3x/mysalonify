import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

const ALL_DEMOS = [
  { slug: "atelier-barbers", label: "Kronenklinge", href: "/demos/atelier-barbers" },
  { slug: "scissor", label: "Lichtblick", href: "/demos/scissor" },
  { slug: "strop", label: "Kiezschnitt", href: "/demos/strop" },
  { slug: "ace-barbers", label: "Berliner Klassik", href: "/demos/ace-barbers" },
  { slug: "silenus", label: "Nordkante", href: "/demos/silenus" },
];

interface DemoTopBarProps {
  currentSlug: string;
  templateName: string;
  sampleBrand: string;
}

export function DemoTopBar({
  currentSlug,
  templateName,
  sampleBrand,
}: DemoTopBarProps) {
  return (
    <div
      data-preview-bar="mysalonify"
      className="sticky top-0 z-50 border-b border-white/10 bg-[#0A0A0A]/92 text-white backdrop-blur-md"
    >
      <div className="mx-auto flex h-11 max-w-[1440px] items-center justify-between gap-2 px-3 text-xs sm:px-6">
        <div className="flex min-w-0 items-center gap-2.5">
          <Link
            href="/#demos"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-white/90 transition hover:border-[#ADFFFF]/60 hover:text-[#ADFFFF]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Zurück zur Übersicht</span>
          </Link>
          <span className="hidden truncate text-[11px] text-white/50 xl:inline">
            MySalonify Designvorschau · {templateName}
          </span>
        </div>

        <nav aria-label="Salon-Design wechseln" className="hidden items-center gap-1 lg:flex">
          {ALL_DEMOS.map((demo) => {
            const active = demo.slug === currentSlug;
            return (
              <Link
                key={demo.slug}
                href={demo.href}
                className={`rounded-full px-2.5 py-1 text-[11px] transition ${
                  active
                    ? "bg-[#ADFFFF] font-semibold text-[#0A0A0A]"
                    : "text-white/65 hover:bg-white/10 hover:text-white"
                }`}
              >
                {demo.label}
              </Link>
            );
          })}
        </nav>

        <Link
          href={`/?design=${encodeURIComponent(currentSlug)}&vorlage=${encodeURIComponent(sampleBrand)}#kontakt`}
          className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#ADFFFF] px-3 py-1 text-[11px] font-semibold text-[#0A0A0A] transition hover:bg-[#c9ffff]"
        >
          <span>Dieses Design wählen</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
