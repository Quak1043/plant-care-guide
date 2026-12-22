(() => {
  const tr=(zh,en,it)=>({it,en}[document.documentElement.lang]||zh);
  const form = document.querySelector('#waterLog');
  const list = document.querySelector('#waterEntries');
  const status = document.querySelector('#logStatus');
  const pots = document.querySelector('#pots');
  const key = 'plant-care.water.v1';
  const controls = document.createElement('div');
  controls.className='log-tools';
  const label=document.createElement('label');
  label.textContent=tr('按盆查看','Filter by pot','Filtra per vaso');
  const filter=document.createElement('select');
  label.append(filter);
  const backup=document.createElement('button');
  backup.type='button';
  backup.textContent=tr('下载全部记录（JSON）','Download all entries (JSON)','Scarica tutto (JSON)');
  controls.append(label,backup);
  list.before(controls);
  filter.onchange=()=>display();
  backup.onclick=()=>{
    try {
      const raw=localStorage.getItem(key);
      if(!raw)return display();
      const link=document.createElement('a');
      link.href=URL.createObjectURL(new Blob([raw],{type:'application/json'}));
      link.download='plant-care-water.json';
      link.click();
      setTimeout(()=>URL.revokeObjectURL(link.href),30000);
    } catch { status.textContent=tr('下载失败','Download failed','Download non riuscito'); }
  };
  const date = form.elements.day;
  const now = new Date();
  date.max = date.value = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0,10);

  function read() {
    const rows = JSON.parse(localStorage.getItem(key) || '[]');
    if (!Array.isArray(rows)) throw Error();
    return rows;
  }

  function valid(r) {
    if(!r || typeof r.pot!=='string'||!r.pot.trim()||typeof r.day!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(r.day))return false;
    const time=Date.parse(r.day);
    return Number.isFinite(time)&&new Date(time).toISOString().slice(0,10)===r.day &&
      ['memo','soil','action'].every(k=>r[k]==null||typeof r[k]==='string');
  }
  function unique(rows,r){
    return typeof r.id==='string' && r.id.trim() && rows.filter(x=>x?.id===r.id).length===1;
  }

  function display(message = '', selected = filter.value) {
    list.replaceChildren();
    pots.replaceChildren();
    label.hidden=true;
    try {
      const all=read();
      const counts=new Map();
      for(const row of all)counts.set(row?.id,(counts.get(row?.id)||0)+1);
      const removable=r=>typeof r.id==='string' && r.id.trim() && counts.get(r.id)===1;
      const rows=all.filter(valid).sort((a,b)=>b.day.localeCompare(a.day));
      const names=[...new Set(rows.map(r=>r.pot))];
      pots.replaceChildren(...names.map(name=>new Option(name,name)));
      filter.replaceChildren(new Option(tr('全部','All pots','Tutti i vasi'),''),...names.map(name=>new Option(name,name)));
      filter.value=names.includes(selected)?selected:'';
      label.hidden=!names.length;
      backup.disabled=!all.length;
      status.textContent = message || (rows.length ? tr('最近的检查排在前面','Newest first','Più recenti prima') : tr('还没有记录','No entries yet','Nessun controllo'));
      if(rows.length!==all.length||rows.some(r=>!removable(r)))status.textContent+=tr(' · 部分记录异常，已保留原始数据，请先下载备份。',' · Some entries need review. Download the original data.',' · Alcune voci richiedono verifica. Scarica i dati originali.');
      for (const row of rows) {
        if(filter.value && row.pot!==filter.value)continue;
        const item = document.createElement('li');
        item.textContent = [row.day,row.pot,row.soil,row.action,row.memo].filter(Boolean).join(' · ');
        const remove = document.createElement('button');
        remove.type = 'button';
        remove.textContent = tr('删除','Remove','Rimuovi');
        remove.setAttribute('aria-label', remove.textContent + ' ' + row.day + ' ' + row.pot);
        remove.disabled=!removable(row);
        remove.onclick = () => update(data => {
          if(!unique(data,row)||!data.some(r=>JSON.stringify(r)===JSON.stringify(row)))throw Error();
          return data.filter(r=>r?.id!==row.id);
        }, tr('已删除','Removed','Eliminato'));
        item.append(remove);
        list.append(item);
      }
    } catch {
      backup.disabled=false;
      status.textContent = tr('无法读取本地记录，请检查浏览器的网站存储权限。','Cannot read browser storage','Impossibile leggere i dati locali');
    }
  }

  function update(change, message, selected) {
    try {
      localStorage.setItem(key, JSON.stringify(change(read())));
      display(message,selected);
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
    if(!valid(row)||row.day>date.max){
      status.textContent=tr('请检查日期，不能晚于今天。','Enter a valid date no later than today.','Inserisci una data valida non successiva a oggi.');
      date.focus();
      return;
    }
    row.id = Date.now() + '-' + Math.random();
    if (update(rows => [row,...rows], tr('已保存到本机','Saved locally','Salvato sul dispositivo'),filter.value?row.pot:'')) {
      form.elements.memo.value = '';
    }
  };
  window.addEventListener('storage', e => { if (!e.key || e.key === key) display(); });
  form.hidden = false;
  display();
})();
