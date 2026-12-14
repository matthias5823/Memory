import type { BoardSize, Card, ThemeName } from '../types';
import { getCardImageUrls } from './themes';

interface Motif {
  motifId: number;
  imageUrl: string | null;
}

/**
 * Erstellt ein gemischtes Kartendeck mit boardSize / 2 Paaren.
 * @param theme - Theme, aus dem die Motive kommen
 * @param boardSize - Anzahl Karten
 */
export function createDeck(theme: ThemeName, boardSize: BoardSize): Card[] {
  const motifs = pickMotifs(theme, boardSize / 2);
  const pairs = motifs.flatMap((motif) => [motif, motif]);
  return shuffle(pairs).map((motif, index) => createCard(index, motif));
}

/**
 * Wählt zufällige Motive. Fehlt ein Bild, bleibt imageUrl null und die
 * Karte zeigt stattdessen ihre Nummer.
 */
function pickMotifs(theme: ThemeName, pairCount: number): Motif[] {
  const imageUrls = shuffle(getCardImageUrls(theme));
  return Array.from({ length: pairCount }, (_, index) => ({
    motifId: index + 1,
    imageUrl: imageUrls[index] ?? null,
  }));
}

function createCard(id: number, motif: Motif): Card {
  return { id, ...motif, isFlipped: false, isMatched: false };
}

/**
 * Gibt eine gemischte Kopie zurück (Fisher-Yates).
 * @param items - zu mischende Elemente
 */
export function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index--) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[randomIndex]] = [result[randomIndex], result[index]];
  }
  return result;
}
