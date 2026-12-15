import type { PageName } from './types';

/** Function that renders a page into the given container. */
type PageRenderer = (container: HTMLElement) => void;

/** All registered pages, looked up by name. */
const pageRenderers = new Map<PageName, PageRenderer>();

/**
 * Registers a page so that {@link navigateTo} can show it.
 * @param name - Name of the page
 * @param renderer - Function that renders the page into the container
 */
export function registerPage(name: PageName, renderer: PageRenderer): void {
  pageRenderers.set(name, renderer);
}

/**
 * Replaces the current content with the requested page.
 * @param name - Name of the page to show
 */
export function navigateTo(name: PageName): void {
  const container = getAppContainer();
  container.innerHTML = '';
  delete document.body.dataset.theme;
  pageRenderers.get(name)?.(container);
}

/**
 * Returns the element that holds all pages.
 * @returns The `#app` element
 * @throws Error if `#app` is missing in index.html
 */
function getAppContainer(): HTMLElement {
  const container = document.getElementById('app');
  if (!container) {
    throw new Error('Element #app is missing in index.html');
  }
  return container;
}
