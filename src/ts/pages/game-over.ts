import { renderHighscoreTable } from '../components/highscore-table';
import { GAME_OVER_DELAY_MS, PLAYER_LABELS } from '../config';
import { loadHighscores } from '../game/highscore';
import { getWinner } from '../game/result';
import { navigateTo } from '../router';
import { appState } from '../state';
import type { BoardSize, Player, Score } from '../types';

/**
 * Shows "Game over" with the final score first, then the winner
 * or a draw (user story 5).
 * @param container - Element the page is rendered into
 */
export function renderGameOverPage(container: HTMLElement): void {
  const result = appState.lastResult;
  const { theme, boardSize } = appState.draft;
  if (!result || !theme || !boardSize) {
    navigateTo('home');
    return;
  }
  document.body.dataset.theme = theme;
  container.innerHTML = getGameOverTemplate(result.score);
  window.setTimeout(() => showResult(container, result.score, boardSize), GAME_OVER_DELAY_MS);
}

/**
 * Builds the "Game over" view with the final score.
 * @param score - Final score
 * @returns HTML of the view
 */
function getGameOverTemplate(score: Score): string {
  return `
    <section class="game-over">
      <h1 class="game-over__title">Game over</h1>
      <p class="game-over__label">Final score</p>
      <p class="game-over__score">
        <span class="game-over__player game-over__player--blue">${PLAYER_LABELS.blue} ${score.blue}</span>
        <span class="game-over__player game-over__player--orange">${PLAYER_LABELS.orange} ${score.orange}</span>
      </p>
    </section>
  `;
}

/**
 * Replaces the score view with the winner or draw view, followed by the
 * highscore of the played board size, and wires up the "New game" button.
 * @param container - Element the page is rendered into
 * @param score - Final score
 * @param boardSize - Board size of the finished game
 */
function showResult(container: HTMLElement, score: Score, boardSize: BoardSize): void {
  const winner = getWinner(score);
  const highscore = getHighscoreTemplate(boardSize);
  container.innerHTML = winner ? getWinnerTemplate(winner, highscore) : getDrawTemplate(highscore);
  container.querySelector('[data-action="new-game"]')?.addEventListener('click', () => navigateTo('settings'));
}

/**
 * Builds the view that announces the winner.
 * @param winner - Player who won
 * @param highscore - HTML of the highscore table
 * @returns HTML of the view
 */
function getWinnerTemplate(winner: Player, highscore: string): string {
  return `
    <section class="game-over game-over--${winner}">
      <p class="game-over__label">The winner is</p>
      <h1 class="game-over__winner">${PLAYER_LABELS[winner]} Player</h1>
      <span class="pawn pawn--${winner} game-over__illustration"></span>
      ${highscore}
      ${getNewGameButton()}
    </section>
  `;
}

/**
 * Builds the view for a draw.
 * @param highscore - HTML of the highscore table
 * @returns HTML of the view
 */
function getDrawTemplate(highscore: string): string {
  return `
    <section class="game-over">
      <p class="game-over__label">It’s a</p>
      <h1 class="game-over__winner">DRAW</h1>
      <span class="game-over__pawns">
        <span class="pawn pawn--blue game-over__illustration"></span>
        <span class="pawn pawn--orange game-over__illustration"></span>
      </span>
      ${highscore}
      ${getNewGameButton()}
    </section>
  `;
}

/**
 * Builds the button that starts a new round.
 * @returns HTML of the button
 */
function getNewGameButton(): string {
  return '<button class="button-popup" type="button" data-action="new-game">New game</button>';
}

/**
 * Builds the highscore table of the played board size and highlights
 * the entry the last game added, if any.
 * @param boardSize - Board size of the finished game
 * @returns HTML of the table
 */
function getHighscoreTemplate(boardSize: BoardSize): string {
  const entries = loadHighscores()[boardSize];
  return `<div class="game-over__highscore">${renderHighscoreTable(boardSize, entries, appState.lastHighscoreId)}</div>`;
}
