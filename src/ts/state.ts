import type { GameSettings, Score, SettingsDraft } from './types';

/** Gemeinsamer Zustand der Anwendung, den alle Seiten lesen. */
export const appState = {
  draft: { theme: null, player: null, boardSize: null } as SettingsDraft,
  lastScore: null as Score | null,
};

/**
 * Prüft, ob alle drei Einstellungen gewählt sind.
 * @param draft - aktuelle Auswahl
 */
export function isSettingsComplete(draft: SettingsDraft): draft is GameSettings {
  return draft.theme !== null && draft.player !== null && draft.boardSize !== null;
}
