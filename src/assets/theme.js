(() => {
  const key = 'rafacs-color-mode';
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
      button.textContent = `Theme: ${mode}`;
      button.setAttribute('aria-label', `Color theme: ${mode}. Switch to ${modes[(modes.indexOf(mode) + 1) % modes.length]}.`);
    };
    button.hidden = false;
    label();
    button.addEventListener('click', () => {
      mode = modes[(modes.indexOf(mode) + 1) % modes.length];
      apply(); label();
      try { localStorage.setItem(key, mode); } catch {}
    });
  });
})();
