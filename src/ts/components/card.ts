import type { Card } from '../types';

/**
 * Erstellt den Button für eine Karte. Rückseite und Vorderseite liegen
 * übereinander, das Umdrehen passiert per CSS (Klasse card--flipped).
 * @param card - Daten der Karte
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
 * Überträgt den Zustand der Karte auf ihr Element.
 * @param element - Button der Karte
 * @param card - aktuelle Daten der Karte
 */
export function updateCardElement(element: HTMLButtonElement, card: Card): void {
  element.classList.toggle('card--flipped', card.isFlipped || card.isMatched);
  element.classList.toggle('card--matched', card.isMatched);
  element.disabled = card.isMatched;
}

/** Bild des Motivs oder, falls das Bild noch fehlt, die Nummer des Motivs. */
function getFrontContent(card: Card): string {
  if (card.imageUrl) {
    return `<img class="card__image" src="${card.imageUrl}" alt="" />`;
  }
  return `<span class="card__placeholder">${card.motifId}</span>`;
}
