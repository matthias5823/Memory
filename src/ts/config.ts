import type { BoardSize, Player } from './types';

/** Delay in milliseconds before two non-matching cards are turned back. */
export const FLIP_BACK_DELAY_MS = 1000;

/** Delay in milliseconds before the game over page switches to the result. */
export const GAME_OVER_DELAY_MS = 2500;

/** Number of columns and rows for each board size. */
export const BOARD_LAYOUTS: Record<BoardSize, { columns: number; rows: number }> = {
  16: { columns: 4, rows: 4 },
  24: { columns: 6, rows: 4 },
  36: { columns: 6, rows: 6 },
};

/** Display name of each player. */
export const PLAYER_LABELS: Record<Player, string> = {
  blue: 'Blue',
  orange: 'Orange',
};

/** All board sizes in display order. */
export const BOARD_SIZES: BoardSize[] = [16, 24, 36];

/** Number of entries kept per highscore list. */
export const HIGHSCORE_LIMIT = 5;

/** Key under which the highscores are stored in Local Storage. */
export const HIGHSCORE_STORAGE_KEY = 'memory-highscores';

/** Maximum length of a player name. */
export const PLAYER_NAME_MAX_LENGTH = 16;
