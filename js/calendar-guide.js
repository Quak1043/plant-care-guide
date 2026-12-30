(() => {
  const dataEl = document.getElementById('calendar-data');
  const form = document.getElementById('cal-form');
  const spotlight = document.getElementById('cal-spotlight');
  const statusOut = document.getElementById('cal-status');
  const printBtn = document.getElementById('cal-print');
  const copyBtn = document.getElementById('cal-copy');
  const copyStatus = document.getElementById('cal-copy-status');
  const resetBtn = document.getElementById('cal-reset');
  if (!dataEl || !form || !spotlight) return;

  let payload;
  try {
    payload = JSON.parse(dataEl.textContent || '{}');
  } catch {
    return;
  }
  const months = payload.months || [];
  const seasons = payload.seasons || [];
  const labels = payload.labels || {};
  if (months.length !== 12 || seasons.length !== 12) return;

  const hemEl = document.getElementById('cal-hemisphere');
  const monthEl = document.getElementById('cal-month');
  const focusEl = document.getElementById('cal-focus');
  if (!hemEl || !monthEl || !focusEl) return;

  const currentMonth = String(new Date().getMonth() + 1);
  const valid = {
    hem: new Set(['north', 'south']),
    month: new Set(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12']),
    focus: new Set(['all', 'foliage', 'succulent', 'orchid', 'pet']),
  };
  const defaults = { hem: 'north', month: currentMonth, focus: 'all' };

  function readState() {
    return {
      hem: valid.hem.has(hemEl.value) ? hemEl.value : defaults.hem,
      month: valid.month.has(monthEl.value) ? monthEl.value : defaults.month,
      focus: valid.focus.has(focusEl.value) ? focusEl.value : defaults.focus,
    };
  }

  function applyState(st) {
    hemEl.value = st.hem;
    monthEl.value = st.month;
    focusEl.value = st.focus;
  }

  function syncUrl(st) {
    if (typeof history === 'undefined' || !history.replaceState) return;
    try {
      const next = new URL(location.href);
      for (const [k, def] of Object.entries(defaults)) {
        if (st[k] !== def) next.searchParams.set(k, st[k]);
        else next.searchParams.delete(k);
      }
      history.replaceState(null, '', next);
    } catch {
      // ignore non-standard history environments
    }
  }

  function render(updateUrl = true) {
    const st = readState();
    const monthIdx = Number(st.month) - 1;
    const effIdx = st.hem === 'south' ? (monthIdx + 6) % 12 : monthIdx;
    const monthName = months[monthIdx];
    const data = seasons[effIdx];

    spotlight.dataset.season = data.seasonKey;
    spotlight.dataset.month = st.month;

    const badge = document.createElement('span');
    badge.className = `cal-season-badge cal-season-badge--${data.seasonKey}`;
    const noteTpl = st.hem === 'south' ? labels.southNote : labels.northNote;
    badge.textContent = (noteTpl || '')
      .replace('{m}', monthName)
      .replace('{s}', data.seasonLabel);

    const h2 = document.createElement('h2');
    h2.textContent = `${monthName} · ${data.headline}`;

    const grid = document.createElement('div');
    grid.className = 'cal-grid';

    const blocks = [
      [labels.waterTitle, data.water],
      [labels.lightTitle, data.light],
      [labels.feedTitle, data.feedRepot],
      [labels.watchTitle, data.watch],
    ];
    for (const [title, body] of blocks) {
      const card = document.createElement('article');
      card.className = 'cal-card';
      const h3 = document.createElement('h3');
      h3.textContent = title;
      const p = document.createElement('p');
      p.textContent = body;
      card.append(h3, p);
      grid.append(card);
    }

    const focusBox = document.createElement('div');
    focusBox.className = 'cal-focus-box';
    const focusHeading = document.createElement('h3');
    focusHeading.textContent = (labels.focusTitles && labels.focusTitles[st.focus]) || '';
    focusBox.append(focusHeading);

    if (st.focus === 'all') {
      const ul = document.createElement('ul');
      ul.className = 'cal-focus-list';
      for (const k of ['foliage', 'succulent', 'orchid', 'pet']) {
        const li = document.createElement('li');
        const strong = document.createElement('strong');
        strong.textContent = `${(labels.focusLabels && labels.focusLabels[k]) || k}: `;
        li.append(strong, data.focus[k]);
        ul.append(li);
      }
      focusBox.append(ul);
    } else {
      const pFocus = document.createElement('p');
      pFocus.textContent = data.focus[st.focus] || '';
      focusBox.append(pFocus);
    }

    const toolsLabel = document.createElement('p');
    toolsLabel.className = 'diag-links-label';
    toolsLabel.textContent = labels.toolsTitle || '';

    const toolsWrap = document.createElement('div');
    toolsWrap.className = 'diag-links';
    for (const lnk of data.tools || []) {
      const a = document.createElement('a');
      a.className = 'diag-link';
      a.href = lnk.href;
      a.textContent = `${lnk.label} →`;
      toolsWrap.append(a);
    }

    spotlight.replaceChildren(badge, h2, grid, focusBox, toolsLabel, toolsWrap);

    if (statusOut) {
      const hemName = st.hem === 'south' ? labels.hemSouth : labels.hemNorth;
      statusOut.textContent = (labels.statusFmt || '')
        .replace('{hem}', hemName)
        .replace('{m}', monthName)
        .replace('{s}', data.seasonLabel);
    }

    if (resetBtn) {
      const changed = Object.keys(defaults).some((k) => st[k] !== defaults[k]);
      resetBtn.hidden = !changed;
    }

    if (copyStatus) copyStatus.textContent = '';
    if (updateUrl) syncUrl(st);
  }

  for (const el of [hemEl, monthEl, focusEl]) {
    el.addEventListener('change', () => render(true));
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    render(true);
  });

  if (printBtn) {
    printBtn.addEventListener('click', () => {
      if (typeof window !== 'undefined' && typeof window.print === 'function') {
        window.print();
      }
    });
  }

  const icsBtn = document.getElementById('cal-ics-year');
  const foldIcs = (line) => {
    const enc = typeof TextEncoder === 'function' ? new TextEncoder() : null;
    const bytes = (s) => (enc ? enc.encode(s).length : unescape(encodeURIComponent(s)).length);
    const out = [];
    let cur = '';
    for (const ch of Array.from(line)) {
      const limit = out.length ? 74 : 75;
      if (bytes(cur + ch) > limit) {
        out.push(cur);
        cur = ch;
      } else cur += ch;
    }
    out.push(cur);
    return out.map((s, idx) => (idx ? ' ' + s : s)).join('\r\n');
  };
  const icsText = (s) => String(s || '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');

  function buildYearIcs(st) {
    const now = new Date();
    const y0 = now.getFullYear();
    const m0 = now.getMonth();
    const stamp = now.toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
    const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Plant Care Guide//Seasonal Calendar//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'];
    for (let k = 0; k < 12; k += 1) {
      const absM = m0 + k;
      const year = y0 + Math.floor(absM / 12);
      const monthIdx = absM % 12;
      const effIdx = st.hem === 'south' ? (monthIdx + 6) % 12 : monthIdx;
      const data = seasons[effIdx];
      const mm = String(monthIdx + 1).padStart(2, '0');
      const start = `${year}${mm}01`;
      const endDate = new Date(Date.UTC(year, monthIdx, 2));
      const end = endDate.toISOString().slice(0, 10).replace(/-/g, '');
      const focusText = st.focus === 'all'
        ? ['foliage', 'succulent', 'orchid', 'pet'].map((f) => `${(labels.focusLabels && labels.focusLabels[f]) || f}: ${data.focus[f] || ''}`).join('\n')
        : (data.focus[st.focus] || '');
      const desc = [
        `${labels.waterTitle}: ${data.water}`,
        `${labels.lightTitle}: ${data.light}`,
        `${labels.feedTitle}: ${data.feedRepot}`,
        `${labels.watchTitle}: ${data.watch}`,
        focusText,
        location.href.split('#')[0],
      ].filter(Boolean).join('\n');
      lines.push(
        'BEGIN:VEVENT',
        `UID:plant-care-${st.hem}-${st.focus}-${mm}@plant-care-guide.xyz`,
        `DTSTAMP:${stamp}`,
        `DTSTART;VALUE=DATE:${start}`,
        `DTEND;VALUE=DATE:${end}`,
        'RRULE:FREQ=YEARLY',
        foldIcs(`SUMMARY:${icsText(`${labels.icsPrefix || 'Plant care'} · ${months[monthIdx]} · ${data.headline}`)}`),
        foldIcs(`DESCRIPTION:${icsText(desc)}`),
        'TRANSP:TRANSPARENT',
        'END:VEVENT'
      );
    }
    lines.push('END:VCALENDAR');
    return lines.join('\r\n') + '\r\n';
  }

  if (icsBtn) {
    icsBtn.addEventListener('click', () => {
      const st = readState();
      const text = buildYearIcs(st);
      window.lastCalendarIcs = text;
      try {
        const blob = new Blob([text], { type: 'text/calendar;charset=utf-8' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `${labels.icsFile || 'plant-care-12-months'}-${st.hem}-${st.focus}.ics`;
        document.body.append(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 30000);
      } catch {
        // non-browser sandbox: text remains on window.lastCalendarIcs
      }
      if (copyStatus) copyStatus.textContent = labels.icsSaved || '';
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      applyState(defaults);
      render(true);
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const link = location.href;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(link);
          if (copyStatus) copyStatus.textContent = labels.copied || link;
          return;
        }
      } catch {
        // fallback below
      }
      if (copyStatus) copyStatus.textContent = link;
    });
  }

  try {
    const params = new URL(location.href).searchParams;
    const restored = { ...defaults };
    for (const k of Object.keys(defaults)) {
      const val = params.get(k);
      if (val && valid[k].has(val)) restored[k] = val;
    }
    applyState(restored);
  } catch {
    applyState(defaults);
  }

  render(false);
})();
