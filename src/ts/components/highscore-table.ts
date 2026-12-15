import type { BoardSize, HighscoreEntry } from '../types';
import { escapeHtml } from '../utils/escape-html';
import { formatDateTime, formatDuration } from '../utils/format';

/**
 * Creates the highscore table of one board size.
 * @param boardSize - Board size the list belongs to
 * @param entries - Best entries, already sorted
 * @param highlightedId - `finishedAt` of an entry to highlight, e.g. the one just added
 * @returns HTML of the table
 */
export function renderHighscoreTable(
  boardSize: BoardSize,
  entries: HighscoreEntry[],
  highlightedId: number | null = null,
): string {
  return `
    <table class="highscore">
      <caption class="highscore__caption">${boardSize} cards</caption>
      <thead>
        <tr>
          <th class="highscore__cell" scope="col">#</th>
          <th class="highscore__cell" scope="col">Name</th>
          <th class="highscore__cell" scope="col">Moves</th>
          <th class="highscore__cell" scope="col">Time</th>
          <th class="highscore__cell" scope="col">Date</th>
        </tr>
      </thead>
      <tbody>${entries.length ? renderRows(entries, highlightedId) : renderEmptyRow()}</tbody>
    </table>
  `;
}

/**
 * Creates one table row per entry.
 * @param entries - Entries to show
 * @param highlightedId - `finishedAt` of the entry to highlight
 * @returns HTML of the rows
 */
function renderRows(entries: HighscoreEntry[], highlightedId: number | null): string {
  return entries
    .map((entry, index) => renderRow(entry, index + 1, entry.finishedAt === highlightedId))
    .join('');
}

/**
 * Creates the table row of one entry.
 * @param entry - Entry to show
 * @param rank - Position in the list, starting at 1
 * @param isHighlighted - Whether the row is highlighted
 * @returns HTML of the row
 */
function renderRow(entry: HighscoreEntry, rank: number, isHighlighted: boolean): string {
  return `
    <tr class="highscore__row${isHighlighted ? ' highscore__row--highlighted' : ''}">
      <td class="highscore__cell">${rank}</td>
      <td class="highscore__cell highscore__cell--name">${escapeHtml(entry.name)}</td>
      <td class="highscore__cell">${entry.moves}</td>
      <td class="highscore__cell">${formatDuration(entry.durationMs)}</td>
      <td class="highscore__cell">${formatDateTime(entry.finishedAt)}</td>
    </tr>
  `;
}

/**
 * Creates the row shown while a list has no entries.
 * @returns HTML of the row
 */
function renderEmptyRow(): string {
  return '<tr><td class="highscore__cell highscore__cell--empty" colspan="5">No entries yet</td></tr>';
}
