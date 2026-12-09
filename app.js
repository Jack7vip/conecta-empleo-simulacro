for (const form of document.querySelectorAll('form[data-response]')) {
  const status = form.querySelector('[role="status"]');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const values = [...new FormData(form).values()].join(', ');
    status.textContent = form.dataset.response.replace('{datos}', values);
  });
  form.addEventListener('reset', () => {
    status.textContent = 'Se restablecieron los criterios.';
  });
  form.querySelector('[data-dismiss]')?.addEventListener('click', () => {
    status.textContent = 'Sugerencia descartada.';
  });
}

for (const button of document.querySelectorAll('[data-toggle]')) {
  button.addEventListener('click', () => {
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    panel.hidden = !panel.hidden;
    button.setAttribute('aria-expanded', String(!panel.hidden));
    if (!panel.hidden) panel.querySelector('summary, button')?.focus();
  });
}

for (const button of document.querySelectorAll('[data-action]')) {
  button.addEventListener('click', () => {
    const active = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed', String(active));
    const status = document.getElementById(button.dataset.status);
    status.textContent = active ? button.dataset.action : button.dataset.undo;
  });
}
