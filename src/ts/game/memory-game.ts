import { FLIP_BACK_DELAY_MS } from '../config';
import type { Card, GameSettings, Player, Score } from '../types';
import { createDeck } from './deck';

export interface GameCallbacks {
  /** Wird nach jeder Änderung aufgerufen, damit die Oberfläche neu zeichnet. */
  onChange: () => void;
  /** Wird aufgerufen, wenn alle Paare gefunden sind. */
  onGameOver: (score: Score) => void;
}

/**
 * Spiellogik für zwei Spieler: Wer ein Paar findet, bekommt einen Punkt und
 * ist nochmal dran. Bei zwei unterschiedlichen Karten wechselt der Spieler.
 */
export class MemoryGame {
  readonly cards: Card[];
  readonly score: Score = { blue: 0, orange: 0 };
  currentPlayer: Player;
  private openCards: Card[] = [];
  private isBoardLocked = false;
  private flipBackTimeoutId: number | undefined;

  constructor(settings: GameSettings, private readonly callbacks: GameCallbacks) {
    this.cards = createDeck(settings.theme, settings.boardSize);
    this.currentPlayer = settings.player;
  }

  /**
   * Deckt eine Karte auf, sofern das gerade erlaubt ist.
   * @param cardId - id der angeklickten Karte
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

  /** Bricht einen laufenden Timer ab, z. B. wenn das Spiel verlassen wird. */
  stop(): void {
    window.clearTimeout(this.flipBackTimeoutId);
  }

  private canFlip(card: Card): boolean {
    return !this.isBoardLocked && !card.isFlipped && !card.isMatched;
  }

  private evaluateOpenCards(): void {
    const [firstCard, secondCard] = this.openCards;
    if (firstCard.motifId === secondCard.motifId) {
      this.handleMatch(firstCard, secondCard);
    } else {
      this.handleMismatch(firstCard, secondCard);
    }
  }

  private handleMatch(firstCard: Card, secondCard: Card): void {
    firstCard.isMatched = true;
    secondCard.isMatched = true;
    this.score[this.currentPlayer] += 1;
    this.openCards = [];
    this.callbacks.onChange();
    if (this.isFinished()) {
      this.callbacks.onGameOver({ ...this.score });
    }
  }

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

  private switchPlayer(): void {
    this.currentPlayer = this.currentPlayer === 'blue' ? 'orange' : 'blue';
  }

  private isFinished(): boolean {
    return this.cards.every((card) => card.isMatched);
  }
}
