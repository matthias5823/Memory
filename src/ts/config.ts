import type { BoardSize, Player } from './types';

/** Wartezeit, bevor zwei falsche Karten wieder umgedreht werden. */
export const FLIP_BACK_DELAY_MS = 1000;

/** Wie lange "Game over" angezeigt wird, bevor das Ergebnis erscheint. */
export const GAME_OVER_DELAY_MS = 2500;

/** Anzahl Spalten und Zeilen pro Spielfeldgröße. */
export const BOARD_LAYOUTS: Record<BoardSize, { columns: number; rows: number }> = {
  16: { columns: 4, rows: 4 },
  24: { columns: 6, rows: 4 },
  36: { columns: 6, rows: 6 },
};

export const PLAYER_LABELS: Record<Player, string> = {
  blue: 'Blue',
  orange: 'Orange',
};
