import type { ThemeName } from '../types';

export const THEME_LABELS: Record<ThemeName, string> = {
  'code-vibes': 'Code vibes theme',
  gaming: 'Gaming theme',
  'da-projects': 'DA Projects theme',
  foods: 'Foods theme',
};

export const THEME_NAMES = Object.keys(THEME_LABELS) as ThemeName[];

/** Alle Kartenbilder, von Vite beim Build eingesammelt (Pfad -> URL). */
const cardImages = import.meta.glob<string>('../../assets/img/cards/*/*-[0-9][0-9].{png,svg}', {
  eager: true,
  query: '?url',
  import: 'default',
});

/** Kartenbilder heißen "<theme>-<nummer>.png" oder ".svg", z. B. "foods-07.png". */
const CARD_IMAGE_PATTERN = /\/cards\/([a-z-]+)\/\1-\d{2}\.(png|svg)$/;

/**
 * Liefert die URLs aller vorhandenen Kartenbilder eines Themes.
 * @param theme - gewähltes Theme
 */
export function getCardImageUrls(theme: ThemeName): string[] {
  return Object.entries(cardImages)
    .filter(([path]) => CARD_IMAGE_PATTERN.exec(path)?.[1] === theme)
    .sort(([pathA], [pathB]) => pathA.localeCompare(pathB))
    .map(([, url]) => url);
}
