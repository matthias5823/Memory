/**
 * Fragt nach, ob das Spiel wirklich verlassen werden soll.
 * @param onConfirm - wird aufgerufen, wenn der Spieler "Exit game" bestätigt
 */
export function openExitDialog(onConfirm: () => void): void {
  const dialog = createDialogElement();
  document.body.append(dialog);
  dialog.addEventListener('close', () => handleClose(dialog, onConfirm));
  dialog.showModal();
}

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

function handleClose(dialog: HTMLDialogElement, onConfirm: () => void): void {
  const shouldExit = dialog.returnValue === 'exit';
  dialog.remove();
  if (shouldExit) {
    onConfirm();
  }
}
