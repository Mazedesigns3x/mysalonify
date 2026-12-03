# MySalonify Bau-Agent Workflow: Pixelgenauer Website-Nachbau (Standard-Playbook)

*Gespeichert am 03.12.2026 auf Wunsch von Mazen für das MySalonify-Tagesgeschäft (Bau-Agent Kian & künftige Website-Umsetzungen). Quelle: `WORKFLOW-HANDOFF.md` aus `axon-reference-rebuild-agent-kit.zip`.*

## Wann anwenden?
Immer wenn eine autorisierte Referenz-Website, ein Design-Entwurf oder eine Demo-Vorlage für MySalonify oder einen Salon-Kunden **eigenständig, sauber und pixelgenau in Next.js/React** nachgebaut werden soll — ohne fremde Plattform-Bindung (z. B. ohne Framer-Code) und ohne fremde Assets.

---

## Werkzeuge & ihre echte Rolle

- **Stack:** TypeScript, React, Next.js (App Router), CSS / Tailwind, bei Bedarf WebGL/GLSL mit CSS-Fallback; lokale Schriften (Next Font / Fontsource).
- **Primäres Messwerkzeug:** Echter Browser (Playwright mit Chromium oder Chrome DevTools Protocol / CDP) mit zwei getrennten Tabs (Original vs. Nachbau) auf **Desktop `1440×900`** und **Mobil `390×844`**.
  - Messen: `getBoundingClientRect()`, `getComputedStyle()`, Screenshots, echte Klicks, Hover/Focus-States.
- **Visuelle QA:** Side-by-Side-Screenshots (Original links, Nachbau rechts) + echte Klick- und Tastaturprüfung. Bildvergleich ersetzt niemals gemessene Werte und echte Interaktionstests.
- **Recht & Sauberkeit:** Referenz dient als visuelle Vorlage — niemals fremde Original-Bundles, fremde Marken, fremde Texte oder unlizenzierte Bilder produktiv übernehmen.

---

## Der 6-Schritte-Ablauf: Erst messen, dann bauen

### 1. Auftrag sauber abgrenzen
- Kläre vor dem ersten Code: Modus `EXACT` vs. `INSPIRATION`, autorisierte Referenz/Assets, Zielordner und erlaubte Seiteneffekte.
- Bei `EXACT`: Struktur, Komposition, Typografie, Medienwirkung und Motion erhalten — keine kreative Umdeutung.
- **Fertig wenn:** URL/Vorlage, Scope, Grenzen und Abnahmekriterien klar benannt sind.

### 2. Baseline sichern (Desktop `1440×900` & Mobil `390×844`)
- Öffne Original und lokalen Stand in getrennten Browser-Tabs mit identischem Viewport, DPR, Zoom, Fonts und Scrollposition.
- Liste alle Sektionen, Anker, Buttons und Zustände.
- Miss `X / Y / Breite / Höhe` sowie Schriftgröße, Zeilenhöhe, Schriftgewicht, Padding, Gap und Farben pro Sektion.
- **Fertig wenn:** Jede Sektion eine Desktop- und Mobil-Baseline (oder einen klar benannten Messblocker) hat.

### 3. Motion & Zustände getrennt erfassen
- Vergleiche Start, Auslöser, Zwischenzustand und Endzustand (inkl. 3D-Perspektive, Transform-Origin, Scroll-Trigger, Licht-/Hover-Reaktionen).
- Prüfe bei jedem Steuerelement: Normal, Hover, Fokus, Active, Auf/Zu-Zustand, Ziel-Anker und Tastaturbedienung (`Tab`/`Enter`).
- **Fertig wenn:** Jede wichtige Interaktion einen klaren Auslöser und sichtbaren Endzustand hat.

### 4. Abweichungen (Deltas) priorisieren
- **Reihenfolge:** Erst große Silhouette, Typografie, Rhythmus und Haupt-Motion — danach Karten-Innenleben und Mikrointeraktionen.
- Liste pro Abweichung: `Bereich · Viewport · Zustand · Original · Lokal · Delta · Fix`.
- Nicht neu erfinden, wenn sich die Abweichung direkt messen und lokal korrigieren lässt.

### 5. Vertikal umsetzen (Sektion für Sektion)
- Immer pro Sektion Layout, mobiles Verhalten und Interaktion vollständig fertigstellen.
- WebGL-/Effekt-Ebenen immer mit sauberem CSS-Fallback; jede Animation respektiert `prefers-reduced-motion`.
- **Fertig wenn:** Der Abschnitt im echten Browser läuft und im selben Messraster erneut verglichen wurde.

### 6. Final prüfen & sauber übergeben
- Ausführen: `npm run lint`, `npm run typecheck`, `npm run build` (und `npm audit` = 0 Schwachstellen).
- Beide Viewports (`1440×900` & `390×844`) prüfen: 0 Konsolenfehler, kein seitliches Scrollen (`overflowX = false`), alle Buttons/Links/Menüs klickbar.
- Ehrliche Liste eventueller Rest-Unterschiede mitliefern. Publizieren auf Haupt-Domain immer erst nach Freigabe.

---

## 5 Praxis-Regeln aus dem Axon-Nachbau (immer beachten!)

1. **Form vor Helligkeit:** Bei Licht- oder Glow-Effekten entscheidet die Geometrie (Winkel, Auffächerung, Verlauf), nicht nur die Helligkeit.
2. **Containerhöhe ≠ Button-Ausrichtung:** Gleich hohe Preiskarten können trotzdem versetzte Buttons haben — immer den Abstand der Buttons relativ zur Kartenoberkante messen und angleichen.
3. **Unsichtbare Frames ≠ kaputte Animation:** Programmgesteuertes Scrollen löst manche Zähler/Animationen erst beim echten Rendern aus — vor dem Urteil echten sichtbaren Frame & Scrollposition prüfen.
4. **Statischer Screenshot ≠ Timing-Beweis:** Animationen und Übergänge separat im Ablauf prüfen, nicht nur im Standbild.
5. **Schlanker Loop gewinnt:** Der entscheidende Hebel ist immer `Browser → Messung/Bildpaar → kleiner gezielter Patch → Browser`.

---

## Wiederverwendbarer Start-Prompt für Kian (Bau-Agent)

> Arbeite nach `docs/WORKFLOW_PIXEL_PERFECT_REBUILD.md`, Modus `EXACT` für die autorisierte Referenz `[URL/Vorlage]`. Zielordner: `[Pfad]`. Erstelle zuerst Desktop- (`1440×900`) und Mobil-Baseline (`390×844`), Zustandsliste und priorisierte Deltas. Implementiere nur in der freigegebenen Arbeitskopie, ohne fremde Original-Assets oder Plattform-Reste zu übernehmen. Verifiziere im echten Browser mit Messwerten, Bildpaaren und Interaktionstests; prüfe `npm run lint`, `npm run typecheck` und `npm run build`. Nenne am Ende ehrlich jede verbleibende Abweichung.
