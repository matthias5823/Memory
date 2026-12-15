# CLAUDE.md

Memory-Spiel (Developer Akademie, Modul 14) mit TypeScript und SCSS.

## Quellen

- Design: Figma-Datei "Memory (Kopie)", fileKey `N1Ve1bPyZ26bcl6JGNh4Kl`
  (Seiten: Design, Components)
- Anforderungen: `Memory Checkliste.pdf` (User Stories 1-5, Code-Konventionen
  für HTML und TypeScript). Jede Änderung muss zur Checkliste passen.

## Stack und Befehle

- Vite, TypeScript (strict), Sass, kein Framework
- `npm install` – Abhängigkeiten installieren
- `npm run dev` – Entwicklungsserver
- `npm run build` – Typecheck (`tsc`) und Build nach `dist/`
- `npm run typecheck` – nur Typecheck
- `npm run css` – SCSS einmal nach `src/css/style.css` übersetzen
- `npm run css:watch` – SCSS bei jeder Änderung neu übersetzen

## Struktur

- `index.html` – Einstieg, lädt `src/main.ts` und `src/css/style.css`
- `src/css/style.css` – von Sass erzeugt (`npm run css` / `npm run css:watch`),
  nicht von Hand bearbeiten. `url()`-Pfade im SCSS sind relativ zu dieser Datei.
- `src/ts/pages` – Seiten: Home, Settings, Game, Game Over
- `src/ts/components` – wiederverwendbare UI-Teile (z. B. Karte)
- `src/ts/game` – Spiellogik
- `src/ts/utils` – Hilfsfunktionen
- `src/ts/types.ts` – gemeinsame Typen (Player, BoardSize, ThemeName)
- `src/scss/abstracts` – Variablen und Mixins (Werte aus Figma)
- `src/scss/base` – Reset, Schriften, Grundstile
- `src/scss/pages`, `src/scss/components` – Stile pro Seite/Komponente
- `src/scss/themes/_themes.scss` – Theme-Farben als CSS Custom Properties,
  aktiv über `data-theme="code-vibes|gaming|da-projects|foods"`
- `src/assets/fonts`, `src/assets/icons`, `src/assets/img/cards/<theme>`

## Spielregeln laut Checkliste

- 2 Spieler: Blau / Orange
- Spielfeld: 16, 24 oder 36 Karten (4x4, 4x6, 6x6)
- 4 Themes (mindestens 2 nötig): Code vibes, Gaming, DA Projects, Foods.
  Theme ändert Farbschema und Kartenmotive.
- Header über dem Spielfeld: Punktestand, aktueller Spieler, "Exit game"
- Karten drehen mit flüssiger Animation
- Game Over mit Punktestand, Gewinner bzw. Unentschieden, neue Runde möglich

## Konventionen

- Code muss für Menschen lesbar sein: sprechende Namen, kurze Funktionen mit
  einer Aufgabe, JSDoc für Funktionen, keine Magic Numbers.
- Farben, Schriften, Abstände nur über SCSS-Variablen oder Theme-Properties,
  nicht hart im Code.
- BEM-ähnliche Klassennamen (`.block__element--modifier`).
- Einrückung 2 Leerzeichen, UTF-8, LF (siehe `.editorconfig`).

## Umgesetzte Entscheidungen (nicht eindeutig aus Figma/Checkliste)

- "Choose player" legt fest, wer beginnt. Beide spielen abwechselnd am selben Gerät.
- Wer ein Paar findet, bekommt einen Punkt und ist nochmal dran; sonst Spielerwechsel.
- "Exit game" öffnet eine Rückfrage und führt zurück zur Settings-Seite.
- Game Over: erst Endstand, nach 2,5 s Gewinner bzw. "DRAW", Button "New game".
  Texte und Layout von Exit-Pop-up und Game-Over-Seiten sind angenähert, weil
  das Figma-Tool-Limit erreicht war.
- Fehlt ein Kartenbild, zeigt die Karte die Nummer des Motivs (Platzhalter).

## Offene Punkte

- Kartenbilder fehlen noch und werden vom Nutzer aus Figma exportiert:
  DA Projects 2-18 (Code vibes, Gaming und Foods sind vollständig).
  Gaming-SVGs kamen aus Figma mit Schatten und Rand (129x144); sie wurden auf
  `viewBox="6 6 105 120"` zugeschnitten, den Schatten liefert das CSS.
  Benennung: `<theme>-<nr>.svg` (oder `.png`) in `src/assets/img/cards/<theme>/`.
  Eine eigene Rückseite (`<theme>-back.svg`) wird über `--card-back` im Theme
  gesetzt, dazu `--card-back-logo-display: none` (siehe Code vibes).
- Alle Kartenbilder sind komplette aufgedeckte Karten (auch Foods, 122x122).
  `foods-10.svg` kam als reines Motiv (80x80) und wurde um den Kartenhintergrund
  `#F4ECE4` ergänzt, damit es zu den anderen passt.
- Theme-Farben stammen aus den Settings-Vorschauen; mit den Game-Frames in
  Figma abgleichen.
