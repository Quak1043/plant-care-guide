(() => {
  const form = document.querySelector('form.findplant');
  if (!form) return;
  const input = form.querySelector('input[type="search"]');
  if (!input) return;

  const lang = document.documentElement.lang === 'it' ? 'it' : 'en';
  const it = lang === 'it';
  const indexUrl = `js/search-index-${lang}.json`;
  const kindLabels = it
    ? { plant: 'Pianta', guide: 'Guida', tool: 'Strumento', category: 'Raccolta' }
    : { plant: 'Plant', guide: 'Guide', tool: 'Tool', category: 'Group' };

  const normalize = (s) =>
    String(s || '')
      .normalize('NFKD')
      .replace(/\p{M}/gu, '')
      .toLowerCase()
      .replace(/[’‘]/g, "'");

  const results = document.createElement('div');
  results.id = 'edition-search-results';
  results.className = 'edition-search-results';
  results.setAttribute('role', 'listbox');
  results.hidden = true;
  form.after(results);

  input.setAttribute('role', 'combobox');
  input.setAttribute('aria-autocomplete', 'list');
  input.setAttribute('aria-expanded', 'false');
  input.setAttribute('aria-controls', results.id);

  let data = null;
  let pending = null;
  let activeIndex = -1;
  let timer = 0;

  const loadIndex = () => {
    if (!pending) {
      pending = fetch(indexUrl, { credentials: 'same-origin' })
        .then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.json();
        })
        .then((items) => {
          data = Array.isArray(items)
            ? items.map((item) => ({
                ...item,
                _title: normalize(item.title),
                _hay: normalize(`${item.title} ${item.sub} ${item.keywords || ''}`),
              }))
            : [];
          return data;
        })
        .catch(() => {
          data = [];
          return data;
        });
    }
    return pending;
  };

  const close = () => {
    results.hidden = true;
    input.setAttribute('aria-expanded', 'false');
    input.removeAttribute('aria-activedescendant');
    activeIndex = -1;
  };

  const options = () => Array.from(results.querySelectorAll('a.edition-search-item'));

  const highlight = (nextIndex) => {
    const list = options();
    if (!list.length) return;
    activeIndex = (nextIndex + list.length) % list.length;
    list.forEach((node, idx) => {
      node.dataset.active = String(idx === activeIndex);
    });
    const current = list[activeIndex];
    input.setAttribute('aria-activedescendant', current.id);
    if (typeof current.scrollIntoView === 'function') current.scrollIntoView({ block: 'nearest' });
  };

  const render = (rawQuery) => {
    const words = normalize(rawQuery).trim().split(/\s+/).filter(Boolean);
    if (!words.length) {
      results.replaceChildren();
      close();
      return;
    }

    const scored = [];
    for (const item of data || []) {
      if (!words.every((w) => item._hay.includes(w))) continue;
      let score = 0;
      if (words.every((w) => item._title.includes(w))) score += 20;
      if (item._title.startsWith(words[0])) score += 10;
      if (item.kind === 'plant') score += 3;
      else if (item.kind === 'tool') score += 2;
      else if (item.kind === 'guide') score += 1;
      scored.push({ item, score });
    }
    scored.sort((a, b) => b.score - a.score);

    results.replaceChildren();
    activeIndex = -1;

    if (!scored.length) {
      const empty = document.createElement('p');
      empty.className = 'edition-search-empty';
      empty.textContent = it
        ? 'Nessun risultato trovato. Prova con un nome botanico o un sintomo.'
        : 'No matches found. Try a plant name, botanical name or symptom.';
      results.append(empty);
    } else {
      scored.slice(0, 12).forEach(({ item }, position) => {
        const link = document.createElement('a');
        link.className = 'edition-search-item';
        link.href = item.url;
        link.id = `edition-search-option-${position}`;
        link.setAttribute('role', 'option');

        const badge = document.createElement('span');
        badge.className = `edition-search-kind edition-search-kind--${item.kind || 'guide'}`;
        badge.textContent = kindLabels[item.kind] || kindLabels.guide;

        const body = document.createElement('span');
        body.className = 'edition-search-body';

        const title = document.createElement('strong');
        title.textContent = item.title;

        const sub = document.createElement('small');
        sub.textContent = item.sub;

        body.append(title, sub);
        link.append(badge, body);
        results.append(link);
      });
    }

    const browse = document.createElement('a');
    browse.className = 'edition-search-all';
    const dest = new URL(form.getAttribute('action') || (it ? 'care-it.html' : 'care-en.html'), window.location.href);
    dest.searchParams.set('q', rawQuery.trim());
    browse.href = dest.pathname.slice(1) + dest.search;
    browse.textContent = it
      ? `Filtra le 40 piante per “${rawQuery.trim()}” →`
      : `Filter all 40 plants for “${rawQuery.trim()}” →`;
    results.append(browse);

    results.hidden = false;
    input.setAttribute('aria-expanded', 'true');
  };

  input.addEventListener('input', () => {
    window.clearTimeout(timer);
    const val = input.value;
    timer = window.setTimeout(async () => {
      await loadIndex();
      render(val);
    }, 90);
  });

  input.addEventListener('focus', async () => {
    if (!input.value.trim()) return;
    await loadIndex();
    render(input.value);
  });

  input.addEventListener('keydown', (event) => {
    const list = options();
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      loadIndex().then(() => {
        if (results.hidden && input.value.trim()) render(input.value);
        highlight(activeIndex + 1);
      });
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      highlight(activeIndex - 1);
    } else if (event.key === 'Enter') {
      if (activeIndex >= 0 && list[activeIndex]) {
        event.preventDefault();
        window.location.href = list[activeIndex].href;
      } else if (list.length === 1) {
        event.preventDefault();
        window.location.href = list[0].href;
      }
    } else if (event.key === 'Escape') {
      close();
    }
  });

  document.addEventListener('click', (event) => {
    if (!form.contains(event.target) && !results.contains(event.target)) close();
  });

  results.addEventListener('click', (event) => {
    if (event.target.closest('a')) close();
  });
})();
