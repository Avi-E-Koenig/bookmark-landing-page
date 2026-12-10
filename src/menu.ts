// Mobile and tablet menu: a native <dialog> opened with showModal(), which
// traps focus, closes on Escape and returns focus to the menu button.
// This script shows the button (no JS = no button; the menu needs it),
// closes from the × or a link, and closes when the screen widens to desktop.
const dialog = document.querySelector<HTMLDialogElement>('[data-menu]');
const openButton = document.querySelector<HTMLButtonElement>('[data-menu-open]');
const closeButton = document.querySelector<HTMLButtonElement>('[data-menu-close]');
const desktop = window.matchMedia('(min-width: 64rem)');

if (dialog && openButton && closeButton) {
  openButton.hidden = false;

  openButton.addEventListener('click', () => dialog.showModal());
  closeButton.addEventListener('click', () => dialog.close());

  // In-page links: close first so the page can scroll to the section
  for (const link of dialog.querySelectorAll('a')) {
    link.addEventListener('click', () => dialog.close());
  }

  desktop.addEventListener('change', (event) => {
    if (event.matches && dialog.open) dialog.close();
  });
}
