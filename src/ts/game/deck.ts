import type { BoardSize, Card, ThemeName } from '../types';
import { getCardImageUrls } from './themes';

/** A motif that appears on exactly one pair of cards. */
interface Motif {
  motifId: number;
  imageUrl: string | null;
}

/**
 * Creates a shuffled deck with `boardSize / 2` pairs.
 * @param theme - Theme the motifs come from
 * @param boardSize - Number of cards
 * @returns The shuffled cards
 */
export function createDeck(theme: ThemeName, boardSize: BoardSize): Card[] {
  const motifs = pickMotifs(theme, boardSize / 2);
  const pairs = motifs.flatMap((motif) => [motif, motif]);
  return shuffle(pairs).map((motif, index) => createCard(index, motif));
}

/**
 * Picks random motifs. If an image is missing, `imageUrl` stays `null`
 * and the card shows its number instead.
 * @param theme - Theme the motifs come from
 * @param pairCount - Number of motifs needed
 * @returns One motif per pair
 */
function pickMotifs(theme: ThemeName, pairCount: number): Motif[] {
  const imageUrls = shuffle(getCardImageUrls(theme));
  return Array.from({ length: pairCount }, (_, index) => ({
    motifId: index + 1,
    imageUrl: imageUrls[index] ?? null,
  }));
}

/**
 * Creates a face-down card with the given motif.
 * @param id - Unique id of the card
 * @param motif - Motif shown on the front
 * @returns The new card
 */
function createCard(id: number, motif: Motif): Card {
  return { id, ...motif, isFlipped: false, isMatched: false };
}

/**
 * Returns a shuffled copy of the items (Fisher-Yates).
 * @param items - Items to shuffle
 * @returns A new array in random order
 */
export function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index--) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[randomIndex]] = [result[randomIndex], result[index]];
  }
  return result;
}
