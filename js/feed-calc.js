(() => {
  const dataEl = document.getElementById('feed-calc-data');
  const form = document.getElementById('fc-form');
  const resultBox = document.getElementById('fc-result');
  const statusOut = document.getElementById('fc-status');
  const copyBtn = document.getElementById('fc-copy');
  const pngBtn = document.getElementById('fc-png');
  const copyStatus = document.getElementById('fc-copy-status');
  const resetBtn = document.getElementById('fc-reset');
  if (!dataEl || !form || !resultBox) return;

  let payload;
  try {
    payload = JSON.parse(dataEl.textContent || '{}');
  } catch {
    return;
  }
  const groups = payload.groups || [];
  const seasons = payload.seasons || [];
  const states = payload.states || [];
  const labels = payload.labels || {};
  if (!groups.length) return;

  const gMap = new Map(groups.map((x) => [x.id, x]));
  const sMap = new Map(seasons.map((x) => [x.id, x]));
  const stMap = new Map(states.map((x) => [x.id, x]));

  const gEl = document.getElementById('fc-group');
  const sEl = document.getElementById('fc-season');
  const stEl = document.getElementById('fc-state');
  if (!gEl || !sEl || !stEl) return;

  const defaults = { group: 'foliage', season: 'spring', state: 'ready' };
  let lastCardSpec = null;

  function readState() {
    return {
      group: gMap.has(gEl.value) ? gEl.value : defaults.group,
      season: sMap.has(sEl.value) ? sEl.value : defaults.season,
      state: stMap.has(stEl.value) ? stEl.value : defaults.state,
    };
  }

  function applyState(st) {
    gEl.value = st.group;
    sEl.value = st.season;
    stEl.value = st.state;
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
    const grp = gMap.get(st.group);

    let action = 'feed';
    let badgeTone = 'spring';
    let badgeText = labels.statusFeed || 'Safe to feed';
    let headline = '';
    let cadence = st.season === 'autumn' ? grp.cadenceAutumn : grp.cadenceSpring;
    let body2 = '';

    if (grp.id === 'carnivorous') {
      action = 'never';
      badgeTone = 'autumn';
      badgeText = labels.statusNever || 'Never fertilise';
      headline = (labels.headlineNever || '').replace('{group}', grp.short);
      body2 = (labels.cadenceBody || '').replace('{cadence}', grp.cadenceSpring).replace('{flush}', grp.flush);
    } else if (st.state === 'repotted') {
      action = 'hold';
      badgeTone = 'winter';
      badgeText = labels.statusHold || 'Pause feeding';
      headline = labels.headlineRepotted || '';
      body2 = labels.holdBody || '';
    } else if (st.state === 'stressed') {
      action = 'hold';
      badgeTone = 'autumn';
      badgeText = labels.statusHold || 'Pause feeding';
      headline = labels.headlineStressed || '';
      body2 = labels.holdBody || '';
    } else if (st.season === 'winter' || (st.season === 'autumn' && grp.id === 'succulent')) {
      action = 'hold';
      badgeTone = 'winter';
      badgeText = labels.statusHold || 'Pause feeding';
      headline = labels.headlineWinter || '';
      body2 = labels.holdBody || '';
    } else {
      if (st.season === 'autumn' || grp.id === 'sensitive' || grp.id === 'orchid') {
        action = 'light';
        badgeTone = 'summer';
        badgeText = labels.statusLight || 'Feed lightly';
      }
      headline = (labels.headlineFeed || '')
        .replace('{group}', grp.short)
        .replace('{npk}', grp.npk)
        .replace('{strength}', grp.strength)
        .replace('{cadence}', cadence);
      body2 = (labels.cadenceBody || '').replace('{cadence}', cadence).replace('{flush}', grp.flush);
    }

    resultBox.dataset.action = action;
    resultBox.dataset.group = grp.id;

    const badge = document.createElement('span');
    badge.className = `cal-season-badge cal-season-badge--${badgeTone}`;
    badge.textContent = badgeText;

    const h2 = document.createElement('h2');
    h2.textContent = headline;

    const grid = document.createElement('div');
    grid.className = 'cal-grid';

    const c1 = document.createElement('article');
    c1.className = action === 'never' ? 'cal-card diag-avoid' : 'cal-card';
    const h1 = document.createElement('h3');
    h1.textContent = labels.npkTitle || '';
    const p1 = document.createElement('p');
    const npkBody = (labels.npkBody || '').replace('{npk}', grp.npk).replace('{strength}', grp.strength);
    p1.textContent = npkBody;
    c1.append(h1, p1);

    const c2 = document.createElement('article');
    c2.className = 'cal-card';
    const h2c = document.createElement('h3');
    h2c.textContent = labels.cadenceTitle || '';
    const p2 = document.createElement('p');
    p2.textContent = body2;
    c2.append(h2c, p2);

    grid.append(c1, c2);

    const prefix = location.pathname.includes('/en-') || location.pathname.endsWith('en-feed-calc.html')
      ? 'en-'
      : location.pathname.includes('/it-') || location.pathname.endsWith('it-feed-calc.html')
        ? 'it-'
        : '';

    const linksLabel = document.createElement('p');
    linksLabel.className = 'diag-links-label';
    linksLabel.textContent = labels.linksTitle || '';
    const linksWrap = document.createElement('div');
    linksWrap.className = 'diag-links';
    const links = [
      { href: `${prefix}fertilizer-guide.html#dose`, label: labels.linkDose || '' },
      { href: `${prefix}soil-crust.html#soil-crust-check`, label: labels.linkCrust || '' },
      { href: `${prefix}calendar.html`, label: labels.linkCal || '' },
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
        .replace('{status}', badgeText)
        .replace('{npk}', grp.npk);
    }

    if (resetBtn) {
      const changed = Object.keys(defaults).some((k) => st[k] !== defaults[k]);
      resetBtn.hidden = !changed;
    }

    lastCardSpec = {
      filename: `feed-plan-${grp.id}-${action}.png`,
      eyebrow: labels.pngEyebrow || 'PLANT CARE GUIDE · FEEDING PLAN',
      title: `${grp.short} · ${grp.npk}`,
      subtitle: badgeText,
      items: [
        { tag: labels.npkTitle || 'NPK & Dilution', label: `${grp.npk} · ${grp.strength}`, detail: npkBody },
        { tag: labels.cadenceTitle || 'Schedule', label: headline, detail: body2 },
      ],
      footerNote: labels.pngFooter || 'plant-care-guide.xyz',
    };

    if (copyStatus) copyStatus.textContent = '';
    if (updateUrl) syncUrl(st);
  }

  for (const el of [gEl, sEl, stEl]) {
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
    if (gMap.has(params.get('group'))) restored.group = params.get('group');
    if (sMap.has(params.get('season'))) restored.season = params.get('season');
    if (stMap.has(params.get('state'))) restored.state = params.get('state');
    applyState(restored);
  } catch {
    applyState(defaults);
  }

  render(false);
})();
