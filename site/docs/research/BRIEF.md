# Agel / Agencee – private Arbeitskopie

Quelle: https://agencee.framer.website/ (Framer Marketplace: https://www.framer.com/marketplace/templates/nexa). Scaffold: `JCodesMore/ai-website-cloner-template`, lokaler Stand `8dd9cb4`.

## Visual contract

EXACT-Ziel: vorhandene Seitenstruktur, Texte, Farben, Schriftarten, Bildmaterial, Proportionen und responsive Varianten als Referenz erhalten. Keine neue Marke, keine neuen Texte. Desktop 1440 × 900, Mobile 390 × 844; Navigation, FAQ und Framer-Animationen so weit wie lokal möglich erhalten. Kein Formularversand, Editor, Tracking oder externe Einbettungen. Kein öffentliches Deployment.

## Implementierung

Die editierbaren HTML-Dokumente und das Original-Styling werden durch das Next.js-Scaffold bereitgestellt. Das ist eine originalnahe, quellbasierte Arbeitskopie, kein nachgebautes Framer-Editorprojekt und noch kein vollständiger Umbau in eigenständige React-Komponenten. Das gewählte Vorgehen schützt Bildwirkung und Layout bei der ersten Sichtprüfung. Die Inhalte liegen in `content/pages`, CSS-Anpassungen können später in `public/overrides.css` gepflegt werden. Bei tieferen Änderungen den statischen und den dynamischen Inhalt gemeinsam prüfen, da Framer Runtime weiter verwendet wird.

## Veröffentlichung ausgeschlossen

Die Demo-Zahlen, Referenzen, Personenbilder, Links und Kontaktangaben sind unveränderte Vorlageninhalte, keine eigenen Nachweise. Vor Veröffentlichung ersetzen und tatsächliche Nutzungsrechte an jedem übernommenen Asset prüfen. Dieses Paket ist nur für das eigene Projekt, nicht als separat weiterverteilbares Template.
