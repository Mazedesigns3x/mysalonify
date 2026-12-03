"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

interface EigenbauDemoBarProps {
  slug: string;
  designName: string;
  statusLabel?: string;
}

export function EigenbauDemoBar({
  slug,
  designName,
}: EigenbauDemoBarProps) {
  return (
    <div
      data-eigenbau-bar="true"
      className="fixed inset-x-0 bottom-3 z-50 flex justify-center px-3 pointer-events-none sm:bottom-4"
    >
      <div className="pointer-events-auto flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full border border-white/15 bg-[#0A0A0A]/92 px-3 py-1.5 text-xs text-white shadow-[0_14px_40px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:gap-2.5 sm:px-4 sm:py-2">
        <Link
          href="/#designs"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-[11px] font-semibold text-zinc-100 transition hover:border-[#ADFFFF]/60 hover:text-[#ADFFFF]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Alle Designs</span>
        </Link>

        <span className="hidden items-center gap-1.5 px-1.5 text-[11px] text-white/70 sm:inline-flex">
          <span className="h-1.5 w-1.5 rounded-full bg-[#ADFFFF]" />
          <strong className="font-semibold text-white">{designName}</strong>
          <span className="text-white/50">· Live-Demo</span>
        </span>

        <Link
          href={`/start?design=${encodeURIComponent(slug)}`}
          data-testid="eigenbau-demo-choose-cta"
          className="inline-flex items-center gap-1 rounded-full bg-[#ADFFFF] px-3.5 py-1.5 text-[11px] font-bold text-[#0A0A0A] transition hover:bg-[#ccffff]"
        >
          <span>Dieses Design wählen</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
