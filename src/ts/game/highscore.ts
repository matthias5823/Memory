import { BOARD_SIZES, HIGHSCORE_LIMIT, HIGHSCORE_STORAGE_KEY } from '../config';
import type { BoardSize, HighscoreEntry, Highscores } from '../types';

/**
 * Loads the highscores of all board sizes from Local Storage.
 * Missing or damaged data results in empty lists.
 * @returns One sorted list per board size
 */
export function loadHighscores(): Highscores {
  const storedData = readStoredData();
  return Object.fromEntries(
    BOARD_SIZES.map((boardSize) => [boardSize, getValidEntries(storedData[boardSize])]),
  ) as Highscores;
}

/**
 * Adds an entry to the list of a board size, if it is good enough.
 * @param boardSize - Board size the game was played on
 * @param entry - Result of the winner
 * @returns `true` if the entry is among the best and was saved
 */
export function addHighscore(boardSize: BoardSize, entry: HighscoreEntry): boolean {
  const highscores = loadHighscores();
  const bestEntries = [...highscores[boardSize], entry].sort(compareEntries).slice(0, HIGHSCORE_LIMIT);
  if (!bestEntries.includes(entry)) {
    return false;
  }
  highscores[boardSize] = bestEntries;
  saveHighscores(highscores);
  return true;
}

/**
 * Orders entries from best to worst: fewer moves first, then shorter games.
 * @param entryA - First entry
 * @param entryB - Second entry
 * @returns Negative if `entryA` is better, positive if `entryB` is better
 */
function compareEntries(entryA: HighscoreEntry, entryB: HighscoreEntry): number {
  return entryA.moves - entryB.moves || entryA.durationMs - entryB.durationMs;
}

/**
 * Reads the raw highscore data from Local Storage.
 * @returns The stored object, or an empty object if nothing usable is stored
 */
function readStoredData(): Partial<Record<BoardSize, unknown>> {
  try {
    const storedData: unknown = JSON.parse(localStorage.getItem(HIGHSCORE_STORAGE_KEY) ?? '{}');
    return typeof storedData === 'object' && storedData !== null ? storedData : {};
  } catch {
    return {};
  }
}

/**
 * Keeps only valid entries and sorts them.
 * @param entries - Stored value of one board size
 * @returns The best valid entries, sorted
 */
function getValidEntries(entries: unknown): HighscoreEntry[] {
  if (!Array.isArray(entries)) {
    return [];
  }
  return entries.filter(isHighscoreEntry).sort(compareEntries).slice(0, HIGHSCORE_LIMIT);
}

/**
 * Checks whether a stored value has the shape of a highscore entry.
 * @param value - Value to check
 * @returns `true` if the value is a valid entry
 */
function isHighscoreEntry(value: unknown): value is HighscoreEntry {
  const entry = value as Partial<HighscoreEntry> | null;
  return (
    typeof entry?.name === 'string' &&
    typeof entry.moves === 'number' &&
    typeof entry.durationMs === 'number' &&
    typeof entry.finishedAt === 'number'
  );
}

/**
 * Writes the highscores to Local Storage.
 * @param highscores - Lists of all board sizes
 */
function saveHighscores(highscores: Highscores): void {
  try {
    localStorage.setItem(HIGHSCORE_STORAGE_KEY, JSON.stringify(highscores));
  } catch {
    // Storage is full or blocked (e.g. private mode): the game still works without highscores.
  }
}
