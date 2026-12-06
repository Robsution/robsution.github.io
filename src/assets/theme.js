(() => {
  const key = 'rafacs-color-mode';
  const system = matchMedia('(prefers-color-scheme: dark)');
  const modes = ['system', 'light', 'dark'];
  let mode = 'system';
  try { const stored = localStorage.getItem(key); if (modes.includes(stored)) mode = stored; } catch {}
  const apply = () => {
    if (mode === 'system') delete document.documentElement.dataset.mode;
    else document.documentElement.dataset.mode = mode;
  };
  apply();
  document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('.theme-toggle');
    if (!button) return;
    const label = () => {
      const dark = mode === 'dark' || (mode === 'system' && system.matches);
      const action = dark ? 'Switch to light mode' : 'Switch to dark mode';
      button.setAttribute('aria-label', action);
      button.setAttribute('title', action);
      button.setAttribute('data-dark', String(dark));
    };
    button.hidden = false;
    label();
    system.addEventListener('change', label);
    button.addEventListener('click', () => {
      mode = mode === 'dark' || (mode === 'system' && system.matches) ? 'light' : 'dark';
      apply(); label();
      try { localStorage.setItem(key, mode); } catch {}
    });
  });
})();
