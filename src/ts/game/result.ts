import type { Player, Score } from '../types';

/**
 * Ermittelt den Gewinner. null bedeutet unentschieden.
 * @param score - Endstand
 */
export function getWinner(score: Score): Player | null {
  if (score.blue === score.orange) {
    return null;
  }
  return score.blue > score.orange ? 'blue' : 'orange';
}
