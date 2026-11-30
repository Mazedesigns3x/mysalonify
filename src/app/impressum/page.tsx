import type { Metadata } from "next";
import { LegalLayout, Placeholder } from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Impressum",
  description: "Impressum gemäß § 5 DDG für MySalonify.de (Entwurf vor Gewerbeanmeldung).",
};

export default function ImpressumPage() {
  return (
    <LegalLayout
      title="Impressum"
      subtitle="Angaben gemäß § 5 DDG · B2B-Angebot für Salons & Barbershops"
      draftDate="28.11.2026"
    >
      <section className="space-y-2">
        <h2 className="text-lg font-bold text-stone-950">
          Angaben gemäß § 5 DDG
        </h2>
        <p>
          <Placeholder>VORNAME NACHNAME DES GEWERBEINHABERS</Placeholder>
          <br />
          MySalonify <em>(Einzelunternehmen — erst nach GbR-Anmeldung auf GbR umstellen)</em>
          <br />
          <Placeholder>STRASSE UND HAUSNUMMER (KEIN POSTFACH)</Placeholder>
          <br />
          <Placeholder>PLZ ORT</Placeholder>
          <br />
          Deutschland
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-stone-950">Kontakt</h2>
        <p>
          Telefon: <Placeholder>TELEFONNUMMER, z. B. +49 ...</Placeholder>
          <br />
          E-Mail: <Placeholder>GESCHAEFTLICHE E-MAIL, z. B. hallo@mysalonify.de</Placeholder>
          <br />
          Website: <code>https://mysalonify.de</code>
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-stone-950">Steuerliche Angaben</h2>
        <p>
          Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz:{" "}
          <Placeholder>
            USt-IdNr., z. B. DE123456789 — NUR angeben, wenn tatsächlich erteilt! Sonst diese Zeile vor Livegang löschen
          </Placeholder>
        </p>
        <p className="text-sm text-stone-600">
          <em>
            Hinweis: Als Kleinunternehmer im Sinne von § 19 Abs. 1 UStG wird
            keine Umsatzsteuer berechnet. Die normale Finanzamts-Steuernummer
            gehört nicht ins Impressum, sondern nur auf Rechnungen. Sobald das
            BZSt eine Wirtschafts-Identifikationsnummer (W-IdNr., § 139c AO)
            zuweist, diese hier ergänzen.
          </em>
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-stone-950">
          Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV
        </h2>
        <p className="text-xs text-stone-500">
          (Nur erforderlich, falls Blog/Ratgeber/redaktionelle Beiträge
          veröffentlicht werden — ansonsten optional.)
        </p>
        <p>
          <Placeholder>VORNAME NACHNAME DES GEWERBEINHABERS</Placeholder>
          <br />
          <Placeholder>STRASSE UND HAUSNUMMER</Placeholder>
          <br />
          <Placeholder>PLZ ORT</Placeholder>
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-stone-950">
          Hinweis zur Zielgruppe & Streitbeilegung (§ 36 VSBG)
        </h2>
        <p>
          Unser Angebot richtet sich ausschließlich an Unternehmer im Sinne des
          § 14 BGB (insbesondere Friseursalons, Barbershops, Kosmetik- und
          Beautystudios).
        </p>
        <p>
          Wir sind weder verpflichtet noch bereit, an einem
          Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle
          teilzunehmen.
        </p>
        <p className="text-xs text-stone-500">
          Hinweis: Die frühere EU-OS-Plattform (ec.europa.eu/consumers/odr)
          wurde am 20.07.2025 gemäß VO (EU) 2024/3228 dauerhaft abgeschaltet und
          wird hier bewusst nicht mehr verlinkt.
        </p>
      </section>
    </LegalLayout>
  );
}
