(() => {
  const dataEl = document.getElementById('diagnose-data');
  const form = document.getElementById('diag-form');
  const resultBox = document.getElementById('diag-result');
  const summaryOut = document.getElementById('diag-summary');
  const copyBtn = document.getElementById('diag-copy');
  const copyStatus = document.getElementById('diag-copy-status');
  const resetBtn = document.getElementById('diag-reset');
  if (!dataEl || !form || !resultBox) return;

  let payload;
  try {
    payload = JSON.parse(dataEl.textContent || '{}');
  } catch {
    return;
  }
  const causes = payload.causes || {};
  const labels = payload.labels || {};
  if (!Object.keys(causes).length) return;

  const groupEl = document.getElementById('diag-group');
  const symEl = document.getElementById('diag-symptom');
  const soilEl = document.getElementById('diag-soil');
  if (!groupEl || !symEl || !soilEl) return;

  const valid = {
    group: new Set(['any', 'aroid', 'succulent', 'orchid', 'fern', 'palm', 'water']),
    symptom: new Set(['yellow', 'brown', 'droop', 'mushy', 'pests', 'crust', 'drop', 'stretch']),
    soil: new Set(['unsure', 'wet', 'dry', 'env', 'waterjar']),
  };
  const defaults = { group: 'any', symptom: 'yellow', soil: 'unsure' };

  function readState() {
    return {
      group: valid.group.has(groupEl.value) ? groupEl.value : defaults.group,
      symptom: valid.symptom.has(symEl.value) ? symEl.value : defaults.symptom,
      soil: valid.soil.has(soilEl.value) ? soilEl.value : defaults.soil,
    };
  }

  function applyState(st) {
    groupEl.value = st.group;
    symEl.value = st.symptom;
    soilEl.value = st.soil;
  }

  function rankCauses(st) {
    const out = [];
    const add = (key) => {
      if (causes[key] && !out.includes(key)) out.push(key);
    };

    // Hydroponic jar overrides when waterjar clue or hydroponic group with water/rot issues
    if (st.soil === 'waterjar' || (st.group === 'water' && ['yellow', 'droop', 'mushy', 'drop'].includes(st.symptom))) {
      add('hydro_cloudy');
    }

    switch (st.symptom) {
      case 'yellow':
        if (st.soil === 'wet') {
          add(st.group === 'succulent' ? 'succulent_rot' : 'overwater_rot');
          add('low_light_stretch');
        } else if (st.soil === 'dry') {
          add('underwater_dry');
          add('humidity_water_scorch');
        } else if (st.soil === 'env') {
          add('env_shock_drop');
          add('check_soil_first');
        } else if (st.soil === 'waterjar') {
          add('low_light_stretch');
        } else {
          add('check_soil_first');
          add(st.group === 'succulent' ? 'succulent_rot' : 'overwater_rot');
        }
        break;

      case 'brown':
        if (st.group === 'fern') {
          add('humidity_water_scorch');
          add(st.soil === 'wet' ? 'overwater_rot' : 'airplant_care');
        } else if (st.soil === 'wet') {
          add('overwater_rot');
          add('humidity_water_scorch');
        } else if (st.soil === 'dry') {
          add('underwater_dry');
          add('humidity_water_scorch');
        } else {
          add('humidity_water_scorch');
          add(st.soil === 'env' ? 'env_shock_drop' : 'soil_crust_mould');
        }
        break;

      case 'droop':
        if (st.group === 'succulent') {
          if (st.soil === 'dry') {
            add('underwater_dry');
            add('succulent_rot');
          } else {
            add('succulent_rot');
            add('check_soil_first');
          }
        } else if (st.group === 'fern' && st.soil === 'dry') {
          add('underwater_dry');
          add('airplant_care');
        } else if (st.soil === 'wet') {
          add('overwater_rot');
          add('env_shock_drop');
        } else if (st.soil === 'dry') {
          add('underwater_dry');
          add('humidity_water_scorch');
        } else if (st.soil === 'env') {
          add('env_shock_drop');
          add('check_soil_first');
        } else {
          add('check_soil_first');
          add('underwater_dry');
        }
        break;

      case 'mushy':
        if (st.group === 'succulent') {
          add('succulent_rot');
          add('overwater_rot');
        } else if (st.group === 'fern') {
          add('airplant_care');
          add('overwater_rot');
        } else {
          add('overwater_rot');
          add(st.group === 'water' ? 'hydro_cloudy' : 'succulent_rot');
        }
        break;

      case 'pests':
        add('pests_mites_thrips');
        add(st.soil === 'wet' ? 'soil_crust_mould' : 'humidity_water_scorch');
        break;

      case 'crust':
        add('soil_crust_mould');
        add(st.soil === 'wet' ? 'overwater_rot' : 'pests_mites_thrips');
        break;

      case 'drop':
        if (st.soil === 'wet') {
          add('overwater_rot');
          add('env_shock_drop');
        } else if (st.soil === 'dry') {
          add('underwater_dry');
          add('env_shock_drop');
        } else {
          add('env_shock_drop');
          add(st.group === 'orchid' ? 'pests_mites_thrips' : 'check_soil_first');
        }
        break;

      case 'stretch':
        add('low_light_stretch');
        add(st.soil === 'wet' ? 'overwater_rot' : 'check_soil_first');
        break;

      default:
        add('check_soil_first');
        add('overwater_rot');
    }

    return out.slice(0, 2);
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
    const rankedKeys = rankCauses(st);
    resultBox.dataset.primary = rankedKeys[0] || '';

    const nodes = [];
    const lead = document.createElement('p');
    lead.className = 'diag-result-lead';
    lead.textContent = (labels.summaryFmt || '').replace('{n}', String(rankedKeys.length));
    nodes.push(lead);

    const grid = document.createElement('div');
    grid.className = 'diag-cards';

    rankedKeys.forEach((key, idx) => {
      const item = causes[key];
      const card = document.createElement('article');
      card.className = idx === 0 ? 'diag-card diag-card--primary' : 'diag-card';
      card.dataset.cause = key;

      const badge = document.createElement('span');
      badge.className = idx === 0 ? 'wl-fit wl-fit--best' : 'wl-fit';
      badge.textContent = `#${idx + 1} ${idx === 0 ? labels.rank1 : labels.rank2}`;

      const h2 = document.createElement('h2');
      h2.textContent = item.title;

      const pSum = document.createElement('p');
      pSum.textContent = item.summary;

      const pCheck = document.createElement('p');
      pCheck.className = 'diag-step';
      const strongCheck = document.createElement('strong');
      strongCheck.textContent = labels.checkTitle;
      pCheck.append(strongCheck, item.check);

      const pAvoid = document.createElement('p');
      pAvoid.className = 'diag-avoid';
      const strongAvoid = document.createElement('strong');
      strongAvoid.textContent = labels.avoidTitle;
      pAvoid.append(strongAvoid, item.avoid);

      const linksTitle = document.createElement('p');
      linksTitle.className = 'diag-links-label';
      linksTitle.textContent = labels.linksTitle;

      const linksWrap = document.createElement('div');
      linksWrap.className = 'diag-links';
      for (const lnk of item.links || []) {
        const a = document.createElement('a');
        a.className = 'diag-link';
        a.href = lnk.href;
        a.textContent = `${lnk.label} →`;
        linksWrap.append(a);
      }

      card.append(badge, h2, pSum, pCheck, pAvoid, linksTitle, linksWrap);
      grid.append(card);
    });

    nodes.push(grid);
    resultBox.replaceChildren(...nodes);

    if (summaryOut && causes[rankedKeys[0]]) {
      summaryOut.textContent = `${labels.rank1}: ${causes[rankedKeys[0]].title}`;
    }

    if (resetBtn) {
      const changed = Object.keys(defaults).some((k) => st[k] !== defaults[k]);
      resetBtn.hidden = !changed;
    }

    if (copyStatus) copyStatus.textContent = '';
    if (updateUrl) syncUrl(st);
  }

  for (const el of [groupEl, symEl, soilEl]) {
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
