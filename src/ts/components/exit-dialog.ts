/**
 * Asks whether the player really wants to leave the game.
 * @param onConfirm - Called when the player confirms with "Exit game"
 */
export function openExitDialog(onConfirm: () => void): void {
  const dialog = createDialogElement();
  document.body.append(dialog);
  dialog.addEventListener('close', () => handleClose(dialog, onConfirm));
  dialog.showModal();
}

/**
 * Creates the dialog with its question and both buttons.
 * @returns The dialog element (not yet added to the page)
 */
function createDialogElement(): HTMLDialogElement {
  const dialog = document.createElement('dialog');
  dialog.className = 'exit-dialog';
  dialog.innerHTML = `
    <form method="dialog" class="exit-dialog__content">
      <p class="exit-dialog__question">Are you sure you want to quit the game?</p>
      <div class="exit-dialog__actions">
        <button class="exit-dialog__button exit-dialog__button--secondary" value="back">Back to game</button>
        <button class="exit-dialog__button" value="exit">Exit game</button>
      </div>
    </form>
  `;
  return dialog;
}

/**
 * Removes the dialog and calls `onConfirm` if "Exit game" was chosen.
 * @param dialog - The closed dialog
 * @param onConfirm - Called when the player chose to exit
 */
function handleClose(dialog: HTMLDialogElement, onConfirm: () => void): void {
  const shouldExit = dialog.returnValue === 'exit';
  dialog.remove();
  if (shouldExit) {
    onConfirm();
  }
}
