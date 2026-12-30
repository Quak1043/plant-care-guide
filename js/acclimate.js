(() => {
  const dataEl = document.getElementById('acclimate-data');
  const form = document.getElementById('ac-form');
  const resultBox = document.getElementById('ac-result');
  const statusOut = document.getElementById('ac-status');
  const copyBtn = document.getElementById('ac-copy');
  const pngBtn = document.getElementById('ac-png');
  const copyStatus = document.getElementById('ac-copy-status');
  const resetBtn = document.getElementById('ac-reset');
  if (!dataEl || !form || !resultBox) return;

  let payload;
  try {
    payload = JSON.parse(dataEl.textContent || '{}');
  } catch {
    return;
  }
  const groups = payload.groups || [];
  const sources = payload.sources || [];
  const states = payload.states || [];
  const labels = payload.labels || {};
  if (!groups.length) return;

  const gMap = new Map(groups.map((x) => [x.id, x]));
  const sMap = new Map(sources.map((x) => [x.id, x]));
  const stMap = new Map(states.map((x) => [x.id, x]));

  const gEl = document.getElementById('ac-group');
  const sEl = document.getElementById('ac-source');
  const stEl = document.getElementById('ac-state');
  const pEl = document.getElementById('ac-pets');
  if (!gEl || !sEl || !stEl || !pEl) return;

  const validPets = new Set(['none', 'pets']);
  const defaults = { group: 'foliage', source: 'bigbox', state: 'healthy', pets: 'none' };
  let lastCardSpec = null;

  function readState() {
    return {
      group: gMap.has(gEl.value) ? gEl.value : defaults.group,
      source: sMap.has(sEl.value) ? sEl.value : defaults.source,
      state: stMap.has(stEl.value) ? stEl.value : defaults.state,
      pets: validPets.has(pEl.value) ? pEl.value : defaults.pets,
    };
  }

  function applyState(st) {
    gEl.value = st.group;
    sEl.value = st.source;
    stEl.value = st.state;
    pEl.value = st.pets;
  }

  function syncUrl(st) {
    if (typeof history === 'undefined' || !history.replaceState) return;
    try {
      const next = new URL(location.href);
      if (next.hash.startsWith('#prefill?')) next.hash = '';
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
    const src = sMap.get(st.source);
    const cond = stMap.get(st.state);

    let verdict = 'wait';
    let badgeTone = 'spring';
    let badgeText = labels.verdictWait || 'Hold repotting';
    let headTpl = labels.headWait || '';
    const waitDays = src.id === 'outdoor' ? Math.max(21, grp.waitDays) : grp.waitDays;

    if (cond.urgent) {
      verdict = 'emergency';
      badgeTone = 'autumn';
      badgeText = labels.verdictEmergency || 'Emergency rescue';
      headTpl = labels.headEmergency || '';
    } else if (cond.id === 'dry' || src.id === 'shipped' || src.id === 'outdoor') {
      verdict = 'gentle';
      badgeTone = 'summer';
      badgeText = labels.verdictGentle || 'Gentle recovery';
      headTpl = labels.headGentle || '';
    }

    const headline = headTpl
      .replace('{group}', grp.short)
      .replace('{days}', String(waitDays));

    let day1Body = labels.day1Standard || '';
    if (cond.id === 'soggy') day1Body = labels.day1Soggy || day1Body;
    else if (cond.id === 'dry') day1Body = labels.day1Dry || day1Body;
    else if (cond.id === 'plug') day1Body = `${labels.day1Standard || ''} ${labels.day1Plug || ''}`.trim();
    else if (src.id === 'shipped') day1Body = labels.day1Shipped || day1Body;
    else if (src.id === 'outdoor') day1Body = labels.day1Outdoor || day1Body;

    const steps = [
      { title: (labels.stepTitles && labels.stepTitles[0]) || 'Day 1', body: day1Body },
      { title: (labels.stepTitles && labels.stepTitles[1]) || 'Days 2–7', body: grp.lightNote },
      { title: (labels.stepTitles && labels.stepTitles[2]) || 'Days 8–14', body: grp.waterNote },
      {
        title: (labels.stepTitles && labels.stepTitles[3]) || 'Days 15–30',
        body: (labels.day15Standard || '').replace('{days}', String(waitDays)),
      },
    ];

    resultBox.dataset.verdict = verdict;
    resultBox.dataset.days = String(waitDays);

    const badge = document.createElement('span');
    badge.className = `cal-season-badge cal-season-badge--${badgeTone}`;
    badge.textContent = badgeText;

    const h2 = document.createElement('h2');
    h2.textContent = headline;

    const timeline = document.createElement('div');
    timeline.className = 'pr-timeline';
    steps.forEach((step, idx) => {
      const box = document.createElement('article');
      box.className = 'pr-step';
      const num = document.createElement('span');
      num.className = 'pr-step-num';
      num.textContent = `${labels.phaseLabel || 'Phase'} ${idx + 1}`;
      const sh3 = document.createElement('h3');
      sh3.textContent = step.title;
      const sp = document.createElement('p');
      sp.textContent = step.body;
      box.append(num, sh3, sp);
      timeline.append(box);
    });

    const cards = document.createElement('div');
    cards.className = 'cal-grid';

    const mCard = document.createElement('article');
    mCard.className = 'cal-card diag-avoid';
    const mh3 = document.createElement('h3');
    mh3.textContent = labels.mistakeTitle || '';
    const mp = document.createElement('p');
    mp.textContent = labels.mistakeBody || '';
    mCard.append(mh3, mp);
    cards.append(mCard);

    if (st.pets === 'pets') {
      const pCard = document.createElement('article');
      pCard.className = 'cal-card';
      const ph3 = document.createElement('h3');
      ph3.textContent = labels.petWarnTitle || '';
      const pp = document.createElement('p');
      pp.textContent = labels.petWarnBody || '';
      pCard.append(ph3, pp);
      cards.append(pCard);
    }

    const prefix = location.pathname.includes('/en-') || location.pathname.endsWith('en-acclimate.html')
      ? 'en-'
      : location.pathname.includes('/it-') || location.pathname.endsWith('it-acclimate.html')
        ? 'it-'
        : '';

    const linksLabel = document.createElement('p');
    linksLabel.className = 'diag-links-label';
    linksLabel.textContent = labels.linksTitle || '';
    const linksWrap = document.createElement('div');
    linksWrap.className = 'diag-links';
    const links = [
      { href: `${prefix}pet-safety.html`, label: labels.linkPet || '' },
      { href: `${prefix}pests.html`, label: labels.linkPests || '' },
      { href: `${prefix}repot-check.html`, label: labels.linkRepot || '' },
    ];
    for (const lnk of links) {
      const a = document.createElement('a');
      a.className = 'diag-link';
      a.href = lnk.href;
      a.textContent = `${lnk.label} →`;
      linksWrap.append(a);
    }

    resultBox.replaceChildren(badge, h2, timeline, cards, linksLabel, linksWrap);

    if (statusOut) {
      statusOut.textContent = (labels.statusFmt || '')
        .replace('{group}', grp.short)
        .replace('{days}', String(waitDays))
        .replace('{verdict}', badgeText);
    }

    if (resetBtn) {
      const changed = Object.keys(defaults).some((k) => st[k] !== defaults[k]);
      resetBtn.hidden = !changed;
    }

    lastCardSpec = {
      filename: `acclimate-30d-${grp.id}-${verdict}.png`,
      eyebrow: labels.pngEyebrow || 'PLANT CARE GUIDE · 30-DAY PLAN',
      title: `${grp.short} · ${waitDays}d`,
      subtitle: badgeText,
      items: steps.slice(0, 3).map((s) => ({
        tag: s.title,
        label: grp.short,
        detail: s.body,
      })),
      footerNote: labels.pngFooter || 'plant-care-guide.xyz',
    };

    if (copyStatus) copyStatus.textContent = '';
    if (updateUrl) syncUrl(st);
  }

  for (const el of [gEl, sEl, stEl, pEl]) {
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
    const params = location.hash?.startsWith('#prefill?')
      ? new URLSearchParams(location.hash.slice('#prefill?'.length))
      : new URL(location.href).searchParams;
    const restored = { ...defaults };
    if (gMap.has(params.get('group'))) restored.group = params.get('group');
    if (sMap.has(params.get('source'))) restored.source = params.get('source');
    if (stMap.has(params.get('state'))) restored.state = params.get('state');
    if (validPets.has(params.get('pets'))) restored.pets = params.get('pets');
    applyState(restored);
  } catch {
    applyState(defaults);
  }

  render(false);
})();
