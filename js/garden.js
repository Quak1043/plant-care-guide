const $ = id => document.getElementById(id);
function el(tag, text, props = {}) {
  return Object.assign(document.createElement(tag), {textContent:text}, props);
}
const button = (text, onclick, label) => {
  const b = el('button', text, {type:'button', onclick});
  if (label) b.setAttribute('aria-label', label);
  return b;
};
const link = p => el('a', p.nameZh, {href:p.id+'.html'});
const localDate = () => {
  const d = new Date();
  return new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,10);
};
const addDays = (iso, days) => {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dt.toISOString().slice(0, 10);
};
const ROOM_LABELS = { '': '全部房间', living: '客厅', bedroom: '卧室', balcony: '阳台 / 窗台', office: '书房 / 办公桌', bathroom: '卫生间' };
const HEALTH_LABELS = { '': '', thriving: '状态良好', watch: '需留意', recover: '缓苗 / 隔离观察' };

$('recipe').oninput = () => $('recipe').querySelector('output').value = '';
$('recipe').onsubmit = e => {
  e.preventDefault();
  const out = e.target.querySelector('output');
  const [total,...parts] = [...e.target.querySelectorAll('input')].map(x=>x.valueAsNumber);
  if (!Number.isFinite(total) || total <= 0 || parts.some(n=>!Number.isFinite(n) || n < 0)) { out.value = ''; return; }
  const sum = parts.reduce((a,b)=>a+b);
  out.value = sum ? parts.map((n,i)=>
    ['基础土','透气颗粒','树皮'][i]+' '+Number((total*n/sum).toFixed(3))+' 升'
  ).join(' · ') : '至少一项份数应大于 0。';
};

function calendarBundle(items, filename) {
  const stamp = new Date().toISOString().replace(/[-:]/g,'').split('.')[0]+'Z';
  const lines = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Plant Care Guide//Garden//ZH'];
  for (const [p, date] of items) {
    lines.push(
      'BEGIN:VEVENT','UID:'+p.id+'-'+date+'@plant-care-guide.xyz','DTSTAMP:'+stamp,
      'DTSTART:'+date.replaceAll('-','')+'T090000','DURATION:PT15M',
      'SUMMARY:检查'+p.nameZh+'是否需要补水','URL:https://plant-care-guide.xyz/'+p.id+'.html',
      'BEGIN:VALARM','TRIGGER:-PT15M','ACTION:DISPLAY','DESCRIPTION:检查'+p.nameZh,
      'END:VALARM','END:VEVENT'
    );
  }
  lines.push('END:VCALENDAR','');
  const href = URL.createObjectURL(new Blob([lines.join('\r\n')], {type:'text/calendar;charset=utf-8'}));
  el('a','',{href,download:filename}).click();
  setTimeout(()=>URL.revokeObjectURL(href),30000);
}
function calendar(p, date) {
  calendarBundle([[p, date]], p.id+'-'+date+'.ics');
}

