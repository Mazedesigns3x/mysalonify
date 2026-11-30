import Link from "next/link";
import { AlertTriangle, ArrowLeft } from "lucide-react";
import { MainNavbar } from "@/components/main/MainNavbar";
import { allDemos, mainSiteCopy } from "@/data/content";

interface LegalLayoutProps {
  title: string;
  subtitle: string;
  draftDate?: string;
  children: React.ReactNode;
}

export function Placeholder({ children }: { children: React.ReactNode }) {
  return (
    <mark className="rounded bg-[#ADFFFF]/20 px-1.5 py-0.5 font-mono text-[0.9em] font-semibold text-[#ADFFFF]">
      {children}
    </mark>
  );
}

export function LegalLayout({ title, subtitle, draftDate, children }: LegalLayoutProps) {
  const { footer } = mainSiteCopy;

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      <MainNavbar activeHref="" />

      <main className="mx-auto max-w-4xl px-5 pt-28 pb-16 sm:px-8 sm:pt-32">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-white/70 transition hover:text-[#ADFFFF]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Zurück zur Startseite</span>
        </Link>

        <div className="mb-8 rounded-[24px] border border-[#ADFFFF]/25 bg-[#ADFFFF]/10 p-5 text-sm text-white/90">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#ADFFFF]" />
            <div>
              <p className="font-bold text-[#ADFFFF]">
                Vorbereiteter Arbeitsentwurf (keine Rechtsberatung)
              </p>
              <p className="mt-1 text-white/80">
                Alle markierten <Placeholder>PLATZHALTER</Placeholder> müssen vor der
                Gewerbeanmeldung und dem öffentlichen Livegang auf{" "}
                <strong>MySalonify.de</strong> durch eure echten Daten ersetzt und
                kurz durch Steuerberater/Rechtsanwalt geprüft werden.
              </p>
            </div>
          </div>
        </div>

        <h1 className="font-[family-name:var(--font-unbounded)] text-[28px] leading-[34px] font-normal tracking-[-1px] text-white sm:text-[40px] sm:leading-[44px]">
          {title}
        </h1>
        <p className="mt-2 text-sm text-white/60">{subtitle}{draftDate ? ` ? Stand: ${draftDate}` : ""}</p>

        <article className="mt-8 space-y-8 rounded-[30px] border border-white/10 bg-white/5 p-6 text-sm leading-relaxed text-white/85 sm:p-10 sm:text-base [&_h2]:font-[family-name:var(--font-unbounded)] [&_h2]:text-lg [&_h2]:font-normal [&_h2]:text-white [&_a]:text-[#ADFFFF] [&_a]:underline [&_strong]:text-white">
          {children}
        </article>
      </main>

      <footer className="border-t border-white/10 py-10">
        <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-4 px-5 text-xs text-white/55 sm:flex-row sm:px-8">
          <p className="text-[#ADFFFF]">{footer.copyright}</p>
          <div className="flex flex-wrap items-center gap-4">
            {allDemos.slice(0, 2).map((d) => (
              <Link key={d.id} href={`/demos/${d.id}`} className="hover:text-[#ADFFFF]">
                {d.brand.shortName}
              </Link>
            ))}
            {footer.legalLinks.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-[#ADFFFF]">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
