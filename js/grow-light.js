(() => {
  const dataEl = document.getElementById('grow-light-data');
  const form = document.getElementById('gl-form');
  const resultBox = document.getElementById('gl-result');
  const statusOut = document.getElementById('gl-status');
  const copyBtn = document.getElementById('gl-copy');
  const pngBtn = document.getElementById('gl-png');
  const copyStatus = document.getElementById('gl-copy-status');
  const resetBtn = document.getElementById('gl-reset');
  if (!dataEl || !form || !resultBox) return;
  let lastCardSpec = null;

  let payload;
  try {
    payload = JSON.parse(dataEl.textContent || '{}');
  } catch {
    return;
  }
  const groups = payload.groups || [];
  const lamps = payload.lamps || [];
  const ambients = payload.ambient || [];
  const labels = payload.labels || {};
  if (!groups.length || !lamps.length) return;

  const groupMap = new Map(groups.map((g) => [g.id, g]));
  const lampMap = new Map(lamps.map((l) => [l.id, l]));
  const ambMap = new Map(ambients.map((a) => [a.id, a]));

  const plantEl = document.getElementById('gl-plant');
  const lampEl = document.getElementById('gl-lamp');
  const distEl = document.getElementById('gl-dist');
  const ambEl = document.getElementById('gl-ambient');
  const wattsEl = document.getElementById('gl-watts');
  if (!plantEl || !lampEl || !distEl || !ambEl || !wattsEl) return;

  const defaults = { plant: 'indirect', lamp: 'bulb', dist: 30, ambient: 'dim', watts: 18 };

  function clampNum(raw, min, max, fallback) {
    const n = Number(raw);
    if (!Number.isFinite(n)) return fallback;
    return Math.max(min, Math.min(max, Math.round(n)));
  }

  function readState() {
    const lampId = lampMap.has(lampEl.value) ? lampEl.value : defaults.lamp;
    const lampDef = lampMap.get(lampId);
    return {
      plant: groupMap.has(plantEl.value) ? plantEl.value : defaults.plant,
      lamp: lampId,
      dist: clampNum(distEl.value, 10, 90, defaults.dist),
      ambient: ambMap.has(ambEl.value) ? ambEl.value : defaults.ambient,
      watts: clampNum(wattsEl.value, 5, 300, lampDef.defaultWatts),
    };
  }

  function applyState(st) {
    plantEl.value = st.plant;
    lampEl.value = st.lamp;
    distEl.value = String(st.dist);
    ambEl.value = st.ambient;
    wattsEl.value = String(st.watts);
  }

  function estimatePpfd(lamp, distCm, watts) {
    // Scale baseline 30cm PPFD modestly when user enters custom wattage vs fixture default
    const wattScale = Math.max(0.5, Math.min(2.2, watts / lamp.defaultWatts));
    const base30 = lamp.ppfd30 * wattScale;
    const raw = base30 * Math.pow(30 / distCm, 1.65);
    return Math.max(8, Math.round(raw));
  }

  function recommendedHeightRange(lamp, group, watts) {
    const wattScale = Math.max(0.5, Math.min(2.2, watts / lamp.defaultWatts));
    const base30 = lamp.ppfd30 * wattScale;
    const targetMid = (group.minPpfd + group.maxPpfd) / 2;
    const ideal = Math.round(30 * Math.pow(base30 / targetMid, 1 / 1.65));
    const recMin = Math.max(lamp.minSafeCm, Math.min(75, Math.round((ideal - 5) / 5) * 5));
    const recMax = Math.max(recMin + 10, Math.min(85, recMin + 15));
    return { ideal: Math.max(lamp.minSafeCm, Math.min(80, ideal)), recMin, recMax };
  }

  function syncUrl(st) {
    if (typeof history === 'undefined' || !history.replaceState) return;
    try {
      const next = new URL(location.href);
      if (next.hash.startsWith('#prefill?')) next.hash = '';
      for (const [k, def] of Object.entries(defaults)) {
        if (String(st[k]) !== String(def)) next.searchParams.set(k, String(st[k]));
        else next.searchParams.delete(k);
      }
      history.replaceState(null, '', next);
    } catch {
      // ignore non-standard history environments
    }
  }

  function render(updateUrl = true) {
    const st = readState();
    const group = groupMap.get(st.plant);
    const lamp = lampMap.get(st.lamp);
    const amb = ambMap.get(st.ambient);

    const ppfd = estimatePpfd(lamp, st.dist, st.watts);
    const { ideal, recMin, recMax } = recommendedHeightRange(lamp, group, st.watts);
    const neededDli = Math.max(0.5, group.targetDli - amb.dli);

    // DLI from lamp = PPFD * hours * 3600 / 1_000_000 = PPFD * hours * 0.0036
    const rawHours = neededDli / Math.max(0.05, ppfd * 0.0036);

    let status = 'optimal';
    let badgeText = labels.statusOptimal || 'Optimal';
    let badgeTone = 'spring';
    let minH = Math.max(6, Math.min(14, Math.floor(rawHours)));
    let maxH = Math.max(minH + 2, Math.min(16, minH + 2));
    let headline = '';
    let heightMsg = '';

    if (st.dist < lamp.minSafeCm || ppfd > group.maxSafePpfd) {
      status = 'too-close';
      badgeText = labels.statusClose || 'Too close';
      badgeTone = 'autumn';
      const safePpfd = estimatePpfd(lamp, Math.max(recMin, ideal), st.watts);
      const safeH = Math.max(6, Math.min(12, Math.round(neededDli / Math.max(0.05, safePpfd * 0.0036))));
      minH = Math.max(6, safeH - 1);
      maxH = Math.min(14, minH + 2);
      headline = (labels.raiseTo || '')
        .replace('{cm}', String(Math.max(recMin, ideal)))
        .replace('{min}', String(minH))
        .replace('{max}', String(maxH));
      heightMsg = (labels.heightClose || '')
        .replace('{dist}', String(st.dist))
        .replace('{plant}', group.short)
        .replace('{maxSafe}', String(group.maxSafePpfd))
        .replace('{recMin}', String(recMin))
        .replace('{recMax}', String(recMax));
    } else if (amb.dli >= group.targetDli * 0.85) {
      status = 'sufficient';
      badgeText = labels.statusSufficient || 'Window mostly enough';
      badgeTone = 'winter';
      minH = 4;
      maxH = 6;
      headline = (labels.runShort || '')
        .replace('{min}', String(minH))
        .replace('{max}', String(maxH));
      heightMsg = (labels.heightOptimal || '')
        .replace('{dist}', String(st.dist))
        .replace('{recMin}', String(recMin))
        .replace('{recMax}', String(recMax));
    } else if (ppfd < group.minPpfd * 0.72 || rawHours > 16) {
      status = 'too-far';
      badgeText = labels.statusFar || 'Too far';
      badgeTone = 'summer';
      minH = 12;
      maxH = 14;
      headline = (labels.lowerTo || '')
        .replace('{cm}', String(recMin))
        .replace('{min}', String(minH))
        .replace('{max}', String(maxH));
      heightMsg = (labels.heightFar || '')
        .replace('{dist}', String(st.dist))
        .replace('{recMin}', String(recMin))
        .replace('{recMax}', String(recMax));
    } else {
      minH = Math.max(6, Math.min(13, Math.round(rawHours) - 1));
      maxH = Math.max(minH + 2, Math.min(15, minH + 2));
      headline = (labels.runTimer || '')
        .replace('{min}', String(minH))
        .replace('{max}', String(maxH));
      heightMsg = (labels.heightOptimal || '')
        .replace('{dist}', String(st.dist))
        .replace('{recMin}', String(recMin))
        .replace('{recMax}', String(recMax));
    }

    const avgH = Math.round(((minH + maxH) / 2) * 10) / 10;
    const totalDli = (amb.dli + ppfd * avgH * 0.0036).toFixed(1);
    const kwhMonth = ((st.watts * avgH * 30) / 1000).toFixed(1);

    resultBox.dataset.status = status;
    resultBox.dataset.ppfd = String(ppfd);
    resultBox.dataset.hours = String(maxH);

    const badge = document.createElement('span');
    badge.className = `cal-season-badge cal-season-badge--${badgeTone}`;
    badge.textContent = badgeText;

    const h2 = document.createElement('h2');
    h2.textContent = headline;

    const grid = document.createElement('div');
    grid.className = 'cal-grid';

    const c1 = document.createElement('article');
    c1.className = 'cal-card';
    const h1 = document.createElement('h3');
    h1.textContent = labels.intensityTitle || '';
    const p1 = document.createElement('p');
    p1.textContent = (labels.intensityBody || '')
      .replace('{dist}', String(st.dist))
      .replace('{ppfd}', String(ppfd))
      .replace('{minP}', String(group.minPpfd))
      .replace('{maxP}', String(group.maxPpfd))
      .replace('{dli}', totalDli);
    c1.append(h1, p1);

    const c2 = document.createElement('article');
    c2.className = status === 'too-close' ? 'cal-card diag-avoid' : 'cal-card';
    const h2c = document.createElement('h3');
    h2c.textContent = labels.heightTitle || '';
    const p2 = document.createElement('p');
    p2.textContent = heightMsg;
    c2.append(h2c, p2);

    const c3 = document.createElement('article');
    c3.className = 'cal-card';
    const h3c = document.createElement('h3');
    h3c.textContent = labels.powerTitle || '';
    const p3 = document.createElement('p');
    p3.textContent = (labels.powerBody || '')
      .replace('{watts}', String(st.watts))
      .replace('{avgH}', String(avgH))
      .replace('{kwh}', kwhMonth);
    c3.append(h3c, p3);

    grid.append(c1, c2, c3);

    const linksLabel = document.createElement('p');
    linksLabel.className = 'diag-links-label';
    linksLabel.textContent = labels.linksTitle || '';

    const linksWrap = document.createElement('div');
    linksWrap.className = 'diag-links';
    for (const lnk of labels.links || []) {
      const a = document.createElement('a');
      a.className = 'diag-link';
      a.href = lnk.href;
      a.textContent = `${lnk.label} →`;
      linksWrap.append(a);
    }

    resultBox.replaceChildren(badge, h2, grid, linksLabel, linksWrap);

    if (statusOut) {
      statusOut.textContent = (labels.statusFmt || '')
        .replace('{plant}', group.short)
        .replace('{dist}', String(st.dist))
        .replace('{ppfd}', String(ppfd))
        .replace('{headline}', headline);
    }

    if (resetBtn) {
      const changed = Object.keys(defaults).some((k) => String(st[k]) !== String(defaults[k]));
      resetBtn.hidden = !changed;
    }

    lastCardSpec = {
      filename: `grow-light-${group.id}-${st.dist}cm.png`,
      eyebrow: labels.pngEyebrow || 'PLANT CARE GUIDE · GROW-LIGHT CARD',
      title: group.short,
      subtitle: headline,
      items: [
        { tag: labels.pngStatPpfd || 'Est. PPFD', label: `${ppfd} µmol/m²/s · ${st.dist} cm`, detail: `${labels.pngStatHours || 'Daily timer'}: ${minH}–${maxH} h · DLI ${totalDli} mol/m²/d` },
        { tag: labels.pngStatHeight || 'Safe height', label: `${recMin}–${recMax} cm`, detail: heightMsg },
        { tag: labels.pngStatPower || 'Est. power', label: `${kwhMonth} kWh / mo (${st.watts} W)`, detail: `${badgeText}` },
      ],
      footerNote: labels.pngFooter || 'plant-care-guide.xyz',
    };

    if (copyStatus) copyStatus.textContent = '';
    if (updateUrl) syncUrl(st);
  }

  lampEl.addEventListener('change', () => {
    const def = lampMap.get(lampEl.value);
    if (def) wattsEl.value = String(def.defaultWatts);
    render(true);
  });

  for (const el of [plantEl, ambEl]) {
    el.addEventListener('change', () => render(true));
  }
  for (const el of [distEl, wattsEl]) {
    el.addEventListener('input', () => render(true));
    el.addEventListener('change', () => {
      const st = readState();
      distEl.value = String(st.dist);
      wattsEl.value = String(st.watts);
      render(true);
    });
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
    if (p && groupMap.has(p)) restored.plant = p;
    const l = params.get('lamp');
    if (l && lampMap.has(l)) {
      restored.lamp = l;
      restored.watts = lampMap.get(l).defaultWatts;
    }
    const d = params.get('dist');
    if (d !== null && Number.isFinite(Number(d)) && Number(d) >= 10 && Number(d) <= 90) restored.dist = Math.round(Number(d));
    const a = params.get('ambient');
    if (a && ambMap.has(a)) restored.ambient = a;
    const w = params.get('watts');
    if (w !== null && Number.isFinite(Number(w)) && Number(w) >= 5 && Number(w) <= 300) restored.watts = Math.round(Number(w));
    applyState(restored);
  } catch {
    applyState(defaults);
  }

  render(false);
})();
