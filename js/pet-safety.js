(() => {
  const dataEl = document.getElementById('pet-safety-data');
  const grid = document.getElementById('pet-grid');
  const queryInput = document.getElementById('pet-query');
  const countEl = document.getElementById('pet-count');
  const clearBtn = document.getElementById('pet-clear');
  const swapPanel = document.getElementById('pet-swap-panel');
  const auditPanel = document.getElementById('pet-audit-panel');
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
  const auditKey = 'pet:audit:v1';
  let auditIds = [];

  function loadAudit() {
    try {
      const raw = localStorage.getItem(auditKey);
      const arr = raw ? JSON.parse(raw) : [];
      if (Array.isArray(arr)) auditIds = [...new Set(arr.filter((id) => byId.has(id)))].slice(0, 30);
    } catch {
      auditIds = [];
    }
  }

  function saveAudit() {
    try {
      if (auditIds.length) localStorage.setItem(auditKey, JSON.stringify(auditIds));
      else localStorage.removeItem(auditKey);
    } catch {
      // ignore storage errors
    }
  }

  function renderAudit() {
    const selectedSet = new Set(auditIds);
    for (const btn of grid.querySelectorAll('.pet-audit-toggle')) {
      const id = btn.dataset.auditId || '';
      const active = selectedSet.has(id);
      btn.setAttribute('aria-pressed', String(active));
      btn.textContent = active
        ? t('✓ 已在全屋盘点', '✓ In home audit', '✓ Nel controllo')
        : t('+ 加入全屋盘点', '+ Add to home audit', '+ Aggiungi a controllo casa');
    }
    if (!auditPanel) return;
    if (!auditIds.length) {
      auditPanel.hidden = true;
      auditPanel.dataset.count = '0';
      auditPanel.dataset.toxic = '0';
      auditPanel.replaceChildren();
      return;
    }
    const items = auditIds.map((id) => byId.get(id)).filter(Boolean);
    const safeList = items.filter((p) => p.pet === 'safe');
    const cautionList = items.filter((p) => p.pet === 'caution');
    const toxicList = items.filter((p) => p.pet === 'toxic');

    auditPanel.hidden = false;
    auditPanel.dataset.count = String(items.length);
    auditPanel.dataset.toxic = String(toxicList.length);

    const badge = document.createElement('span');
    const badgeTone = toxicList.length ? 'autumn' : cautionList.length ? 'summer' : 'spring';
    badge.className = `cal-season-badge cal-season-badge--${badgeTone}`;
    badge.textContent = toxicList.length
      ? t(`发现 ${toxicList.length} 盆有毒植物 · 需移高处或替换`, `${toxicList.length} toxic plant(s) flagged — move high or swap`, `${toxicList.length} pianta/e tossica/he — sposta in alto o sostituisci`)
      : cautionList.length
        ? t(`无明确毒性 · ${cautionList.length} 盆需防刺或核对品种`, `No confirmed toxins · ${cautionList.length} caution/spine check`, `Nessuna tossica nota · ${cautionList.length} da verificare`)
        : t('全屋盘点通过 · 全部为 ASPCA 猫狗无毒品种', 'All clear · 100% ASPCA non-toxic to cats & dogs', 'Tutto sicuro · 100% non tossiche ASPCA');

    const h2 = document.createElement('h2');
    h2.textContent = t(
      `我家宠物安全批量盘点（已选 ${items.length} 盆）`,
      `My Home Pet-Safety Audit (${items.length} plants)`,
      `Controllo sicurezza piante di casa (${items.length} piante)`
    );

    const stats = document.createElement('div');
    stats.className = 'garden-dash';
    const statRows = [
      [safeList.length, t('ASPCA 无毒', 'Pet-safe', 'Sicure'), safeList.length ? 'garden-dash-card--today' : ''],
      [cautionList.length, t('需核对/防刺', 'Caution', 'Cautela'), ''],
      [toxicList.length, t('对猫狗有毒', 'Toxic', 'Tossiche'), toxicList.length ? 'garden-dash-card--warn' : ''],
    ];
    for (const [num, lbl, cls] of statRows) {
      const box = document.createElement('div');
      box.className = 'garden-dash-card' + (cls ? ' ' + cls : '');
      const stg = document.createElement('strong');
      stg.textContent = String(num);
      const spn = document.createElement('span');
      spn.textContent = lbl;
      box.append(stg, spn);
      stats.append(box);
    }

    const chips = document.createElement('div');
    chips.className = 'sm-batch-pots';
    for (const item of items) {
      const chip = document.createElement('span');
      chip.className = `sm-batch-chip pet-audit-chip--${item.pet}`;
      const txt = document.createElement('span');
      txt.textContent = `${item.name} · ${item.petLabel}`;
      const rm = document.createElement('button');
      rm.type = 'button';
      rm.className = 'sm-batch-rm';
      rm.textContent = '×';
      rm.setAttribute('aria-label', `${t('移除', 'Remove', 'Rimuovi')} ${item.name}`);
      rm.addEventListener('click', () => {
        auditIds = auditIds.filter((id) => id !== item.id);
        saveAudit();
        renderAudit();
      });
      chip.append(txt, rm);
      chips.append(chip);
    }

    const notes = [];
    if (toxicList.length) {
      const riskBox = document.createElement('article');
      riskBox.className = 'cal-card diag-avoid';
      const rh3 = document.createElement('h3');
      rh3.textContent = t('重点隔离清单（请放到猫狗无法跳及的高处或替换为安全品种）', 'Priority action list (move out of reach or swap)', 'Azioni prioritarie (metti fuori portata o sostituisci)');
      const rp = document.createElement('p');
      rp.textContent = toxicList
        .map((p) => {
          const bestSwap = (p.swaps || []).map((id) => byId.get(id)?.name).filter(Boolean).slice(0, 2).join(' / ');
          return `${p.name} (${p.lightLabel})${bestSwap ? t(` → 可换：${bestSwap}`, ` → safe swap: ${bestSwap}`, ` → alternativa: ${bestSwap}`) : ''}`;
        })
        .join('；');
      riskBox.append(rh3, rp);
      notes.push(riskBox);
    }

    const plainLines = [
      `${h2.textContent} — ${badge.textContent}`,
      ...items.map((p) => `- ${p.name} (${p.latin}): ${p.petLabel} · ${p.lightLabel}`),
    ];

    const statusLine = document.createElement('span');
    statusLine.className = 'wl-copy-status';
    statusLine.setAttribute('role', 'status');
    statusLine.setAttribute('aria-live', 'polite');

    const actions = document.createElement('div');
    actions.className = 'wl-action-btns';

    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.id = 'pet-audit-copy';
    copyBtn.className = 'pet-swap-btn';
    copyBtn.textContent = t('复制全屋盘点报告', 'Copy audit report', 'Copia riepilogo');
    copyBtn.addEventListener('click', async () => {
      const txt = plainLines.join('\n');
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(txt);
          statusLine.textContent = t('已复制全屋宠物安全盘点报告', 'Home pet-safety audit copied', 'Riepilogo sicurezza copiato');
          return;
        }
      } catch {}
      statusLine.textContent = txt;
    });

    const pngBtn = document.createElement('button');
    pngBtn.type = 'button';
    pngBtn.id = 'pet-audit-png';
    pngBtn.className = 'pet-swap-btn';
    pngBtn.textContent = t('保存 4:5 盘点卡 (PNG)', 'Save 4:5 audit card (PNG)', 'Salva scheda PNG');
    pngBtn.addEventListener('click', () => {
      if (!window.plantShareCard) return;
      const ok = window.plantShareCard.download({
        filename: `home-pet-audit-${items.length}pots.png`,
        eyebrow: t('绿植养护指南 · 全屋猫狗安全盘点卡', 'PLANT CARE GUIDE · HOME PET AUDIT', 'GUIDA ALLE PIANTE · CONTROLLO ANIMALI'),
        title: `${items.length} ${t('盆植物盘点', 'Plants Audited', 'Piante verificate')}`,
        subtitle: badge.textContent,
        items: [
          { tag: t('ASPCA 无毒', 'Safe', 'Sicure'), label: `${safeList.length}`, detail: safeList.map((p) => p.name).join(' · ') || '—' },
          { tag: t('对猫狗有毒', 'Toxic', 'Tossiche'), label: `${toxicList.length}`, detail: toxicList.map((p) => p.name).join(' · ') || t('无有毒品种', 'None', 'Nessuna') },
          { tag: t('需核对/防刺', 'Caution', 'Cautela'), label: `${cautionList.length}`, detail: cautionList.map((p) => p.name).join(' · ') || '—' },
        ],
        footerNote: t('plant-care-guide.xyz/pet-safety.html · ASPCA 参考', 'plant-care-guide.xyz/en-pet-safety.html · ASPCA ref', 'plant-care-guide.xyz/it-pet-safety.html · ASPCA'),
      });
      if (ok) statusLine.textContent = t('已导出 4:5 盘点卡（PNG）', 'Saved 4:5 Audit PNG card', 'Scheda controllo PNG salvata');
    });

    const printBtn = document.createElement('button');
    printBtn.type = 'button';
    printBtn.className = 'pet-swap-btn';
    printBtn.setAttribute('data-print-sheet', '1');
    printBtn.textContent = t('打印盘点单', 'Print audit sheet', 'Stampa scheda');

    const clrBtn = document.createElement('button');
    clrBtn.type = 'button';
    clrBtn.id = 'pet-audit-clear';
    clrBtn.className = 'clear-query';
    clrBtn.textContent = t('清空盘点', 'Clear audit', 'Svuota');
    clrBtn.addEventListener('click', () => {
      auditIds = [];
      saveAudit();
      renderAudit();
    });

    actions.append(copyBtn, pngBtn, printBtn, clrBtn, statusLine);
    auditPanel.replaceChildren(badge, h2, stats, chips, ...notes, actions);
  }

  const state = { q: '', status: 'all', light: 'all', focusId: '' };

  function syncUrl() {
    if (typeof history === 'undefined' || !history.replaceState) return;
    try {
      const next = new URL(location.href);
      if (next.hash.startsWith('#prefill?')) next.hash = '';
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

  for (const btn of grid.querySelectorAll('.pet-audit-toggle')) {
    btn.addEventListener('click', () => {
      const id = btn.dataset.auditId || '';
      if (!byId.has(id)) return;
      if (auditIds.includes(id)) auditIds = auditIds.filter((x) => x !== id);
      else auditIds = [...auditIds, id].slice(-30);
      saveAudit();
      renderAudit();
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
    const params = location.hash?.startsWith('#prefill?')
      ? new URLSearchParams(location.hash.slice('#prefill?'.length))
      : new URL(location.href).searchParams;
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

  loadAudit();
  renderAudit();
  apply(false);
})();
