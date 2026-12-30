(() => {
  const dataEl = document.getElementById('watering-calc-data');
  const form = document.getElementById('wc-form');
  const resultBox = document.getElementById('wc-result');
  const statusOut = document.getElementById('wc-status');
  const icsBtn = document.getElementById('wc-ics');
  const pngBtn = document.getElementById('wc-png');
  const copyBtn = document.getElementById('wc-copy');
  const copyStatus = document.getElementById('wc-copy-status');
  const resetBtn = document.getElementById('wc-reset');
  if (!dataEl || !form || !resultBox) return;

  let payload;
  try {
    payload = JSON.parse(dataEl.textContent || '{}');
  } catch {
    return;
  }
  const plants = payload.plants || [];
  const cues = payload.cues || {};
  const labels = payload.labels || {};
  if (!plants.length) return;

  const plantMap = new Map(plants.map((p) => [p.id, p]));
  const plantEl = document.getElementById('wc-plant');
  const sizeEl = document.getElementById('wc-size');
  const matEl = document.getElementById('wc-mat');
  const lightEl = document.getElementById('wc-light');
  const seasonEl = document.getElementById('wc-season');
  if (!plantEl || !sizeEl || !matEl || !lightEl || !seasonEl) return;

  const valid = {
    size: new Set(['small', 'medium', 'large']),
    mat: new Set(['terracotta', 'plastic', 'cachepot']),
    light: new Set(['bright', 'indirect', 'low']),
    season: new Set(['active', 'rest']),
  };
  const defaults = {
    plant: plants[0].id,
    size: 'medium',
    mat: 'plastic',
    light: 'indirect',
    season: 'active',
  };

  let lastCalc = null;

  function readState() {
    return {
      plant: plantMap.has(plantEl.value) ? plantEl.value : defaults.plant,
      size: valid.size.has(sizeEl.value) ? sizeEl.value : defaults.size,
      mat: valid.mat.has(matEl.value) ? matEl.value : defaults.mat,
      light: valid.light.has(lightEl.value) ? lightEl.value : defaults.light,
      season: valid.season.has(seasonEl.value) ? seasonEl.value : defaults.season,
    };
  }

  function applyState(st) {
    plantEl.value = st.plant;
    sizeEl.value = st.size;
    matEl.value = st.mat;
    lightEl.value = st.light;
    seasonEl.value = st.season;
  }

  function computeInterval(plant, st) {
    const isSpecial = ['hydro', 'aquatic', 'airplant', 'bog', 'moss', 'lithops', 'wintergrow'].includes(plant.mode);
    const sizeMul = { small: 0.78, medium: 1.0, large: 1.35 }[st.size] ?? 1.0;
    const matMul = { terracotta: 0.8, plastic: 1.0, cachepot: 1.2 }[st.mat] ?? 1.0;
    const lightMul = { bright: 0.8, indirect: 1.0, low: 1.35 }[st.light] ?? 1.0;

    if (plant.mode === 'wintergrow') {
      // Dioscorea elephantipes: grows in cool season ('rest'), dormant dry in summer ('active')
      if (st.season === 'active') {
        return { min: 14, max: 21, headlineTpl: labels.dormantStop, special: true };
      }
      const mult = sizeMul * matMul * lightMul;
      const min = Math.max(5, Math.round(plant.min * mult));
      const max = Math.max(min + 2, Math.round(plant.max * mult));
      return { min, max, headlineTpl: labels.checkEvery, special: false };
    }

    if (plant.mode === 'lithops') {
      return { min: plant.min, max: plant.max, headlineTpl: labels.dormantStop, special: true };
    }

    if (plant.mode === 'hydro') {
      const m = st.season === 'rest' ? 1.35 : st.light === 'bright' ? 0.85 : 1.0;
      const min = Math.max(5, Math.round(plant.min * m));
      const max = Math.max(min + 2, Math.round(plant.max * m));
      return { min, max, headlineTpl: labels.hydroEvery, special: true };
    }

    if (plant.mode === 'aquatic') {
      const m = (st.season === 'rest' ? 2.0 : 1.0) * (st.light === 'bright' ? 0.8 : 1.0);
      const min = Math.max(2, Math.round(plant.min * m));
      const max = Math.max(min + 1, Math.round(plant.max * m));
      return { min, max, headlineTpl: labels.aquaticEvery, special: true };
    }

    if (plant.mode === 'airplant') {
      const m = (st.season === 'rest' ? 1.4 : 1.0) * (st.light === 'bright' ? 0.8 : st.light === 'low' ? 1.2 : 1.0);
      const min = Math.max(4, Math.round(plant.min * m));
      const max = Math.max(min + 2, Math.round(plant.max * m));
      return { min, max, headlineTpl: labels.airEvery, special: true };
    }

    if (plant.mode === 'moss') {
      const m = st.light === 'bright' ? 0.75 : st.season === 'rest' ? 1.5 : 1.0;
      const min = Math.max(1, Math.round(plant.min * m));
      const max = Math.max(min + 1, Math.round(plant.max * m));
      return { min, max, headlineTpl: labels.mossEvery, special: true };
    }

    if (plant.mode === 'bog') {
      const m = (st.season === 'rest' ? 2.0 : 1.0) * (st.light === 'bright' ? 0.8 : 1.0);
      const min = Math.max(2, Math.round(plant.min * m));
      const max = Math.max(min + 1, Math.round(plant.max * m));
      return { min, max, headlineTpl: labels.aquaticEvery, special: true };
    }

    const seasonMul =
      st.season === 'rest'
        ? plant.mode === 'dry'
          ? 1.85
          : plant.mode === 'soil'
            ? 1.65
            : 1.45
        : 1.0;

    const effMatMul = plant.mode === 'orchid' ? (st.mat === 'terracotta' ? 0.85 : 1.0) : matMul;
    const mult = sizeMul * effMatMul * lightMul * seasonMul;
    const min = Math.max(2, Math.min(45, Math.round(plant.min * mult)));
    const max = Math.max(min + 1, Math.min(60, Math.round(plant.max * mult)));
    return {
      min,
      max,
      headlineTpl: min === max ? labels.checkSingle : labels.checkEvery,
      special: isSpecial,
    };
  }

  function buildIcs(plant, calc, cue) {
    const interval = Math.max(1, Math.round((calc.min + calc.max) / 2));
    const start = new Date();
    start.setDate(start.getDate() + interval);
    const pad = (n) => String(n).padStart(2, '0');
    const ymd = `${start.getFullYear()}${pad(start.getMonth() + 1)}${pad(start.getDate())}`;
    const escIcs = (s) => String(s).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
    const summary = escIcs((labels.icsTitle || 'Check {name}').replace('{name}', plant.name));
    const desc = escIcs((labels.icsDesc || '{cue}').replace('{cue}', cue.trigger));
    const uid = `${plant.id}-${interval}d@plant-care-guide.xyz`;
    return [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Plant Care Guide//Watering Estimator//EN',
      'BEGIN:VEVENT',
      `UID:${uid}`,
      `DTSTAMP:${ymd}T090000`,
      `DTSTART:${ymd}T090000`,
      `DTEND:${ymd}T091500`,
      `RRULE:FREQ=DAILY;INTERVAL=${interval};COUNT=12`,
      `SUMMARY:${summary}`,
      `DESCRIPTION:${desc}`,
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      `DESCRIPTION:${summary}`,
      'TRIGGER:-PT15M',
      'END:VALARM',
      'END:VEVENT',
      'END:VCALENDAR',
      '',
    ].join('\r\n');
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
    const plant = plantMap.get(st.plant);
    const cue = cues[plant.cue] || { trigger: '', method: '' };
    const calc = computeInterval(plant, st);
    lastCalc = { plant, cue, calc };

    const rangeText = (calc.headlineTpl || '{min}–{max}')
      .replace('{min}', String(calc.min))
      .replace('{max}', String(calc.max));
    lastCalc = { plant, cue, calc, st, rangeText };

    resultBox.dataset.plant = plant.id;
    resultBox.dataset.minDays = String(calc.min);
    resultBox.dataset.maxDays = String(calc.max);

    const badge = document.createElement('span');
    badge.className = `cal-season-badge cal-season-badge--${st.season === 'rest' ? 'winter' : 'spring'}`;
    badge.textContent = `${plant.name} · ${plant.latin}`;

    const h2 = document.createElement('h2');
    h2.textContent = rangeText;

    const grid = document.createElement('div');
    grid.className = 'cal-grid';

    const card1 = document.createElement('article');
    card1.className = 'cal-card';
    const h3a = document.createElement('h3');
    h3a.textContent = labels.triggerTitle || '';
    const pa = document.createElement('p');
    pa.textContent = cue.trigger;
    card1.append(h3a, pa);

    const card2 = document.createElement('article');
    card2.className = 'cal-card';
    const h3b = document.createElement('h3');
    h3b.textContent = labels.methodTitle || '';
    const pb = document.createElement('p');
    pb.textContent = cue.method;
    card2.append(h3b, pb);

    grid.append(card1, card2);

    const factorsBox = document.createElement('div');
    factorsBox.className = 'cal-focus-box';
    const fh3 = document.createElement('h3');
    fh3.textContent = labels.factorsTitle || '';
    const fp = document.createElement('p');
    fp.textContent = calc.special
      ? labels.factorSpecial || ''
      : (labels.factorSoil || '')
          .replace('{size}', (labels.sizeLabels && labels.sizeLabels[st.size]) || st.size)
          .replace('{mat}', (labels.matLabels && labels.matLabels[st.mat]) || st.mat)
          .replace('{light}', (labels.lightLabels && labels.lightLabels[st.light]) || st.light)
          .replace('{season}', (labels.seasonLabels && labels.seasonLabels[st.season]) || st.season);
    factorsBox.append(fh3, fp);

    const linksLabel = document.createElement('p');
    linksLabel.className = 'diag-links-label';
    linksLabel.textContent = labels.linksTitle || '';

    const linksWrap = document.createElement('div');
    linksWrap.className = 'diag-links';
    const links = [
      { href: plant.url, label: (labels.profileBtn || plant.name).replace('{name}', plant.name) },
      { href: labels.logHref, label: labels.logBtn },
      { href: labels.diagHref, label: labels.diagBtn },
      { href: labels.mixHref, label: labels.mixBtn },
    ];
    for (const lnk of links) {
      const a = document.createElement('a');
      a.className = 'diag-link';
      a.href = lnk.href;
      a.textContent = `${lnk.label} →`;
      linksWrap.append(a);
    }

    resultBox.replaceChildren(badge, h2, grid, factorsBox, linksLabel, linksWrap);

    if (statusOut) {
      statusOut.textContent = (labels.statusFmt || '{name}: {range}')
        .replace('{name}', plant.name)
        .replace('{range}', rangeText);
    }

    if (resetBtn) {
      const changed = Object.keys(defaults).some((k) => st[k] !== defaults[k]);
      resetBtn.hidden = !changed;
    }

    if (copyStatus) copyStatus.textContent = '';
    if (updateUrl) syncUrl(st);
  }

  for (const el of [plantEl, sizeEl, matEl, lightEl, seasonEl]) {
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

  if (icsBtn) {
    icsBtn.addEventListener('click', () => {
      if (!lastCalc) return;
      const text = buildIcs(lastCalc.plant, lastCalc.calc, lastCalc.cue);
      if (typeof window !== 'undefined') window.lastWateringIcs = text;
      try {
        if (typeof Blob !== 'undefined' && typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
          const blob = new Blob([text], { type: 'text/calendar;charset=utf-8' });
          const href = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = href;
          a.download = `${lastCalc.plant.id}-watering-check.ics`;
          a.click();
          setTimeout(() => URL.revokeObjectURL(href), 1000);
        }
      } catch {
        // non-browser environment fallback
      }
      if (copyStatus) copyStatus.textContent = labels.icsDone || 'ICS ready';
    });
  }

  if (pngBtn) {
    pngBtn.addEventListener('click', () => {
      if (!lastCalc || typeof window === 'undefined' || !window.plantShareCard) return;
      const { plant, cue, st, rangeText, calc } = lastCalc;
      const factorText = calc.special
        ? labels.factorSpecial || ''
        : (labels.factorSoil || '')
            .replace('{size}', (labels.sizeLabels && labels.sizeLabels[st.size]) || st.size)
            .replace('{mat}', (labels.matLabels && labels.matLabels[st.mat]) || st.mat)
            .replace('{light}', (labels.lightLabels && labels.lightLabels[st.light]) || st.light)
            .replace('{season}', (labels.seasonLabels && labels.seasonLabels[st.season]) || st.season);
      const ok = window.plantShareCard.download({
        filename: `${plant.id}-watering-card.png`,
        eyebrow: labels.pngEyebrow || 'WATERING SCHEDULE',
        title: `${plant.name} (${plant.latin})`,
        subtitle: rangeText,
        items: [
          { tag: labels.triggerTitle || 'When to water', label: rangeText, detail: cue.trigger },
          { tag: labels.methodTitle || 'How to water', label: plant.name, detail: cue.method },
          { tag: labels.factorsTitle || 'Your pot setup', label: plant.latin, detail: factorText },
        ],
        footerNote: labels.pngFooter || '',
      });
      if (ok && copyStatus) copyStatus.textContent = labels.pngDone || 'PNG saved';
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
    const params = location.hash?.startsWith('#prefill?')
      ? new URLSearchParams(location.hash.slice('#prefill?'.length))
      : new URL(location.href).searchParams;
    const restored = { ...defaults };
    const p = params.get('plant');
    if (p && plantMap.has(p)) restored.plant = p;
    for (const k of ['size', 'mat', 'light', 'season']) {
      const v = params.get(k);
      if (v && valid[k].has(v)) restored[k] = v;
    }
    applyState(restored);
  } catch {
    applyState(defaults);
  }

  render(false);
})();
