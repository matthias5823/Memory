/**
 * Entry point: registers all pages with the router and shows the home page.
 * @packageDocumentation
 */
import { renderGameOverPage } from './ts/pages/game-over';
import { renderGamePage } from './ts/pages/game';
import { renderHomePage } from './ts/pages/home';
import { renderSettingsPage } from './ts/pages/settings';
import { navigateTo, registerPage } from './ts/router';

registerPage('home', renderHomePage);
registerPage('settings', renderSettingsPage);
registerPage('game', renderGamePage);
registerPage('game-over', renderGameOverPage);

navigateTo('home');
