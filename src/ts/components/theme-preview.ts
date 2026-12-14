import { getCardImageUrls } from '../game/themes';
import type { ThemeName } from '../types';

/**
 * Kleine Vorschau des Spielfelds im gewählten Theme (Settings-Seite).
 * @param theme - Theme, das angezeigt werden soll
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

function renderFirstMotif(theme: ThemeName): string {
  const [firstImageUrl] = getCardImageUrls(theme);
  return firstImageUrl ? `<img class="card__image" src="${firstImageUrl}" alt="" />` : '';
}
