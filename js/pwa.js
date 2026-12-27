(() => {
  const lang = (document.documentElement.lang || '').slice(0, 2);
  if (lang === 'en' || lang === 'it') {
    const btn = document.getElementById('themeToggle');
    if (btn && !btn.dataset.themeBound) {
      btn.dataset.themeBound = '1';
      const sync = () => btn.setAttribute('aria-pressed', String(document.documentElement.getAttribute('data-theme') === 'dark'));
      sync();
      btn.addEventListener('click', () => {
        const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        if (next === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
        else document.documentElement.removeAttribute('data-theme');
        try { localStorage.setItem('theme', next); } catch {}
        sync();
      });
    }
  }
  document.addEventListener('click', (event) => {
    const btn = event.target && event.target.closest ? event.target.closest('[data-print-sheet]') : null;
    if (btn && typeof window.print === 'function') window.print();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey) return;
    const active = document.activeElement;
    if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.tagName === 'SELECT' || active.isContentEditable)) return;
    const target = document.querySelector('#searchInput, form.findplant input[type="search"], #plant-query, #filter, #pet-query, #ps-query');
    if (!target || target.offsetParent === null) return;
    event.preventDefault();
    target.focus();
    if (typeof target.select === 'function' && target.value) target.select();
  });
  if (!('serviceWorker' in navigator)) return;
  if (location.protocol !== 'https:' && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') return;
  const register = () => {
    navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {});
  };
  if (document.readyState === 'complete') register();
  else window.addEventListener('load', register, { once: true });
})();
