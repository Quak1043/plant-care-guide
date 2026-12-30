const get=id=>document.getElementById(id);
const it=document.documentElement.lang==='it';
if(get('plan')){
  const data=JSON.parse(get('data').textContent);
  const first=get('first'),second=get('second'),day=get('day');
  const store=window.gardenStore;
  const params=new URLSearchParams(location.hash?.startsWith('#prefill?') ? location.hash.slice('#prefill?'.length) : location.search);
  first.value=Object.hasOwn(data,params.get('plant'))?params.get('plant'):first.value;
  second.selectedIndex=first.selectedIndex===0?1:0;
  if(Object.hasOwn(data,params.get('other')))second.value=params.get('other');
  let saved={},meta={},activeRoom='',writable=true;
  const known=id=>Object.hasOwn(data,id);
  const today=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');};
  const addDays=(iso,days)=>{const [y,m,d]=iso.split('-').map(Number);return new Date(Date.UTC(y,m-1,d+days)).toISOString().slice(0,10);};
  const roomLabels=it
    ?{'':'Tutte le stanze',living:'Soggiorno',bedroom:'Camera da letto',balcony:'Balcone / davanzale',office:'Studio / scrivania',bathroom:'Bagno'}
    :{'':'All rooms',living:'Living room',bedroom:'Bedroom',balcony:'Balcony / sill',office:'Office / desk',bathroom:'Bathroom'};
  const healthLabels=it
    ?{'':'',thriving:'In salute',watch:'Da monitorare',recover:'In ripresa / quarantena'}
    :{'':'',thriving:'Thriving',watch:'Watch closely',recover:'Recovering / quarantine'};
  const syncDay=()=>{
    const existing=saved[first.value]||'';
    day.value=existing&&(!day.min||existing>=day.min)?existing:'';
    const info=meta[first.value]||{room:'',note:'',health:''};
    if(get('room'))get('room').value=info.room||'';
    if(get('health'))get('health').value=info.health||'';
    if(get('note'))get('note').value=info.note||'';
  };
  const fail=()=>get('status').textContent=it?'Salvataggio non disponibile':'Storage unavailable';
  function load(){
    try{saved=store.load(known);meta=store.loadMeta?store.loadMeta(known):{};writable=true;}
    catch{writable=false;fail();}
  }
  load();
  store.watch(()=>{
    const previous=saved[first.value];
    load();render();
    if(previous!==saved[first.value])syncDay();
    if(writable)get('status').textContent=it?'Giardino aggiornato':'Garden updated';
  });
  const dashBar=document.createElement('div');
  dashBar.id='garden-summary';
  dashBar.className='garden-dash';
  const roomBar=document.createElement('div');
  roomBar.id='garden-rooms';
  roomBar.className='garden-rooms';
  get('status').after(dashBar,roomBar);
  const backupBar=document.createElement('div');
  backupBar.className='log-tools';
  const exportBtn=document.createElement('button');
  exportBtn.type='button';
  exportBtn.id='garden-export';
  exportBtn.textContent=it?'Scarica backup (JSON)':'Download backup (JSON)';
  exportBtn.onclick=()=>{
    try{
      const a=document.createElement('a');
      a.href=URL.createObjectURL(new Blob([store.exportText(known)],{type:'application/json'}));
      a.download='plant-care-garden.json';
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    }catch{get('status').textContent=it?'Download non riuscito':'Download failed';}
  };
  const importInput=document.createElement('input');
  importInput.type='file';
  importInput.id='garden-import-file';
  importInput.accept='application/json,.json';
  importInput.hidden=true;
  const importBtn=document.createElement('button');
  importBtn.type='button';
  importBtn.id='garden-import';
  importBtn.textContent=it?'Importa backup (JSON)':'Import backup (JSON)';
  importBtn.onclick=()=>importInput.click();
  importInput.onchange=async()=>{
    const file=importInput.files?.[0];
    importInput.value='';
    if(!file)return;
    try{
      const {imported,skipped}=store.merge(await file.text(),known);
      load();render();
      syncDay();
      get('status').textContent=(it?'Importate ':'Imported ')+imported+(skipped?(it?' · ignorate ':' · skipped ')+skipped:'');
    }catch{
      get('status').textContent=it?'File di backup non valido. Dati invariati.':'Invalid backup file. Existing plants unchanged.';
    }
  };
  const buildIcs=(items,filename)=>{
    const stamp=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';
    const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Plant Care Guide//Garden//'+(it?'IT':'EN')];
    for(const [id,date] of items){
      const label=(it?'Controlla ':'Check ')+data[id].name;
      lines.push(
        'BEGIN:VEVENT','UID:'+id+'-'+date+'@plant-care-guide.xyz','DTSTAMP:'+stamp,
        'DTSTART:'+date.replaceAll('-','')+'T090000','DURATION:PT15M',
        'SUMMARY:'+label,'URL:https://plant-care-guide.xyz/'+data[id].url,
        'BEGIN:VALARM','TRIGGER:-PT15M','ACTION:DISPLAY','DESCRIPTION:'+label,'END:VALARM','END:VEVENT'
      );
    }
    lines.push('END:VCALENDAR','');
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([lines.join('\r\n')],{type:'text/calendar;charset=utf-8'}));
    a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  };
  const icsAllBtn=document.createElement('button');
  icsAllBtn.type='button';
  icsAllBtn.id='garden-ics-all';
  icsAllBtn.textContent=it?'Esporta tutto (.ics)':'Export all (.ics)';
  icsAllBtn.onclick=()=>{
    const scheduled=Object.entries(saved).filter(([id,date])=>Object.hasOwn(data,id)&&Boolean(date)).sort((a,b)=>a[1].localeCompare(b[1]));
    if(scheduled.length)buildIcs(scheduled,'plant-care-schedule.ics');
  };
  const printBtn=document.createElement('button');
  printBtn.type='button';
  printBtn.id='garden-print';
  printBtn.textContent=it?'Stampa manuale':'Print sitter handbook';
  printBtn.onclick=()=>window.print();
  backupBar.append(exportBtn,importBtn,icsAllBtn,printBtn,importInput);
  const sitterSheet=document.createElement('section');
  sitterSheet.id='sitter-sheet';
  sitterSheet.className='sitter-sheet';
  get('saved').after(backupBar,sitterSheet);
  function renderSitter(list){
    sitterSheet.replaceChildren();
    const h2=document.createElement('h2');
    h2.textContent=list.length
      ?(it?'Manuale di cura delle piante ('+list.length+' piante)':'My Garden Sitter Care Handbook ('+list.length+' plants)')
      :(it?'Scheda di cura per chi segue le piante':'Plant Sitter Care Sheet (Blank Template)');
    const intro=document.createElement('p');
    intro.textContent=it
      ?'Controlla sempre l’umidità del terriccio e il peso del vaso prima di bagnare. Svuota i sottovasi dopo aver annaffiato.'
      :'Always check soil moisture and pot weight before watering, and empty saucers after draining.';
    const grid=document.createElement('div');
    grid.className='sitter-grid';
    if(!list.length){
      for(let n=1;n<=3;n++){
        const card=document.createElement('article');
        card.className='sitter-card';
        const h3=document.createElement('h3');
        h3.textContent=(it?'Pianta ':'Plant ')+n+': ______________________';
        const p1=document.createElement('p');
        p1.textContent=it?'Posizione e luce: ______________________':'Spot & light: ______________________';
        const line=document.createElement('div');
        line.className='sitter-checkline';
        line.textContent=it?'☐ Data ______ Terreno ______ Intervento ______':'☐ Date ______ Soil ______ Action ______';
        card.append(h3,p1,line);
        grid.append(card);
      }
    }else{
      for(const [id,date] of list){
        const entry=data[id];
        const info=meta[id]||{room:'',note:'',health:''};
        const roomSuffix=info.room?' · '+(roomLabels[info.room]||info.room):'';
        const healthSuffix=info.health?' · '+(healthLabels[info.health]||info.health):'';
        const card=document.createElement('article');
        card.className='sitter-card';
        const h3=document.createElement('h3');
        h3.textContent=entry.name+roomSuffix+healthSuffix+(date?(it?' · Prossimo controllo: ':' · Next check: ')+date:'');
        const metaEl=document.createElement('p');
        const petTxt=entry.petLabel||(entry.pet==='safe'?(it?'Sicura per animali':'Pet-safe'):entry.pet==='toxic'?(it?'Tossica per animali':'Toxic to pets'):(it?'Verifica specie o spine':'Check species / spines'));
        metaEl.textContent=(entry.light||'')+' · '+petTxt;
        const noteEl=document.createElement('p');
        noteEl.textContent=entry.waterNote||(it?'Controlla il terriccio prima di bagnare.':'Check soil moisture before watering.');
        card.append(h3,metaEl,noteEl);
        if(info.note){
          const customNote=document.createElement('p');
          customNote.textContent=(it?'Nota vaso: ':'Pot note: ')+info.note;
          card.append(customNote);
        }
        const line1=document.createElement('div');
        line1.className='sitter-checkline';
        line1.textContent=it?'☐ Data ______ Terreno ______ Intervento ______':'☐ Date ______ Soil ______ Action ______';
        const line2=document.createElement('div');
        line2.className='sitter-checkline';
        line2.textContent=line1.textContent;
        card.append(line1,line2);
        grid.append(card);
      }
    }
    sitterSheet.append(h2,intro,grid);
  }
  function render(){
    const restoreFocus=store.rememberFocus(get('saved'),first);
    get('saved').replaceChildren();
    const todayStr=today();
    const list=Object.entries(saved).filter(([id])=>Object.hasOwn(data,id));
    const overdueCount=list.filter(([,d])=>d&&d<todayStr).length;
    const todayCount=list.filter(([,d])=>d===todayStr).length;
    const upcomingCount=list.filter(([,d])=>d&&d>todayStr).length;
    dashBar.hidden=!list.length;
    dashBar.replaceChildren();
    if(list.length){
      const cards=it
        ?[['Salvate',list.length,''],['Scadute',overdueCount,overdueCount?'garden-dash-card--warn':''],['Oggi',todayCount,todayCount?'garden-dash-card--today':''],['In programma',upcomingCount,'']]
        :[['Saved',list.length,''],['Overdue',overdueCount,overdueCount?'garden-dash-card--warn':''],['Due today',todayCount,todayCount?'garden-dash-card--today':''],['Upcoming',upcomingCount,'']];
      for(const [label,num,cls] of cards){
        const box=document.createElement('div');
        box.className='garden-dash-card'+(cls?' '+cls:'');
        const strong=document.createElement('strong');
        strong.textContent=String(num);
        const span=document.createElement('span');
        span.textContent=label;
        box.append(strong,span);
        dashBar.append(box);
      }
    }
    const usedRooms=[...new Set(list.map(([id])=>meta[id]?.room||'').filter(Boolean))];
    if(activeRoom&&!usedRooms.includes(activeRoom))activeRoom='';
    roomBar.hidden=!usedRooms.length;
    roomBar.replaceChildren();
    if(usedRooms.length){
      for(const rk of ['', ...usedRooms]){
        const btn=document.createElement('button');
        btn.type='button';
        btn.className='facet-pill';
        btn.textContent=roomLabels[rk]||rk;
        btn.setAttribute('aria-pressed',String(activeRoom===rk));
        btn.onclick=()=>{activeRoom=rk;render();};
        roomBar.append(btn);
      }
    }
    const visible=activeRoom?list.filter(([id])=>(meta[id]?.room||'')===activeRoom):list;
    exportBtn.disabled=!list.length;
    icsAllBtn.disabled=!list.some(([,date])=>Boolean(date));
    for(const [id,date] of visible){
      const info=meta[id]||{room:'',note:'',health:''};
      const item=document.createElement('li'),link=document.createElement('a'),remove=document.createElement('button');
      if(date&&date<todayStr)item.className='garden-item--overdue';
      else if(date===todayStr)item.className='garden-item--today';
      const change=document.createElement('button');
      change.type='button';
      change.textContent=it?'Modifica':'Edit';
      change.setAttribute('aria-label',change.textContent+' '+data[id].name);
      change.onclick=()=>{first.value=id;first.dispatchEvent(new Event('change'));day.focus();};
      link.href=data[id].url;
      link.textContent=data[id].name;
      remove.type='button';
      remove.textContent=it?'Rimuovi':'Remove';
      remove.setAttribute('aria-label',remove.textContent+' '+data[id].name);
      remove.onclick=()=>{delete saved[id];save(id);if(first.value===id)syncDay();};
      const dateLabel=date?(date<todayStr?(it?'Scaduto ':'Overdue '):date===todayStr?(it?'Oggi ':'Today '):'')+date:'';
      item.append(link,' '+dateLabel+' ');
      if(info.room){
        const tag=document.createElement('span');
        tag.className='garden-room-tag';
        tag.textContent=roomLabels[info.room]||info.room;
        item.append(tag,' ');
      }
      if(info.health){
        const htag=document.createElement('span');
        htag.className='garden-health-tag garden-health-tag--'+info.health;
        htag.textContent=healthLabels[info.health]||info.health;
        item.append(htag,' ');
      }
      item.append(change,remove);
      if(date){
       const done=document.createElement('button');
       done.type='button';
       done.textContent=it?'Fatto':'Done';
       done.setAttribute('aria-label',done.textContent+' '+data[id].name);
       done.onclick=()=>{saved[id]='';save(id);if(first.value===id)syncDay();};
       item.append(done);
      }
      for(const days of [7,14]){
       const quick=document.createElement('button');
       quick.type='button';
       quick.textContent='+'+days+(it?'g':'d');
       quick.setAttribute('aria-label',(it?'Sposta di '+days+' giorni ':'Next check +'+days+'d ')+data[id].name);
       quick.onclick=()=>{saved[id]=addDays(todayStr,days);save(id);if(first.value===id)syncDay();};
       item.append(quick);
      }
      if(info.note){
       const noteLine=document.createElement('small');
       noteLine.className='garden-note-line';
       noteLine.textContent=info.note;
       item.append(noteLine);
      }
      get('saved').append(item);
    }
    renderSitter(list);
    restoreFocus();
  }
  function save(id){
    try{store.set(id,saved[id]);load();render();}
    catch{load();render();writable=false;fail();}
  }
  // Older search results and bookmarks can open a preselected plant far below the fold.
  // Keep the planner in place and surface the corresponding species guide up front.
  const heading=document.querySelector('main h1');
  let profileLink=null;
  function showProfileLink(id){
    if(it||!heading||!known(id)||profileLink)return;
    profileLink=document.createElement('a');
    profileLink.className='example-jump';
    heading.after(profileLink);
  }
  showProfileLink(params.get('plant'));
  first.onchange=()=>{
    if(profileLink){
      const selected=data[first.value];
      const pilea=first.value==='plant-pilea';
      profileLink.href=selected.url+(pilea?'#pilea-light':'');
      profileLink.textContent=pilea?'Pilea light needs and friendship plant identification →':selected.name+' care guide →';
    }
    get('firstInfo').innerHTML=data[first.value].html;
    syncDay();
    for(const link of document.querySelectorAll('.editions a')){
      const url=new URL(link.href);
      url.hash='prefill?plant='+encodeURIComponent(first.value);
      link.href=url.href;
    }
  };
  second.onchange=()=>get('secondInfo').innerHTML=data[second.value].html;
  first.onchange();second.onchange();render();
  if(params.get('section')==='plan')get('plan').scrollIntoView();
  window.addEventListener('hashchange',()=>{
    if(!location.hash.startsWith('#prefill?'))return;
    const next=new URLSearchParams(location.hash.slice('#prefill?'.length));
    const id=next.get('plant');
    if(known(id)){
      showProfileLink(id);
      first.value=id;
      first.onchange();
    }
    if(known(next.get('other'))){
      second.value=next.get('other');
      second.onchange();
    }
    if(next.get('section')==='plan')get('plan').scrollIntoView();
  });
  get('plan').onsubmit=e=>{e.preventDefault();saved[first.value]=day.value;if(store.setMeta)try{store.setMeta(first.value,{room:get('room')?.value||'',health:get('health')?.value||'',note:get('note')?.value||''});}catch{}save(first.value);if(writable)get('status').textContent=(it?'Salvata · ':'Saved · ')+data[first.value].name;};
  get('calendar').onclick=()=>{
    if(!day.checkValidity()){day.reportValidity();return;}
    if(!day.value){day.required=true;day.reportValidity();day.required=false;return;}
    buildIcs([[first.value,day.value]],first.value+'.ics');
  };
  get('mix').oninput=()=>get('mix').querySelector('output').value='';
  get('mix').onsubmit=e=>{
    e.preventDefault();
    const out=e.target.querySelector('output');
    const [litres,...parts]=Array.from(e.target.querySelectorAll('input'),x=>x.valueAsNumber);
    if(!Number.isFinite(litres)||litres<=0||parts.some(n=>!Number.isFinite(n)||n<0)){out.value='';return;}
    const total=parts.reduce((a,b)=>a+b,0);
    out.value=total?parts.map((n,i)=>(it?['Terriccio','Materiale drenante','Corteccia']:['Base mix','Aeration material','Bark'])[i]+' '+(litres*n/total).toLocaleString(it?'it':'en')+' L').join(' · '):(it?'Inserisci almeno una parte':'Enter at least one part');
  };
}
if(get('exposure')){
  const choices=Object.values(JSON.parse(get('data').textContent));
  const dry=['plant-zz','plant-snake','plant-aloe','plant-golden-barrel','plant-haworthia'];
  const aquatic=['plant-lucky-bamboo','plant-water-lily','plant-pennywort'];
  const matchHabit=(p,mode)=>!mode||(mode===1?(p.drought?p.drought==='high':dry.some(id=>p.url.endsWith(id+'.html'))):(typeof p.water==='boolean'?p.water:aquatic.some(id=>p.url.endsWith(id+'.html'))));
  const refresh=()=>{
    get('matches').replaceChildren();
    if(get('exposure').value==='none'){
      get('matches').textContent=it?'Scegli una finestra o aggiungi una lampada per piante.':'Choose a window or add a grow light.';
      return;
    }
    const mode=get('habit')?.selectedIndex||0;
    const petOnly=Boolean(get('pet-safe-only')?.checked);
    for(const p of choices.filter(p=>matchHabit(p,mode)&&p.light===get('exposure').value&&(!get('simple').checked||p.easy)&&(!petOnly||p.pet==='safe'))){
      const li=document.createElement('li'),a=document.createElement('a');
      a.href=p.url;a.textContent=p.name;li.append(a);get('matches').append(li);
    }
    if(!get('matches').childElementCount)get('matches').textContent=it?'Nessun risultato':'No matches';
  };
  get('simple').onchange=get('exposure').onchange=refresh;
  if(get('habit'))get('habit').onchange=refresh;
  if(get('pet-safe-only'))get('pet-safe-only').onchange=refresh;
  refresh();
}
const privacyBtn=get('privacySettings');
if(privacyBtn){
  const reveal=()=>{privacyBtn.hidden=false;};
  if(window.googlefc){
    reveal();
  }else{
    let attempts=0;
    const timer=setInterval(()=>{
      if(window.googlefc){clearInterval(timer);reveal();}
      else if(++attempts>=20){clearInterval(timer);}
    },250);
  }
  privacyBtn.addEventListener('click',()=>{
    const api=window.googlefc;
    if(!api?.callbackQueue?.push)return;
    try{api.callbackQueue.push(api.showRevocationMessage);}catch{}
  });
}
