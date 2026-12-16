(() => {
  const tr=(zh,en,it)=>({it,en}[document.documentElement.lang]||zh);
  const form = document.querySelector('#waterLog');
  const list = document.querySelector('#waterEntries');
  const status = document.querySelector('#logStatus');
  const pots = document.querySelector('#pots');
  const key = 'plant-care.water.v1';
  const date = form.elements.day;
  const now = new Date();
  date.max = date.value = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0,10);

  function read() {
    const rows = JSON.parse(localStorage.getItem(key) || '[]');
    if (!Array.isArray(rows) || rows.some(r => !r || typeof r.day !== 'string')) throw Error();
    return rows;
  }

  function display(message = '') {
    try {
      const rows = read();
      list.replaceChildren();
      pots.replaceChildren(...Array.from(new Set(rows.map(r => r.pot)), name => new Option(name, name)));
      status.textContent = message || (rows.length ? tr('最近的检查排在前面','Newest first','Più recenti prima') : tr('还没有记录','No entries yet','Nessun controllo'));
      for (const row of rows) {
        const item = document.createElement('li');
        item.textContent = [row.day,row.pot,row.soil,row.action,row.memo].filter(Boolean).join(' · ');
        const remove = document.createElement('button');
        remove.type = 'button';
        remove.textContent = tr('删除','Remove','Rimuovi');
        remove.setAttribute('aria-label', remove.textContent + ' ' + row.day + ' ' + row.pot);
        remove.onclick = () => update(data => data.filter(r => r.id !== row.id), tr('已删除','Removed','Eliminato'));
        item.append(remove);
        list.append(item);
      }
    } catch {
      status.textContent = tr('无法读取本地记录，请检查浏览器的网站存储权限。','Cannot read browser storage','Impossibile leggere i dati locali');
    }
  }

  function update(change, message) {
    try {
      localStorage.setItem(key, JSON.stringify(change(read())));
      display(message);
      return true;
    } catch {
      status.textContent = tr('未能保存更改，请检查浏览器存储权限与剩余空间。','Cannot save in this browser','Salvataggio non disponibile');
      return false;
    }
  }

  form.onsubmit = event => {
    event.preventDefault();
    const row = Object.fromEntries(new FormData(form));
    row.pot = row.pot.trim();
    if (!row.pot) {
      status.textContent = tr('请填写盆名','Enter a pot name','Inserisci il nome del vaso');
      form.elements.pot.focus();
      return;
    }
    row.id = Date.now() + '-' + Math.random();
    if (update(rows => [row,...rows].sort((a,b) => b.day.localeCompare(a.day)), tr('已保存到本机','Saved locally','Salvato sul dispositivo'))) {
      form.elements.memo.value = '';
    }
  };
  window.addEventListener('storage', e => { if (!e.key || e.key === key) display(); });
  form.hidden = false;
  display();
})();
