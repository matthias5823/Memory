import { createCardElement, updateCardElement } from '../components/card';
import { openExitDialog } from '../components/exit-dialog';
import { BOARD_LAYOUTS, FLIP_BACK_DELAY_MS, PLAYER_LABELS } from '../config';
import { addHighscore } from '../game/highscore';
import { MemoryGame } from '../game/memory-game';
import { getWinner } from '../game/result';
import { navigateTo } from '../router';
import { appState, isSettingsComplete } from '../state';
import type { GameResult, GameSettings, HighscoreEntry } from '../types';

/**
 * Renders the board (user story 4) and starts a new game.
 * @param container - Element the page is rendered into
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

/**
 * Builds the header and the empty board.
 * @param settings - Settings of the game
 * @returns HTML of the game page
 */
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

/**
 * Builds the score display of one player.
 * @param player - Player whose score is shown
 * @returns HTML of the score display
 */
function getScoreTemplate(player: 'blue' | 'orange'): string {
  return `
    <span class="score score--${player}">
      <span class="pawn pawn--${player}"></span>
      ${PLAYER_LABELS[player]}
      <span class="score__value" data-score="${player}">0</span>
    </span>
  `;
}

/**
 * Creates the game, adds the cards to the board and wires up all events.
 * @param container - Element the page is rendered into
 * @param settings - Settings of the game
 */
function startGame(container: HTMLElement, settings: GameSettings): void {
  const board = container.querySelector<HTMLElement>('.board');
  if (!board) {
    return;
  }
  const game = new MemoryGame(settings, {
    onChange: () => updateGameView(container, game),
    onGameOver: (result) => showGameOver(settings, result),
  });
  board.append(...game.cards.map(createCardElement));
  board.addEventListener('click', (event) => handleBoardClick(event, game));
  container.querySelector('[data-action="exit"]')?.addEventListener('click', () => confirmExit(game));
  updateGameView(container, game);
}

/**
 * Turns the clicked card, if the click hit a card.
 * @param event - Click event on the board
 * @param game - Running game
 */
function handleBoardClick(event: MouseEvent, game: MemoryGame): void {
  const cardElement = (event.target as HTMLElement).closest<HTMLElement>('.card');
  if (cardElement?.dataset.cardId) {
    game.flipCard(Number(cardElement.dataset.cardId));
  }
}

/**
 * Applies cards, score and current player to the page.
 * @param container - Element the page is rendered into
 * @param game - Running game
 */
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

/**
 * Sets the text of an element, if it exists.
 * @param container - Element to search in
 * @param selector - CSS selector of the target element
 * @param text - New text
 */
function setText(container: HTMLElement, selector: string, text: string): void {
  const element = container.querySelector(selector);
  if (element) {
    element.textContent = text;
  }
}

/**
 * Opens the exit dialog and, if confirmed, stops the game and returns
 * to the settings page.
 * @param game - Running game
 */
function confirmExit(game: MemoryGame): void {
  openExitDialog(() => {
    game.stop();
    navigateTo('settings');
  });
}

/**
 * Stores the result, saves the winner to the highscore and, after a short
 * delay so the last pair stays visible, shows the game over page.
 * @param settings - Settings of the finished game
 * @param result - Score, moves and duration of the game
 */
function showGameOver(settings: GameSettings, result: GameResult): void {
  appState.lastResult = result;
  appState.lastHighscoreId = saveWinnerHighscore(settings, result);
  window.setTimeout(() => navigateTo('game-over'), FLIP_BACK_DELAY_MS);
}

/**
 * Saves the winner's result to the highscore of the played board size.
 * A draw is not saved.
 * @param settings - Settings of the finished game
 * @param result - Score, moves and duration of the game
 * @returns `finishedAt` of the new entry, or `null` if nothing was saved
 */
function saveWinnerHighscore(settings: GameSettings, result: GameResult): number | null {
  const winner = getWinner(result.score);
  if (!winner) {
    return null;
  }
  const entry: HighscoreEntry = {
    name: winner === settings.player && settings.playerName ? settings.playerName : PLAYER_LABELS[winner],
    moves: result.moves,
    durationMs: result.durationMs,
    finishedAt: Date.now(),
  };
  return addHighscore(settings.boardSize, entry) ? entry.finishedAt : null;
}
