import arrowIcon from '../../assets/icons/arrow-right.svg';
import controllerBackground from '../../assets/icons/controller-bg.svg';
import controllerIcon from '../../assets/icons/controller.svg';
import { navigateTo } from '../router';

/**
 * Rendert die Startseite (User Story 1).
 * @param container - Element, in das die Seite gerendert wird
 */
export function renderHomePage(container: HTMLElement): void {
  container.innerHTML = `
    <section class="home">
      <img class="home__controller" src="${controllerBackground}" alt="" />
      <div class="home__text">
        <p class="home__subtitle">It’s play time.</p>
        <h1 class="home__title">Ready to play?</h1>
      </div>
      <button class="button-primary" type="button" data-action="play">
        <img class="button-primary__icon" src="${controllerIcon}" alt="" />
        Play
        <img class="button-primary__arrow" src="${arrowIcon}" alt="" />
      </button>
    </section>
  `;
  container.querySelector('[data-action="play"]')?.addEventListener('click', () => navigateTo('settings'));
}
