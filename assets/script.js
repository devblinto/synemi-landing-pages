// Dummy calendar only: lets a date and a time be highlighted. Remove with the placeholder.
document.querySelectorAll('[data-pick]').forEach((group) => {
  group.addEventListener('click', (event) => {
    const button = event.target.closest('button:not([disabled])');
    if (!button) return;
    group.querySelectorAll('[aria-pressed="true"]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    button.setAttribute('aria-pressed', 'true');
  });
});
