// Newsletter form: shows the designed error for an empty field or a badly
// formatted email. Accessible pattern used in earlier challenges:
// aria-invalid + aria-describedby are set only while an error shows, and
// focus moves to the field, so the error is read out with it (no live region).
// After the first failed submit the field re-checks as the user types.
const form = document.querySelector<HTMLFormElement>('[data-newsletter]');
const input = form?.querySelector<HTMLInputElement>('input[type="email"]');
const error = form?.querySelector<HTMLElement>('[data-error]');

// Same shape the browser's own type="email" check uses: something@domain.tld
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (form && input && error) {
  let submitted = false;

  const message = (value: string) => {
    if (value === '') return 'Whoops, please enter your email';
    if (!EMAIL.test(value)) return 'Whoops, make sure it’s an email';
    return '';
  };

  const showError = (text: string) => {
    error.textContent = text;
    if (text) {
      input.setAttribute('aria-invalid', 'true');
      input.setAttribute('aria-describedby', error.id);
    } else {
      input.removeAttribute('aria-invalid');
      input.removeAttribute('aria-describedby');
    }
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    submitted = true;
    const text = message(input.value.trim());
    showError(text);
    if (text) {
      input.focus();
      return;
    }
    // No back end and no success state in the design: clear the form
    form.reset();
    submitted = false;
  });

  input.addEventListener('input', () => {
    if (submitted) showError(message(input.value.trim()));
  });
}
