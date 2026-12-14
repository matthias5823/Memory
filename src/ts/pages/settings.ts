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

const DEFAULT_PREVIEW_THEME: ThemeName = 'code-vibes';

const THEME_OPTIONS: RadioOption[] = THEME_NAMES.map((theme) => ({ value: theme, label: THEME_LABELS[theme] }));

const PLAYER_OPTIONS: RadioOption[] = [
  { value: 'blue', label: PLAYER_LABELS.blue },
  { value: 'orange', label: PLAYER_LABELS.orange },
];

const BOARD_SIZE_OPTIONS: RadioOption[] = [16, 24, 36].map((size) => ({ value: String(size), label: `${size} cards` }));

/**
 * Rendert die Settings-Seite (User Story 2 und 3).
 * @param container - Element, in das die Seite gerendert wird
 */
export function renderSettingsPage(container: HTMLElement): void {
  container.innerHTML = getSettingsTemplate(appState.draft);
  const form = container.querySelector<HTMLFormElement>('.settings__form');
  form?.addEventListener('change', () => handleSettingsChange(form));
  form?.addEventListener('submit', handleStart);
  updateSettingsView(appState.draft);
}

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

function handleSettingsChange(form: HTMLFormElement): void {
  appState.draft = readDraftFromForm(form);
  updateSettingsView(appState.draft);
}

function readDraftFromForm(form: HTMLFormElement): SettingsDraft {
  const formData = new FormData(form);
  const boardSize = formData.get('boardSize');
  return {
    theme: (formData.get('theme') as ThemeName | null) ?? null,
    player: (formData.get('player') as Player | null) ?? null,
    boardSize: boardSize ? (Number(boardSize) as BoardSize) : null,
  };
}

/** Aktualisiert Vorschau, Zusammenfassung und Start-Button. */
function updateSettingsView(draft: SettingsDraft): void {
  updatePreview(draft.theme ?? DEFAULT_PREVIEW_THEME);
  updateSummary(draft);
  updateStartButton(isSettingsComplete(draft));
}

function updatePreview(theme: ThemeName): void {
  const preview = document.querySelector('.settings__preview');
  if (preview) {
    preview.innerHTML = renderThemePreview(theme);
  }
}

function updateSummary(draft: SettingsDraft): void {
  setSummaryText('theme', draft.theme ? THEME_LABELS[draft.theme] : 'Game theme');
  setSummaryText('player', draft.player ? PLAYER_LABELS[draft.player] : 'Player');
  setSummaryText('boardSize', draft.boardSize ? `${draft.boardSize} cards` : 'Board size');
}

function updateStartButton(isEnabled: boolean): void {
  const startButton = document.querySelector<HTMLButtonElement>('.button-small');
  if (startButton) {
    startButton.disabled = !isEnabled;
  }
}

function setSummaryText(key: keyof SettingsDraft, text: string): void {
  const element = document.querySelector(`[data-summary="${key}"]`);
  if (element) {
    element.textContent = text;
  }
}

function handleStart(event: SubmitEvent): void {
  event.preventDefault();
  if (isSettingsComplete(appState.draft)) {
    navigateTo('game');
  }
}
