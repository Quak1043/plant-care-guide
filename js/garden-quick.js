(() => {
  const btn = document.querySelector('.read-options .save-garden');
  const store = window.gardenStore;
  if (!btn || !store) return;

  const plantId = btn.dataset.plant;
  if (!plantId) return;

  const lang = document.documentElement.lang || 'zh-CN';
  const i = lang.startsWith('it') ? 2 : lang.startsWith('en') ? 1 : 0;
  const t = (zh, en, it) => [zh, en, it][i];
  const gardenUrl = i === 0 ? 'garden.html' : i === 1 ? 'en-garden.html' : 'it-garden.html';
  const status = document.querySelector('.read-options .save-garden-status');

  const labels = {
    add: t('加入我的花园', 'Save to garden', 'Salva in giardino'),
    saved: t('已在花园 ✓', 'Saved in garden ✓', 'Nel giardino ✓'),
    addedMsg: t('已加入我的花园 · ', 'Saved to My garden · ', 'Salvata nel giardino · '),
    removedMsg: t('已从我的花园移除', 'Removed from My garden', 'Rimossa dal giardino'),
    planLink: t('安排检查日期 →', 'Schedule check →', 'Programma controllo →'),
    errMsg: t('浏览器存储不可用，无法保存。', 'Browser storage unavailable.', 'Archiviazione del browser non disponibile.'),
  };

  let entries = {};
  const load = () => {
    try {
      entries = store.load((id) => id === plantId);
      return true;
    } catch {
      entries = {};
      return false;
    }
  };

  const render = () => {
    const isSaved = Object.hasOwn(entries, plantId);
    const date = entries[plantId] || '';
    btn.setAttribute('aria-pressed', String(isSaved));
    btn.textContent = isSaved ? labels.saved : labels.add;
    if (isSaved && date) {
      btn.setAttribute('title', t('下次检查：', 'Next check: ', 'Prossimo controllo: ') + date);
    } else {
      btn.removeAttribute('title');
    }
  };

  const announceSaved = () => {
    if (!status) return;
    status.replaceChildren();
    status.append(labels.addedMsg);
    const link = document.createElement('a');
    link.href = `${gardenUrl}#prefill?plant=${encodeURIComponent(plantId)}&section=plan`;
    link.textContent = labels.planLink;
    status.append(link);
  };

  load();
  render();
  btn.hidden = false;

  btn.addEventListener('click', () => {
    const wasSaved = Object.hasOwn(entries, plantId);
    try {
      store.set(plantId, wasSaved ? undefined : '');
      load();
      render();
      if (wasSaved) {
        if (status) status.textContent = labels.removedMsg;
      } else {
        announceSaved();
      }
    } catch {
      if (status) status.textContent = labels.errMsg;
    }
  });

  store.watch(() => {
    load();
    render();
  });
})();
