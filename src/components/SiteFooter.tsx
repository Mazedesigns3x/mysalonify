import Link from "next/link";
import { Scissors } from "lucide-react";

const DEMO_LINKS = [
  { href: "/demos/atelier-barbers", label: "Atelier Barbers (Dark & Gold)" },
  { href: "/demos/scissor", label: "Scissor (Friseur & Balayage)" },
  { href: "/demos/strop", label: "Strop (Dark Editorial)" },
  { href: "/demos/ace-barbers", label: "Ace Barbers (Classic Leather)" },
  { href: "/demos/silenus", label: "Silenus (Warm Grooming)" },
];

export function SiteFooter() {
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
              Moderne, blitzschnelle Websites speziell für Friseursalons,
              Barbershops und Beautystudios — 100 % eigener Code, lokale
              Schriften, kein Vendor-Lock-in.
            </p>
            <p className="mt-3 text-xs text-stone-500">
              B2B-Angebot ausschließlich für gewerbliche Kunden (§ 14 BGB).
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-[0.18em] text-stone-400 uppercase">
              Alle 5 Live-Demos
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {DEMO_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-stone-300 transition hover:text-amber-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-[0.18em] text-stone-400 uppercase">
              Rechtliches & Navigation
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/#preise" className="text-stone-300 transition hover:text-white">
                  Preise & Pflege-Abos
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
              <li className="pt-2">
                <Link href="/impressum" className="text-stone-300 transition hover:text-amber-300">
                  Impressum
                </Link>
              </li>
              <li>
                <Link href="/datenschutz" className="text-stone-300 transition hover:text-amber-300">
                  Datenschutzerklärung
                </Link>
              </li>
              <li>
                <Link href="/agb" className="text-stone-300 transition hover:text-amber-300">
                  B2B-AGB
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-stone-800 pt-6 text-xs text-stone-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} MySalonify.de · Alle Rechte vorbehalten.</p>
          <p>Lokale Webfonts · Keine Werbe-Tracker · Fairer Export ohne Lock-in</p>
        </div>
      </div>
    </footer>
  );
}
