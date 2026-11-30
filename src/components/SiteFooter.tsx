import Link from "next/link";
import { Scissors } from "lucide-react";
import { allDemos, mainSiteCopy } from "@/data/content";

export function SiteFooter() {
  const { footer } = mainSiteCopy;

  return (
    <footer className="border-t border-stone-200 bg-stone-950 text-stone-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5 text-white">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-400 text-stone-950">
                <Scissors className="h-5 w-5" />
              </span>
              <span className="text-lg font-bold tracking-tight">
                MySalonify<span className="text-amber-400">.de</span>
              </span>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-stone-400">
              {footer.tagline}
            </p>
            <p className="mt-3 text-xs text-stone-500">{footer.note}</p>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-[0.18em] text-stone-400 uppercase">
              Alle 5 Live-Demos
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {allDemos.map((demo) => (
                <li key={demo.id}>
                  <Link
                    href={`/demos/${demo.id}`}
                    className="text-stone-300 transition hover:text-amber-300"
                  >
                    {demo.brand.shortName}{" "}
                    <span className="text-xs text-stone-500">({demo.templateBase})</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-[0.18em] text-stone-400 uppercase">
              Rechtliches &amp; Navigation
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/#preise" className="text-stone-300 transition hover:text-white">
                  Preise &amp; Pflege-Abos
                </Link>
              </li>
              <li>
                <Link href="/#ablauf" className="text-stone-300 transition hover:text-white">
                  Ablauf (3 Werktage)
                </Link>
              </li>
              <li>
                <Link href="/#kontakt" className="text-stone-300 transition hover:text-white">
                  Anfragen
                </Link>
              </li>
              {footer.legalLinks.map((link, idx) => (
                <li key={link.href} className={idx === 0 ? "pt-2" : ""}>
                  <Link
                    href={link.href}
                    className="text-stone-300 transition hover:text-amber-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-stone-800 pt-6 text-xs text-stone-500 sm:flex-row sm:items-center">
          <p>{footer.copyright}</p>
          <p>Lokale Webfonts · Keine Werbe-Tracker · B2B-Angebot (§ 14 BGB)</p>
        </div>
      </div>
    </footer>
  );
}
