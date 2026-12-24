const get=id=>document.getElementById(id);
const it=document.documentElement.lang==='it';
if(get('plan')){
  const data=JSON.parse(get('data').textContent);
  const first=get('first'),second=get('second'),day=get('day');
  const store=window.gardenStore;
  const params=new URLSearchParams(location.search);
  first.value=Object.hasOwn(data,params.get('plant'))?params.get('plant'):first.value;
  second.selectedIndex=first.selectedIndex===0?1:0;
  if(Object.hasOwn(data,params.get('other')))second.value=params.get('other');
  let saved={},writable=true;
  const today=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');};
  const syncDay=()=>{const existing=saved[first.value]||'';day.value=existing&&(!day.min||existing>=day.min)?existing:'';};
  const fail=()=>get('status').textContent=it?'Salvataggio non disponibile':'Storage unavailable';
  function load(){
    try{saved=store.load(id=>Object.hasOwn(data,id));writable=true;}
    catch{writable=false;fail();}
  }
  load();
  store.watch(()=>{
    const previous=saved[first.value];
    load();render();
    if(previous!==saved[first.value])syncDay();
    if(writable)get('status').textContent=it?'Giardino aggiornato':'Garden updated';
  });
  const known=id=>Object.hasOwn(data,id);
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
        const card=document.createElement('article');
        card.className='sitter-card';
        const h3=document.createElement('h3');
        h3.textContent=entry.name+(date?(it?' · Prossimo controllo: ':' · Next check: ')+date:'');
        const meta=document.createElement('p');
        const petTxt=entry.petLabel||(entry.pet==='safe'?(it?'Sicura per animali':'Pet-safe'):entry.pet==='toxic'?(it?'Tossica per animali':'Toxic to pets'):(it?'Verifica specie o spine':'Check species / spines'));
        meta.textContent=(entry.light||'')+' · '+petTxt;
        const note=document.createElement('p');
        note.textContent=entry.waterNote||(it?'Controlla il terriccio prima di bagnare.':'Check soil moisture before watering.');
        const line1=document.createElement('div');
        line1.className='sitter-checkline';
        line1.textContent=it?'☐ Data ______ Terreno ______ Intervento ______':'☐ Date ______ Soil ______ Action ______';
        const line2=document.createElement('div');
        line2.className='sitter-checkline';
        line2.textContent=line1.textContent;
        card.append(h3,meta,note,line1,line2);
        grid.append(card);
      }
    }
    sitterSheet.append(h2,intro,grid);
  }
  function render(){
    const restoreFocus=store.rememberFocus(get('saved'),first);
    get('saved').replaceChildren();
    const list=Object.entries(saved).filter(([id])=>Object.hasOwn(data,id));
    exportBtn.disabled=!list.length;
    icsAllBtn.disabled=!list.some(([,date])=>Boolean(date));
    for(const [id,date] of list){
      const item=document.createElement('li'),link=document.createElement('a'),remove=document.createElement('button');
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
      remove.onclick=()=>{delete saved[id];save(id);if(first.value===id)day.value='';};
      const dateLabel=date?(date<today()?(it?'Scaduto ':'Overdue '):'')+date:'';
      item.append(link,' '+dateLabel+' ',change,remove);
      if(date){
       const done=document.createElement('button');
       done.type='button';
       done.textContent=it?'Fatto':'Done';
       done.setAttribute('aria-label',done.textContent+' '+data[id].name);
       done.onclick=()=>{saved[id]='';save(id);if(first.value===id)day.value='';};
       item.append(done);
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
  first.onchange=()=>{
    get('firstInfo').innerHTML=data[first.value].html;
    syncDay();
    for(const link of document.querySelectorAll('.editions a')){
      const url=new URL(link.href);
      url.searchParams.set('plant',first.value);
      link.href=url.href;
    }
  };
  second.onchange=()=>get('secondInfo').innerHTML=data[second.value].html;
  first.onchange();second.onchange();render();
  get('plan').onsubmit=e=>{e.preventDefault();saved[first.value]=day.value;save(first.value);if(writable)get('status').textContent=(it?'Salvata · ':'Saved · ')+data[first.value].name;};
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
