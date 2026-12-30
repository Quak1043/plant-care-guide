(() => {
  const dataEl = document.getElementById('compare-data');
  const form = document.getElementById('cmp-form');
  const resultBox = document.getElementById('cmp-result');
  const statusOut = document.getElementById('cmp-status');
  const swapBtn = document.getElementById('cmp-swap');
  const copyBtn = document.getElementById('cmp-copy');
  const pngBtn = document.getElementById('cmp-png');
  const copyStatus = document.getElementById('cmp-copy-status');
  const resetBtn = document.getElementById('cmp-reset');
  if (!dataEl || !form || !resultBox) return;
  let lastCardSpec = null;

  let payload;
  try {
    payload = JSON.parse(dataEl.textContent || '{}');
  } catch {
    return;
  }
  const plants = payload.plants || [];
  const labels = payload.labels || {};
  if (plants.length < 2) return;

  const byId = new Map(plants.map((p) => [p.id, p]));
  const aEl = document.getElementById('cmp-a');
  const bEl = document.getElementById('cmp-b');
  if (!aEl || !bEl) return;

  const defaults = { a: 'plant-monstera', b: 'plant-pothos' };
  if (!byId.has(defaults.a)) defaults.a = plants[0].id;
  if (!byId.has(defaults.b)) defaults.b = plants[1].id;

  function readState() {
    return {
      a: byId.has(aEl.value) ? aEl.value : defaults.a,
      b: byId.has(bEl.value) ? bEl.value : defaults.b,
    };
  }

  function applyState(st) {
    aEl.value = st.a;
    bEl.value = st.b;
  }

  function buildReasons(target, other) {
    const r = labels.reasons || {};
    const out = [];
    if (target.pet === 'safe' && other.pet !== 'safe') out.push(r.petSafe);
    if (target.lightRank < other.lightRank) out.push(r.lowerLight);
    if (target.lightRank > other.lightRank && target.lightRank === 2) out.push(r.bright);
    if (target.drought === 'high' && other.drought !== 'high') out.push(r.drought);
    if (target.easy && !other.easy) out.push(r.easy);
    if (target.size === 'compact' && other.size !== 'compact') out.push(r.compact);
    if (target.size === 'floor' && other.size !== 'floor') out.push(r.floor);
    if (!out.length) out.push(r.fallback);
    return out.slice(0, 3);
  }

  function syncUrl(st) {
    if (typeof history === 'undefined' || !history.replaceState) return;
    try {
      const next = new URL(location.href);
      if (next.hash.startsWith('#prefill?')) next.hash = '';
      if (st.a !== defaults.a) next.searchParams.set('a', st.a);
      else next.searchParams.delete('a');
      if (st.b !== defaults.b) next.searchParams.set('b', st.b);
      else next.searchParams.delete('b');
      history.replaceState(null, '', next);
    } catch {
      // ignore non-standard history environments
    }
  }

  function makeCellLink(href, text) {
    const a = document.createElement('a');
    a.href = href;
    a.textContent = text;
    return a;
  }

  function render(updateUrl = true) {
    const st = readState();
    const pa = byId.get(st.a);
    const pb = byId.get(st.b);

    resultBox.dataset.a = pa.id;
    resultBox.dataset.b = pb.id;

    const h2 = document.createElement('h2');
    h2.textContent = `${pa.name} vs ${pb.name}`;

    const nodes = [h2];

    if (pa.id === pb.id) {
      const warn = document.createElement('p');
      warn.className = 'diag-avoid';
      warn.textContent = labels.sameWarn || '';
      nodes.push(warn);
    }

    const wrap = document.createElement('div');
    wrap.className = 'table-scroll';
    const table = document.createElement('table');
    table.className = 'cal-table cmp-live-table';

    const thead = document.createElement('thead');
    const headRow = document.createElement('tr');
    const th0 = document.createElement('th');
    th0.setAttribute('scope', 'col');
    th0.textContent = labels.colFeature || '';
    const th1 = document.createElement('th');
    th1.setAttribute('scope', 'col');
    th1.append(makeCellLink(pa.url, pa.name));
    const th2 = document.createElement('th');
    th2.setAttribute('scope', 'col');
    th2.append(makeCellLink(pb.url, pb.name));
    headRow.append(th0, th1, th2);
    thead.append(headRow);

    const tbody = document.createElement('tbody');
    const addTextRow = (label, valA, valB) => {
      const tr = document.createElement('tr');
      const th = document.createElement('th');
      th.setAttribute('scope', 'row');
      th.textContent = label;
      const td1 = document.createElement('td');
      td1.textContent = valA;
      const td2 = document.createElement('td');
      td2.textContent = valB;
      tr.append(th, td1, td2);
      tbody.append(tr);
    };

    addTextRow(labels.rowLight, pa.lightLabel, pb.lightLabel);

    // Pet safety row with badges
    {
      const tr = document.createElement('tr');
      const th = document.createElement('th');
      th.setAttribute('scope', 'row');
      th.textContent = labels.rowPet;
      for (const p of [pa, pb]) {
        const td = document.createElement('td');
        const pill = document.createElement('span');
        pill.className = `tile-pet tile-pet--${p.pet}`;
        pill.textContent = p.petLabel;
        td.append(pill);
        tr.append(td);
      }
      tbody.append(tr);
    }

    addTextRow(labels.rowDiff, pa.diffLabel, pb.diffLabel);
    addTextRow(labels.rowDrought, pa.droughtLabel, pb.droughtLabel);
    addTextRow(labels.rowHumidity, pa.humidityLabel, pb.humidityLabel);
    addTextRow(labels.rowSize, pa.sizeLabel, pb.sizeLabel);

    // Ideal mix row with links
    {
      const tr = document.createElement('tr');
      const th = document.createElement('th');
      th.setAttribute('scope', 'row');
      th.textContent = labels.rowSoil;
      for (const p of [pa, pb]) {
        const td = document.createElement('td');
        td.append(makeCellLink(p.soilUrl, `${p.soilLabel} →`));
        tr.append(td);
      }
      tbody.append(tr);
    }

    // Pre-filled tools row
    {
      const tr = document.createElement('tr');
      const th = document.createElement('th');
      th.setAttribute('scope', 'row');
      th.textContent = labels.rowTools;
      for (const p of [pa, pb]) {
        const td = document.createElement('td');
        td.append(makeCellLink(p.waterUrl, `${labels.waterLink} →`), ' · ', makeCellLink(p.url, `${labels.profileLink} →`));
        tr.append(td);
      }
      tbody.append(tr);
    }

    table.append(thead, tbody);
    wrap.append(table);
    nodes.push(wrap);

    if (pa.id !== pb.id) {
      const verdictGrid = document.createElement('div');
      verdictGrid.className = 'cal-grid cmp-verdicts';
      for (const [target, other] of [
        [pa, pb],
        [pb, pa],
      ]) {
        const card = document.createElement('article');
        card.className = 'cal-card';
        const h3 = document.createElement('h3');
        h3.textContent = (labels.pickTitleFmt || '{name}').replace('{name}', target.name);
        const ul = document.createElement('ul');
        ul.className = 'cal-focus-list';
        for (const reason of buildReasons(target, other)) {
          const li = document.createElement('li');
          li.textContent = reason;
          ul.append(li);
        }
        card.append(h3, ul);
        verdictGrid.append(card);
      }
      nodes.push(verdictGrid);
    }

    resultBox.replaceChildren(...nodes);

    if (statusOut) {
      statusOut.textContent = (labels.statusFmt || '{a} vs {b}')
        .replace('{a}', pa.name)
        .replace('{b}', pb.name);
    }

    if (resetBtn) {
      const changed = st.a !== defaults.a || st.b !== defaults.b;
      resetBtn.hidden = !changed;
    }

    lastCardSpec = {
      filename: `compare-${pa.id.replace('plant-', '')}-vs-${pb.id.replace('plant-', '')}.png`,
      eyebrow: labels.pngEyebrow || 'PLANT CARE GUIDE · COMPARISON CARD',
      title: `${pa.name} vs ${pb.name}`,
      subtitle: `${pa.latin} · ${pb.latin}`,
      items: [
        { tag: labels.rowLight || 'Light', label: `${pa.lightLabel}  /  ${pb.lightLabel}`, detail: `${labels.rowSize || 'Size'}: ${pa.sizeLabel} · ${pb.sizeLabel}` },
        { tag: labels.rowPet || 'Pet safety', label: `${pa.petLabel}  /  ${pb.petLabel}`, detail: `${labels.rowDrought || 'Drought'}: ${pa.droughtLabel} · ${pb.droughtLabel}` },
        { tag: pa.name, label: (labels.pickTitleFmt || 'Choose {name}').replace('{name}', pa.name), detail: buildReasons(pa, pb).join(' ') },
        { tag: pb.name, label: (labels.pickTitleFmt || 'Choose {name}').replace('{name}', pb.name), detail: buildReasons(pb, pa).join(' ') },
      ],
      footerNote: labels.pngFooter || 'plant-care-guide.xyz',
    };

    if (copyStatus) copyStatus.textContent = '';
    if (updateUrl) syncUrl(st);
  }

  aEl.addEventListener('change', () => render(true));
  bEl.addEventListener('change', () => render(true));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    render(true);
  });

  for (const btn of form.querySelectorAll('.cmp-preset-btn')) {
    btn.addEventListener('click', () => {
      const a = btn.dataset.a;
      const b = btn.dataset.b;
      if (byId.has(a) && byId.has(b)) {
        applyState({ a, b });
        render(true);
      }
    });
  }

  if (swapBtn) {
    swapBtn.addEventListener('click', () => {
      const st = readState();
      applyState({ a: st.b, b: st.a });
      render(true);
    });
  }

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
    const a = params.get('a');
    const b = params.get('b');
    if (a && byId.has(a)) restored.a = a;
    if (b && byId.has(b)) restored.b = b;
    applyState(restored);
  } catch {
    applyState(defaults);
  }

  render(false);
})();
