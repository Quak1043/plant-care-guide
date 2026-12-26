(() => {
  const dataEl = document.getElementById('vacation-data');
  const form = document.getElementById('vc-form');
  const resultBox = document.getElementById('vc-result');
  const statusOut = document.getElementById('vc-status');
  const copyBtn = document.getElementById('vc-copy');
  const pngBtn = document.getElementById('vc-png');
  const copyStatus = document.getElementById('vc-copy-status');
  const resetBtn = document.getElementById('vc-reset');
  if (!dataEl || !form || !resultBox) return;

  let payload;
  try {
    payload = JSON.parse(dataEl.textContent || '{}');
  } catch {
    return;
  }
  const groups = payload.groups || [];
  const trips = payload.trips || [];
  const pots = payload.pots || [];
  const climates = payload.climates || [];
  const labels = payload.labels || {};
  if (!groups.length) return;

  const gMap = new Map(groups.map((x) => [x.id, x]));
  const tMap = new Map(trips.map((x) => [x.id, x]));
  const pMap = new Map(pots.map((x) => [x.id, x]));
  const cMap = new Map(climates.map((x) => [x.id, x]));

  const tEl = document.getElementById('vc-trip');
  const gEl = document.getElementById('vc-group');
  const pEl = document.getElementById('vc-pot');
  const cEl = document.getElementById('vc-climate');
  if (!tEl || !gEl || !pEl || !cEl) return;

  const defaults = { trip: 'week', group: 'standard', pot: 'plastic', climate: 'cool' };
  let lastCardSpec = null;

  function readState() {
    return {
      trip: tMap.has(tEl.value) ? tEl.value : defaults.trip,
      group: gMap.has(gEl.value) ? gEl.value : defaults.group,
      pot: pMap.has(pEl.value) ? pEl.value : defaults.pot,
      climate: cMap.has(cEl.value) ? cEl.value : defaults.climate,
    };
  }

  function applyState(st) {
    tEl.value = st.trip;
    gEl.value = st.group;
    pEl.value = st.pot;
    cEl.value = st.climate;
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
    const trip = tMap.get(st.trip);
    const grp = gMap.get(st.group);
    const pot = pMap.get(st.pot);
    const clim = cMap.get(st.climate);

    const capDays = Math.max(2, Math.round(grp.safeDays * pot.factor * clim.factor));
    let tier = 'solo';
    let badgeTone = 'spring';
    let badgeText = labels.statusSolo || 'Safe solo';
    let headlineTpl = labels.headlineSolo || '';
    let prepBody = labels.prepSolo || '';

    if (trip.days > capDays + 5 || (trip.days >= 17 && grp.id !== 'drought')) {
      tier = 'sitter';
      badgeTone = 'autumn';
      badgeText = labels.statusSitter || 'Needs sitter';
      headlineTpl = labels.headlineSitter || '';
      prepBody = labels.prepSitter || '';
    } else if (trip.days > capDays) {
      tier = 'prep';
      badgeTone = 'summer';
      badgeText = labels.statusPrep || 'Pre-trip prep + wick';
      headlineTpl = labels.headlinePrep || '';
      prepBody = labels.prepWick || '';
    }

    const headline = headlineTpl
      .replace('{group}', grp.short)
      .replace('{trip}', String(trip.days))
      .replace('{cap}', String(capDays));

    resultBox.dataset.tier = tier;
    resultBox.dataset.cap = String(capDays);

    const badge = document.createElement('span');
    badge.className = `cal-season-badge cal-season-badge--${badgeTone}`;
    badge.textContent = badgeText;

    const h2 = document.createElement('h2');
    h2.textContent = headline;

    const grid = document.createElement('div');
    grid.className = 'cal-grid';

    const c1 = document.createElement('article');
    c1.className = tier === 'sitter' ? 'cal-card diag-avoid' : 'cal-card';
    const h1 = document.createElement('h3');
    h1.textContent = labels.prepTitle || '';
    const p1 = document.createElement('p');
    p1.textContent = prepBody;
    c1.append(h1, p1);

    const c2 = document.createElement('article');
    c2.className = 'cal-card';
    const h2c = document.createElement('h3');
    h2c.textContent = labels.returnTitle || '';
    const p2 = document.createElement('p');
    p2.textContent = labels.returnBody || '';
    c2.append(h2c, p2);

    grid.append(c1, c2);

    const prefix = location.pathname.includes('/en-') || location.pathname.endsWith('en-vacation.html')
      ? 'en-'
      : location.pathname.includes('/it-') || location.pathname.endsWith('it-vacation.html')
        ? 'it-'
        : '';

    const linksLabel = document.createElement('p');
    linksLabel.className = 'diag-links-label';
    linksLabel.textContent = labels.linksTitle || '';
    const linksWrap = document.createElement('div');
    linksWrap.className = 'diag-links';
    const links = [
      { href: `${prefix}garden.html#plan`, label: labels.linkSitter || '' },
      { href: `${prefix}travel-water.html#travel-check`, label: labels.linkGuide || '' },
      { href: `${prefix}watering-calc.html`, label: labels.linkWater || '' },
    ];
    for (const lnk of links) {
      const a = document.createElement('a');
      a.className = 'diag-link';
      a.href = lnk.href;
      a.textContent = `${lnk.label} →`;
      linksWrap.append(a);
    }

    resultBox.replaceChildren(badge, h2, grid, linksLabel, linksWrap);

    if (statusOut) {
      statusOut.textContent = (labels.statusFmt || '')
        .replace('{group}', grp.short)
        .replace('{trip}', String(trip.days))
        .replace('{cap}', String(capDays))
        .replace('{status}', badgeText);
    }

    if (resetBtn) {
      const changed = Object.keys(defaults).some((k) => st[k] !== defaults[k]);
      resetBtn.hidden = !changed;
    }

    lastCardSpec = {
      filename: `vacation-care-${grp.id}-${trip.days}d.png`,
      eyebrow: labels.pngEyebrow || 'PLANT CARE GUIDE · VACATION PLAN',
      title: `${grp.short} · ${trip.days}d`,
      subtitle: badgeText,
      items: [
        { tag: labels.prepTitle || 'Before departure', label: headline, detail: prepBody },
        { tag: labels.returnTitle || 'Return check', label: `~${capDays}d`, detail: labels.returnBody || '' },
      ],
      footerNote: labels.pngFooter || 'plant-care-guide.xyz',
    };

    if (copyStatus) copyStatus.textContent = '';
    if (updateUrl) syncUrl(st);
  }

  for (const el of [tEl, gEl, pEl, cEl]) {
    el.addEventListener('change', () => render(true));
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    render(true);
  });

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
        // fallback
      }
      if (copyStatus) copyStatus.textContent = link;
    });
  }

  if (pngBtn) {
    pngBtn.addEventListener('click', () => {
      if (lastCardSpec && window.plantShareCard && window.plantShareCard.download(lastCardSpec)) {
        if (copyStatus) copyStatus.textContent = labels.pngSaved || 'PNG saved';
      }
    });
  }

  try {
    const params = new URL(location.href).searchParams;
    const restored = { ...defaults };
    if (tMap.has(params.get('trip'))) restored.trip = params.get('trip');
    if (gMap.has(params.get('group'))) restored.group = params.get('group');
    if (pMap.has(params.get('pot'))) restored.pot = params.get('pot');
    if (cMap.has(params.get('climate'))) restored.climate = params.get('climate');
    applyState(restored);
  } catch {
    applyState(defaults);
  }

  render(false);
})();
