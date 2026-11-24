# MySalonify — private Team-Arbeitskopie

Dieses Repo enthält den freigegebenen MySalonify-Stand und fünf Framer-basierte Designvorlagen. Es ist kein Deployment. Inhalte und Vorlagen nicht öffentlich weitergeben; die jeweiligen Nutzungsrechte und Hinweise gelten weiter. Die mitgelieferte MIT-Lizenz in den einzelnen Projekten bezieht sich auf das technische Scaffold, nicht pauschal auf heruntergeladene Designs oder Medien.

## Lokal starten

GitHub-Zugang für dieses private Repo und Node.js 24 oder neuer sind nötig. Im geklonten Ordner:

```sh
node preview.mjs install
node preview.mjs build
node preview.mjs
```

Beim nächsten Start genügt `node preview.mjs`, außer der Quellcode oder die Abhängigkeiten wurden geändert. Links: [Startseite](http://localhost:3189/) und [Projektübersicht](http://localhost:3189/projekte). Alle sechs Server lauschen nur auf `127.0.0.1`. Falls schon MySalonify-Vorschauen auf diesen Ports laufen, beendet zuerst eure alte Vorschau. `Ctrl+C` beendet den gemeinsamen Start.

## Ordner

- `site/`: der lokal freigegebene Stand (`f3ab81e` vor dem Import); Seiten in `site/content/pages/`, Bilddateien der Projektübersicht in `site/public/project-previews/`.
- `templates/<name>/de/`: deutsche Startseite wie in der Projektübersicht, als Designvorschau ohne echte Buchung. Ports: Strop 3195, Ace Barbers 3196, Scissor 3197, Silenus 3198, Atelier Barbers 3199.
- `templates/<name>/original/`: vollständige lokale Ausgangskopie als Referenz, nicht Teil des Vorschau-Starts. Änderungen in einer separaten Arbeitskopie oder in `de/` vornehmen.

## Zusammenarbeit

Von `main` aus mit einem eigenen Branch arbeiten und Änderungen per Pull Request vorschlagen. Keine Zugangsdaten, Kundendaten oder lokalen Dumps ins Repo legen. Agenten brauchen bereits berechtigte GitHub-Anmeldedaten; Repo-URL oder ein lokaler Port vergeben keine Zugriffsrechte. Kein GitHub Pages- oder Hosting-Setup enthalten.
