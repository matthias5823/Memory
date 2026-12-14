import { createCardElement, updateCardElement } from '../components/card';
import { openExitDialog } from '../components/exit-dialog';
import { BOARD_LAYOUTS, FLIP_BACK_DELAY_MS, PLAYER_LABELS } from '../config';
import { MemoryGame } from '../game/memory-game';
import { navigateTo } from '../router';
import { appState, isSettingsComplete } from '../state';
import type { GameSettings, Score } from '../types';

/**
 * Rendert das Spielfeld (User Story 4) und startet ein neues Spiel.
 * @param container - Element, in das die Seite gerendert wird
 */
export function renderGamePage(container: HTMLElement): void {
  if (!isSettingsComplete(appState.draft)) {
    navigateTo('settings');
    return;
  }
  const settings = appState.draft;
  document.body.dataset.theme = settings.theme;
  container.innerHTML = getGameTemplate(settings);
  startGame(container, settings);
}

function getGameTemplate(settings: GameSettings): string {
  const layout = BOARD_LAYOUTS[settings.boardSize];
  return `
    <section class="game">
      <header class="game__header">
        <div class="game__score">
          ${getScoreTemplate('blue')}
          ${getScoreTemplate('orange')}
        </div>
        <p class="game__current-player">
          Current player: <span class="pawn" data-current-player></span>
        </p>
        <button class="button-exit" type="button" data-action="exit">
          <span class="button-exit__icon"></span>
          Exit game
        </button>
      </header>
      <div class="board" style="--columns: ${layout.columns}; --rows: ${layout.rows}"></div>
    </section>
  `;
}

function getScoreTemplate(player: 'blue' | 'orange'): string {
  return `
    <span class="score score--${player}">
      <span class="pawn pawn--${player}"></span>
      ${PLAYER_LABELS[player]}
      <span class="score__value" data-score="${player}">0</span>
    </span>
  `;
}

function startGame(container: HTMLElement, settings: GameSettings): void {
  const board = container.querySelector<HTMLElement>('.board');
  if (!board) {
    return;
  }
  const game = new MemoryGame(settings, {
    onChange: () => updateGameView(container, game),
    onGameOver: showGameOver,
  });
  board.append(...game.cards.map(createCardElement));
  board.addEventListener('click', (event) => handleBoardClick(event, game));
  container.querySelector('[data-action="exit"]')?.addEventListener('click', () => confirmExit(game));
  updateGameView(container, game);
}

function handleBoardClick(event: MouseEvent, game: MemoryGame): void {
  const cardElement = (event.target as HTMLElement).closest<HTMLElement>('.card');
  if (cardElement?.dataset.cardId) {
    game.flipCard(Number(cardElement.dataset.cardId));
  }
}

/** Überträgt Karten, Punktestand und aktuellen Spieler auf die Seite. */
function updateGameView(container: HTMLElement, game: MemoryGame): void {
  container.querySelectorAll<HTMLButtonElement>('.card').forEach((element, index) => {
    updateCardElement(element, game.cards[index]);
  });
  setText(container, '[data-score="blue"]', String(game.score.blue));
  setText(container, '[data-score="orange"]', String(game.score.orange));
  const currentPlayerIcon = container.querySelector('[data-current-player]');
  if (currentPlayerIcon) {
    currentPlayerIcon.className = `pawn pawn--${game.currentPlayer}`;
  }
}

function setText(container: HTMLElement, selector: string, text: string): void {
  const element = container.querySelector(selector);
  if (element) {
    element.textContent = text;
  }
}

function confirmExit(game: MemoryGame): void {
  openExitDialog(() => {
    game.stop();
    navigateTo('settings');
  });
}

/** Wartet kurz, damit das letzte Paar sichtbar ist, und zeigt dann das Ergebnis. */
function showGameOver(score: Score): void {
  appState.lastScore = score;
  window.setTimeout(() => navigateTo('game-over'), FLIP_BACK_DELAY_MS);
}
