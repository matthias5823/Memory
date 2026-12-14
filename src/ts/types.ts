export type Player = 'blue' | 'orange';

export type BoardSize = 16 | 24 | 36;

export type ThemeName = 'code-vibes' | 'gaming' | 'da-projects' | 'foods';

export type PageName = 'home' | 'settings' | 'game' | 'game-over';

/** Vollständige Spieleinstellungen, mit denen ein Spiel gestartet wird. */
export interface GameSettings {
  theme: ThemeName;
  player: Player;
  boardSize: BoardSize;
}

/** Einstellungen während der Auswahl: null bedeutet "noch nicht gewählt". */
export interface SettingsDraft {
  theme: ThemeName | null;
  player: Player | null;
  boardSize: BoardSize | null;
}

/** Punktestand pro Spieler. */
export type Score = Record<Player, number>;

/** Eine Karte auf dem Spielfeld. Zwei Karten mit gleicher motifId sind ein Paar. */
export interface Card {
  id: number;
  motifId: number;
  imageUrl: string | null;
  isFlipped: boolean;
  isMatched: boolean;
}
