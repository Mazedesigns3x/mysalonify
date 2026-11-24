# Agel – private Arbeitskopie

Alle ZIP-Teile in denselben Zielordner entpacken. Sie ergänzen denselben Ordner `Agel-Arbeitskopie`.

Zum Start im Projektordner mit Node.js 24 oder neuer:

```sh
npm ci --ignore-scripts
npm run build
npm run start -- --hostname 127.0.0.1 --port 3188
```

Im Browser http://localhost:3188 öffnen. Zum Stoppen Strg+C. Das läuft nur auf dem Rechner, auf dem ihr es gestartet habt. Das ZIP ist kein direkt öffnbarer Handy-Link.

- Seiten: `content/pages/`; eigene CSS-Anpassungen: `public/overrides.css`.
- Arbeitskopie mit lokalisierten Framer-Dateien auf der Basis des Cloner-Scaffolds, kein Framer-Editorprojekt oder vollständiger React-Neubau.
- Branding und Demo-Inhalte wurden noch nicht auf euch umgeschrieben. Formulare versenden absichtlich nichts. Keine öffentliche Nutzung dieser unveränderten Referenzkopie.
