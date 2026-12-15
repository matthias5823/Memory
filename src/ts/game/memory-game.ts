import { FLIP_BACK_DELAY_MS } from '../config';
import type { Card, GameResult, GameSettings, Player, Score } from '../types';
import { createDeck } from './deck';

/** Functions the game calls to inform the user interface. */
export interface GameCallbacks {
  /** Called after every change so the user interface can redraw. */
  onChange: () => void;
  /** Called when all pairs have been found. */
  onGameOver: (result: GameResult) => void;
}

/**
 * Game logic for two players: whoever finds a pair gets a point and plays
 * again. If the two cards do not match, the other player's turn begins.
 */
export class MemoryGame {
  readonly cards: Card[];
  readonly score: Score = { blue: 0, orange: 0 };
  currentPlayer: Player;
  /** Number of moves so far; one move means turning over two cards. */
  moves = 0;
  /** Time the game started (milliseconds since 1970). */
  private readonly startedAt = Date.now();
  private openCards: Card[] = [];
  private isBoardLocked = false;
  private flipBackTimeoutId: number | undefined;

  /**
   * Creates a new game with a shuffled deck.
   * @param settings - Theme, starting player and board size
   * @param callbacks - Functions that inform the user interface
   */
  constructor(settings: GameSettings, private readonly callbacks: GameCallbacks) {
    this.cards = createDeck(settings.theme, settings.boardSize);
    this.currentPlayer = settings.player;
  }

  /**
   * Turns a card face up if that is allowed right now.
   * @param cardId - Id of the clicked card
   */
  flipCard(cardId: number): void {
    const card = this.cards.find((candidate) => candidate.id === cardId);
    if (!card || !this.canFlip(card)) {
      return;
    }
    card.isFlipped = true;
    this.openCards.push(card);
    this.callbacks.onChange();
    if (this.openCards.length === 2) {
      this.evaluateOpenCards();
    }
  }

  /** Cancels a running timer, e.g. when the game is left. */
  stop(): void {
    window.clearTimeout(this.flipBackTimeoutId);
  }

  /**
   * Checks whether a card may be turned.
   * @param card - Card to check
   * @returns `true` if the board is not locked and the card is face down
   */
  private canFlip(card: Card): boolean {
    return !this.isBoardLocked && !card.isFlipped && !card.isMatched;
  }

  /** Compares the two open cards and handles a match or a mismatch. */
  private evaluateOpenCards(): void {
    const [firstCard, secondCard] = this.openCards;
    this.moves += 1;
    if (firstCard.motifId === secondCard.motifId) {
      this.handleMatch(firstCard, secondCard);
    } else {
      this.handleMismatch(firstCard, secondCard);
    }
  }

  /**
   * Marks both cards as a pair, gives the current player a point and
   * ends the game when all pairs have been found.
   * @param firstCard - First open card
   * @param secondCard - Second open card
   */
  private handleMatch(firstCard: Card, secondCard: Card): void {
    firstCard.isMatched = true;
    secondCard.isMatched = true;
    this.score[this.currentPlayer] += 1;
    this.openCards = [];
    this.callbacks.onChange();
    if (this.isFinished()) {
      this.callbacks.onGameOver(this.getResult());
    }
  }

  /**
   * Locks the board, turns both cards back after a short delay and
   * switches to the other player.
   * @param firstCard - First open card
   * @param secondCard - Second open card
   */
  private handleMismatch(firstCard: Card, secondCard: Card): void {
    this.isBoardLocked = true;
    this.flipBackTimeoutId = window.setTimeout(() => {
      firstCard.isFlipped = false;
      secondCard.isFlipped = false;
      this.openCards = [];
      this.isBoardLocked = false;
      this.switchPlayer();
      this.callbacks.onChange();
    }, FLIP_BACK_DELAY_MS);
  }

  /**
   * Collects score, moves and duration of the finished game.
   * @returns The result of the game
   */
  private getResult(): GameResult {
    return { score: { ...this.score }, moves: this.moves, durationMs: Date.now() - this.startedAt };
  }

  /** Hands the turn to the other player. */
  private switchPlayer(): void {
    this.currentPlayer = this.currentPlayer === 'blue' ? 'orange' : 'blue';
  }

  /**
   * Checks whether the game is over.
   * @returns `true` if every card belongs to a found pair
   */
  private isFinished(): boolean {
    return this.cards.every((card) => card.isMatched);
  }
}
