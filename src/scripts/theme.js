/* Copied from Paktum-landing/theme.js so the blog matches paktum.ch. Keep both in sync. */
/* Dark mode. The page starts in light mode unless the visitor chose dark before;
   the inline script in <head> applies that choice before the first paint.
   Two controls set it: the moon/sun toggle in the navbar and the light/dark switch in the mobile menu. */
(() => {
  const root = document.documentElement;
  const sync = () => {
    const dark = root.dataset.theme === 'dark';
    document.querySelectorAll('.sn-theme').forEach(button => button.setAttribute('aria-pressed', String(dark)));
    document.querySelectorAll('[data-theme-set]').forEach(button =>
      button.setAttribute('aria-pressed', String((button.dataset.themeSet === 'dark') === dark)));
  };
  const set = dark => {
    if (dark) root.dataset.theme = 'dark';
    else delete root.dataset.theme;
    try { localStorage.setItem('paktum-theme', dark ? 'dark' : 'light'); } catch (e) {}
    sync();
  };
  document.addEventListener('click', event => {
    const choice = event.target.closest('[data-theme-set]');
    if (choice) set(choice.dataset.themeSet === 'dark');
    else if (event.target.closest('.sn-theme')) set(root.dataset.theme !== 'dark');
  });
  sync();
})();
