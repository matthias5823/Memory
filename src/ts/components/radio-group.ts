/** One selectable option of a radio group. */
export interface RadioOption {
  value: string;
  label: string;
}

/** Everything needed to render a radio group. */
export interface RadioGroupConfig {
  name: string;
  title: string;
  iconUrl: string;
  options: RadioOption[];
  selectedValue: string | null;
}

/**
 * Creates a group of real radio buttons. The look of the selected option
 * (icon, bold text, line) is handled in CSS via `:checked`.
 * @param config - Name, title, icon and options of the group
 * @returns HTML of the group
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

/**
 * Creates a single radio button with its label.
 * @param name - Name of the group the input belongs to
 * @param option - Value and label of the option
 * @param isChecked - Whether the option is selected
 * @returns HTML of the option
 */
function renderRadioOption(name: string, option: RadioOption, isChecked: boolean): string {
  return `
    <label class="radio">
      <input class="radio__input" type="radio" name="${name}" value="${option.value}" ${isChecked ? 'checked' : ''} />
      <span class="radio__icon"></span>
      <span class="radio__label" data-text="${option.label}">${option.label}</span>
      <span class="radio__line"></span>
    </label>
  `;
}
