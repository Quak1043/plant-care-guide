(() => {
  const dataEl = document.getElementById('repot-check-data');
  const form = document.getElementById('rc-form');
  const resultBox = document.getElementById('rc-result');
  const statusOut = document.getElementById('rc-status');
  const copyBtn = document.getElementById('rc-copy');
  const pngBtn = document.getElementById('rc-png');
  const copyStatus = document.getElementById('rc-copy-status');
  const resetBtn = document.getElementById('rc-reset');
  if (!dataEl || !form || !resultBox) return;

  let payload;
  try {
    payload = JSON.parse(dataEl.textContent || '{}');
  } catch {
    return;
  }
  const groups = payload.groups || [];
  const rootClues = payload.rootClues || [];
  const ages = payload.ages || [];
  const seasons = payload.seasons || [];
  const healths = payload.healths || [];
  const labels = payload.labels || {};
  if (!groups.length) return;

  const gMap = new Map(groups.map((x) => [x.id, x]));
  const rMap = new Map(rootClues.map((x) => [x.id, x]));
  const aMap = new Map(ages.map((x) => [x.id, x]));
  const sMap = new Map(seasons.map((x) => [x.id, x]));
  const hMap = new Map(healths.map((x) => [x.id, x]));

  const gEl = document.getElementById('rc-group');
  const rEl = document.getElementById('rc-roots');
  const aEl = document.getElementById('rc-age');
  const sEl = document.getElementById('rc-season');
  const hEl = document.getElementById('rc-health');
  const pEl = document.getElementById('rc-pot');
  if (!gEl || !rEl || !aEl || !sEl || !hEl || !pEl) return;

  const defaults = { group: 'aroid', roots: 'burst', age: 'old', season: 'spring', health: 'healthy', pot: 14 };
  let lastCardSpec = null;

  function clampPot(raw) {
    const n = Number(raw);
    if (!Number.isFinite(n)) return defaults.pot;
    return Math.max(6, Math.min(60, Math.round(n)));
  }

  function readState() {
    return {
      group: gMap.has(gEl.value) ? gEl.value : defaults.group,
      roots: rMap.has(rEl.value) ? rEl.value : defaults.roots,
      age: aMap.has(aEl.value) ? aEl.value : defaults.age,
      season: sMap.has(sEl.value) ? sEl.value : defaults.season,
      health: hMap.has(hEl.value) ? hEl.value : defaults.health,
      pot: clampPot(pEl.value),
    };
  }

  function applyState(st) {
    gEl.value = st.group;
    rEl.value = st.roots;
    aEl.value = st.age;
    sEl.value = st.season;
    hEl.value = st.health;
    pEl.value = String(st.pot);
  }

  function syncUrl(st) {
    if (typeof history === 'undefined' || !history.replaceState) return;
    try {
      const next = new URL(location.href);
      for (const [k, def] of Object.entries(defaults)) {
        if (String(st[k]) !== String(def)) next.searchParams.set(k, String(st[k]));
        else next.searchParams.delete(k);
      }
      history.replaceState(null, '', next);
    } catch {
      // ignore non-standard history environments
    }
  }

  function estimateLitres(diamCm) {
    // Approximate tapered pot volume (height ~ 0.9 * diam, bottom ~ 0.72 * diam)
    const rTop = diamCm / 2;
    const rBot = rTop * 0.72;
    const h = diamCm * 0.9;
    const ml = (Math.PI * h * (rTop * rTop + rTop * rBot + rBot * rBot)) / 3;
    return Math.max(0.3, Math.round((ml / 1000) * 10) / 10).toFixed(1);
  }

  function render(updateUrl = true) {
    const st = readState();
    const grp = gMap.get(st.group);
    const root = rMap.get(st.roots);
    const age = aMap.get(st.age);
    const season = sMap.get(st.season);

    const step = st.pot <= 15 ? grp.stepSmall : grp.stepLarge;
    const nextPot = st.pot + step;
    const smallerPot = Math.max(6, st.pot - 2);
    const litres = estimateLitres(nextPot);

    let score = Math.max(0, Math.min(100, root.score + age.score + season.score + grp.snugBonus));
    let verdict = 'hold';
    let badgeTone = 'winter';
    let badgeText = '';
    let headline = '';
    let sizeBody = '';
    let actionBody = '';

    if (st.health === 'rot') {
      score = 100;
      verdict = 'emergency';
      badgeTone = 'autumn';
      badgeText = labels.statusEmergency || 'Emergency';
      headline = (labels.headlineEmergency || '').replace('{same}', String(st.pot));
      sizeBody = (labels.sizeBodyEmergency || '')
        .replace('{cur}', String(st.pot))
        .replace('{smaller}', String(smallerPot));
      actionBody = labels.actionReady || '';
    } else if (st.health === 'justbought') {
      score = Math.min(score, 30);
      verdict = 'hold';
      badgeTone = 'winter';
      badgeText = (labels.statusHold || '').replace('{score}', String(score));
      headline = (labels.headlineJustBought || '')
        .replace('{cur}', String(st.pot))
        .replace('{next}', String(nextPot));
      sizeBody = (labels.sizeBodyNormal || '')
        .replace('{cur}', String(st.pot))
        .replace('{next}', String(nextPot))
        .replace('{litres}', litres);
      actionBody = (labels.actionHold || '')
        .replace('{group}', grp.short)
        .replace('{cadence}', grp.cadence);
    } else if (st.health === 'bloom') {
      score = Math.min(score, 40);
      verdict = 'soon';
      badgeTone = 'summer';
      badgeText = (labels.statusSoon || '').replace('{score}', String(score));
      headline = (labels.headlineBloom || '').replace('{next}', String(nextPot));
      sizeBody = (labels.sizeBodyNormal || '')
        .replace('{cur}', String(st.pot))
        .replace('{next}', String(nextPot))
        .replace('{litres}', litres);
      actionBody = (labels.actionHold || '')
        .replace('{group}', grp.short)
        .replace('{cadence}', grp.cadence);
    } else if (score >= 65) {
      verdict = 'ready';
      badgeTone = 'spring';
      badgeText = (labels.statusReady || '').replace('{score}', String(score));
      headline = (labels.headlineReady || '')
        .replace('{cur}', String(st.pot))
        .replace('{next}', String(nextPot));
      sizeBody = (labels.sizeBodyNormal || '')
        .replace('{cur}', String(st.pot))
        .replace('{next}', String(nextPot))
        .replace('{litres}', litres);
      actionBody = labels.actionReady || '';
    } else if (score >= 42) {
      verdict = 'soon';
      badgeTone = 'summer';
      badgeText = (labels.statusSoon || '').replace('{score}', String(score));
      headline = (labels.headlineSoon || '').replace('{next}', String(nextPot));
      sizeBody = (labels.sizeBodyNormal || '')
        .replace('{cur}', String(st.pot))
        .replace('{next}', String(nextPot))
        .replace('{litres}', litres);
      actionBody = (labels.actionHold || '')
        .replace('{group}', grp.short)
        .replace('{cadence}', grp.cadence);
    } else {
      verdict = 'hold';
      badgeTone = 'winter';
      badgeText = (labels.statusHold || '').replace('{score}', String(score));
      headline = (labels.headlineHold || '').replace('{cur}', String(st.pot));
      sizeBody = (labels.sizeBodyNormal || '')
        .replace('{cur}', String(st.pot))
        .replace('{next}', String(nextPot))
        .replace('{litres}', litres);
      actionBody = (labels.actionHold || '')
        .replace('{group}', grp.short)
        .replace('{cadence}', grp.cadence);
    }

    resultBox.dataset.verdict = verdict;
    resultBox.dataset.score = String(score);
    resultBox.dataset.nextPot = String(verdict === 'emergency' ? st.pot : nextPot);

    const badge = document.createElement('span');
    badge.className = `cal-season-badge cal-season-badge--${badgeTone}`;
    badge.textContent = badgeText;

    const h2 = document.createElement('h2');
    h2.textContent = headline;

    const grid = document.createElement('div');
    grid.className = 'cal-grid';

    const c1 = document.createElement('article');
    c1.className = verdict === 'emergency' ? 'cal-card diag-avoid' : 'cal-card';
    const h1 = document.createElement('h3');
    h1.textContent = labels.sizeTitle || '';
    const p1 = document.createElement('p');
    p1.textContent = sizeBody;
    c1.append(h1, p1);

    const c2 = document.createElement('article');
    c2.className = 'cal-card';
    const h2c = document.createElement('h3');
    h2c.textContent = labels.actionTitle || '';
    const p2 = document.createElement('p');
    p2.textContent = actionBody;
    c2.append(h2c, p2);

    grid.append(c1, c2);

    const prefix = location.pathname.includes('/en-') || location.pathname.endsWith('en-repot-check.html')
      ? 'en-'
      : location.pathname.includes('/it-') || location.pathname.endsWith('it-repot-check.html')
        ? 'it-'
        : '';

    const linksLabel = document.createElement('p');
    linksLabel.className = 'diag-links-label';
    linksLabel.textContent = labels.linksTitle || '';
    const linksWrap = document.createElement('div');
    linksWrap.className = 'diag-links';
    const links = [
      { href: `${prefix}soil-mix.html?preset=${grp.soilPreset}`, label: (labels.linkSoil || '').replace('{group}', grp.short) },
      { href: `${prefix}repotting-guide.html#soil-volume`, label: labels.linkVol || '' },
      { href: `${prefix}repotting-guide.html`, label: labels.linkGuide || '' },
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
        .replace('{score}', String(score))
        .replace('{status}', badgeText);
    }

    if (resetBtn) {
      const changed = Object.keys(defaults).some((k) => String(st[k]) !== String(defaults[k]));
      resetBtn.hidden = !changed;
    }

    lastCardSpec = {
      filename: `repot-check-${grp.id}-${score}.png`,
      eyebrow: labels.pngEyebrow || 'PLANT CARE GUIDE · REPOTTING CHECK',
      title: `${grp.short} · ${score}/100`,
      subtitle: badgeText,
      items: [
        { tag: labels.sizeTitle || 'Pot size', label: `${st.pot} cm → ${verdict === 'emergency' ? st.pot : nextPot} cm`, detail: sizeBody },
        { tag: labels.actionTitle || 'Action', label: headline, detail: actionBody },
      ],
      footerNote: labels.pngFooter || 'plant-care-guide.xyz',
    };

    if (copyStatus) copyStatus.textContent = '';
    if (updateUrl) syncUrl(st);
  }

  for (const el of [gEl, rEl, aEl, sEl, hEl]) {
    el.addEventListener('change', () => render(true));
  }
  pEl.addEventListener('input', () => render(true));
  pEl.addEventListener('change', () => {
    pEl.value = String(clampPot(pEl.value));
    render(true);
  });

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
    if (rMap.has(params.get('roots'))) restored.roots = params.get('roots');
    if (aMap.has(params.get('age'))) restored.age = params.get('age');
    if (sMap.has(params.get('season'))) restored.season = params.get('season');
    if (hMap.has(params.get('health'))) restored.health = params.get('health');
    const pRaw = params.get('pot');
    if (pRaw !== null && Number.isFinite(Number(pRaw)) && Number(pRaw) >= 6 && Number(pRaw) <= 60) {
      restored.pot = Math.round(Number(pRaw));
    }
    applyState(restored);
  } catch {
    applyState(defaults);
  }

  render(false);
})();
