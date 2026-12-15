import boardSizeIcon from '../../assets/icons/board-size.svg';
import pawnIcon from '../../assets/icons/chess-pawn.svg';
import headlineLine from '../../assets/icons/headline-line.svg';
import paletteIcon from '../../assets/icons/palette.svg';
import playIcon from '../../assets/icons/play.svg';
import { renderRadioGroup, type RadioOption } from '../components/radio-group';
import { renderThemePreview } from '../components/theme-preview';
import { PLAYER_LABELS } from '../config';
import { THEME_LABELS, THEME_NAMES } from '../game/themes';
import { navigateTo } from '../router';
import { appState, isSettingsComplete } from '../state';
import type { BoardSize, Player, SettingsDraft, ThemeName } from '../types';

/** Theme shown in the preview while no theme is chosen. */
const DEFAULT_PREVIEW_THEME: ThemeName = 'code-vibes';

/** Options of the "Game themes" group. */
const THEME_OPTIONS: RadioOption[] = THEME_NAMES.map((theme) => ({ value: theme, label: THEME_LABELS[theme] }));

/** Options of the "Choose player" group. */
const PLAYER_OPTIONS: RadioOption[] = [
  { value: 'blue', label: PLAYER_LABELS.blue },
  { value: 'orange', label: PLAYER_LABELS.orange },
];

/** Options of the "Board size" group. */
const BOARD_SIZE_OPTIONS: RadioOption[] = [16, 24, 36].map((size) => ({ value: String(size), label: `${size} cards` }));

/**
 * Renders the settings page (user stories 2 and 3).
 * @param container - Element the page is rendered into
 */
export function renderSettingsPage(container: HTMLElement): void {
  container.innerHTML = getSettingsTemplate(appState.draft);
  const form = container.querySelector<HTMLFormElement>('.settings__form');
  form?.addEventListener('change', () => handleSettingsChange(form));
  form?.addEventListener('submit', handleStart);
  if (form) {
    bindThemeHoverPreview(form);
  }
  updateSettingsView(appState.draft);
}

/**
 * Previews a theme while the pointer (or keyboard focus) is on its option
 * and shows the chosen theme again afterwards.
 * @param form - Settings form
 */
function bindThemeHoverPreview(form: HTMLFormElement): void {
  form.querySelectorAll<HTMLInputElement>('input[name="theme"]').forEach((input) => {
    const option = input.closest('.radio');
    const showHoveredTheme = () => updatePreview(input.value as ThemeName);
    option?.addEventListener('mouseenter', showHoveredTheme);
    option?.addEventListener('mouseleave', showChosenTheme);
    input.addEventListener('focus', showHoveredTheme);
    input.addEventListener('blur', showChosenTheme);
  });
}

/** Shows the preview of the chosen theme, or of the default theme if none is chosen. */
function showChosenTheme(): void {
  updatePreview(appState.draft.theme ?? DEFAULT_PREVIEW_THEME);
}

/**
 * Builds the settings form with all three option groups.
 * @param draft - Current selection, used to pre-check the options
 * @returns HTML of the settings page
 */
function getSettingsTemplate(draft: SettingsDraft): string {
  return `
    <section class="settings">
      <header class="settings__headline">
        <h1 class="settings__title">Settings</h1>
        <img class="settings__title-line" src="${headlineLine}" alt="" />
      </header>
      <form class="settings__form">
        <div class="settings__options">
          ${renderRadioGroup({ name: 'theme', title: 'Game themes', iconUrl: paletteIcon, options: THEME_OPTIONS, selectedValue: draft.theme })}
          ${renderRadioGroup({ name: 'player', title: 'Choose player', iconUrl: pawnIcon, options: PLAYER_OPTIONS, selectedValue: draft.player })}
          ${renderRadioGroup({ name: 'boardSize', title: 'Board size', iconUrl: boardSizeIcon, options: BOARD_SIZE_OPTIONS, selectedValue: draft.boardSize ? String(draft.boardSize) : null })}
        </div>
        <div class="settings__side">
          <div class="settings__preview"></div>
          ${getSummaryTemplate()}
        </div>
      </form>
    </section>
  `;
}

/**
 * Builds the summary bar with the start button.
 * @returns HTML of the summary bar
 */
function getSummaryTemplate(): string {
  return `
    <div class="settings__summary">
      <span class="settings__summary-item" data-summary="theme"></span>
      <span class="settings__summary-divider"></span>
      <span class="settings__summary-item" data-summary="player"></span>
      <span class="settings__summary-divider"></span>
      <span class="settings__summary-item" data-summary="boardSize"></span>
      <button class="button-small" type="submit" disabled>
        <img class="button-small__icon" src="${playIcon}" alt="" />
        Start
      </button>
    </div>
  `;
}

/**
 * Stores the new selection and updates the page.
 * @param form - Settings form
 */
function handleSettingsChange(form: HTMLFormElement): void {
  appState.draft = readDraftFromForm(form);
  updateSettingsView(appState.draft);
}

/**
 * Reads the current selection from the form.
 * @param form - Settings form
 * @returns The selection; options not yet chosen are `null`
 */
function readDraftFromForm(form: HTMLFormElement): SettingsDraft {
  const formData = new FormData(form);
  const boardSize = formData.get('boardSize');
  return {
    theme: (formData.get('theme') as ThemeName | null) ?? null,
    player: (formData.get('player') as Player | null) ?? null,
    boardSize: boardSize ? (Number(boardSize) as BoardSize) : null,
  };
}

/**
 * Updates preview, summary and start button.
 * @param draft - Current selection
 */
function updateSettingsView(draft: SettingsDraft): void {
  showChosenTheme();
  updateSummary(draft);
  updateStartButton(isSettingsComplete(draft));
}

/**
 * Shows the preview of a theme.
 * @param theme - Theme to preview
 */
function updatePreview(theme: ThemeName): void {
  const preview = document.querySelector('.settings__preview');
  if (preview) {
    preview.innerHTML = renderThemePreview(theme);
  }
}

/**
 * Shows the chosen options in the summary bar, or placeholders for
 * options not yet chosen.
 * @param draft - Current selection
 */
function updateSummary(draft: SettingsDraft): void {
  setSummaryText('theme', draft.theme ? THEME_LABELS[draft.theme] : 'Game theme');
  setSummaryText('player', draft.player ? PLAYER_LABELS[draft.player] : 'Player');
  setSummaryText('boardSize', draft.boardSize ? `${draft.boardSize} cards` : 'Board size');
}

/**
 * Enables or disables the start button.
 * @param isEnabled - Whether the game can be started
 */
function updateStartButton(isEnabled: boolean): void {
  const startButton = document.querySelector<HTMLButtonElement>('.button-small');
  if (startButton) {
    startButton.disabled = !isEnabled;
  }
}

/**
 * Sets the text of one entry in the summary bar.
 * @param key - Setting the entry belongs to
 * @param text - New text
 */
function setSummaryText(key: keyof SettingsDraft, text: string): void {
  const element = document.querySelector(`[data-summary="${key}"]`);
  if (element) {
    element.textContent = text;
  }
}

/**
 * Starts the game if all settings are chosen.
 * @param event - Submit event of the form
 */
function handleStart(event: SubmitEvent): void {
  event.preventDefault();
  if (isSettingsComplete(appState.draft)) {
    navigateTo('game');
  }
}
