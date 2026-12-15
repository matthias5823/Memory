import type { Player, Score } from '../types';

/**
 * Determines the winner.
 * @param score - Final score
 * @returns The winning player, or `null` for a draw
 */
export function getWinner(score: Score): Player | null {
  if (score.blue === score.orange) {
    return null;
  }
  return score.blue > score.orange ? 'blue' : 'orange';
}
