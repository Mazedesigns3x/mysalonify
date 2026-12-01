import Link from "next/link";
import { Mail, MapPin, MessageSquare } from "lucide-react";
import { allDemos, mainSiteCopy } from "@/data/content";
import { ContactForm } from "@/components/ContactForm";
import { AccentPillButton } from "./UiPrimitives";

export function FooterContactSection({
  defaultTemplate,
  defaultPackage,
}: {
  defaultTemplate?: string;
  defaultPackage?: string;
}) {
  const { contact, footer } = mainSiteCopy;

  return (
    <footer
      id="kontakt"
      className="mx-auto max-w-[1440px] px-5 pt-[70px] pb-[50px] lg:px-10 lg:pt-[100px] lg:pb-[65px]"
    >
      <div className="mx-auto flex max-w-[1360px] flex-col gap-[36px] lg:gap-[40px]">
        {/* Top Row: Giant Display CTA Left + Glass Form Container Right */}
        <div className="grid grid-cols-1 items-start gap-[30px] lg:grid-cols-[0.95fr_1.05fr]">
          <div className="flex flex-col justify-center lg:pt-8">
            <span className="w-fit rounded-[39px] bg-white/10 px-3 py-[3px] text-[11px] leading-[22px] font-bold tracking-[0.04em] text-[#ADFFFF] uppercase">
              {contact.eyebrow}
            </span>
            <h2 className="mt-5 font-[family-name:var(--font-unbounded)] text-[52px] leading-[0.9] font-normal tracking-[-2.5px] sm:text-[84px] lg:text-[112px] xl:text-[128px] xl:tracking-[-4px]">
              <span className="block text-white">Lass uns</span>
              <span className="block text-[#ADFFFF]">starten!</span>
            </h2>
            <p className="mt-7 max-w-[500px] font-[family-name:var(--font-unbounded)] text-[18px] leading-[26px] font-normal text-white/90">
              {contact.headline}
            </p>
            <p className="mt-3 max-w-[500px] text-[16px] leading-[24px] text-white/65">
              Direkt Design &amp; Paket wählen oder uns kurz eine Frage schreiben — wir melden uns persönlich innerhalb eines Werktags.
            </p>
            <div className="mt-6">
              <AccentPillButton
                href="/start"
                label="Direkt Design wählen & starten"
                size="sm"
              />
            </div>
          </div>

          <div className="rounded-[30px] border border-white/[0.06] bg-white/5 p-6 sm:p-[36px_30px]">
            <ContactForm
              defaultTemplate={defaultTemplate}
              defaultPackage={defaultPackage}
            />
          </div>
        </div>

        {/* Details Card */}
        <div className="grid grid-cols-1 gap-8 rounded-[30px] border border-white/[0.06] bg-white/5 p-5 sm:p-[24px_30px] lg:grid-cols-[1.05fr_1fr] lg:items-center">
          {/* 3 Stacked Contact Info Pills */}
          <div className="flex flex-col gap-[10px]">
            <a
              href="mailto:hallo@mysalonify.de"
              className="flex items-center gap-4 rounded-[24px] bg-white/5 px-6 py-5 transition hover:bg-white/[0.08]"
            >
              <Mail className="h-6 w-6 shrink-0 text-[#ADFFFF]" strokeWidth={1.7} />
              <div>
                <p className="text-[11px] font-bold tracking-[0.06em] text-white/45 uppercase">
                  E-Mail
                </p>
                <p className="text-[16px] leading-[24px] text-white">
                  hallo@mysalonify.de
                </p>
              </div>
            </a>

            <Link
              href="#kontakt"
              className="flex items-center gap-4 rounded-[24px] bg-white/5 px-6 py-5 transition hover:bg-white/[0.08]"
            >
              <MessageSquare
                className="h-6 w-6 shrink-0 text-[#ADFFFF]"
                strokeWidth={1.7}
              />
              <div>
                <p className="text-[11px] font-bold tracking-[0.06em] text-white/45 uppercase">
                  Direkter Austausch
                </p>
                <p className="text-[16px] leading-[24px] text-white">
                  Antwort innerhalb eines Werktags (WhatsApp, Telefon oder E-Mail)
                </p>
              </div>
            </Link>

            <div className="flex items-center gap-4 rounded-[24px] bg-white/5 px-6 py-5">
              <MapPin className="h-6 w-6 shrink-0 text-[#ADFFFF]" strokeWidth={1.7} />
              <div>
                <p className="text-[11px] font-bold tracking-[0.06em] text-white/45 uppercase">
                  Für wen wir arbeiten
                </p>
                <p className="text-[16px] leading-[24px] text-white">
                  Für Friseursalons, Barbershops &amp; Beauty-Studios
                </p>
              </div>
            </div>
          </div>

          {/* Right Link Columns: Menü + 5 Designs + Rechtliches */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:pl-6">
            <div className="flex flex-col gap-3">
              <p className="font-[family-name:var(--font-unbounded)] text-[14px] leading-[20px] font-medium text-[#ADFFFF]">
                Menü
              </p>
              <ul className="space-y-2.5 text-[15px] text-white/80">
                <li>
                  <Link href="/start" className="font-medium text-[#ADFFFF] transition hover:underline">
                    Jetzt starten
                  </Link>
                </li>
                <li>
                  <Link href="/#start" className="transition hover:text-[#ADFFFF]">
                    Start
                  </Link>
                </li>
                <li>
                  <Link href="/#demos" className="transition hover:text-[#ADFFFF]">
                    Designs
                  </Link>
                </li>
                <li>
                  <Link href="/#problem" className="transition hover:text-[#ADFFFF]">
                    Warum wir
                  </Link>
                </li>
                <li>
                  <Link href="/#preise" className="transition hover:text-[#ADFFFF]">
                    Preise
                  </Link>
                </li>
                <li>
                  <Link href="/#ablauf" className="transition hover:text-[#ADFFFF]">
                    Ablauf
                  </Link>
                </li>
                <li>
                  <Link href="/#faq" className="transition hover:text-[#ADFFFF]">
                    Fragen
                  </Link>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <p className="font-[family-name:var(--font-unbounded)] text-[14px] leading-[20px] font-medium text-[#ADFFFF]">
                5 Designs
              </p>
              <ul className="space-y-2.5 text-[15px] text-white/80">
                {allDemos.map((demo) => (
                  <li key={demo.id}>
                    <Link
                      href={`/demos/${demo.id}`}
                      className="transition hover:text-[#ADFFFF]"
                    >
                      {demo.brand.shortName}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 flex flex-col gap-3 sm:col-span-1">
              <p className="font-[family-name:var(--font-unbounded)] text-[14px] leading-[20px] font-medium text-[#ADFFFF]">
                Rechtliches
              </p>
              <ul className="space-y-2.5 text-[15px] text-white/80">
                {footer.legalLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="transition hover:text-[#ADFFFF]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center justify-between gap-3 pt-2 text-center text-[13px] text-white/55 sm:flex-row sm:text-left">
          <p className="font-medium text-[#ADFFFF]">{footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
