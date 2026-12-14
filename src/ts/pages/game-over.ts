import { GAME_OVER_DELAY_MS, PLAYER_LABELS } from '../config';
import { getWinner } from '../game/result';
import { navigateTo } from '../router';
import { appState } from '../state';
import type { Player, Score } from '../types';

/**
 * Zeigt zuerst "Game over" mit dem Endstand und danach den Gewinner
 * bzw. ein Unentschieden (User Story 5).
 * @param container - Element, in das die Seite gerendert wird
 */
export function renderGameOverPage(container: HTMLElement): void {
  const score = appState.lastScore;
  if (!score || !appState.draft.theme) {
    navigateTo('home');
    return;
  }
  document.body.dataset.theme = appState.draft.theme;
  container.innerHTML = getGameOverTemplate(score);
  window.setTimeout(() => showResult(container, score), GAME_OVER_DELAY_MS);
}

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

function showResult(container: HTMLElement, score: Score): void {
  const winner = getWinner(score);
  container.innerHTML = winner ? getWinnerTemplate(winner) : getDrawTemplate();
  container.querySelector('[data-action="new-game"]')?.addEventListener('click', () => navigateTo('settings'));
}

function getWinnerTemplate(winner: Player): string {
  return `
    <section class="game-over game-over--${winner}">
      <p class="game-over__label">The winner is</p>
      <h1 class="game-over__winner">${PLAYER_LABELS[winner]} Player</h1>
      <span class="pawn pawn--${winner} game-over__illustration"></span>
      ${getNewGameButton()}
    </section>
  `;
}

function getDrawTemplate(): string {
  return `
    <section class="game-over">
      <p class="game-over__label">It’s a</p>
      <h1 class="game-over__winner">DRAW</h1>
      <span class="game-over__pawns">
        <span class="pawn pawn--blue game-over__illustration"></span>
        <span class="pawn pawn--orange game-over__illustration"></span>
      </span>
      ${getNewGameButton()}
    </section>
  `;
}

function getNewGameButton(): string {
  return '<button class="button-popup" type="button" data-action="new-game">New game</button>';
}
