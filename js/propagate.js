(() => {
  const dataEl = document.getElementById('propagate-data');
  const form = document.getElementById('pr-form');
  const resultBox = document.getElementById('pr-result');
  const statusOut = document.getElementById('pr-status');
  const copyBtn = document.getElementById('pr-copy');
  const pngBtn = document.getElementById('pr-png');
  const copyStatus = document.getElementById('pr-copy-status');
  const resetBtn = document.getElementById('pr-reset');
  if (!dataEl || !form || !resultBox) return;

  let payload;
  try {
    payload = JSON.parse(dataEl.textContent || '{}');
  } catch {
    return;
  }
  const plants = payload.plants || [];
  const tips = payload.tips || {};
  const labels = payload.labels || {};
  const methodNames = labels.methods || {};
  if (!plants.length) return;

  const byId = new Map(plants.map((p) => [p.id, p]));
  const validMethods = new Set(['auto', 'water', 'soil', 'division', 'leaf']);
  const validSeasons = new Set(['spring', 'winter']);
  const validWarmth = new Set(['warm', 'cool']);

  const plantEl = document.getElementById('pr-plant');
  const methodEl = document.getElementById('pr-method');
  const seasonEl = document.getElementById('pr-season');
  const warmthEl = document.getElementById('pr-warmth');
  if (!plantEl || !methodEl || !seasonEl || !warmthEl) return;

  const defaults = { plant: 'plant-monstera', method: 'auto', season: 'spring', warmth: 'warm' };
  if (!byId.has(defaults.plant)) defaults.plant = plants[0].id;
  let lastCardSpec = null;

  function readState() {
    return {
      plant: byId.has(plantEl.value) ? plantEl.value : defaults.plant,
      method: validMethods.has(methodEl.value) ? methodEl.value : defaults.method,
      season: validSeasons.has(seasonEl.value) ? seasonEl.value : defaults.season,
      warmth: validWarmth.has(warmthEl.value) ? warmthEl.value : defaults.warmth,
    };
  }

  function applyState(st) {
    plantEl.value = st.plant;
    methodEl.value = st.method;
    seasonEl.value = st.season;
    warmthEl.value = st.warmth;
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

  function scaleRange([min, max], factor) {
    if (!max) return [0, 0];
    const lo = Math.max(1, Math.round(min * factor));
    const hi = Math.max(lo + 2, Math.round(max * factor));
    return [lo, hi];
  }

  function render(updateUrl = true) {
    const st = readState();
    const plant = byId.get(st.plant);
    const chosenMethod = st.method === 'auto' ? plant.best : st.method;
    const mismatch = !plant.ok.includes(chosenMethod);
    const activeMethod = mismatch ? plant.best : chosenMethod;

    let factor = 1;
    if (st.season === 'winter') factor *= 1.45;
    if (st.warmth === 'cool') factor *= 1.3;
    if (activeMethod === 'soil' && plant.best === 'water') factor *= 1.15;
    if (activeMethod === 'leaf' && plant.best !== 'leaf') factor *= 1.35;

    const [rMin, rMax] = scaleRange(plant.root, factor);
    const [pMin, pMax] = scaleRange(plant.pot, factor);
    const [cMin, cMax] = plant.callous;

    let badgeTone = 'spring';
    let badgeText = labels.rateHigh || 'High success';
    if (mismatch) {
      badgeTone = 'autumn';
      badgeText = labels.rateMismatch || 'Switch method';
    } else if (plant.rate === 'med') {
      badgeTone = 'summer';
      badgeText = labels.rateMed || 'Moderate';
    } else if (plant.rate === 'low') {
      badgeTone = 'winter';
      badgeText = labels.rateLow || 'Slow';
    }

    const activeLabel = methodNames[activeMethod] || activeMethod;
    const isAirplant = plant.id === 'plant-tillandsia';
    const isDivision = activeMethod === 'division' && !isAirplant;

    const headline = (isAirplant ? labels.headlineAirplant : isDivision ? labels.headlineDivision : labels.headlineFmt || '')
      .replace('{plant}', plant.name)
      .replace('{method}', activeLabel)
      .replace('{rMin}', String(rMin))
      .replace('{rMax}', String(rMax))
      .replace('{pMin}', String(pMin))
      .replace('{pMax}', String(pMax));

    resultBox.dataset.plant = plant.id;
    resultBox.dataset.method = activeMethod;
    resultBox.dataset.mismatch = mismatch ? '1' : '0';
    resultBox.dataset.rootMin = String(rMin);

    const nodes = [];

    const badge = document.createElement('span');
    badge.className = `cal-season-badge cal-season-badge--${badgeTone}`;
    badge.textContent = badgeText;
    nodes.push(badge);

    const h2 = document.createElement('h2');
    h2.textContent = headline;
    nodes.push(h2);

    if (mismatch) {
      const warn = document.createElement('div');
      warn.className = 'cal-card diag-avoid';
      const wp = document.createElement('p');
      wp.textContent = (labels.mismatchMsg || '')
        .replace('{chosen}', methodNames[chosenMethod] || chosenMethod)
        .replace('{plant}', plant.name)
        .replace('{best}', methodNames[plant.best] || plant.best);
      const swBtn = document.createElement('button');
      swBtn.type = 'button';
      swBtn.id = 'pr-switch-best';
      swBtn.className = 'pet-swap-btn';
      swBtn.textContent = (labels.switchBtn || '').replace('{best}', methodNames[plant.best] || plant.best);
      swBtn.addEventListener('click', () => {
        methodEl.value = plant.best;
        render(true);
      });
      warn.append(wp, swBtn);
      nodes.push(warn);
    }

    // 3-Stage Visual Timeline
    const timeline = document.createElement('div');
    timeline.className = 'pr-timeline';

    const makeStage = (tagTxt, titleTxt, bodyTxt) => {
      const card = document.createElement('article');
      card.className = 'pr-step';
      const num = document.createElement('span');
      num.className = 'pr-step-num';
      num.textContent = tagTxt;
      const sh = document.createElement('h3');
      sh.textContent = titleTxt;
      const sp = document.createElement('p');
      sp.textContent = bodyTxt;
      card.append(num, sh, sp);
      return card;
    };

    const s1Title = cMax
      ? (labels.stage1TitleWait || '').replace('{cMin}', String(cMin)).replace('{cMax}', String(cMax))
      : labels.stage1TitleNow || '';
    const s1Body = cMax ? labels.stage1BodyWait || '' : labels.stage1BodyNow || '';

    const s2Title = isDivision || isAirplant
      ? labels.stage2TitleDiv || ''
      : (labels.stage2Title || '').replace('{rMin}', String(rMin)).replace('{rMax}', String(rMax));
    const s2Body =
      activeMethod === 'water'
        ? labels.stage2Water || ''
        : activeMethod === 'division'
          ? labels.stage2Div || ''
          : labels.stage2Soil || '';

    const s3Title = (labels.stage3Title || '').replace('{pMin}', String(pMin)).replace('{pMax}', String(pMax));
    const s3Body = activeMethod === 'water' ? labels.stage3Water || '' : labels.stage3Soil || '';

    timeline.append(
      makeStage(labels.stage1Tag || '1', s1Title, s1Body),
      makeStage(labels.stage2Tag || '2', s2Title, s2Body),
      makeStage(labels.stage3Tag || '3', s3Title, s3Body)
    );
    nodes.push(timeline);

    // Species-specific pitfall / pro tip card
    const tipCard = document.createElement('article');
    tipCard.className = 'cal-card';
    const th = document.createElement('h3');
    th.textContent = (labels.tipTitle || '').replace('{plant}', plant.name);
    const tp = document.createElement('p');
    const tipBody = tips[plant.tip] || '';
    tp.textContent = tipBody;
    tipCard.append(th, tp);
    nodes.push(tipCard);

    // Companion links
    const linksLabel = document.createElement('p');
    linksLabel.className = 'diag-links-label';
    linksLabel.textContent = labels.linksTitle || '';
    const linksWrap = document.createElement('div');
    linksWrap.className = 'diag-links';
    const prefix = plant.url.startsWith('en-') ? 'en-' : plant.url.startsWith('it-') ? 'it-' : '';
    const linkList = [
      { href: plant.url, label: (labels.linkProfile || '{plant}').replace('{plant}', plant.name) },
      { href: `${prefix}soil-mix.html?preset=cutting`, label: labels.linkSoil || 'Cuttings mix' },
      { href: `${prefix}grow-light.html?plant=cutting`, label: labels.linkLight || 'Grow-light height' },
    ];
    for (const lnk of linkList) {
      const a = document.createElement('a');
      a.className = 'diag-link';
      a.href = lnk.href;
      a.textContent = `${lnk.label} →`;
      linksWrap.append(a);
    }
    nodes.push(linksLabel, linksWrap);

    resultBox.replaceChildren(...nodes);

    if (statusOut) {
      statusOut.textContent = (labels.statusFmt || '')
        .replace('{plant}', plant.name)
        .replace('{method}', activeLabel)
        .replace('{rMin}', String(rMin))
        .replace('{rMax}', String(rMax));
    }

    if (resetBtn) {
      const changed = Object.keys(defaults).some((k) => st[k] !== defaults[k]);
      resetBtn.hidden = !changed;
    }

    lastCardSpec = {
      filename: `propagate-${plant.id.replace('plant-', '')}-${activeMethod}.png`,
      eyebrow: labels.pngEyebrow || 'PLANT CARE GUIDE · PROPAGATION',
      title: plant.name,
      subtitle: `${plant.latin} · ${activeLabel}`,
      items: [
        { tag: labels.stage1Tag || 'Stage 1', label: s1Title, detail: s1Body },
        { tag: labels.stage2Tag || 'Stage 2', label: s2Title, detail: s2Body },
        { tag: labels.stage3Tag || 'Stage 3', label: s3Title, detail: tipBody },
      ],
      footerNote: labels.pngFooter || 'plant-care-guide.xyz',
    };

    if (copyStatus) copyStatus.textContent = '';
    if (updateUrl) syncUrl(st);
  }

  for (const el of [plantEl, methodEl, seasonEl, warmthEl]) {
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
    const p = params.get('plant');
    if (p && byId.has(p)) restored.plant = p;
    const m = params.get('method');
    if (m && validMethods.has(m)) restored.method = m;
    const s = params.get('season');
    if (s && validSeasons.has(s)) restored.season = s;
    const w = params.get('warmth');
    if (w && validWarmth.has(w)) restored.warmth = w;
    applyState(restored);
  } catch {
    applyState(defaults);
  }

  render(false);
})();
