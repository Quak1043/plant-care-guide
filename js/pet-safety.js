(() => {
  const dataEl = document.getElementById('pet-safety-data');
  const grid = document.getElementById('pet-grid');
  const queryInput = document.getElementById('pet-query');
  const countEl = document.getElementById('pet-count');
  const clearBtn = document.getElementById('pet-clear');
  const swapPanel = document.getElementById('pet-swap-panel');
  if (!dataEl || !grid || !queryInput) return;

  let plants;
  try {
    plants = JSON.parse(dataEl.textContent || '[]');
  } catch {
    return;
  }
  if (!Array.isArray(plants) || !plants.length) return;

  const byId = new Map(plants.map((p) => [p.id, p]));
  const cards = [...grid.querySelectorAll('.pet-card')];
  const statusBtns = [...document.querySelectorAll('[data-pet-status]')];
  const lightBtns = [...document.querySelectorAll('[data-pet-light]')];
  const lang = (document.documentElement.lang || 'zh').slice(0, 2);
  const idx = lang === 'en' ? 1 : lang === 'it' ? 2 : 0;
  const t = (...v) => v[idx];

  const normalize = (str) =>
    String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();

  const validStatuses = new Set(['all', 'safe', 'caution', 'toxic']);
  const validLights = new Set(['all', 'low', 'indirect', 'bright']);

  const state = { q: '', status: 'all', light: 'all', focusId: '' };

  function syncUrl() {
    if (typeof history === 'undefined' || !history.replaceState) return;
    try {
      const next = new URL(location.href);
      const setOrDel = (k, v, def) => {
        if (v && v !== def) next.searchParams.set(k, v);
        else next.searchParams.delete(k);
      };
      setOrDel('q', state.q.trim(), '');
      setOrDel('status', state.status, 'all');
      setOrDel('light', state.light, 'all');
      setOrDel('plant', state.focusId, '');
      history.replaceState(null, '', next);
    } catch {
      // ignore non-standard history environments
    }
  }

  function renderSwapPanel(target) {
    if (!swapPanel) return;
    if (!target || target.pet === 'safe') {
      swapPanel.hidden = true;
      swapPanel.textContent = '';
      return;
    }
    const swaps = (target.swaps || []).map((id) => byId.get(id)).filter(Boolean);
    swapPanel.textContent = '';

    const heading = document.createElement('h2');
    heading.textContent =
      target.pet === 'toxic'
        ? t(
            `${target.name}对猫狗有毒 — 推荐这些同光照无毒替代`,
            `${target.name} is toxic to pets — try these safe swaps`,
            `${target.name} è tossica per gli animali — prova queste alternative sicure`
          )
        : t(
            `${target.name}需核对品种或防刺 — 可选这些明确无毒替代`,
            `${target.name} needs caution — try these confirmed pet-safe swaps`,
            `${target.name} richiede cautela — ecco alternative confermate sicure`
          );

    const summary = document.createElement('p');
    summary.className = 'pet-swap-summary';
    summary.textContent = `${target.name} (${target.latin}) · ${target.lightLabel} — ${target.note}`;

    const list = document.createElement('div');
    list.className = 'pet-swap-grid';
    for (const s of swaps) {
      const link = document.createElement('a');
      link.className = 'pet-swap-card';
      link.href = s.url;

      const badge = document.createElement('span');
      badge.className = 'tile-pet tile-pet--safe';
      badge.textContent = s.petLabel;

      const strong = document.createElement('strong');
      strong.textContent = s.name;

      const meta = document.createElement('small');
      meta.textContent = `${s.latin} · ${s.lightLabel} · ${s.droughtLabel}`;

      link.append(badge, strong, meta);
      list.append(link);
    }

    const actions = document.createElement('div');
    actions.className = 'pet-swap-actions';
    const showSafeBtn = document.createElement('button');
    showSafeBtn.type = 'button';
    showSafeBtn.className = 'pet-swap-filter-btn';
    showSafeBtn.textContent = t(
      `只看「${target.lightLabel}」下的全部安全植物`,
      `Filter all pet-safe plants for ${target.lightLabel.toLowerCase()}`,
      `Filtra tutte le piante sicure per ${target.lightLabel.toLowerCase()}`
    );
    showSafeBtn.addEventListener('click', () => {
      state.q = '';
      queryInput.value = '';
      state.status = 'safe';
      state.light = target.light;
      state.focusId = '';
      apply(true);
    });

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'pet-swap-close';
    closeBtn.textContent = t('收起推荐', 'Hide swaps', 'Chiudi');
    closeBtn.addEventListener('click', () => {
      state.focusId = '';
      swapPanel.hidden = true;
      swapPanel.textContent = '';
      syncUrl();
    });

    actions.append(showSafeBtn, closeBtn);
    swapPanel.append(heading, summary, list, actions);
    swapPanel.hidden = false;
  }

  function apply(updateUrl = true) {
    const tokens = normalize(state.q).split(/\s+/).filter(Boolean);
    let shown = 0;
    const matched = [];

    for (const card of cards) {
      const id = card.dataset.id;
      const item = byId.get(id);
      if (!item) continue;
      const okStatus = state.status === 'all' || item.pet === state.status;
      const okLight = state.light === 'all' || item.light === state.light;
      const hay = normalize(item.search + ' ' + item.note);
      const okQuery = !tokens.length || tokens.every((tok) => hay.includes(tok));
      const visible = okStatus && okLight && okQuery;
      card.hidden = !visible;
      if (visible) {
        shown += 1;
        matched.push(item);
      }
    }

    for (const btn of statusBtns) {
      btn.setAttribute('aria-pressed', String(btn.dataset.petStatus === state.status));
    }
    for (const btn of lightBtns) {
      btn.setAttribute('aria-pressed', String(btn.dataset.petLight === state.light));
    }

    if (countEl) {
      countEl.textContent = shown
        ? t(`显示 ${shown} / ${plants.length} 种植物`, `Showing ${shown} of ${plants.length} plants`, `${shown} di ${plants.length} piante`)
        : t('没有匹配的植物，试试清空关键词或切换筛选条件。', 'No matching plants — try clearing the search or filters.', 'Nessuna pianta trovata: prova ad azzerare i filtri.');
    }

    const active = Boolean(state.q.trim() || state.status !== 'all' || state.light !== 'all' || state.focusId);
    if (clearBtn) clearBtn.hidden = !active;

    let focusTarget = state.focusId ? byId.get(state.focusId) : null;
    if (!focusTarget && tokens.length && matched.length) {
      const risky = matched.find((m) => m.pet !== 'safe');
      if (risky && matched.length <= 6) focusTarget = risky;
    }
    renderSwapPanel(focusTarget);

    if (updateUrl) syncUrl();
  }

  queryInput.addEventListener('input', () => {
    state.q = queryInput.value;
    state.focusId = '';
    apply(true);
  });

  for (const btn of statusBtns) {
    btn.addEventListener('click', () => {
      const val = btn.dataset.petStatus || 'all';
      state.status = validStatuses.has(val) ? val : 'all';
      if (state.status === 'safe') state.focusId = '';
      apply(true);
    });
  }

  for (const btn of lightBtns) {
    btn.addEventListener('click', () => {
      const val = btn.dataset.petLight || 'all';
      state.light = validLights.has(val) ? val : 'all';
      apply(true);
    });
  }

  for (const btn of grid.querySelectorAll('.pet-swap-btn')) {
    btn.addEventListener('click', () => {
      const id = btn.dataset.swapFor || '';
      if (!byId.has(id)) return;
      state.focusId = id;
      apply(true);
      if (swapPanel && typeof swapPanel.scrollIntoView === 'function') {
        swapPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      state.q = '';
      state.status = 'all';
      state.light = 'all';
      state.focusId = '';
      queryInput.value = '';
      apply(true);
    });
  }

  try {
    const params = new URL(location.href).searchParams;
    const q = params.get('q') || '';
    const status = params.get('status') || 'all';
    const light = params.get('light') || 'all';
    const plant = params.get('plant') || '';
    if (q) {
      state.q = q;
      queryInput.value = q;
    }
    if (validStatuses.has(status)) state.status = status;
    if (validLights.has(light)) state.light = light;
    if (plant && byId.has(plant)) state.focusId = plant;
  } catch {
    // ignore URL parse errors
  }

  apply(false);
})();
