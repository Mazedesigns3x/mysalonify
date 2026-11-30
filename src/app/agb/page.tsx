import type { Metadata } from "next";
import { LegalLayout, Placeholder } from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Allgemeine Geschäftsbedingungen (B2B)",
  description: "Schlanke B2B-AGB für MySalonify.de (Entwurf vor regulärem Einsatz).",
};

export default function AgbPage() {
  return (
    <LegalLayout
      title="Allgemeine Geschäftsbedingungen (B2B)"
      subtitle="Vertragsbedingungen für Website-Erstellung & Pflege-Abonnements — MySalonify"
      draftDate="28.11.2026"
    >
      <section className="rounded-2xl border border-stone-200 bg-stone-50 p-4 text-sm">
        <strong>Anbieter:</strong>{" "}
        <Placeholder>VORNAME NACHNAME DES GEWERBEINHABERS</Placeholder> –
        MySalonify <em>(Einzelunternehmen)</em>,{" "}
        <Placeholder>STRASSE UND HAUSNUMMER</Placeholder>,{" "}
        <Placeholder>PLZ ORT</Placeholder>, Deutschland · E-Mail:{" "}
        <Placeholder>GESCHAEFTLICHE E-MAIL, z. B. hallo@mysalonify.de</Placeholder>{" "}
        · Telefon: <Placeholder>TELEFONNUMMER</Placeholder>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-stone-950">
          § 1 Geltungsbereich &amp; B2B-Ausrichtung
        </h2>
        <ol className="list-decimal space-y-1.5 pl-5">
          <li>
            Diese AGB gelten für sämtliche Verträge zwischen dem Anbieter
            („MySalonify“) und dem Auftraggeber („Kunde“) über die Erstellung,
            Bereitstellung und Pflege von Websites sowie dazugehörige digitale
            Dienstleistungen.
          </li>
          <li>
            Das Angebot richtet sich{" "}
            <strong>ausschließlich an Unternehmer im Sinne des § 14 BGB</strong>{" "}
            (insbesondere Friseursalons, Barbershops, Kosmetik- und
            Beautystudios). Verträge mit Verbrauchern (§ 13 BGB) werden nicht
            geschlossen.
          </li>
          <li>
            Abweichende AGB des Kunden gelten nur bei ausdrücklicher Zustimmung
            in Textform.
          </li>
        </ol>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-stone-950">
          § 2 Vertragsschluss &amp; Ablauf (2-Phasen-Flow)
        </h2>
        <ol className="list-decimal space-y-1.5 pl-5">
          <li>
            Die Darstellung von Vorlagen und Paketen auf der Website stellt noch
            kein rechtlich verbindliches Angebot dar.
          </li>
          <li>
            Ein verbindlicher Vertrag kommt zustande, indem der Kunde ein Paket
            und eine Design-Vorlage wählt und den Online-Checkout abschließt
            oder ein Angebot / eine Auftragsbestätigung in Textform bestätigt
            bzw. die vereinbarte Anzahlung leistet.
          </li>
          <li>
            Nach Vertragsschluss erhält der Kunde die Buchungsdetails sowie den
            Onboarding-Fragebogen zur Bereitstellung seiner Salon-Inhalte.
          </li>
        </ol>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-stone-950">
          § 3 Leistungsumfang Website-Erstellung
        </h2>
        <ol className="list-decimal space-y-1.5 pl-5">
          <li>
            <strong>Enthaltene Leistungen („Website Salon-Start“):</strong>{" "}
            Moderne, mobil-optimierte Website für 1 Standort in 1 Sprache
            (Deutsch) auf Basis einer gewählten Design-Vorlage mit bis zu 7
            Abschnitten, technische Einbindung eines bestehenden Buchungslinks
            oder Buchungs-Widgets (z. B. Treatwell, Planity, Shore, TIMIFY,
            WhatsApp oder Telefon), technische Basis-SEO, Einbindung der vom
            Kunden gelieferten Rechtstexte (Impressum, Datenschutz),{" "}
            <strong>1 gebündelte Korrekturrunde</strong>, Livegang sowie kurzes
            Übergabe-/Erklärvideo.
          </li>
          <li>
            <strong>Ausdrücklich nicht enthalten:</strong> Mehrere Filialen,
            Mehrsprachigkeit, Shop-/Blog-Systeme, individuelles Custom-Design
            von null, Logo-Entwicklung, Fotoshooting, Betrieb eigener
            Buchungssoftware, Rechtsberatung, Werbeanzeigen sowie Ranking-,
            Umsatz- oder Neukundengarantien.
          </li>
          <li>
            <strong>Zusatzleistungen (gesonderte Beauftragung in Textform):</strong>{" "}
            Zusätzliche Korrekturrunde: <strong>79 €</strong> einmalig;
            zusätzliche Unterseite: <strong>149 €</strong> einmalig je Seite;
            zusätzlicher Änderungs-Slot außerhalb eines Abos:{" "}
            <strong>39 €</strong> je angefangene 30 Minuten.
          </li>
        </ol>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-stone-950">
          § 4 Mitwirkungspflichten, Start-Gate &amp; Lieferzeit (3 Werktage Vorschau)
        </h2>
        <ol className="list-decimal space-y-1.5 pl-5">
          <li>
            Die Bearbeitungszeit von <strong>3 Werktagen (Mo–Fr)</strong> bis
            zur ersten klickbaren Vorschau beginnt erst nach vollständigem
            Vorliegen von: (a) Eingang der 50-%-Anzahlung, (b) verbindlicher
            Vorlagen-Auswahl und (c) vollständiger Übermittlung aller
            Pflichtinhalte über den Onboarding-Fragebogen.
          </li>
          <li>
            Der Kunde sichert zu, über alle erforderlichen Nutzungs-, Urheber-
            und Persönlichkeitsrechte an gelieferten Fotos, Logos und Texten zu
            verfügen. Für die rechtliche Richtigkeit von Preisangaben, Impressum
            und Datenschutzerklärung seiner Website bleibt allein der Kunde
            verantwortlich.
          </li>
        </ol>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-stone-950">
          § 5 Korrekturrunde, Abnahme &amp; Livegang
        </h2>
        <ol className="list-decimal space-y-1.5 pl-5">
          <li>
            Änderungswünsche nach Bereitstellung der Vorschau werden einmalig
            gebündelt in Textform übermittelt (1 Korrekturrunde inklusive).
            Reine technische Fehler von MySalonify werden kostenfrei behoben.
          </li>
          <li>
            Die Abnahme gilt als erteilt bei ausdrücklicher Freigabe oder wenn
            innerhalb von 7 Werktagen nach korrigierter Vorschau keine
            wesentlichen Mängel gemeldet werden (bei entsprechendem Hinweis).
          </li>
          <li>
            Der Livegang auf der Ziel-Domain erfolgt nach Abnahme und Eingang
            der zweiten 50-%-Rate.
          </li>
        </ol>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-stone-950">
          § 6 Pflege- &amp; Betreuungs-Abonnements (Basic, Premium, VIP)
        </h2>
        <ol className="list-decimal space-y-1.5 pl-5">
          <li>
            Beim Kombi-Preis (<strong>399 €</strong>) gilt eine
            Mindestvertragslaufzeit des gewählten Pflege-Abos von{" "}
            <strong>12 Monaten</strong> ab Livegang (danach monatlich mit 30
            Tagen Frist zum Monatsende kündbar):
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>
                <strong>Basic (29 € / Monat, ab Monat 1):</strong> Hosting, SSL,
                Backups, technische Wartung/Updates, Behebung eigener
                technischer Fehler (Reaktionszeit 2 Werktage, Mo–Fr). Keine
                Inhaltsänderungen enthalten.
              </li>
              <li>
                <strong>Premium (49 € / Monat; Monate 1–3 kostenfrei bei 12 Monaten Mindestlaufzeit):</strong>{" "}
                Alle Leistungen aus Basic plus monatlicher Funktions- &amp;
                Basis-SEO-Check plus 1 gebündelte kleine Inhaltsänderung pro
                Monat bis max. 15 Minuten.
              </li>
              <li>
                <strong>Business VIP (149 € / Monat, ab Verfügbarkeit Phase 2):</strong>{" "}
                Alle Leistungen aus Premium plus Prio-Support (1 Werktag), bis 2
                Stunden/Monat Änderungskontingent und 1 definiertes Zusatzmodul.
              </li>
            </ul>
          </li>
          <li>
            Nicht genutzte Kontingente verfallen am Monatsende (kein Ansparen).
            Kein 24/7- oder Wochenend-Notdienst. Externe Drittanbieterkosten
            (Domain, Buchungssoftware, SMS, Werbebudget, KI-Tokens) trägt der
            Kunde direkt.
          </li>
          <li>
            <strong>Einzelkauf ohne Abo (699 €):</strong> Übergabe des fertigen
            statischen Website-Pakets bzw. einmalige Einrichtung auf
            kundeneigenem Hosting ohne laufende Wartung.
          </li>
        </ol>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-stone-950">
          § 7 Preise, Zahlungsbedingungen &amp; Steuerhinweis
        </h2>
        <p>
          Einmalpreis Website-Erstellung: <strong>399 €</strong> (Kombi mit
          12-Monats-Abo) oder <strong>699 €</strong> (Einzelkauf ohne Abo),
          zahlbar in zwei Raten (50 % Start-Gate, 50 % vor Livegang).
          Abo-Entgelte werden monatlich im Voraus abgerechnet.
        </p>
        <p className="rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-sm">
          <Placeholder>VARIANTE A — KLEINGEWERBE</Placeholder> Alle genannten
          Beträge sind Endpreise. Gemäß § 19 UStG wird keine Umsatzsteuer
          berechnet. Bei späterem Wechsel in die Regelbesteuerung gelten
          laufende Entgelte ab dem Wechselzeitpunkt als Nettoentgelte zzgl.
          gesetzlicher USt. (nach mindestens 30 Tagen Vorabinformation in
          Textform — vor Livegang steuerlich/anwaltlich prüfen lassen).
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-stone-950">
          § 8 Domain-Eigentum, Nutzungsrechte &amp; Fairer Export (Kein Lock-in)
        </h2>
        <p>
          Der Kunde bleibt stets rechtlicher Inhaber seiner Domain. Mit
          vollständiger Bezahlung erhält der Kunde die zeitlich und räumlich
          unbegrenzten einfachen Nutzungsrechte an der konkret für ihn
          erstellten Website. Nach ordentlichem Vertragsende eines Pflege-Abos
          (alle Rechnungen bezahlt) stellt MySalonify auf Wunsch einmalig
          kostenfrei den fertigen statischen Website-Export (HTML/CSS/JS/Assets)
          bereit.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-stone-950">
          § 9 Haftung &amp; § 10 Datenschutz (AVV)
        </h2>
        <p>
          Unbeschränkte Haftung bei Vorsatz, grober Fahrlässigkeit sowie
          Verletzung von Leben, Körper oder Gesundheit. Bei leicht fahrlässiger
          Verletzung wesentlicher Vertragspflichten ist die Haftung auf den
          vertragstypischen, vorhersehbaren Schaden begrenzt (höchstens auf die
          in den letzten 12 Monaten gezahlte Vergütung). Sofern MySalonify im
          Rahmen des Hostings personenbezogene Daten im Auftrag verarbeitet,
          schließen die Parteien einen AVV gemäß Art. 28 DSGVO ab.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-stone-950">
          § 11 Vertragsübernahme bei Rechtsformwechsel &amp; § 12 Schlussbestimmungen
        </h2>
        <p>
          Bei einem Rechtsformwechsel (z. B. Gründung einer gemeinsamen GbR oder
          UG durch die Gründer von MySalonify) ist eine Vertragsübertragung bei
          unverändertem Leistungsniveau nach 30 Tagen Vorabinformation zulässig
          (außerordentliches Kündigungsrecht des Kunden innerhalb von 14 Tagen).
        </p>
        <p>
          Es gilt deutsches Recht unter Ausschluss des UN-Kaufrechts.
          Gerichtsstand für Kaufleute ist{" "}
          <Placeholder>SITZ DES ANBIETERS, z. B. STADT</Placeholder>. Stand:{" "}
          <Placeholder>DATUM, z. B. Dezember 2026</Placeholder> (Version 1.0
          Entwurf).
        </p>
      </section>
    </LegalLayout>
  );
}
