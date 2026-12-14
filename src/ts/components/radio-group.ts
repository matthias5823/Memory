export interface RadioOption {
  value: string;
  label: string;
}

export interface RadioGroupConfig {
  name: string;
  title: string;
  iconUrl: string;
  options: RadioOption[];
  selectedValue: string | null;
}

/**
 * Erzeugt eine Gruppe echter Radio-Buttons. Das Aussehen des gewählten
 * Eintrags (Icon, fett, Linie) regelt das CSS über :checked.
 * @param config - Name, Überschrift, Icon und Optionen der Gruppe
 */
export function renderRadioGroup(config: RadioGroupConfig): string {
  const options = config.options
    .map((option) => renderRadioOption(config.name, option, option.value === config.selectedValue))
    .join('');
  return `
    <fieldset class="radio-group">
      <legend class="radio-group__title">
        <img class="radio-group__icon" src="${config.iconUrl}" alt="" />
        ${config.title}
      </legend>
      <div class="radio-group__options">${options}</div>
    </fieldset>
  `;
}

function renderRadioOption(name: string, option: RadioOption, isChecked: boolean): string {
  return `
    <label class="radio">
      <input class="radio__input" type="radio" name="${name}" value="${option.value}" ${isChecked ? 'checked' : ''} />
      <span class="radio__icon"></span>
      <span class="radio__label">${option.label}</span>
      <span class="radio__line"></span>
    </label>
  `;
}
