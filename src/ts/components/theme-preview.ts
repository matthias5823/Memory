import { getCardImageUrls } from '../game/themes';
import type { ThemeName } from '../types';

/**
 * Creates a small preview of the board in the chosen theme (settings page).
 * @param theme - Theme to preview
 * @returns HTML of the preview
 */
export function renderThemePreview(theme: ThemeName): string {
  return `
    <div class="theme-preview" data-theme="${theme}">
      <div class="theme-preview__header">
        <span class="theme-preview__score">
          <span class="theme-preview__player theme-preview__player--blue">Blue 0</span>
          <span class="theme-preview__player theme-preview__player--orange">Orange 0</span>
        </span>
        <span>Current player: <span class="pawn pawn--blue"></span></span>
        <span class="theme-preview__exit">Exit game</span>
      </div>
      <div class="theme-preview__cards">
        <span class="theme-preview__card card__face card__face--back"></span>
        <span class="theme-preview__card card__face card__face--front">${renderFirstMotif(theme)}</span>
      </div>
    </div>
  `;
}

/**
 * Creates the image of the theme's first motif.
 * @param theme - Theme whose motif is shown
 * @returns HTML of the image, or an empty string if the theme has no images
 */
function renderFirstMotif(theme: ThemeName): string {
  const [firstImageUrl] = getCardImageUrls(theme);
  return firstImageUrl ? `<img class="card__image" src="${firstImageUrl}" alt="" />` : '';
}
