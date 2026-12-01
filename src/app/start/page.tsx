import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import {
  isDesignSlug,
  isPackageId,
  parsePackageId,
  parseStartStep,
} from "@/lib/start-config";
import { getPublicPaymentConfig } from "@/lib/start-server";
import {
  StartFunnelClient,
  type StartInitialParams,
} from "@/components/start/StartFunnelClient";

export const metadata: Metadata = {
  title: "Jetzt starten & Salon-Design wählen | MySalonify",
  description:
    "Wähle eins von 5 fertigen Salon-Designs, dein passendes Paket und fülle in 5 Minuten den kurzen Salon-Fragebogen aus — ganz ohne Technik-Stress.",
};

interface StartPageProps {
  searchParams: Promise<{
    design?: string;
    paket?: string;
    step?: string;
    ref?: string;
    salon?: string;
  }>;
}

export default async function StartPage({ searchParams }: StartPageProps) {
  const params = await searchParams;
  const paymentConfig = getPublicPaymentConfig();

  const initialParams: StartInitialParams = {};

  if (params.design && isDesignSlug(params.design.trim().toLowerCase())) {
    initialParams.design = params.design.trim().toLowerCase() as StartInitialParams["design"];
  }
  if (params.paket) {
    const cleanPaket = params.paket.trim().toLowerCase();
    initialParams.packageId = isPackageId(cleanPaket)
      ? cleanPaket
      : parsePackageId(cleanPaket);
  }
  const parsedStep = parseStartStep(params.step);
  if (parsedStep) {
    initialParams.step = parsedStep;
  }
  if (params.ref && params.ref.trim().length > 0) {
    initialParams.ref = params.ref.trim().toUpperCase().slice(0, 32);
  }
  if (params.salon && params.salon.trim().length > 0) {
    initialParams.salon = params.salon.trim().slice(0, 140);
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-[#0A0A0A] text-white selection:bg-[#ADFFFF] selection:text-[#0A0A0A]">
      {/* Minimal Header */}
      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#0A0A0A]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="font-[family-name:var(--font-inter)] text-[20px] leading-none font-extrabold tracking-[-0.045em] text-[#ADFFFF] transition-opacity hover:opacity-85"
          >
            MySalonify
          </Link>
          <Link
            href="/"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 text-[12px] font-medium text-white/85 transition hover:border-[#ADFFFF]/60 hover:text-[#ADFFFF]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Zurück zur Startseite</span>
          </Link>
        </div>
      </header>

      <main>
        <StartFunnelClient
          initialParams={initialParams}
          paymentConfig={paymentConfig}
        />
      </main>

      <footer className="border-t border-white/[0.08] py-6">
        <div className="mx-auto flex max-w-[1160px] flex-col items-center justify-between gap-3 px-4 text-[12px] text-white/50 sm:flex-row sm:px-6 lg:px-8">
          <p>© 2026 MySalonify — Moderne Websites für Friseursalons &amp; Barbershops</p>
          <div className="flex items-center gap-5">
            <Link href="/impressum" className="transition hover:text-[#ADFFFF]">
              Impressum
            </Link>
            <Link href="/datenschutz" className="transition hover:text-[#ADFFFF]">
              Datenschutz
            </Link>
            <Link href="/agb" className="transition hover:text-[#ADFFFF]">
              AGB
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
