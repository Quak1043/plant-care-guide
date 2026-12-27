(() => {
  const dataEl = document.getElementById('pests-data');
  const form = document.getElementById('ps-form');
  const grid = document.getElementById('ps-grid');
  const resultBox = document.getElementById('ps-result');
  const statusOut = document.getElementById('ps-status');
  const copyBtn = document.getElementById('ps-copy');
  const pngBtn = document.getElementById('ps-png');
  const copyStatus = document.getElementById('ps-copy-status');
  const resetBtn = document.getElementById('ps-reset');
  if (!dataEl || !form || !grid || !resultBox) return;

  let payload;
  try {
    payload = JSON.parse(dataEl.textContent || '{}');
  } catch {
    return;
  }
  const pests = payload.pests || [];
  const labels = payload.labels || {};
  if (!pests.length) return;

  const pestMap = new Map(pests.map((p) => [p.id, p]));
  const clueEl = document.getElementById('ps-clue');
  const locEl = document.getElementById('ps-loc');
  const queryEl = document.getElementById('ps-query');
  if (!clueEl || !locEl || !queryEl) return;

  const validClues = new Set(['all', 'flies', 'webbing', 'cotton', 'bumps', 'silvery', 'clusters', 'moths']);
  const validLocs = new Set(['all', 'soil', 'underside', 'joints', 'tips']);
  const defaults = { clue: 'all', loc: 'all', q: '', pest: pests[0].id };
  let activePestId = defaults.pest;
  let lastCardSpec = null;

  const norm = (s) =>
    String(s || '')
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();

  function readState() {
    return {
      clue: validClues.has(clueEl.value) ? clueEl.value : 'all',
      loc: validLocs.has(locEl.value) ? locEl.value : 'all',
      q: String(queryEl.value || '').trim(),
      pest: pestMap.has(activePestId) ? activePestId : defaults.pest,
    };
  }

  function syncUrl(st) {
    if (typeof history === 'undefined' || !history.replaceState) return;
    try {
      const next = new URL(location.href);
      if (st.clue !== 'all') next.searchParams.set('clue', st.clue);
      else next.searchParams.delete('clue');
      if (st.loc !== 'all') next.searchParams.set('loc', st.loc);
      else next.searchParams.delete('loc');
      if (st.q) next.searchParams.set('q', st.q);
      else next.searchParams.delete('q');
      if (st.pest !== defaults.pest) next.searchParams.set('pest', st.pest);
      else next.searchParams.delete('pest');
      history.replaceState(null, '', next);
    } catch {
      // ignore non-standard history environments
    }
  }

  function renderSpotlight(pest) {
    if (!pest) {
      resultBox.dataset.pest = 'none';
      resultBox.dataset.risk = 'none';
      const h2 = document.createElement('h2');
      h2.textContent = labels.emptyTitle || 'No matching pest';
      const p = document.createElement('p');
      p.textContent = labels.emptyBody || '';
      resultBox.replaceChildren(h2, p);
      lastCardSpec = null;
      return;
    }

    resultBox.dataset.pest = pest.id;
    resultBox.dataset.risk = pest.risk;

    const badge = document.createElement('span');
    badge.className = `ps-risk ps-risk--${pest.risk}`;
    badge.textContent = pest.riskLabel;

    const h2 = document.createElement('h2');
    h2.textContent = `${pest.name} (${pest.latin})`;

    const lead = document.createElement('p');
    lead.textContent = pest.clueSummary;

    const cards = document.createElement('div');
    cards.className = 'cal-grid';

    const c1 = document.createElement('article');
    c1.className = 'cal-card';
    const h1 = document.createElement('h3');
    h1.textContent = labels.confirmTitle || '';
    const p1 = document.createElement('p');
    p1.textContent = pest.confirm;
    c1.append(h1, p1);

    const c2 = document.createElement('article');
    c2.className = 'cal-card';
    const h2c = document.createElement('h3');
    h2c.textContent = labels.petSafeTitle || '';
    const p2 = document.createElement('p');
    p2.textContent = pest.petSafe;
    c2.append(h2c, p2);

    const c3 = document.createElement('article');
    c3.className = 'cal-card diag-avoid';
    const h3c = document.createElement('h3');
    h3c.textContent = labels.mistakeTitle || '';
    const p3 = document.createElement('p');
    p3.textContent = pest.mistake;
    c3.append(h3c, p3);

    cards.append(c1, c2, c3);

    const tHeading = document.createElement('h3');
    tHeading.textContent = labels.timelineTitle || '';

    const timeline = document.createElement('div');
    timeline.className = 'pr-timeline';
    (pest.timeline || []).forEach((stepText, idx) => {
      const box = document.createElement('article');
      box.className = 'pr-step';
      const num = document.createElement('span');
      num.className = 'pr-step-num';
      num.textContent = `${labels.stepLabel || 'Step'} ${idx + 1}`;
      const p = document.createElement('p');
      p.textContent = stepText;
      box.append(num, p);
      timeline.append(box);
    });

    const prefix = location.pathname.includes('/en-') || location.pathname.endsWith('en-pests.html')
      ? 'en-'
      : location.pathname.includes('/it-') || location.pathname.endsWith('it-pests.html')
        ? 'it-'
        : '';

    const linksLabel = document.createElement('p');
    linksLabel.className = 'diag-links-label';
    linksLabel.textContent = labels.linksTitle || '';
    const linksWrap = document.createElement('div');
    linksWrap.className = 'diag-links';
    const links = [
      { href: `${prefix}diagnose.html?symptom=pests`, label: labels.linkDiag || '' },
      { href: `${prefix}humidity.html`, label: labels.linkHumidity || '' },
      { href: `${prefix}pest-article.html`, label: labels.linkGuide || '' },
    ];
    for (const lnk of links) {
      const a = document.createElement('a');
      a.className = 'diag-link';
      a.href = lnk.href;
      a.textContent = `${lnk.label} →`;
      linksWrap.append(a);
    }

    resultBox.replaceChildren(badge, h2, lead, cards, tHeading, timeline, linksLabel, linksWrap);

    lastCardSpec = {
      filename: `pest-plan-${pest.id}.png`,
      eyebrow: labels.pngEyebrow || 'PLANT CARE GUIDE · PEST PLAN',
      title: pest.name,
      subtitle: `${pest.latin} · ${pest.riskLabel}`,
      items: [
        { tag: labels.confirmTitle || 'Confirm', label: pest.clueSummary, detail: pest.confirm },
        { tag: labels.petSafeTitle || 'Pet-safe fix', label: pest.timeline[0] || '', detail: pest.petSafe },
        { tag: labels.mistakeTitle || 'Avoid', label: pest.timeline[2] || '', detail: pest.mistake },
      ],
      footerNote: labels.pngFooter || 'plant-care-guide.xyz',
    };
  }

  function render(updateUrl = true) {
    const st = readState();
    const qNorm = norm(st.q);
    const words = qNorm ? qNorm.split(/\s+/).filter(Boolean) : [];
    const matched = [];

    for (const p of pests) {
      const clueOk = st.clue === 'all' || p.clue === st.clue;
      const locOk = st.loc === 'all' || p.loc === st.loc;
      const hay = norm(`${p.name} ${p.latin} ${p.clueSummary} ${p.confirm} ${p.keywords || ''}`);
      const qOk = !words.length || words.every((w) => hay.includes(w));
      const visible = clueOk && locOk && qOk;
      if (visible) matched.push(p);
      const card = grid.querySelector(`[data-pest-card="${p.id}"]`);
      if (card) card.hidden = !visible;
    }

    let selected = matched.find((p) => p.id === st.pest) || matched[0] || null;
    if (selected) activePestId = selected.id;

    for (const p of pests) {
      const card = grid.querySelector(`[data-pest-card="${p.id}"]`);
      if (!card) continue;
      const isAct = Boolean(selected && selected.id === p.id);
      card.className = isAct ? 'ps-card ps-card--active' : 'ps-card';
      const btn = card.querySelector(`[data-select-pest="${p.id}"]`);
      if (btn) {
        btn.setAttribute('aria-pressed', String(isAct));
        btn.textContent = isAct ? labels.selectedBtn || 'Viewing' : labels.selectBtn || 'View plan';
      }
    }

    renderSpotlight(selected);

    if (statusOut) {
      statusOut.textContent = (labels.statusFmt || '')
        .replace('{shown}', String(matched.length))
        .replace('{total}', String(pests.length))
        .replace('{name}', selected ? selected.name : '—');
    }

    if (resetBtn) {
      const changed = st.clue !== 'all' || st.loc !== 'all' || Boolean(st.q) || activePestId !== defaults.pest;
      resetBtn.hidden = !changed;
    }

    if (copyStatus) copyStatus.textContent = '';
    if (updateUrl) syncUrl({ ...st, pest: selected ? selected.id : defaults.pest });
  }

  clueEl.addEventListener('change', () => render(true));
  locEl.addEventListener('change', () => render(true));
  queryEl.addEventListener('input', () => render(true));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    render(true);
  });

  grid.addEventListener('click', (e) => {
    const btn = e.target && e.target.closest ? e.target.closest('[data-select-pest]') : null;
    if (!btn) return;
    const pid = btn.getAttribute('data-select-pest');
    if (pestMap.has(pid)) {
      activePestId = pid;
      render(true);
    }
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      clueEl.value = defaults.clue;
      locEl.value = defaults.loc;
      queryEl.value = defaults.q;
      activePestId = defaults.pest;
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
    if (validClues.has(params.get('clue'))) clueEl.value = params.get('clue');
    if (validLocs.has(params.get('loc'))) locEl.value = params.get('loc');
    if (params.get('q')) queryEl.value = params.get('q');
    if (pestMap.has(params.get('pest'))) activePestId = params.get('pest');
  } catch {
    // ignore
  }

  render(false);
})();