function start(plants) {
  const store=window.gardenStore;
  const byId = new Map(plants.map(p=>[p.id,p]));
  const params=new URLSearchParams(location.hash?.startsWith('#prefill?') ? location.hash.slice('#prefill?'.length) : location.search);
  let entries={}, meta={}, activeRoom='', writable=true;
  const known=id=>byId.has(id);
  function load(){
    try {entries=store.load(known);meta=store.loadMeta?store.loadMeta(known):{};writable=true;}
    catch {writable=false;}
  }
  load();
  function save(id) {
    try { store.set(id,entries[id]);load(); }
    catch {writable=false;}
    render(); recommend();
  }
  store.watch(()=>{
    const id=$('target').value, previous=entries[id];
    load();render();recommend();
    if(previous!==entries[id])dateForTarget();
  });
  function focusPlant(p) {
    $('target').value=p.id;
    dateForTarget();
    location.hash='plan';
    $('when').focus();
  }
  function dateForTarget() {
    const id=$('target').value;
    const existing=entries[id];
    $('when').min=localDate();
    $('when').value=existing>=localDate()?existing:'';
    const info=meta[id]||{room:'',note:'',health:''};
    if($('room'))$('room').value=info.room||'';
    if($('health'))$('health').value=info.health||'';
    if($('note'))$('note').value=info.note||'';
  }
  const dashBar=el('div','',{id:'garden-summary',className:'garden-dash'});
  const roomBar=el('div','',{id:'garden-rooms',className:'garden-rooms'});
  $('saved').after(dashBar,roomBar);
  const backupBar=el('div','',{className:'log-tools'});
  const exportBtn=button('导出备份（JSON）',()=>{
    try {
      const href=URL.createObjectURL(new Blob([store.exportText(known)],{type:'application/json;charset=utf-8'}));
      el('a','',{href,download:'plant-care-garden.json'}).click();
      setTimeout(()=>URL.revokeObjectURL(href),30000);
    } catch { $('saved').textContent='导出失败，请检查浏览器权限。'; }
  });
  exportBtn.id='garden-export';
  const importInput=el('input','',{type:'file',id:'garden-import-file',accept:'application/json,.json',hidden:true});
  const importBtn=button('导入备份（JSON）',()=>importInput.click());
  importBtn.id='garden-import';
  importInput.onchange=async()=>{
    const file=importInput.files?.[0];
    importInput.value='';
    if(!file)return;
    try {
      const {imported,skipped}=store.merge(await file.text(),known);
      load();render();recommend();dateForTarget();
      $('saved').textContent='已导入 '+imported+' 种植物'+(skipped?'（已跳过 '+skipped+' 条无效项）':'')+' · 共收藏 '+Object.keys(entries).length+' 种植物';
    } catch {
      $('saved').textContent='备份文件无效，未修改现有记录。';
    }
  };
  const icsAllBtn=button('导出全部日历（.ics）',()=>{
    const scheduled=Object.entries(entries).filter(([,d])=>Boolean(d)).sort((a,b)=>a[1].localeCompare(b[1])).map(([id,d])=>[byId.get(id),d]).filter(([p])=>Boolean(p));
    if(scheduled.length) calendarBundle(scheduled,'plant-care-schedule.ics');
  });
  icsAllBtn.id='garden-ics-all';
  const printBtn=button('打印托养手册',()=>window.print());
  printBtn.id='garden-print';
  backupBar.append(exportBtn,importBtn,icsAllBtn,printBtn,importInput);
  const sitterSheet=el('section','',{id:'sitter-sheet',className:'sitter-sheet'});
  $('tasks').after(backupBar,sitterSheet);
  const petText = p => ({
    safe: '对猫狗无毒（ASPCA）',
    caution: '视具体品种或带刺需隔离',
    toxic: '对猫狗有毒，请放高处',
  })[p.traits?.pet || 'caution'];
  function renderSitter(sorted) {
    sitterSheet.replaceChildren();
    sitterSheet.append(
      el('h2', sorted.length ? '我的花园托养照料手册（共 '+sorted.length+' 盆）' : '室内植物托养照料卡（空白模板）'),
      el('p', '每次补水前请先摸土或掂盆重，浇透后及时倒空托盘积水，切勿按固定天数机械浇水。')
    );
    const grid=el('div','',{className:'sitter-grid'});
    if (!sorted.length) {
      for (let n=1;n<=3;n++) {
        const card=el('article','',{className:'sitter-card'});
        card.append(
          el('h3', '植物 '+n+'：______________________'),
          el('p', '摆放位置与光照：______________________'),
          el('p', '浇水判断：____________________________'),
          el('div','□ 日期 ______ 盆土状态 ______ 处理 ______',{className:'sitter-checkline'})
        );
        grid.append(card);
      }
    } else {
      for (const [id,date] of sorted) {
        const p=byId.get(id);
        const info=meta[id]||{room:'',note:'',health:''};
        const roomSuffix=info.room?' · '+ROOM_LABELS[info.room]:'';
        const healthSuffix=info.health?' · '+HEALTH_LABELS[info.health]:'';
        const card=el('article','',{className:'sitter-card'});
        card.append(
          el('h3', p.nameZh + roomSuffix + healthSuffix + (date ? ' · 下次检查：'+date : ' · 按盆土状态检查')),
          el('p', '光照：'+p.light+' · 宠物安全：'+petText(p)),
          el('p', '浇水要点：'+(p.care?.浇水||'土干再浇，避免积水'))
        );
        if (info.note) card.append(el('p', '单盆备注：'+info.note));
        card.append(
          el('div','□ 日期 ______ 盆土干湿 ______ 处理 ______',{className:'sitter-checkline'}),
          el('div','□ 日期 ______ 盆土干湿 ______ 处理 ______',{className:'sitter-checkline'})
        );
        grid.append(card);
      }
    }
    sitterSheet.append(grid);
  }
  function render() {
    const restoreFocus=store.rememberFocus($('tasks'),$('target'));
    $('tasks').replaceChildren();
    const todayStr=localDate();
    const sorted=Object.entries(entries).sort((a,b)=>(a[1]||'z').localeCompare(b[1]||'z'));
    const overdueCount=sorted.filter(([,d])=>d&&d<todayStr).length;
    const todayCount=sorted.filter(([,d])=>d===todayStr).length;
    const upcomingCount=sorted.filter(([,d])=>d&&d>todayStr).length;
    dashBar.hidden=!sorted.length;
    dashBar.replaceChildren();
    if(sorted.length){
      const cards=[
        ['已收藏',sorted.length,''],
        ['已过期',overdueCount,overdueCount?'garden-dash-card--warn':''],
        ['今天检查',todayCount,todayCount?'garden-dash-card--today':''],
        ['近期安排',upcomingCount,''],
      ];
      for(const [label,num,cls] of cards){
        const box=el('div','',{className:'garden-dash-card'+(cls?' '+cls:'')});
        box.append(el('strong',String(num)),el('span',label));
        dashBar.append(box);
      }
    }
    const usedRooms=[...new Set(sorted.map(([id])=>meta[id]?.room||'').filter(Boolean))];
    if(activeRoom&&!usedRooms.includes(activeRoom))activeRoom='';
    roomBar.hidden=!usedRooms.length;
    roomBar.replaceChildren();
    if(usedRooms.length){
      for(const rk of ['', ...usedRooms]){
        const btn=button(ROOM_LABELS[rk]||rk,()=>{activeRoom=rk;render();});
        btn.className='facet-pill';
        btn.setAttribute('aria-pressed',String(activeRoom===rk));
        roomBar.append(btn);
      }
    }
    const visible=activeRoom?sorted.filter(([id])=>(meta[id]?.room||'')===activeRoom):sorted;
    exportBtn.disabled=!sorted.length;
    icsAllBtn.disabled=!sorted.some(([,date])=>Boolean(date));
    $('saved').textContent=(writable?'':'存储不可用，修改仅在本页有效。')+'已收藏 '+sorted.length+' 种植物'+(overdueCount?'（'+overdueCount+' 盆已过期）':'');
    for (const [id,date] of visible) {
      const p=byId.get(id);
      const info=meta[id]||{room:'',note:'',health:''};
      const li=el('li','');
      if(date&&date<todayStr)li.className='garden-item--overdue';
      else if(date===todayStr)li.className='garden-item--today';
      li.append(link(p),' · '+(date?(date<todayStr?'已过期 ':date===todayStr?'今天 ':'')+date:'未安排日期'));
      if(info.room)li.append(' ',el('span',ROOM_LABELS[info.room],{className:'garden-room-tag'}));
      if(info.health)li.append(' ',el('span',HEALTH_LABELS[info.health],{className:'garden-health-tag garden-health-tag--'+info.health}));
      li.append(button('改期',()=>focusPlant(p),'改期 '+p.nameZh));
      if(date) li.append(button('导出日历',()=>calendar(p,date),'导出日历 '+p.nameZh),button('完成检查',()=>{entries[id]='';save(id);if($('target').value===id)dateForTarget();},'完成检查 '+p.nameZh));
      li.append(
        button('+7天',()=>{entries[id]=addDays(todayStr,7);save(id);if($('target').value===id)dateForTarget();},'+7天 '+p.nameZh),
        button('+14天',()=>{entries[id]=addDays(todayStr,14);save(id);if($('target').value===id)dateForTarget();},'+14天 '+p.nameZh),
        button('移除',()=>{delete entries[id];save(id);if($('target').value===id)dateForTarget();},'移除 '+p.nameZh)
      );
      if(info.note)li.append(el('small',info.note,{className:'garden-note-line'}));
      $('tasks').append(li);
    }
    renderSitter(sorted);
    restoreFocus();
  }
  function recommend() {
    const habit=$('habit').selectedIndex;
    const petOnly=$('pet-filter')?.value==='safe';
    const matches=plants.filter(p=>p.light===$('light').value &&
      ($('level').value==='不限'||p.difficulty==='新手') &&
      (!petOnly || p.traits?.pet==='safe') &&
      (!habit || (habit===1?(p.traits?p.traits.drought==='high':['plant-zz','plant-snake','plant-aloe','plant-golden-barrel','plant-haworthia'].includes(p.id)):p.categories.includes('hydroponic'))));
    $('matches').textContent=$('light').selectedIndex===3?'先增加补光，或换一个有自然光的位置。':
      matches.length?'符合条件的植物有 '+matches.length+' 种。点击名称看详细养护。':'没有完全匹配的植物，可放宽经验、宠物安全或照料条件。';
    $('options').replaceChildren(...matches.map(p=>{
      const card=el('div','');
      card.append(link(p),el('p',p.care.浇水+' · '+petText(p)),button(p.id in entries?'已收藏 · 安排检查':'收藏',()=>{
        if(p.id in entries) focusPlant(p);
        else {entries[p.id]='';save(p.id);}
      }),button('加入对比',()=>{$('left').value=p.id;compare();location.hash='compare';}));
      return card;
    }));
  }
  function compare() {
    const a=byId.get($('left').value), b=byId.get($('right').value);
    const out=$('differences');
    out.replaceChildren();
    if(a===b){out.textContent='请选两种不同的植物。';return;}
    const table=el('table','');
    for(const k of ['植物','难度','宠物安全',...new Set([...Object.keys(a.care),...Object.keys(b.care)])]){
      const row=table.insertRow();
      row.append(el('th',k,{scope:'row'}));
      for(const p of [a,b]) row.insertCell().append(k==='植物'?link(p):k==='难度'?p.difficulty:k==='宠物安全'?petText(p):p.care[k]||'—');
    }
    out.append(table);
  }
  for(const id of ['left','right','target']) {
    const selector=$(id);
    for(const p of plants) selector.add(new Option(p.nameZh,p.id));
    const selected=params.get(id==='right'?'other':'plant');
    selector.value=byId.has(selected)?selected:plants[id==='right' && $('left').value===plants[0].id?1:0].id;
  }
  for(const id of ['light','level','habit','pet-filter']) if($(id)) $(id).onchange=recommend;
  $('left').onchange=$('right').onchange=compare;
  $('target').onchange=dateForTarget;
  $('schedule').onsubmit=e=>{
    e.preventDefault();
    const id=$('target').value;
    entries[id]=$('when').value;
    if(store.setMeta)try{store.setMeta(id,{room:$('room')?.value||'',health:$('health')?.value||'',note:$('note')?.value||''});}catch{}
    save(id);
  };
  $('loading').hidden=true;
  dateForTarget(); render(); recommend(); compare();
  const section=params.get('section') || location.hash.slice(1);
  if(['plan','compare','mix','choose'].includes(section)) $(section).scrollIntoView();
}
fetch('js/garden.json').then(r=>r.json()).then(start).catch(()=>{
  $('loading').textContent='植物资料未能加载，请刷新页面。配土计算仍可使用。';
  $('schedule').hidden=true;
});
