import type { GameResult, GameSettings, SettingsDraft } from './types';

/** Shared application state that all pages read. */
export const appState = {
  draft: { theme: null, player: null, boardSize: null, playerName: '' } as SettingsDraft,
  lastResult: null as GameResult | null,
  /** `finishedAt` of the entry the last game added to the highscore, if any. */
  lastHighscoreId: null as number | null,
};

/**
 * Checks whether all three settings have been chosen.
 * @param draft - Current selection
 * @returns `true` if theme, player and board size are set
 */
export function isSettingsComplete(draft: SettingsDraft): draft is GameSettings {
  return draft.theme !== null && draft.player !== null && draft.boardSize !== null;
}
