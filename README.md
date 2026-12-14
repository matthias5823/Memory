# Memory

Memory-Spiel mit TypeScript, SCSS und Vite.

## Start

```bash
npm install
npm run dev      # Entwicklungsserver
npm run build    # Typecheck + Build nach dist/
```

## Struktur

- `src/ts/pages` – Seiten (Home, Settings, Game, Game Over)
- `src/ts/components` – wiederverwendbare UI-Teile (z. B. Karte)
- `src/ts/game` – Spiellogik
- `src/scss/abstracts` – Variablen, Mixins
- `src/scss/themes` – Themes
- `src/assets/fonts` – Schriften (woff2, lokal eingebunden)
- `src/assets/icons` – UI-Icons (SVG)
- `src/assets/img/cards/<theme>` – Kartenbilder pro Theme, nummeriert (`foods-01.png` …)
  - `code-vibes`: komplette aufgedeckte Karte inkl. Hintergrund, `code-vibes-back.png` = Rückseite
  - `foods`: nur Motiv (transparent), Kartenfarbe kommt aus `--card-front`
  - `shared/card-back-logo.png`: Logo für die Kartenrückseite

## Code-Konventionen

Der Code soll für Menschen lesbar sein: sprechende Namen, kurze Funktionen
mit einer Aufgabe, JSDoc-Kommentare für Funktionen, keine Magic Numbers
(Werte als Variablen/Konstanten).
