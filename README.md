# MySalonify.de — Saubere Unified Next.js App (Hauptseite + alle 5 Live-Demos)

100 % eigener, rechtssicherer Next.js-16-Code (Tailwind CSS v4, TypeScript) — **0 Framer-Mirrors, 0 gescrapte Bilder, 0 npm-Schwachstellen**.

## Enthaltene Routen (ein einziges Deployment!)

- `/` — MySalonify.de Hauptseite (datengetrieben über `src/data/mysalonify_copy_data.json`)
- `/demos/atelier-barbers` — Dark & Gold Premium-Barbershop (*Klinge & Kontur*)
- `/demos/scissor` — Warm & Creme Friseur & Balayage (*Atelier Glanz*, inkl. Vorher/Nachher-Slider)
- `/demos/strop` — Dark Editorial Urban-Barbershop (*Schnittwerk Nord*, inkl. Berlin Live-Status)
- `/demos/ace-barbers` — Klassischer Gentlemen's Barbershop (*Herrenzimmer 1924*)
- `/demos/silenus` — Moderner Warm-Braun Grooming- & Bart-Salon (*Bartsache Studio*)
- `/impressum`, `/datenschutz`, `/agb` — Rechtstext-Entwürfe mit gelb markierten `[PLATZHALTER]`-Hinweisen
- `/api/contact` — Kontaktformular (Resend API + Honeypot + Rate-Limit + sicherer Preview-Fallback)

Alle `/demos/*`-Routen senden automatisch `X-Robots-Tag: noindex, nofollow`.

## Lokal starten

```bash
npm install
npm run dev
```

Qualitäts-Check vor jedem Push:

```bash
npm run check
npm audit
```

## Bilder über Pixabay & Pexels ziehen (`scripts/fetch-media.mjs`)

1. Keys in `.env.local` (niemals committen!) oder als ENV-Variablen setzen:
   ```bash
   PIXABAY_API_KEY=...
   PEXELS_API_KEY=...
   ```
2. Skript starten:
   ```bash
   npm run fetch-media
   ```
   - Lädt lizenzsichere Bilder für alle 25 Bildslots nach `public/images/<slot>.jpg`
   - Aktualisiert automatisch `src/data/media-manifest.json`
   - Erzeugt `MEDIA_CREDITS.json` (vollständiger Quellen- & Lizenznachweis je Bild)

## Finale Copy von Mira einhängen

```bash
npm run import-copy -- "C:\pfad\zu\mysalonify_copy_data.json"
npm run build
```

## Neues gemeinsames Vercel-Konto (Mazen & Maho)

Siehe **[VERCEL_SETUP_5_SCHRITTE.md](./VERCEL_SETUP_5_SCHRITTE.md)**.
