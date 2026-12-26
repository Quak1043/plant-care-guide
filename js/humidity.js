(() => {
  const dataEl = document.getElementById('humidity-data');
  const form = document.getElementById('hm-form');
  const resultBox = document.getElementById('hm-result');
  const statusOut = document.getElementById('hm-status');
  const copyBtn = document.getElementById('hm-copy');
  const pngBtn = document.getElementById('hm-png');
  const copyStatus = document.getElementById('hm-copy-status');
  const resetBtn = document.getElementById('hm-reset');
  if (!dataEl || !form || !resultBox) return;

  let payload;
  try {
    payload = JSON.parse(dataEl.textContent || '{}');
  } catch {
    return;
  }
  const groups = payload.groups || [];
  const airModes = payload.airModes || [];
  const recs = payload.recommendations || {};
  const labels = payload.labels || {};
  if (!groups.length || !airModes.length) return;

  const groupMap = new Map(groups.map((g) => [g.id, g]));
  const airMap = new Map(airModes.map((a) => [a.id, a]));

  const groupEl = document.getElementById('hm-group');
  const tempEl = document.getElementById('hm-temp');
  const unitEl = document.getElementById('hm-unit');
  const rhEl = document.getElementById('hm-rh');
  const airEl = document.getElementById('hm-air');
  if (!groupEl || !tempEl || !unitEl || !rhEl || !airEl) return;

  const defaults = { group: 'tropical', temp: 22, unit: 'c', rh: 40, air: 'calm' };
  let lastUnit = 'c';
  let lastCardSpec = null;

  function clamp(val, min, max, fallback) {
    const n = Number(val);
    if (!Number.isFinite(n)) return fallback;
    return Math.max(min, Math.min(max, Math.round(n)));
  }

  function toC(temp, unit) {
    return unit === 'f' ? ((temp - 32) * 5) / 9 : temp;
  }

  function fromC(c, unit) {
    return unit === 'f' ? Math.round((c * 9) / 5 + 32) : Math.round(c);
  }

  function formatTemp(c, unit) {
    if (unit === 'f') return `${Math.round((c * 9) / 5 + 32)}°F`;
    return `${Math.round(c * 10) / 10}°C`;
  }

  // Tetens saturation vapor pressure (kPa)
  function calcVpd(tempC, rh) {
    const svp = 0.61078 * Math.exp((17.27 * tempC) / (tempC + 237.3));
    const vpd = svp * (1 - rh / 100);
    return Math.max(0, Math.round(vpd * 100) / 100);
  }

  function calcDewPointC(tempC, rh) {
    const safeRh = Math.max(5, Math.min(100, rh));
    const gamma = Math.log(safeRh / 100) + (17.27 * tempC) / (tempC + 237.3);
    return (237.3 * gamma) / (17.27 - gamma);
  }

  function readState() {
    const unit = unitEl.value === 'f' ? 'f' : 'c';
    const minT = unit === 'f' ? 41 : 5;
    const maxT = unit === 'f' ? 104 : 40;
    const defT = unit === 'f' ? 72 : 22;
    return {
      group: groupMap.has(groupEl.value) ? groupEl.value : defaults.group,
      temp: clamp(tempEl.value, minT, maxT, defT),
      unit,
      rh: clamp(rhEl.value, 10, 95, defaults.rh),
      air: airMap.has(airEl.value) ? airEl.value : defaults.air,
    };
  }

  function applyState(st) {
    groupEl.value = st.group;
    unitEl.value = st.unit;
    lastUnit = st.unit;
    tempEl.value = String(st.temp);
    rhEl.value = String(st.rh);
    airEl.value = st.air;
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

  function pickPlantsForRh(rh) {
    if (rh < 32) return recs.veryDry || [];
    if (rh < 45) return recs.moderateDry || [];
    if (rh < 62) return recs.balanced || [];
    return recs.humid || [];
  }

  function render(updateUrl = true) {
    const st = readState();
    const group = groupMap.get(st.group);
    const air = airMap.get(st.air);

    const baseTempC = toC(st.temp, st.unit);
    const effTempC = Math.max(5, Math.min(42, baseTempC + air.tempDelta));
    const effRh = Math.max(10, Math.min(95, st.rh + air.rhDelta));
    const vpd = calcVpd(effTempC, effRh);
    const dewC = calcDewPointC(effTempC, effRh);
    const vpdStr = vpd.toFixed(2);
    const effTempStr = formatTemp(effTempC, st.unit);
    const dewStr = formatTemp(dewC, st.unit);

    let status = 'optimal';
    let badgeText = labels.statusOptimal || 'Optimal';
    let badgeTone = 'spring';
    let headlineTpl = labels.headlineOptimal || '';
    let fixText = labels.fixOptimal || '';

    if (effRh < group.minRh - 12 || vpd > group.maxVpd + 0.55) {
      status = 'critical-dry';
      badgeText = labels.statusCriticalDry || 'Critically dry';
      badgeTone = 'autumn';
      headlineTpl = labels.headlineCritical || '';
      fixText = (labels.fixCritical || '').replace('{minRh}', String(group.minRh));
    } else if (effRh < group.minRh || vpd > group.maxVpd + 0.12) {
      status = 'dry';
      badgeText = labels.statusDry || 'Too dry';
      badgeTone = 'summer';
      headlineTpl = labels.headlineDry || '';
      fixText = labels.fixDry || '';
    } else if (effRh > group.maxRh + 8 || vpd < Math.max(0.12, group.minVpd - 0.12)) {
      status = 'humid';
      badgeText = labels.statusHumid || 'Too humid';
      badgeTone = 'winter';
      headlineTpl = labels.headlineHumid || '';
      fixText = labels.fixHumid || '';
    }

    const headline = headlineTpl
      .replace('{group}', group.short)
      .replace('{rh}', String(effRh))
      .replace('{vpd}', vpdStr);

    resultBox.dataset.status = status;
    resultBox.dataset.rh = String(effRh);
    resultBox.dataset.vpd = vpdStr;

    const badge = document.createElement('span');
    badge.className = `cal-season-badge cal-season-badge--${badgeTone}`;
    badge.textContent = badgeText;

    const h2 = document.createElement('h2');
    h2.textContent = headline;

    // Visual comfort meter showing target RH band and current marker
    const meter = document.createElement('div');
    meter.className = 'hm-meter';
    const track = document.createElement('div');
    track.className = 'hm-meter-track';
    const sweet = document.createElement('span');
    sweet.className = 'hm-meter-sweet';
    sweet.setAttribute('style', `left:${group.minRh}%;width:${Math.max(8, group.maxRh - group.minRh)}%`);
    const pin = document.createElement('span');
    pin.className = `hm-meter-pin hm-meter-pin--${status}`;
    pin.setAttribute('style', `left:${effRh}%`);
    pin.title = `${effRh}% RH`;
    track.append(sweet, pin);

    const legend = document.createElement('div');
    legend.className = 'hm-meter-legend';
    const l1 = document.createElement('span');
    l1.textContent = `${labels.meterLow || 'Dry'} (10%)`;
    const l2 = document.createElement('strong');
    l2.textContent = (labels.meterSweet || '{min}–{max}%')
      .replace('{min}', String(group.minRh))
      .replace('{max}', String(group.maxRh));
    const l3 = document.createElement('span');
    l3.textContent = `${labels.meterHigh || 'Damp'} (95%)`;
    legend.append(l1, l2, l3);
    meter.append(track, legend);

    const grid = document.createElement('div');
    grid.className = 'cal-grid';

    const c1 = document.createElement('article');
    c1.className = 'cal-card';
    const h1 = document.createElement('h3');
    h1.textContent = labels.vpdTitle || '';
    const p1 = document.createElement('p');
    p1.textContent = (labels.vpdBody || '')
      .replace('{effTemp}', effTempStr)
      .replace('{rh}', String(effRh))
      .replace('{vpd}', vpdStr)
      .replace('{dew}', dewStr)
      .replace('{ideal}', group.idealText);
    c1.append(h1, p1);

    const c2 = document.createElement('article');
    c2.className = status === 'critical-dry' ? 'cal-card diag-avoid' : 'cal-card';
    const h2c = document.createElement('h3');
    h2c.textContent = labels.riskTitle || '';
    const p2 = document.createElement('p');
    p2.textContent = fixText;
    c2.append(h2c, p2);

    const c3 = document.createElement('article');
    c3.className = 'cal-card';
    const h3c = document.createElement('h3');
    h3c.textContent = (labels.picksTitle || '').replace('{rh}', String(effRh));
    const p3 = document.createElement('p');
    p3.textContent = labels.picksIntro || '';
    const pickList = document.createElement('div');
    pickList.className = 'diag-links';
    for (const item of pickPlantsForRh(effRh).slice(0, 5)) {
      const a = document.createElement('a');
      a.className = 'diag-link';
      a.href = item.href;
      a.textContent = item.name;
      pickList.append(a);
    }
    c3.append(h3c, p3, pickList);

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

    resultBox.replaceChildren(badge, h2, meter, grid, linksLabel, linksWrap);

    if (statusOut) {
      statusOut.textContent = (labels.statusFmt || '')
        .replace('{group}', group.short)
        .replace('{rh}', String(effRh))
        .replace('{vpd}', vpdStr)
        .replace('{status}', badgeText);
    }

    if (resetBtn) {
      const changed = Object.keys(defaults).some((k) => String(st[k]) !== String(defaults[k]));
      resetBtn.hidden = !changed;
    }

    lastCardSpec = {
      filename: `humidity-vpd-${group.id}-${effRh}rh.png`,
      eyebrow: labels.pngEyebrow || 'PLANT CARE GUIDE',
      title: `${group.short} · ${effRh}% RH`,
      subtitle: `${badgeText} · VPD ${vpdStr} kPa`,
      items: [
        { tag: labels.pngStatRh || 'Effective RH', label: `${effRh}% RH · ${effTempStr}`, detail: `${labels.pngStatTarget || 'Sweet spot'}: ${group.idealText}` },
        { tag: labels.pngStatVpd || 'VPD', label: `${vpdStr} kPa`, detail: `${labels.pngStatDew || 'Dew point'}: ${dewStr}` },
        { tag: labels.riskTitle || 'Risk & Fix', label: badgeText, detail: fixText },
      ],
      footerNote: labels.pngFooter || 'plant-care-guide.xyz',
    };

    if (copyStatus) copyStatus.textContent = '';
    if (updateUrl) syncUrl(st);
  }

  unitEl.addEventListener('change', () => {
    const nextUnit = unitEl.value === 'f' ? 'f' : 'c';
    if (nextUnit !== lastUnit) {
      const currentC = toC(Number(tempEl.value) || 22, lastUnit);
      tempEl.value = String(fromC(currentC, nextUnit));
      lastUnit = nextUnit;
    }
    render(true);
  });

  for (const el of [groupEl, airEl]) {
    el.addEventListener('change', () => render(true));
  }
  for (const el of [tempEl, rhEl]) {
    el.addEventListener('input', () => render(true));
    el.addEventListener('change', () => {
      const st = readState();
      tempEl.value = String(st.temp);
      rhEl.value = String(st.rh);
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
    const params = new URL(location.href).searchParams;
    const restored = { ...defaults };
    const g = params.get('group');
    if (g && groupMap.has(g)) restored.group = g;
    const u = params.get('unit');
    if (u === 'f' || u === 'c') restored.unit = u;
    const minT = restored.unit === 'f' ? 41 : 5;
    const maxT = restored.unit === 'f' ? 104 : 40;
    const tRaw = params.get('temp');
    if (tRaw !== null && Number.isFinite(Number(tRaw)) && Number(tRaw) >= minT && Number(tRaw) <= maxT) {
      restored.temp = Math.round(Number(tRaw));
    } else if (restored.unit === 'f') {
      restored.temp = 72;
    }
    const rRaw = params.get('rh');
    if (rRaw !== null && Number.isFinite(Number(rRaw)) && Number(rRaw) >= 10 && Number(rRaw) <= 95) {
      restored.rh = Math.round(Number(rRaw));
    }
    const a = params.get('air');
    if (a && airMap.has(a)) restored.air = a;
    applyState(restored);
  } catch {
    applyState(defaults);
  }

  render(false);
})();
