(() => {
  const lang = document.documentElement.lang || 'zh-CN';
  const tr = (zh, en, it) => ({ it, en }[lang] || zh);
  const form = document.querySelector('#waterLog');
  const list = document.querySelector('#waterEntries');
  const status = document.querySelector('#logStatus');
  const pots = document.querySelector('#pots');
  if (!form || !list || !status || !pots) return;

  const key = 'plant-care.water.v1';
  const localToday = () => {
    const now = new Date();
    return new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  };
  const dayNumber = (iso) => Math.round(Date.parse(iso + 'T00:00:00Z') / 86400000);

  const controls = document.createElement('div');
  controls.className = 'log-tools';
  const label = document.createElement('label');
  label.textContent = tr('按盆查看', 'Filter by pot', 'Filtra per vaso');
  const filter = document.createElement('select');
  label.append(filter);

  const backup = document.createElement('button');
  backup.type = 'button';
  backup.id = 'water-export';
  backup.textContent = tr('下载全部记录（JSON）', 'Download all entries (JSON)', 'Scarica tutto (JSON)');

  const importInput = document.createElement('input');
  importInput.type = 'file';
  importInput.id = 'water-import-file';
  importInput.accept = 'application/json,.json';
  importInput.hidden = true;

  const importBtn = document.createElement('button');
  importBtn.type = 'button';
  importBtn.id = 'water-import';
  importBtn.textContent = tr('导入备份（JSON）', 'Import backup (JSON)', 'Importa backup (JSON)');
  importBtn.onclick = () => importInput.click();

  const summary = document.createElement('p');
  summary.id = 'waterSummary';
  summary.className = 'water-summary';
  summary.setAttribute('role', 'status');
  summary.hidden = true;

  const trendBox = document.createElement('div');
  trendBox.id = 'waterTrend';
  trendBox.className = 'water-trend';
  trendBox.hidden = true;

  controls.append(label, backup, importBtn, importInput);
  list.before(controls, summary, trendBox);

  filter.onchange = () => display();
  backup.onclick = () => {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return display();
      const link = document.createElement('a');
      link.href = URL.createObjectURL(new Blob([raw], { type: 'application/json' }));
      link.download = 'plant-care-water.json';
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    } catch {
      status.textContent = tr('下载失败', 'Download failed', 'Download non riuscito');
    }
  };

  const date = form.elements.day;
  const syncToday = (fillEmpty = false) => {
    const today = localToday();
    date.max = today;
    if (fillEmpty && !date.value) date.value = today;
  };
  syncToday(true);

  function read() {
    const rows = JSON.parse(localStorage.getItem(key) || '[]');
    if (!Array.isArray(rows)) throw Error();
    return rows;
  }

  function valid(r) {
    if (!r || typeof r.pot !== 'string' || !r.pot.trim() || r.pot.trim().length > 60 || typeof r.day !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(r.day)) return false;
    const time = Date.parse(r.day);
    return (
      Number.isFinite(time) &&
      new Date(time).toISOString().slice(0, 10) === r.day &&
      ['memo', 'soil', 'action'].every((k) => r[k] == null || typeof r[k] === 'string')
    );
  }
  function unique(rows, r) {
    return typeof r.id === 'string' && r.id.trim() && rows.filter((x) => x?.id === r.id).length === 1;
  }
  const signature = (r) => [r.day, r.pot.trim(), r.soil || '', r.action || '', r.memo || ''].join('\0');

  function formatNumber(n) {
    return new Intl.NumberFormat(lang, { maximumFractionDigits: 1 }).format(n);
  }

  function renderSummary(rows, potNames) {
    const visible = filter.value ? rows.filter((r) => r.pot === filter.value) : rows;
    if (!visible.length) {
      summary.hidden = true;
      summary.textContent = '';
      trendBox.hidden = true;
      trendBox.replaceChildren();
      return;
    }
    const today = localToday();
    const latest = visible[0].day;
    const ago = Math.max(0, dayNumber(today) - dayNumber(latest));
    const agoText =
      ago === 0
        ? tr('今天', 'today', 'oggi')
        : tr(`${ago} 天前`, `${ago}d ago`, `${ago} g fa`);

    const singlePot = filter.value || (potNames.length === 1 ? potNames[0] : '');
    trendBox.hidden = true;
    trendBox.replaceChildren();
    if (singlePot) {
      const uniqueDays = [...new Set(visible.map((r) => r.day))].sort();
      const gaps = [];
      const spans = [];
      for (let idx = 1; idx < uniqueDays.length; idx += 1) {
        const diff = dayNumber(uniqueDays[idx]) - dayNumber(uniqueDays[idx - 1]);
        if (diff > 0) {
          gaps.push(diff);
          spans.push({ from: uniqueDays[idx - 1].slice(5), to: uniqueDays[idx].slice(5), days: diff });
        }
      }
      let intervalPart = '';
      if (gaps.length) {
        const avg = gaps.reduce((a, b) => a + b, 0) / gaps.length;
        const min = Math.min(...gaps);
        const max = Math.max(...gaps);
        intervalPart =
          min === max
            ? tr(` · 实测间隔 ${min} 天`, ` · observed interval ${min} days`, ` · intervallo osservato ${min} giorni`)
            : tr(
                ` · 实测间隔平均 ${formatNumber(avg)} 天（${min}–${max} 天）`,
                ` · avg interval ${formatNumber(avg)} days (${min}–${max}d)`,
                ` · intervallo medio ${formatNumber(avg)} giorni (${min}–${max} g)`
              );
        if (spans.length >= 2) {
          const recent = spans.slice(-8);
          const peak = Math.max(...recent.map((s) => s.days), 1);
          const lastGap = recent[recent.length - 1].days;
          const delta = Math.round((lastGap - avg) * 10) / 10;
          const trendNote =
            delta <= -1.5
              ? tr(`近期变干加快（最近 ${lastGap} 天，比均值快 ${formatNumber(Math.abs(delta))} 天）`, `Drying faster lately (last ${lastGap}d, ${formatNumber(Math.abs(delta))}d shorter than avg)`, `Asciuga più in fretta (ultimo ${lastGap} g, -${formatNumber(Math.abs(delta))} g rispetto alla media)`)
              : delta >= 1.5
                ? tr(`近期变干放缓（最近 ${lastGap} 天，比均值慢 ${formatNumber(delta)} 天）`, `Drying slower lately (last ${lastGap}d, +${formatNumber(delta)}d longer than avg)`, `Asciuga più lentamente (ultimo ${lastGap} g, +${formatNumber(delta)} g rispetto alla media)`)
                : tr(`干湿节奏稳定（均值 ${formatNumber(avg)} 天）`, `Steady drying rhythm (avg ${formatNumber(avg)}d)`, `Ritmo regolare (media ${formatNumber(avg)} g)`);

          const head = document.createElement('p');
          head.className = 'water-trend__head';
          head.textContent = tr('实测浇水间隔趋势：', 'Observed interval trend: ', 'Andamento intervalli: ') + trendNote;

          const bars = document.createElement('div');
          bars.className = 'water-trend__bars';
          for (const sp of recent) {
            const row = document.createElement('div');
            row.className = 'water-trend__row';
            const lbl = document.createElement('span');
            lbl.className = 'water-trend__lbl';
            lbl.textContent = `${sp.from} → ${sp.to}`;
            const track = document.createElement('span');
            track.className = 'water-trend__track';
            const fill = document.createElement('span');
            fill.className = 'water-trend__fill';
            const pct = Math.max(12, Math.round((sp.days / peak) * 100));
            fill.setAttribute('style', `width:${pct}%`);
            track.append(fill);
            const val = document.createElement('strong');
            val.className = 'water-trend__val';
            val.textContent = tr(`${sp.days} 天`, `${sp.days}d`, `${sp.days} g`);
            row.append(lbl, track, val);
            bars.append(row);
          }
          trendBox.replaceChildren(head, bars);
          trendBox.hidden = false;
        }
      }
      summary.textContent = tr(
        `${singlePot}：${visible.length} 次检查 · 最近 ${latest}（${agoText}）${intervalPart}`,
        `${singlePot}: ${visible.length} checks · latest ${latest} (${agoText})${intervalPart}`,
        `${singlePot}: ${visible.length} controlli · ultimo ${latest} (${agoText})${intervalPart}`
      );
    } else {
      summary.textContent = tr(
        `共 ${potNames.length} 盆 · ${visible.length} 次检查 · 最近 ${latest}（${agoText}）`,
        `${potNames.length} pots · ${visible.length} checks · latest ${latest} (${agoText})`,
        `${potNames.length} vasi · ${visible.length} controlli · ultimo ${latest} (${agoText})`
      );
    }
    summary.hidden = false;
  }

  function mergeImport(raw) {
    const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
    if (!Array.isArray(parsed)) throw Error('Invalid water log backup');
    let existing = [];
    try {
      existing = read();
    } catch {
      existing = [];
    }
    const seenSig = new Set(existing.filter(valid).map(signature));
    const seenIds = new Set(existing.map((r) => r?.id).filter((id) => typeof id === 'string' && id.trim()));
    const today = localToday();
    let imported = 0;
    let dupes = 0;
    let skipped = 0;
    const added = [];
    for (const item of parsed) {
      if (!valid(item) || item.day > today) {
        skipped += 1;
        continue;
      }
      const clean = {
        pot: item.pot.trim(),
        day: item.day,
        soil: item.soil || '',
        action: item.action || '',
        memo: item.memo || '',
      };
      const sig = signature(clean);
      if (seenSig.has(sig)) {
        dupes += 1;
        continue;
      }
      let id = typeof item.id === 'string' && item.id.trim() && !seenIds.has(item.id)
        ? item.id
        : Date.now() + '-' + Math.random().toString(36).slice(2) + '-' + imported;
      while (seenIds.has(id)) id += 'x';
      clean.id = id;
      seenIds.add(id);
      seenSig.add(sig);
      added.push(clean);
      imported += 1;
    }
    if (!imported && !dupes && skipped) throw Error('No valid water log entries');
    localStorage.setItem(key, JSON.stringify([...added, ...existing]));
    return { imported, dupes, skipped };
  }

  importInput.onchange = async () => {
    const file = importInput.files?.[0];
    importInput.value = '';
    if (!file) return;
    try {
      const { imported, dupes, skipped } = mergeImport(await file.text());
      const parts = [tr(`已导入 ${imported} 条记录`, `Imported ${imported} entries`, `Importate ${imported} voci`)];
      if (dupes) parts.push(tr(`跳过 ${dupes} 条重复`, `${dupes} duplicate skipped`, `${dupes} duplicate ignorate`));
      if (skipped) parts.push(tr(`忽略 ${skipped} 条无效项`, `${skipped} invalid skipped`, `${skipped} non valide ignorate`));
      display(parts.join(' · '));
    } catch {
      status.textContent = tr(
        '备份文件无效，未修改现有浇水记录。',
        'Invalid backup file. Existing entries unchanged.',
        'File di backup non valido. Voci esistenti invariate.'
      );
    }
  };

  function display(message = '', selected = filter.value) {
    list.replaceChildren();
    pots.replaceChildren();
    label.hidden = true;
    try {
      const all = read();
      const counts = new Map();
      for (const row of all) counts.set(row?.id, (counts.get(row?.id) || 0) + 1);
      const removable = (r) => typeof r.id === 'string' && r.id.trim() && counts.get(r.id) === 1;
      const rows = all.filter(valid).sort((a, b) => b.day.localeCompare(a.day));
      const names = [...new Set(rows.map((r) => r.pot))];
      pots.replaceChildren(...names.map((name) => new Option(name, name)));
      filter.replaceChildren(new Option(tr('全部', 'All pots', 'Tutti i vasi'), ''), ...names.map((name) => new Option(name, name)));
      filter.value = names.includes(selected) ? selected : '';
      label.hidden = !names.length;
      backup.disabled = !all.length;
      renderSummary(rows, names);
      status.textContent =
        message || (rows.length ? tr('最近的检查排在前面', 'Newest first', 'Più recenti prima') : tr('还没有记录', 'No entries yet', 'Nessun controllo'));
      if (rows.length !== all.length || rows.some((r) => !removable(r))) {
        status.textContent += tr(
          ' · 部分记录异常，已保留原始数据，请先下载备份。',
          ' · Some entries need review. Download the original data.',
          ' · Alcune voci richiedono verifica. Scarica i dati originali.'
        );
      }
      for (const row of rows) {
        if (filter.value && row.pot !== filter.value) continue;
        const item = document.createElement('li');
        item.textContent = [row.day, row.pot, row.soil, row.action, row.memo].filter(Boolean).join(' · ');
        const remove = document.createElement('button');
        remove.type = 'button';
        remove.textContent = tr('删除', 'Remove', 'Rimuovi');
        remove.setAttribute('aria-label', remove.textContent + ' ' + row.day + ' ' + row.pot);
        remove.disabled = !removable(row);
        remove.onclick = () =>
          update(
            (data) => {
              if (!unique(data, row) || !data.some((r) => JSON.stringify(r) === JSON.stringify(row))) throw Error();
              return data.filter((r) => r?.id !== row.id);
            },
            tr('已删除', 'Removed', 'Eliminato')
          );
        item.append(remove);
        list.append(item);
      }
    } catch {
      backup.disabled = false;
      summary.hidden = true;
      trendBox.hidden = true;
      status.textContent = tr(
        '无法读取本地记录，请检查浏览器的网站存储权限。',
        'Cannot read browser storage',
        'Impossibile leggere i dati locali'
      );
    }
  }

  function update(change, message, selected) {
    try {
      localStorage.setItem(key, JSON.stringify(change(read())));
      display(message, selected);
      return true;
    } catch {
      status.textContent = tr(
        '未能保存更改，请检查浏览器存储权限与剩余空间。',
        'Cannot save in this browser',
        'Salvataggio non disponibile'
      );
      return false;
    }
  }

  form.onsubmit = (event) => {
    event.preventDefault();
    syncToday();
    const row = Object.fromEntries(new FormData(form));
    row.pot = row.pot.trim();
    if (!row.pot) {
      status.textContent = tr('请填写盆名', 'Enter a pot name', 'Inserisci il nome del vaso');
      form.elements.pot.focus();
      return;
    }
    if (!valid(row) || row.day > date.max) {
      status.textContent = tr(
        '请检查日期，不能晚于今天。',
        'Enter a valid date no later than today.',
        'Inserisci una data valida non successiva a oggi.'
      );
      date.focus();
      return;
    }
    row.id = Date.now() + '-' + Math.random();
    if (update((rows) => [row, ...rows], tr('已保存到本机', 'Saved locally', 'Salvato sul dispositivo'), filter.value ? row.pot : '')) {
      form.elements.memo.value = '';
    }
  };

  window.addEventListener('storage', (e) => {
    if (!e.key || e.key === key) display();
  });
  window.addEventListener('focus', () => syncToday(false));
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) syncToday();
  });
  window.waterLogImport = mergeImport;
  form.hidden = false;
  display();
})();
