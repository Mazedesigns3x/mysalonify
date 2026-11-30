import Link from "next/link";
import { AlertTriangle, ArrowLeft } from "lucide-react";
import { SiteFooter } from "./SiteFooter";

interface LegalLayoutProps {
  title: string;
  subtitle: string;
  draftDate: string;
  children: React.ReactNode;
}

export function Placeholder({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded-md border border-amber-300 bg-amber-100 px-1.5 py-0.5 font-mono text-xs font-semibold text-amber-950">
      [{children}]
    </span>
  );
}

export function LegalLayout({
  title,
  subtitle,
  draftDate,
  children,
}: LegalLayoutProps) {
  return (
    <div className="min-h-screen bg-[#FAF8F5] text-stone-900">
      <header className="border-b border-stone-200 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4 sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-stone-700 transition hover:text-stone-950"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Zurück zu MySalonify.de</span>
          </Link>
          <span className="text-xs font-medium text-stone-500">
            Entwurf · Stand {draftDate}
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="mb-8 rounded-2xl border border-amber-300 bg-amber-50 p-5 text-sm leading-relaxed text-amber-950">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
            <div>
              <p className="font-bold">
                Vorbereiteter Arbeitsentwurf (keine Rechtsberatung)
              </p>
              <p className="mt-1">
                Alle gelb markierten{" "}
                <Placeholder>PLATZHALTER</Placeholder> müssen vor der
                Gewerbeanmeldung und dem öffentlichen Livegang auf{" "}
                <strong>MySalonify.de</strong> durch eure echten Daten ersetzt
                und kurz durch Steuerberater/Rechtsanwalt geprüft werden.
              </p>
            </div>
          </div>
        </div>

        <h1 className="font-serif text-3xl font-bold tracking-tight text-stone-950 sm:text-4xl">
          {title}
        </h1>
        <p className="mt-2 text-sm text-stone-600">{subtitle}</p>

        <article className="mt-8 space-y-8 rounded-3xl border border-stone-200 bg-white p-6 text-sm leading-relaxed text-stone-800 shadow-sm sm:p-10 sm:text-base">
          {children}
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}
