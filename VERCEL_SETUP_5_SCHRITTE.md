# 5-Schritte-Anleitung: Neues gemeinsames Vercel-Konto für MySalonify (`Mysalonify@gmail.com` / `my-salonify`)

> **Wichtig vorab:** NIEMALS über Mazens bestehendes `vertragsheld2-0-main`-Vercel-Konto deployen!  
> **Lizenz- & Kosten-Hinweis (geprüft):** **Vercel Hobby ($0)** ist perfekt für eure **interne Vorschau, gemeinsame Tests und Demo-Abnahme**, verbietet laut Vercel Fair Use Guidelines aber **kommerziellen Produktivbetrieb** und bietet keinen DSGVO-AVV/DPA. Spätestens vor öffentlichem Verkaufsstart auf `MySalonify.de` wechselt ihr auf **Vercel Pro ($20/Monat netto, inkl. DPA)** — oder hostet kostenfrei/DE-konform auf **Cloudflare Pages Free** bzw. **Hetzner DE + Coolify (~10,30 €/Monat netto)**.

---

## Schritt 1 — GitHub im neuen Vercel-Konto (`my-salonify`) verbinden
1. Auf dem Screen `vercel.com/welcome?teamSlug=my-salonify` (eingeloggt als `Mysalonify@gmail.com`) auf **Continue with GitHub** klicken.
2. In der GitHub-Freigabe **Only select repositories** wählen und **ausschließlich `Mazedesigns3x/mysalonify`** freigeben (nicht `VertragsHeld`!).

## Schritt 2 — Repo `Mazedesigns3x/mysalonify` importieren (Single-Deploy für Hauptseite + alle 5 Demos!)
1. Auf **Import** neben `Mazedesigns3x/mysalonify` klicken.
2. Einstellungen prüfen:
   - **Framework Preset:** `Next.js` *(wird automatisch erkannt)*
   - **Root Directory:** **`./`** *(Standard-Root lassen — KEIN `site/`-Unterordner nötig!)*
   - **Node.js Version:** `24.x` *(unter Project Settings → General → Node.js Version)*
   - **Git Branch:** `launch/clean-mysalonify-all-demos` (als Preview-Branch oder nach Review als Production Branch / Merge in `main`).

## Schritt 3 — Umgebungsvariablen (Environment Variables) setzen
Unter **Project → Settings → Environment Variables** eintragen (niemals Keys in Git speichern!):
- `NEXT_PUBLIC_SITE_URL` = `https://mysalonify.de` *(oder vorerst eure Vercel-Preview-URL)*
- `ENABLE_INDEXING` = `false` *(auf Preview IMMER `false` lassen! Erst auf `true`, wenn Gewerbe, Impressum & Datenschutz final sind)*
- `RESEND_API_KEY` = `re_...` *(optional; ohne Key läuft `/api/contact` automatisch im sicheren Vorschau-Modus)*
- `CONTACT_FROM_EMAIL` = `MySalonify <hallo@mysalonify.de>`
- `CONTACT_TO_EMAIL` = `hallo@mysalonify.de`
- Optional später: `NEXT_PUBLIC_STRIPE_PAYMENT_LINK_URL` und `NEXT_PUBLIC_WHATSAPP_NUMBER`

## Schritt 4 — Deployen & alle 9 Routen + 5 Redirects testen
Mit **einem einzigen Deployment** sind sofort live klickbar:
- `/` (MySalonify.de Hauptseite)
- `/demos/atelier-barbers` *(Kronenklinge)* · `/demos/scissor` *(Atelier Lichtblick)* · `/demos/strop` *(Kiezschnitt)* · `/demos/ace-barbers` *(Herrensalon Berliner Klassik)* · `/demos/silenus` *(Nordkante)*
- `/impressum`, `/datenschutz`, `/agb`, `/api/contact`

## Schritt 5 — Domain `MySalonify.de` verbinden & vor kommerziellem Go-Live umschalten
1. Unter **Settings → Domains** `mysalonify.de` + `www.mysalonify.de` hinzufügen und DNS-Records beim Registrar setzen.
2. **Vor öffentlichem Verkaufsstart:** alle `[PLATZHALTER]` in `/impressum`, `/datenschutz` und `/agb` ausfüllen, alle 46 Bilder via `npm run fetch-media` ziehen, auf kommerziell zulässigen Tarif/Hoster (Vercel Pro inkl. DPA / Cloudflare Pages / Hetzner DE) umstellen und `ENABLE_INDEXING=true` setzen.
