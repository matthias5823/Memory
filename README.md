# Memory
[English](#english) | [Deutsch](#deutsch)

---

## English

A memory card game for two players on one device, built with TypeScript,
SCSS and Vite (no framework). Project for Developer Akademie, module 14.

### Features

- **Two players**, Blue and Orange, take turns on the same device.
- **Three board sizes:** 16, 24 or 36 cards (4×4, 4×6, 6×6).
- **Four themes:** Code vibes, Gaming, DA Projects and Foods. Each theme has
  its own colors, fonts and card images.
- **Smooth card flip** animation.
- **Game over page** with the final score and the winner, or "DRAW".
- **Highscore** for each board size, saved in the browser's Local Storage.
  Shows name, moves, game time and date (`17:26 | 15.12.26`).
- **Responsive:** playable on phones in portrait and landscape.

### How to play

1. Click **Play** on the start page.
2. Choose a theme, the player who starts, and the board size. You can enter
   your name for the chosen color (optional).
3. Click **Start**.
4. Turn over two cards. If they match, you get a point and play again.
   If not, the other player's turn begins.
5. When all pairs are found, the player with more points wins.

**Highscore:** Only the winner is saved; a draw is not. Fewer moves rank
higher; with equal moves, the faster game wins. One move means turning over
two cards. The best 5 results per board size are kept. On the settings page,
click **Show highscores** to see all lists.

### Getting started

Requires [Node.js](https://nodejs.org/).

```bash
npm install          # install dependencies
npm run dev          # start the development server
npm run build        # type check and build into dist/
npm run css          # compile SCSS into src/css/style.css once
npm run css:watch    # recompile SCSS on every change
```

To publish the game, upload the contents of `dist/`. The build uses relative
paths, so it also works in a subfolder. Do not edit `dist/` by hand: it is
recreated on every build.

### Project structure

| Path | Contents |
|---|---|
| `index.html` | Entry page, loads `src/main.ts` and `src/css/style.css` |
| `src/ts/pages` | Pages: Home, Settings, Game, Game Over |
| `src/ts/components` | Reusable parts: card, radio group, theme preview, highscore table, exit dialog |
| `src/ts/game` | Game logic, deck, themes, result, highscore |
| `src/ts/utils` | Helpers for formatting and escaping text |
| `src/scss/abstracts` | Variables and mixins (values from Figma) |
| `src/scss/base` | Reset, fonts, base styles |
| `src/scss/components`, `src/scss/pages` | Styles per component and page |
| `src/scss/themes` | Theme colors as CSS custom properties |
| `src/css/style.css` | Compiled from SCSS, do not edit by hand |
| `src/assets/fonts` | Fonts (woff2, included locally) |
| `src/assets/icons` | UI icons (SVG) |
| `src/assets/img/cards/<theme>` | Card images per theme |

**Card images:** Each theme has 18 complete card fronts as SVG, named
`<theme>-01.svg` to `<theme>-18.svg`, plus a card back `<theme>-back.svg`.

---

## Deutsch

Ein Memory-Spiel für zwei Personen an einem Gerät, gebaut mit TypeScript,
SCSS und Vite (ohne Framework). Projekt der Developer Akademie, Modul 14.

### Funktionen

- **Zwei Spieler**, Blau und Orange, spielen abwechselnd am selben Gerät.
- **Drei Spielfeldgrößen:** 16, 24 oder 36 Karten (4×4, 4×6, 6×6).
- **Vier Themes:** Code vibes, Gaming, DA Projects und Foods. Jedes Theme hat
  eigene Farben, Schriften und Kartenbilder.
- **Flüssige Animation** beim Umdrehen der Karten.
- **Game-Over-Seite** mit Endstand und Gewinner bzw. „DRAW“ (Unentschieden).
- **Highscore** je Spielfeldgröße, gespeichert im Local Storage des Browsers.
  Zeigt Name, Züge, Spieldauer und Datum (`17:26 | 15.12.26`).
- **Responsive:** auf dem Handy im Hoch- und Querformat spielbar.

### Spielanleitung

1. Auf der Startseite auf **Play** klicken.
2. Theme, beginnenden Spieler und Spielfeldgröße wählen. Für die gewählte
   Farbe kann man seinen Namen eintragen (optional).
3. Auf **Start** klicken.
4. Zwei Karten aufdecken. Passen sie zusammen, gibt es einen Punkt und man ist
   nochmal dran. Sonst ist der andere Spieler an der Reihe.
5. Sind alle Paare gefunden, gewinnt der Spieler mit mehr Punkten.

**Highscore:** Gespeichert wird nur der Gewinner, ein Unentschieden nicht.
Weniger Züge sind besser; bei gleich vielen Zügen gewinnt das schnellere Spiel.
Ein Zug bedeutet: zwei Karten aufdecken. Je Spielfeldgröße bleiben die besten
5 Ergebnisse erhalten. Auf der Settings-Seite zeigt **Show highscores** alle
Listen an.

### Installation und Start

Voraussetzung ist [Node.js](https://nodejs.org/).

```bash
npm install          # Abhängigkeiten installieren
npm run dev          # Entwicklungsserver starten
npm run build        # Typecheck und Build nach dist/
npm run css          # SCSS einmal nach src/css/style.css übersetzen
npm run css:watch    # SCSS bei jeder Änderung neu übersetzen
```

Zum Veröffentlichen den Inhalt von `dist/` hochladen. Der Build nutzt relative
Pfade und läuft deshalb auch in einem Unterordner. `dist/` nicht von Hand
bearbeiten: Der Ordner wird bei jedem Build neu erzeugt.

### Projektstruktur

| Pfad | Inhalt |
|---|---|
| `index.html` | Einstiegsseite, lädt `src/main.ts` und `src/css/style.css` |
| `src/ts/pages` | Seiten: Home, Settings, Game, Game Over |
| `src/ts/components` | Wiederverwendbare Teile: Karte, Radio-Gruppe, Theme-Vorschau, Highscore-Tabelle, Exit-Dialog |
| `src/ts/game` | Spiellogik, Kartenstapel, Themes, Ergebnis, Highscore |
| `src/ts/utils` | Hilfsfunktionen zum Formatieren und Maskieren von Text |
| `src/scss/abstracts` | Variablen und Mixins (Werte aus Figma) |
| `src/scss/base` | Reset, Schriften, Grundstile |
| `src/scss/components`, `src/scss/pages` | Stile pro Komponente und Seite |
| `src/scss/themes` | Theme-Farben als CSS Custom Properties |
| `src/css/style.css` | Aus SCSS erzeugt, nicht von Hand bearbeiten |
| `src/assets/fonts` | Schriften (woff2, lokal eingebunden) |
| `src/assets/icons` | UI-Icons (SVG) |
| `src/assets/img/cards/<theme>` | Kartenbilder pro Theme |

**Kartenbilder:** Jedes Theme hat 18 komplette Kartenvorderseiten als SVG,
benannt `<theme>-01.svg` bis `<theme>-18.svg`, dazu eine Rückseite
`<theme>-back.svg`.

