/** One of the two players. */
export type Player = 'blue' | 'orange';

/** Number of cards on the board. */
export type BoardSize = 16 | 24 | 36;

/** Available themes; each one changes colors and card images. */
export type ThemeName = 'code-vibes' | 'gaming' | 'da-projects' | 'foods';

/** Pages the router can show. */
export type PageName = 'home' | 'settings' | 'game' | 'game-over';

/** Complete settings used to start a game. */
export interface GameSettings {
  theme: ThemeName;
  player: Player;
  boardSize: BoardSize;
  /** Optional name of the chosen player; empty if none was entered. */
  playerName: string;
}

/** Settings while the player is choosing; `null` means "not chosen yet". */
export interface SettingsDraft {
  theme: ThemeName | null;
  player: Player | null;
  boardSize: BoardSize | null;
  playerName: string;
}

/** Points of each player. */
export type Score = Record<Player, number>;

/** A card on the board. Two cards with the same `motifId` form a pair. */
export interface Card {
  id: number;
  motifId: number;
  imageUrl: string | null;
  isFlipped: boolean;
  isMatched: boolean;
}

/** Result of a finished game, passed from the game to the game over page. */
export interface GameResult {
  score: Score;
  moves: number;
  durationMs: number;
}

/** One entry in the highscore list of a board size. */
export interface HighscoreEntry {
  name: string;
  moves: number;
  durationMs: number;
  /** Time the game ended (milliseconds since 1970); also identifies the entry. */
  finishedAt: number;
}

/** Highscore lists of all board sizes. */
export type Highscores = Record<BoardSize, HighscoreEntry[]>;
