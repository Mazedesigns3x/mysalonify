# 5-Schritte-Anleitung: Neues gemeinsames Vercel-Konto für MySalonify (Mazen & Maho)

> **Wichtig vorab:** NIEMALS über Mazens bestehendes `vertragsheld2-0-main`-Vercel-Konto deployen!  
> **Lizenz- & Kosten-Hinweis (geprüft):** **Vercel Hobby ($0)** ist ideal für eure **interne Vorschau, gemeinsame Tests und Demo-Abnahme**, verbietet laut Vercel Fair Use Guidelines aber **kommerziellen Produktivbetrieb** und bietet keinen DSGVO-AVV/DPA. Spätestens vor öffentlichem Verkaufsstart auf `MySalonify.de` wechselt ihr auf **Vercel Pro ($20/Monat netto, inkl. DPA)** — oder hostet kostenfrei/DE-konform auf **Cloudflare Pages Free** bzw. **Hetzner DE + Coolify (~10,30 €/Monat netto)**.

---

## Schritt 1 — Eigenes MySalonify-Vercel-Konto anlegen (2 Min.)
1. Öffnet [vercel.com/signup](https://vercel.com/signup) in einem sauberen Browser-Profil (nicht in Mazens altem VertragsHeld-Vercel einloggen!).
2. Registriert euch mit eurer **gemeinsamen MySalonify-E-Mail** (z. B. `hallo@mysalonify.de` oder einer neuen gemeinsamen Gmail) und wählt zunächst **Hobby** für die Vorschau.
3. Verbindet im Onboarding GitHub und erteilt der Vercel GitHub App **nur Zugriff auf das Repo `Mazedesigns3x/mysalonify`** (nicht auf `VertragsHeld`!).

## Schritt 2 — Projekt importieren (Single-Deploy für Hauptseite + alle 5 Demos!)
1. Klickt auf **Add New → Project → Import `Mazedesigns3x/mysalonify`**.
2. Einstellungen prüfen (werden automatisch erkannt):
   - **Framework Preset:** `Next.js`
   - **Root Directory:** `./` *(Standard-Root — kein Unterordner nötig!)*
   - **Node.js Version:** `24.x` (unter *Settings → General → Node.js Version*)
   - **Production Branch:** vorerst auf `launch/clean-mysalonify-all-demos` stellen (oder erst nach eurem Review in `main` mergen).

## Schritt 3 — Umgebungsvariablen (Environment Variables) setzen
Tragt unter **Project → Settings → Environment Variables** ein (niemals Keys in Git speichern!):
- `NEXT_PUBLIC_SITE_URL` = `https://mysalonify.de` *(für erste Vorschau alternativ die Vercel-Preview-URL)*
- `ENABLE_INDEXING` = `false` *(auf Preview IMMER `false` lassen! Erst auf `true`, wenn Gewerbe, Impressum & Datenschutz final sind)*
- `RESEND_API_KEY` = `re_...` *(optional; ohne Key läuft `/api/contact` automatisch im sicheren Vorschau-Modus)*
- `CONTACT_FROM_EMAIL` = `MySalonify <hallo@mysalonify.de>`
- `CONTACT_TO_EMAIL` = `hallo@mysalonify.de`
- Optional später: `NEXT_PUBLIC_STRIPE_PAYMENT_LINK_URL` und `NEXT_PUBLIC_WHATSAPP_NUMBER`

## Schritt 4 — Deployen & alle 9 Routen testen (2 Min.)
Klickt auf **Deploy**. Mit diesem **einen einzigen Projekt** sind sofort live testbar:
- `/` (Hauptseite)
- `/demos/atelier-barbers`, `/demos/scissor`, `/demos/strop`, `/demos/ace-barbers`, `/demos/silenus`
- `/impressum`, `/datenschutz`, `/agb`
- `/api/contact` (einmal Test-Anfrage über das Kontaktformular absenden)

## Schritt 5 — Domain `MySalonify.de` verbinden & vor kommerziellem Go-Live umschalten
1. Unter **Settings → Domains** `mysalonify.de` und `www.mysalonify.de` hinzufügen und beim Registrar (z. B. INWX / Hetzner) die angezeigten DNS-Records (`A` / `CNAME`) setzen.
2. **Vor dem öffentlichen Verkaufsstart:**
   - Alle gelben `[PLATZHALTER]` auf `/impressum`, `/datenschutz` und `/agb` ausfüllen.
   - Echte Pixabay/Pexels-Bilder ziehen (`npm run fetch-media`) und committen.
   - Auf kommerziell zulässigen Tarif/Hoster (Vercel Pro inkl. DPA oder Cloudflare Pages / Hetzner DE) umstellen und `ENABLE_INDEXING=true` setzen.
