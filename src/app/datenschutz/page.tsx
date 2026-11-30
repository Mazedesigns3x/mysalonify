import type { Metadata } from "next";
import { LegalLayout, Placeholder } from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  description: "Datenschutzerklärung (DSGVO) für MySalonify.de (Entwurf vor Livegang).",
};

export default function DatenschutzPage() {
  return (
    <LegalLayout
      title="Datenschutzerklärung"
      subtitle="Informationen zur Verarbeitung personenbezogener Daten gemäß DSGVO, BDSG & TDDDG"
      draftDate="28.11.2026"
    >
      <section className="space-y-2">
        <h2 className="text-lg font-bold text-stone-950">1. Verantwortlicher</h2>
        <p>
          Verantwortlicher im Sinne der Datenschutz-Grundverordnung (DSGVO) ist:
        </p>
        <p>
          <Placeholder>VORNAME NACHNAME DES GEWERBEINHABERS</Placeholder>
          <br />
          MySalonify <em>(Einzelunternehmen)</em>
          <br />
          <Placeholder>STRASSE UND HAUSNUMMER</Placeholder>,{" "}
          <Placeholder>PLZ ORT</Placeholder>, Deutschland
          <br />
          E-Mail: <Placeholder>GESCHAEFTLICHE E-MAIL, z. B. hallo@mysalonify.de</Placeholder>
          <br />
          Telefon: <Placeholder>TELEFONNUMMER</Placeholder>
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-stone-950">
          2. Allgemeine Hinweise zur Datenverarbeitung
        </h2>
        <p>
          Wir verarbeiten personenbezogene Daten ausschließlich im Rahmen der
          gesetzlichen Vorschriften (DSGVO, BDSG, TDDDG). Unser Angebot richtet
          sich an gewerbliche Kunden (Salons, Barbershops, Kosmetikstudios).
          Personenbezogene Daten von Ansprechpartnern verarbeiten wir nur,
          soweit dies zur Bereitstellung unserer Website, zur Kommunikation oder
          zur Vertragsdurchführung erforderlich ist.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-bold text-stone-950">
          3. Hosting und Server-Logfiles
        </h2>
        <p>
          Unsere Website wird ohne unnötige Drittanbieter-Werbetracker
          bereitgestellt.
        </p>
        <div className="space-y-2 rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-sm">
          <p className="font-semibold text-amber-950">
            <Placeholder>
              ZUTREFFENDE HOSTING-VARIANTE VOR LIVEGANG WÄHLEN & ÜBRIGE LÖSCHEN
            </Placeholder>
          </p>
          <p>
            <strong>Variante A — Hetzner Online GmbH (Deutschland):</strong>{" "}
            Hetzner Online GmbH, Industriestr. 25, 91710 Gunzenhausen,
            Deutschland (Rechenzentren in Deutschland, AVV gemäß Art. 28 DSGVO,
            kein Drittlandtransfer).
          </p>
          <p>
            <strong>Variante B — Cloudflare Pages (USA/EU):</strong> Cloudflare,
            Inc., 101 Townsend St., San Francisco, CA 94107, USA (DPA inkl.
            EU-SCCs &amp; EU-US Data Privacy Framework).
          </p>
          <p>
            <strong>Variante C — Vercel Pro (USA/EU):</strong> Vercel Inc., 440
            N Barranca Ave #4133, Covina, CA 91723, USA (Hinweis: Für
            kommerziellen Betrieb ist Vercel Pro inkl. abgeschlossenem DPA/AVV +
            EU-SCCs/DPF erforderlich — Vercel Hobby ist nur für nicht-kommerzielle
            Vorschau/Tests zulässig!).
          </p>
        </div>
        <p>
          Beim Aufruf der Website erfasst der Server automatisch technische
          Verbindungsdaten (Server-Logfiles): IP-Adresse, Datum und Uhrzeit des
          Abrufs, aufgerufene Seite/Datei, übertragene Datenmenge,
          Browsertyp/-version, Betriebssystem und Referrer-URL.
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong>Zweck &amp; Rechtsgrundlage:</strong> Sicherer, stabiler
            Betrieb und Abwehr von Angriffen (Art. 6 Abs. 1 lit. f DSGVO).
          </li>
          <li>
            <strong>Speicherdauer:</strong> Regelmäßige automatische Löschung
            bzw. Anonymisierung nach <Placeholder>Z. B. 7 ODER 14 TAGEN</Placeholder>.
          </li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-stone-950">
          4. Schriften, Cookies und Analyse-Tools
        </h2>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong>Lokale Webfonts:</strong> Alle eingesetzten Schriftarten
            sind lokal über den Build-Prozess eingebunden. Es findet keine
            Verbindung zu externen Schrift-Servern (wie Google Fonts CDN) statt.
          </li>
          <li>
            <strong>Cookies &amp; Tracking:</strong> Unsere Website setzt keine
            Marketing- oder Analyse-Cookies ein, sondern ausschließlich technisch
            notwendige Verbindungen gemäß § 25 Abs. 2 Nr. 2 TDDDG.
          </li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-stone-950">
          5. Kontaktaufnahme (E-Mail, Telefon, Kontaktformular)
        </h2>
        <p>
          Wenn Sie uns per E-Mail, Telefon oder Kontaktformular kontaktieren,
          verarbeiten wir Ihre Angaben (Name, Salonname, Kontaktdaten,
          Nachrichteninhalt) zur Bearbeitung Ihrer Anfrage und für eventuelle
          Rückfragen (Art. 6 Abs. 1 lit. b bzw. lit. f DSGVO).
        </p>
        <p>
          <strong>E-Mail-Zustellung über Resend:</strong> Für den technischen
          Versand von Kontaktformular-Anfragen nutzen wir (sofern aktiviert) den
          Dienst <strong>Resend</strong> (Resend, Inc., USA; EU-Versandregion{" "}
          <code>eu-west-1</code> Irland, Auftragsverarbeitungsvertrag/DPA inkl.
          EU-US Data Privacy Framework und EU-Standardvertragsklauseln;
          technische Versand-Logs bis zu 30 Tage).
        </p>
        <p>
          <strong>Speicherdauer:</strong> Bis zur vollständigen Erledigung der
          Anfrage; bei Vertragsabschluss gelten die gesetzlichen steuer- und
          handelsrechtlichen Aufbewahrungsfristen (6 bis 10 Jahre nach HGB/AO).
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-stone-950">
          6. Kommunikation &amp; Onboarding über WhatsApp (optional)
        </h2>
        <p>
          Auf Ihren ausdrücklichen Wunsch nutzen wir für den schnellen Austausch
          (z. B. 10-Minuten-Onboarding-Fragebogen, Abstimmung von Texten/Fotos)
          den Messenger <strong>WhatsApp Business</strong> (WhatsApp Ireland
          Limited, Merrion Road, Dublin 4, D04 X2K5, Irland; Mutterkonzern Meta
          Platforms, Inc., USA; Absicherung über DPF/SCC). Rechtsgrundlage ist
          Art. 6 Abs. 1 lit. b bzw. lit. a DSGVO. Wenn Sie keine Kommunikation
          über WhatsApp wünschen, wickeln wir alles jederzeit vollständig per{" "}
          <strong>E-Mail</strong> ab.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-stone-950">
          7. Vertragsabwicklung und Zahlungsdienstleister
        </h2>
        <p>
          Zur Durchführung von Bestellungen, Rechnungsstellung und laufenden
          Pflege-Abonnements verarbeiten wir Ihre Geschäfts-, Vertrags- und
          Zahlungsdaten (Art. 6 Abs. 1 lit. b und lit. c DSGVO).{" "}
          <Placeholder>NICHT GENUTZTE ZAHLUNGSANBIETER VOR LIVEGANG STREICHEN</Placeholder>
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong>Banküberweisung (SEPA):</strong> Geschäftsbank{" "}
            <Placeholder>NAME DER GESCHAEFTSBANK, z. B. Finom / Fyrst</Placeholder>.
          </li>
          <li>
            <strong>Stripe (Payment Links / Karte / SEPA / Abo):</strong> Stripe
            Payments Europe, Limited, 1 Grand Canal Street Lower, Dublin, Irland
            (Mutterkonzern Stripe, Inc., USA; DPF/SCC).
          </li>
          <li>
            <strong>PayPal (falls angeboten):</strong> PayPal (Europe) S.à r.l.
            et Cie, S.C.A., 22-24 Boulevard Royal, L-2449 Luxemburg.
          </li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-stone-950">
          8. Externe Links (z. B. Social Media, externe Buchungstools)
        </h2>
        <p>
          Erst beim aktiven Anklicken eines externen Links erfolgt eine
          Datenübertragung an den jeweiligen Anbieter. Für die dortige
          Datenverarbeitung ist der jeweilige Betreiber verantwortlich.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-stone-950">
          9. Ihre Rechte als betroffene Person
        </h2>
        <p>
          Sie haben nach der DSGVO jederzeit das Recht auf Auskunft (Art. 15),
          Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der
          Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20), Widerspruch
          (Art. 21), Widerruf einer Einwilligung (Art. 7 Abs. 3) sowie
          Beschwerde bei einer Datenschutz-Aufsichtsbehörde (Art. 77 DSGVO), z.
          B. bei:{" "}
          <Placeholder>
            ZUSTAENDIGE LANDESDATENSCHUTZBEHOERDE EINTRAGEN, z. B. LDI NRW / BayLDA
          </Placeholder>
          .
        </p>
      </section>

      <section className="space-y-1">
        <h2 className="text-lg font-bold text-stone-950">
          10. Stand und Aktualisierung
        </h2>
        <p>
          Stand dieser Datenschutzerklärung:{" "}
          <Placeholder>DATUM LIVEGANG, z. B. Dezember 2026</Placeholder>.
        </p>
      </section>
    </LegalLayout>
  );
}
