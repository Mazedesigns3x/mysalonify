# MySalonify.de — Saubere Unified Next.js App (Hauptseite + alle 5 Live-Demos)

100 % eigener, rechtssicherer Next.js-16-Code (Tailwind CSS v4, TypeScript) — **0 Framer-Mirrors, 0 gescrapte Bilder, 0 npm-Schwachstellen**.

## Enthaltene Routen (ein einziges Deployment, Root Directory `./`)

Alle Inhalte der Hauptseite und aller 5 Demos kommen direkt aus `src/data/mysalonify_copy_data.json` (Miras validierte Copy-Datei):

- `/` — **MySalonify.de** Hauptseite (Hero, Problem, Lösung, 5 Demos, Pakete 490 € / 890 € / 1.490 €, 7-Tage-Ablauf, Team/Trust, FAQ, Kontaktformular)
- `/demos/atelier-barbers` *(Redirect: `/demos/kronenklinge`)* — **Kronenklinge Barber Atelier** (Dark & Gold Premium-Barbershop)
- `/demos/scissor` *(Redirect: `/demos/atelier-lichtblick`)* — **Atelier Lichtblick Haarkunst** (Warm & Creme Friseur & Balayage, inkl. Vorher/Nachher-Slider)
- `/demos/strop` *(Redirect: `/demos/kiezschnitt`)* — **Kiezschnitt Barbershop** (Dark Editorial Urban-Barbershop, inkl. Berlin Live-Öffnungsstatus)
- `/demos/ace-barbers` *(Redirect: `/demos/herrensalon-berliner-klassik`)* — **Herrensalon Berliner Klassik** (Klassischer Gentlemen's Barbershop)
- `/demos/silenus` *(Redirect: `/demos/nordkante`)* — **Nordkante Grooming & Bartkultur** (Moderner Warm-Braun Grooming- & Bart-Salon)
- `/impressum`, `/datenschutz`, `/agb` — Rechtstext-Entwürfe mit gelb markierten `[PLATZHALTER]`-Hinweisen
- `/api/contact` — Kontaktformular (Resend API + Honeypot + Rate-Limit + sicherer Preview-Fallback)

Alle `/demos/*`-Routen senden immer `X-Robots-Tag: noindex, nofollow` (die Hauptseite standardmäßig ebenfalls, bis in Production `ENABLE_INDEXING=true` gesetzt wird).

## Lokal starten (Node.js 24)

```bash
npm install
npm run dev
```

Qualitäts-Check vor jedem Push:

```bash
npm run check
npm audit
```

## Alle 46 Bildslots über Pexels & Pixabay ziehen (`scripts/fetch-media.mjs`)

Alle **46 Bildslots** aus `mysalonify_copy_data.json` (6 Hauptseite + 5 × 8 Demo-Slots) sind in `src/data/media-manifest.json` verdrahtet (inkl. `query`, `fallbackQuery`, `orientation` & deutschem `alt`-Text).

1. Keys in `.env.local` (niemals committen!) oder als ENV-Variablen setzen:
   ```bash
   PEXELS_API_KEY=...
   PIXABAY_API_KEY=...
   ```
2. Skript starten:
   ```bash
   npm run fetch-media
   # Optional zuerst prüfen:
   node scripts/fetch-media.mjs --dry-run
   # Optional nur eine Gruppe oder mit bestehender Key-Datei:
   node scripts/fetch-media.mjs --group=main
   node scripts/fetch-media.mjs --key-file="C:\pfad\zu\keys.env"
   ```
   - Lädt lizenzsichere Bilder für alle **46 Slots** nach `public/images/<slot>.jpg` (Duplikat-Schutz aktiv)
   - Aktualisiert automatisch `src/data/media-manifest.json`
   - Erzeugt `MEDIA_CREDITS.json` & `public/MEDIA_CREDITS.json` (vollständiger Quellen- & Lizenznachweis je Bild)

## Neues gemeinsames Vercel-Konto (`Mysalonify@gmail.com` / `my-salonify`)

Siehe **[VERCEL_SETUP_5_SCHRITTE.md](./VERCEL_SETUP_5_SCHRITTE.md)** (`Root Directory: ./`, Branch `launch/clean-mysalonify-all-demos`, Node.js `24.x`).
