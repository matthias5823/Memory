import type { Card } from '../types';

/**
 * Creates the button for a card. Back and front lie on top of each other;
 * flipping is done in CSS via the class `card--flipped`.
 * @param card - Data of the card
 * @returns The card button
 */
export function createCardElement(card: Card): HTMLButtonElement {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'card';
  button.dataset.cardId = String(card.id);
  button.setAttribute('aria-label', 'Turn card');
  button.innerHTML = `
    <span class="card__inner">
      <span class="card__face card__face--back"></span>
      <span class="card__face card__face--front">${getFrontContent(card)}</span>
    </span>
  `;
  return button;
}

/**
 * Applies the state of a card to its element.
 * @param element - Button of the card
 * @param card - Current data of the card
 */
export function updateCardElement(element: HTMLButtonElement, card: Card): void {
  element.classList.toggle('card--flipped', card.isFlipped || card.isMatched);
  element.classList.toggle('card--matched', card.isMatched);
  element.disabled = card.isMatched;
}

/**
 * Builds the content of the front side.
 * @param card - Data of the card
 * @returns The motif image, or the motif number if the image is missing
 */
function getFrontContent(card: Card): string {
  if (card.imageUrl) {
    return `<img class="card__image" src="${card.imageUrl}" alt="" />`;
  }
  return `<span class="card__placeholder">${card.motifId}</span>`;
}
