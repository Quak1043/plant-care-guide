(() => {
  const dataEl = document.getElementById('soil-mix-data');
  const form = document.getElementById('sm-form');
  const resultBox = document.getElementById('sm-result');
  const statusOut = document.getElementById('sm-status');
  const pngBtn = document.getElementById('sm-png');
  const addBatchBtn = document.getElementById('sm-add-batch');
  const batchBox = document.getElementById('sm-batch');
  const copyListBtn = document.getElementById('sm-copy-list');
  const copyLinkBtn = document.getElementById('sm-copy-link');
  const copyStatus = document.getElementById('sm-copy-status');
  const resetBtn = document.getElementById('sm-reset');
  if (!dataEl || !form || !resultBox) return;

  let payload;
  try {
    payload = JSON.parse(dataEl.textContent || '{}');
  } catch {
    return;
  }
  const presets = payload.presets || [];
  const labels = payload.labels || {};
  if (!presets.length) return;

  const presetMap = new Map(presets.map((p) => [p.id, p]));
  const presetEl = document.getElementById('sm-preset');
  const potEl = document.getElementById('sm-pot');
  const volEl = document.getElementById('sm-volume');
  const climateEl = document.getElementById('sm-climate');
  if (!presetEl || !volEl || !climateEl) return;

  const validClimates = new Set(['balanced', 'humid', 'dry']);
  const defaults = { preset: 'aroid', vol: 5, climate: 'balanced' };
  const batchKey = 'soilmix:batch:v1';
  let lastPlainText = '';
  let lastRender = null;
  let batch = [];

  function loadBatch() {
    try {
      const raw = localStorage.getItem(batchKey);
      const arr = raw ? JSON.parse(raw) : [];
      if (Array.isArray(arr)) {
        batch = arr
          .filter((x) => x && presetMap.has(x.preset) && Number.isFinite(Number(x.vol)) && Number(x.vol) > 0)
          .slice(0, 20);
      }
    } catch {
      batch = [];
    }
  }

  function saveBatch() {
    try {
      if (batch.length) localStorage.setItem(batchKey, JSON.stringify(batch));
      else localStorage.removeItem(batchKey);
    } catch {
      // ignore storage errors
    }
  }

  function renderBatch() {
    if (!batchBox) return;
    if (!batch.length) {
      batchBox.hidden = true;
      batchBox.dataset.pots = '0';
      batchBox.dataset.litres = '0';
      batchBox.replaceChildren();
      return;
    }
    batchBox.hidden = false;
    const totalVol = batch.reduce((sum, entry) => sum + entry.vol, 0);
    const totalQuarts = fmtNum(totalVol * 1.05669, 1);
    batchBox.dataset.pots = String(batch.length);
    batchBox.dataset.litres = fmtNum(totalVol, 1);

    const totalsByColor = new Map();
    for (const entry of batch) {
      const recipe = presetMap.get(entry.preset);
      if (!recipe) continue;
      const items = adjustIngredients(recipe.ingredients, entry.climate || 'balanced');
      for (const item of items) {
        const litres = (entry.vol * item.pct) / 100;
        totalsByColor.set(item.color, (totalsByColor.get(item.color) || 0) + litres);
      }
    }

    const h2 = document.createElement('h2');
    h2.textContent = (labels.batchTitle || 'Multi-pot shopping list ({pots} pots · {vol} L)')
      .replace('{pots}', String(batch.length))
      .replace('{vol}', fmtNum(totalVol, 1))
      .replace('{quarts}', totalQuarts);

    const lead = document.createElement('p');
    lead.textContent = labels.batchLead || '';

    const potsWrap = document.createElement('div');
    potsWrap.className = 'sm-batch-pots';
    batch.forEach((entry, idx) => {
      const recipe = presetMap.get(entry.preset);
      const chip = document.createElement('span');
      chip.className = 'sm-batch-chip';
      const txt = document.createElement('span');
      txt.textContent = `${recipe ? recipe.shortLabel : entry.preset} · ${fmtNum(entry.vol, 1)} L`;
      const rm = document.createElement('button');
      rm.type = 'button';
      rm.className = 'sm-batch-rm';
      rm.textContent = '×';
      rm.setAttribute('aria-label', `${labels.batchRemove || 'Remove'} ${txt.textContent}`);
      rm.addEventListener('click', () => {
        batch.splice(idx, 1);
        saveBatch();
        renderBatch();
      });
      chip.append(txt, rm);
      potsWrap.append(chip);
    });

    const shopGrid = document.createElement('div');
    shopGrid.className = 'sm-ing-grid';
    const plainBatch = [
      `${labels.batchHeader || 'Multi-Pot Shopping List'} (${batch.length} · ${fmtNum(totalVol, 1)} L / ~${totalQuarts} qt)`,
    ];
    const order = ['base', 'drain', 'bark', 'grit', 'compost'];
    for (const color of order) {
      const litres = totalsByColor.get(color);
      if (!litres || litres <= 0.001) continue;
      const pct = Math.round((litres / totalVol) * 100);
      const cups = litres / 0.236588;
      const catName = (labels.batchCats && labels.batchCats[color]) || color;
      const amountTxt = (labels.amountFmt || '{l} L (~{cups} cups)')
        .replace('{l}', fmtNum(litres, 2))
        .replace('{cups}', fmtNum(cups, 1));
      plainBatch.push(`- ${catName}: ${amountTxt}`);

      const card = document.createElement('article');
      card.className = 'sm-ing-card';
      const top = document.createElement('div');
      top.className = 'sm-ing-top';
      const badge = document.createElement('span');
      badge.className = `sm-pct sm-pct--${color}`;
      badge.textContent = `${pct}%`;
      const amt = document.createElement('strong');
      amt.className = 'sm-amt';
      amt.textContent = amountTxt;
      top.append(badge, amt);
      const h3 = document.createElement('h3');
      h3.textContent = catName;
      card.append(top, h3);
      shopGrid.append(card);
    }

    const actions = document.createElement('div');
    actions.className = 'wl-action-btns';
    const copyB = document.createElement('button');
    copyB.type = 'button';
    copyB.id = 'sm-batch-copy';
    copyB.className = 'pet-swap-btn';
    copyB.textContent = labels.batchCopy || 'Copy shopping list';
    copyB.addEventListener('click', () => copyText(plainBatch.join('\n'), labels.batchCopied || 'Copied'));

    const printB = document.createElement('button');
    printB.type = 'button';
    printB.className = 'pet-swap-btn';
    printB.setAttribute('data-print-sheet', '1');
    printB.textContent = labels.batchPrint || 'Print shopping list';

    const clearB = document.createElement('button');
    clearB.type = 'button';
    clearB.id = 'sm-batch-clear';
    clearB.className = 'clear-query';
    clearB.textContent = labels.batchClear || 'Clear batch';
    clearB.addEventListener('click', () => {
      batch = [];
      saveBatch();
      renderBatch();
    });

    actions.append(copyB, printB, clearB);
    batchBox.replaceChildren(h2, lead, potsWrap, shopGrid, actions);
  }

  function clampVol(raw) {
    const n = Number(raw);
    if (!Number.isFinite(n) || n < 0.5) return defaults.vol;
    return Math.min(100, Math.round(n * 10) / 10);
  }

  function readState() {
    return {
      preset: presetMap.has(presetEl.value) ? presetEl.value : defaults.preset,
      vol: clampVol(volEl.value),
      climate: validClimates.has(climateEl.value) ? climateEl.value : defaults.climate,
    };
  }

  function applyState(st) {
    presetEl.value = st.preset;
    volEl.value = String(st.vol);
    climateEl.value = st.climate;
    if (potEl) {
      const match = ['0.7', '1.1', '2', '3.5', '6', '12', '22'].includes(String(st.vol)) ? String(st.vol) : 'custom';
      potEl.value = match;
    }
  }

  function adjustIngredients(baseList, climate) {
    const items = baseList.map((item) => ({ ...item }));
    if (climate === 'balanced') return items;

    const findIdx = (role) => items.findIndex((x) => x.role === role);
    const moistIdx = findIdx('moisture');
    const drainIdx = findIdx('drainage');
    const structIdx = findIdx('structure');

    if (climate === 'humid') {
      // Shift up to 10% from moisture-retaining component toward drainage (or structure)
      const fromIdx = moistIdx >= 0 ? moistIdx : structIdx;
      const toIdx = drainIdx >= 0 ? drainIdx : structIdx;
      if (fromIdx >= 0 && toIdx >= 0 && fromIdx !== toIdx) {
        const shift = Math.min(10, Math.max(0, items[fromIdx].pct - 5));
        items[fromIdx].pct -= shift;
        items[toIdx].pct += shift;
      }
    } else if (climate === 'dry') {
      // Shift up to 10% from drainage (or structure) toward moisture retention
      const fromIdx = drainIdx >= 0 ? drainIdx : structIdx;
      const toIdx = moistIdx >= 0 ? moistIdx : structIdx;
      if (fromIdx >= 0 && toIdx >= 0 && fromIdx !== toIdx) {
        const shift = Math.min(10, Math.max(0, items[fromIdx].pct - 5));
        items[fromIdx].pct -= shift;
        items[toIdx].pct += shift;
      }
    }
    return items;
  }

  function fmtNum(n, digits = 2) {
    const fixed = n.toFixed(digits);
    return fixed.replace(/\.0+$/, '').replace(/(\.\d*[1-9])0+$/, '$1');
  }

  function syncUrl(st) {
    if (typeof history === 'undefined' || !history.replaceState) return;
    try {
      const next = new URL(location.href);
      if (next.hash.startsWith('#prefill?')) next.hash = '';
      if (st.preset !== defaults.preset) next.searchParams.set('preset', st.preset);
      else next.searchParams.delete('preset');
      if (st.vol !== defaults.vol) next.searchParams.set('vol', String(st.vol));
      else next.searchParams.delete('vol');
      if (st.climate !== defaults.climate) next.searchParams.set('climate', st.climate);
      else next.searchParams.delete('climate');
      history.replaceState(null, '', next);
    } catch {
      // ignore non-standard history environments
    }
  }

  function render(updateUrl = true) {
    const st = readState();
    const recipe = presetMap.get(st.preset);
    const items = adjustIngredients(recipe.ingredients, st.climate);

    resultBox.dataset.preset = st.preset;
    resultBox.dataset.climate = st.climate;
    resultBox.dataset.drainPct = String(
      items.filter((x) => x.role === 'drainage').reduce((sum, x) => sum + x.pct, 0)
    );

    const badge = document.createElement('span');
    badge.className = `cal-season-badge cal-season-badge--${st.climate === 'humid' ? 'winter' : st.climate === 'dry' ? 'summer' : 'spring'}`;
    badge.textContent = (labels.climateNotes && labels.climateNotes[st.climate]) || '';

    const h2 = document.createElement('h2');
    h2.textContent = recipe.label;

    const totalCups = fmtNum(st.vol / 0.236588, 1);
    const totalQuarts = fmtNum(st.vol * 1.05669, 1);
    const totalBottles = fmtNum(st.vol / 0.5, 1);
    const totalLine = document.createElement('p');
    totalLine.className = 'sm-total-line';
    totalLine.textContent = (labels.totalFmt || '')
      .replace('{vol}', fmtNum(st.vol, 1))
      .replace('{cups}', totalCups)
      .replace('{quarts}', totalQuarts)
      .replace('{bottles}', totalBottles);

    // Visual stacked proportion bar
    const bar = document.createElement('div');
    bar.className = 'sm-bar';
    bar.setAttribute('aria-hidden', 'true');
    for (const item of items) {
      const seg = document.createElement('span');
      seg.className = `sm-seg sm-seg--${item.color}`;
      seg.setAttribute('style', `flex:${item.pct} 1 0`);
      seg.textContent = `${item.pct}%`;
      bar.append(seg);
    }

    // Ingredient cards
    const grid = document.createElement('div');
    grid.className = 'sm-ing-grid';
    const plainLines = [
      `${labels.listHeader || 'Recipe'} — ${recipe.shortLabel} (${fmtNum(st.vol, 1)} L)`,
      (labels.climateNotes && labels.climateNotes[st.climate]) || '',
    ];

    for (const item of items) {
      const litres = (st.vol * item.pct) / 100;
      const cups = litres / 0.236588;
      const amountTxt = (labels.amountFmt || '{l} L (~{cups} cups)')
        .replace('{l}', fmtNum(litres, 2))
        .replace('{cups}', fmtNum(cups, 1));

      plainLines.push(`- ${item.pct}% ${item.name}: ${amountTxt}`);

      const card = document.createElement('article');
      card.className = 'sm-ing-card';

      const top = document.createElement('div');
      top.className = 'sm-ing-top';
      const pctBadge = document.createElement('span');
      pctBadge.className = `sm-pct sm-pct--${item.color}`;
      pctBadge.textContent = `${item.pct}%`;
      const amt = document.createElement('strong');
      amt.className = 'sm-amt';
      amt.textContent = amountTxt;
      top.append(pctBadge, amt);

      const h3 = document.createElement('h3');
      h3.textContent = item.name;

      const swap = document.createElement('p');
      swap.className = 'sm-swap';
      swap.textContent = item.swap;

      card.append(top, h3, swap);
      grid.append(card);
    }
    lastPlainText = plainLines.filter(Boolean).join('\n');
    lastRender = { st, recipe, items, totalText: totalLine.textContent };

    const notesGrid = document.createElement('div');
    notesGrid.className = 'cal-grid';

    const whyBox = document.createElement('div');
    whyBox.className = 'cal-card';
    const whyH3 = document.createElement('h3');
    whyH3.textContent = labels.whyTitle || '';
    const whyP = document.createElement('p');
    whyP.textContent = recipe.why;
    whyBox.append(whyH3, whyP);

    const avoidBox = document.createElement('div');
    avoidBox.className = 'cal-card diag-avoid';
    const avoidH3 = document.createElement('h3');
    avoidH3.textContent = labels.avoidTitle || '';
    const avoidP = document.createElement('p');
    avoidP.textContent = recipe.avoid;
    avoidBox.append(avoidH3, avoidP);

    notesGrid.append(whyBox, avoidBox);

    const linksLabel = document.createElement('p');
    linksLabel.className = 'diag-links-label';
    linksLabel.textContent = labels.linksTitle || '';

    const linksWrap = document.createElement('div');
    linksWrap.className = 'diag-links';
    for (const lnk of recipe.links || []) {
      const a = document.createElement('a');
      a.className = 'diag-link';
      a.href = lnk.href;
      a.textContent = `${lnk.label} →`;
      linksWrap.append(a);
    }

    resultBox.replaceChildren(badge, h2, totalLine, bar, grid, notesGrid, linksLabel, linksWrap);

    if (statusOut) {
      statusOut.textContent = (labels.statusFmt || '')
        .replace('{name}', recipe.shortLabel)
        .replace('{vol}', fmtNum(st.vol, 1))
        .replace('{note}', (labels.climateNotes && labels.climateNotes[st.climate]) || '');
    }

    if (resetBtn) {
      const changed =
        st.preset !== defaults.preset || st.vol !== defaults.vol || st.climate !== defaults.climate;
      resetBtn.hidden = !changed;
    }

    if (copyStatus) copyStatus.textContent = '';
    if (updateUrl) syncUrl(st);
  }

  presetEl.addEventListener('change', () => render(true));
  climateEl.addEventListener('change', () => render(true));
  volEl.addEventListener('input', () => {
    if (potEl) potEl.value = 'custom';
    render(true);
  });
  volEl.addEventListener('change', () => {
    const clamped = clampVol(volEl.value);
    volEl.value = String(clamped);
    render(true);
  });

  if (potEl) {
    potEl.addEventListener('change', () => {
      if (potEl.value !== 'custom') {
        volEl.value = potEl.value;
        render(true);
      }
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

  async function copyText(text, okMsg) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        if (copyStatus) copyStatus.textContent = okMsg;
        return;
      }
    } catch {
      // fallback below
    }
    if (copyStatus) copyStatus.textContent = text;
  }

  if (pngBtn) {
    pngBtn.addEventListener('click', () => {
      if (!lastRender || typeof window === 'undefined' || !window.plantShareCard) return;
      const { st, recipe, items, totalText } = lastRender;
      const ok = window.plantShareCard.download({
        filename: `potting-mix-${recipe.id}-${fmtNum(st.vol, 1)}L.png`,
        eyebrow: labels.pngEyebrow || 'POTTING MIX RECIPE',
        title: recipe.shortLabel,
        subtitle: totalText,
        segments: items.map((x) => ({ pct: x.pct, color: x.color })),
        items: items.map((x) => {
          const litres = (st.vol * x.pct) / 100;
          const cups = litres / 0.236588;
          const amountTxt = (labels.amountFmt || '{l} L (~{cups} cups)')
            .replace('{l}', fmtNum(litres, 2))
            .replace('{cups}', fmtNum(cups, 1));
          return { tag: `${x.pct}% · ${amountTxt}`, label: x.name, detail: x.swap };
        }),
        footerNote: labels.pngFooter || '',
      });
      if (ok && copyStatus) copyStatus.textContent = labels.pngDone || 'PNG saved';
    });
  }

  if (addBatchBtn) {
    addBatchBtn.addEventListener('click', () => {
      const st = readState();
      const recipe = presetMap.get(st.preset);
      if (!recipe) return;
      batch.push({ preset: st.preset, vol: st.vol, climate: st.climate });
      if (batch.length > 20) batch = batch.slice(-20);
      saveBatch();
      renderBatch();
      if (copyStatus) {
        copyStatus.textContent = (labels.batchAdded || 'Added {name}')
          .replace('{name}', recipe.shortLabel)
          .replace('{vol}', fmtNum(st.vol, 1));
      }
    });
  }

  if (copyListBtn) {
    copyListBtn.addEventListener('click', () => copyText(lastPlainText, labels.copiedList || lastPlainText));
  }
  if (copyLinkBtn) {
    copyLinkBtn.addEventListener('click', () => copyText(location.href, labels.copiedLink || location.href));
  }

  try {
    const params = location.hash?.startsWith('#prefill?')
      ? new URLSearchParams(location.hash.slice('#prefill?'.length))
      : new URL(location.href).searchParams;
    const restored = { ...defaults };
    const p = params.get('preset');
    if (p && presetMap.has(p)) restored.preset = p;
    const v = params.get('vol');
    if (v !== null && Number.isFinite(Number(v)) && Number(v) >= 0.5 && Number(v) <= 100) {
      restored.vol = Math.round(Number(v) * 10) / 10;
    }
    const c = params.get('climate');
    if (c && validClimates.has(c)) restored.climate = c;
    applyState(restored);
  } catch {
    applyState(defaults);
  }

  loadBatch();
  render(false);
  renderBatch();
})();
