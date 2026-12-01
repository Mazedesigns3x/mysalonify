"use client";

import Link from "next/link";
import { Columns2, ExternalLink } from "lucide-react";

export function EigenbauComparePill() {
  return (
    <div
      data-eigenbau-pill="true"
      className="fixed right-3 bottom-3 z-50 flex items-center gap-1.5 rounded-full border border-[#ADFFFF]/30 bg-[#0A0A0A]/92 px-2.5 py-1.5 text-[11px] text-white shadow-[0_12px_36px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:right-5 sm:bottom-5 sm:gap-2 sm:px-3"
    >
      <span className="inline-flex items-center gap-1.5 pl-1 font-semibold text-[#ADFFFF]">
        <span className="h-2 w-2 rounded-full bg-[#ADFFFF]" />
        <span className="hidden sm:inline">Eigenbau</span>
      </span>

      <Link
        href="/vergleich"
        className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.07] px-2.5 py-1 font-semibold text-white transition hover:border-[#ADFFFF]/60 hover:text-[#ADFFFF]"
      >
        <Columns2 className="h-3 w-3 text-[#ADFFFF]" />
        <span>Vergleich</span>
      </Link>

      {/* Native anchor to cleanly load the raw Framer HTML route / without RSC prefetch */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a
        href="/"
        className="inline-flex items-center gap-1 rounded-full bg-[#ADFFFF] px-2.5 py-1 font-bold text-[#0A0A0A] transition hover:bg-[#ccffff]"
      >
        <span>Original (/)</span>
        <ExternalLink className="h-3 w-3" />
      </a>
    </div>
  );
}
