import type { PageName } from './types';

type PageRenderer = (container: HTMLElement) => void;

const pageRenderers = new Map<PageName, PageRenderer>();

/**
 * Meldet eine Seite an, damit navigateTo sie anzeigen kann.
 * @param name - Name der Seite
 * @param renderer - Funktion, die die Seite in den Container rendert
 */
export function registerPage(name: PageName, renderer: PageRenderer): void {
  pageRenderers.set(name, renderer);
}

/**
 * Ersetzt den Seiteninhalt durch die gewünschte Seite.
 * @param name - Name der Seite
 */
export function navigateTo(name: PageName): void {
  const container = getAppContainer();
  container.innerHTML = '';
  delete document.body.dataset.theme;
  pageRenderers.get(name)?.(container);
}

function getAppContainer(): HTMLElement {
  const container = document.getElementById('app');
  if (!container) {
    throw new Error('Element #app fehlt in index.html');
  }
  return container;
}
