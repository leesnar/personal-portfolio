(() => {
  'use strict';
  const root = document.documentElement;
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const darkMode = matchMedia('(prefers-color-scheme: dark)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  function read(key) {
    try { return localStorage.getItem('lt.' + key); } catch { return null; }
  }
  function save(key, value) {
    try { localStorage.setItem('lt.' + key, value); } catch {}
  }
  function preferred() {
    const saved = read('theme');
    return ['light', 'dark'].includes(saved) ? saved : (darkMode.matches ? 'dark' : 'light');
  }
  function setPalette(value) {
    root.dataset.theme = value;
    themeColor.content = value === 'dark' ? '#151617' : '#faf9f6';
  }

  // Run before the first paint, including when a case study opens directly.
  setPalette(preferred());
  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('theme-toggle');
    const en = () => root.lang !== 'id';
    let current, fallbackTimer, iconTimer;
    const status = document.createElement('span');
    status.className = 'sr';
    status.setAttribute('role', 'status');
    toggle.after(status);

    function updateLabels() {
      const dark = root.dataset.theme === 'dark';
      const next = en() ? (dark ? 'Switch to light mode' : 'Switch to dark mode')
                        : (dark ? 'Gunakan tema terang' : 'Gunakan tema gelap');
      toggle.title = next;
      toggle.setAttribute('aria-label', next);
    }

    function switchTheme() {
      if (current) return;
      const dark = root.dataset.theme !== 'dark';
      const value = dark ? 'dark' : 'light';
      clearTimeout(iconTimer);
      toggle.classList.remove('is-new');
      const apply = () => {
        setPalette(value);
        save('theme', value);
        updateLabels();
        status.textContent = en() ? (dark ? 'Dark mode' : 'Light mode') : (dark ? 'Tema gelap' : 'Tema terang');
      };
      if (reduced.matches) { apply(); return; }
      if (!document.startViewTransition) {
        root.classList.add('soft-change');
        apply();
        clearTimeout(fallbackTimer);
        fallbackTimer = setTimeout(() => root.classList.remove('soft-change'), 400);
        return;
      }

      const rect = toggle.getBoundingClientRect();
      const x = rect.x + rect.width / 2, y = rect.y + rect.height / 2;
      const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      root.style.setProperty('--cx', x + 'px');
      root.style.setProperty('--cy', y + 'px');
      root.style.setProperty('--edge', Math.ceil(radius + 2) + 'px');
      root.classList.add('swapping');
      function finish() {
        root.classList.remove('swapping');
        current = null;
      }
      try {
        current = document.startViewTransition(apply);
        current.ready.then(() => {
          toggle.classList.add('is-new');
          iconTimer = setTimeout(() => toggle.classList.remove('is-new'), 470);
        }, () => {});
        current.finished.then(finish, () => { apply(); finish(); });
      } catch { apply(); finish(); }
    }

    toggle.onclick = switchTheme;
    updateLabels();
    new MutationObserver(updateLabels).observe(root, {attributes:true,attributeFilter:['lang']});
    function sync() {
      setPalette(preferred());
      updateLabels();
    }
    window.addEventListener('pageshow', event => { if (event.persisted) sync(); });
    window.addEventListener('storage', event => { if (event.key === 'lt.theme' || event.key === null) sync(); });
    darkMode.addEventListener('change', sync);
    reduced.addEventListener('change', () => { if (reduced.matches) current?.skipTransition(); });
  });
})();
