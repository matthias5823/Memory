import type { ThemeName } from '../types';

/** Display name of each theme. */
export const THEME_LABELS: Record<ThemeName, string> = {
  'code-vibes': 'Code vibes theme',
  gaming: 'Gaming theme',
  'da-projects': 'DA Projects theme',
  foods: 'Foods theme',
};

/** All theme names in display order. */
export const THEME_NAMES = Object.keys(THEME_LABELS) as ThemeName[];

/** All card images, collected by Vite at build time (path -> URL). */
const cardImages = import.meta.glob<string>('../../assets/img/cards/*/*-[0-9][0-9].{png,svg}', {
  eager: true,
  query: '?url',
  import: 'default',
});

/** Card images are named "<theme>-<number>.svg" or ".png", e.g. "foods-07.svg". */
const CARD_IMAGE_PATTERN = /\/cards\/([a-z-]+)\/\1-\d{2}\.(png|svg)$/;

/**
 * Returns the URLs of all card images of a theme.
 * @param theme - Chosen theme
 * @returns Image URLs sorted by motif number
 */
export function getCardImageUrls(theme: ThemeName): string[] {
  return Object.entries(cardImages)
    .filter(([path]) => CARD_IMAGE_PATTERN.exec(path)?.[1] === theme)
    .sort(([pathA], [pathB]) => pathA.localeCompare(pathB))
    .map(([, url]) => url);
}
