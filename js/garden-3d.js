(()=>{
 const page=location.pathname.split('/').pop()||'';
 if(!['garden.html','en-garden.html','it-garden.html'].includes(page))return;
 const lang=(document.documentElement.lang||'en').slice(0,2);
 const L=lang==='zh'?{
   title:'3D 室内花园',
   sub:'拖动旋转房间视角，点击任意花盆即可改摆放房间、记录长势或一键打卡。',
   hint:'拖动旋转 3D 视角 · 点击花盆交互',
   countFmt:n=>`${n} 盆在房间里`,
   dueFmt:n=>`${n} 盆待检查`,
   demoBadge:'示例预览模式',
   rooms:[['','全部房间'],['living','客厅'],['bedroom','卧室'],['balcony','阳台窗台'],['office','书桌办公'],['bathroom','卫生间']],
   cams:[['iso','3D 等轴',56,44],['front','正面窗景',68,22],['top','俯视平面',24,45]],
   moodDay:'☀️ 日间采光',moodNight:'🌙 夜间氛围',
   emptyTitle:'你的 3D 房间还是空的',
   emptyDesc:'先点下方按钮一键摆入 3 盆经典新手植物（龟背竹、绿萝、虎尾兰）体验立体效果，或直接挑选自家植物放进房间。',
   demoBtn:'+ 一键摆入 3 盆新手植物',
   addTitle:'往房间里再放一盆',
   addBtn:'+ 放入 3D 房间',
   roomLbl:'摆放位置（修改后会实时在 3D 房间移动）',
   healthLbl:'长势状态',
   noteLbl:'盆器与窗位备注',
   notePh:'如：14cm 红陶盆 · 南窗 1 米',
   dateLbl:'下次检查日期',
   healths:[['','常规'],['thriving','状态良好'],['watch','需留意（黄叶/缺光）'],['recover','缓苗 / 隔离观察']],
   done7:'✓ 今日已查 (+7天)',
   done14:'+14天',
   viewGuide:'查看图鉴 →',
   removeBtn:'移出房间',
   unscheduled:'未设日期',
   overdue:'已到期 · ',
   today:'今日检查 · ',
   next:'下次检查 · ',
   recoveryTag:'复查追踪中',
   petMap:{safe:'对猫狗安全 (ASPCA)',caution:'需核对品种或防刺',toxic:'对猫狗有毒，放高处'},
   savedMsg:n=>`已将「${n}」放进 3D 花园`,
   movedMsg:(n,r)=>`已将「${n}」移至 ${r}`,
   checkedMsg:(n,d)=>`「${n}」已打卡，下次检查 ${d}`,
   removedMsg:n=>`已将「${n}」移出房间`,
   demoAdded:'已摆入 3 盆经典新手植物，点击任意花盆试试交互！',
   previewNote:'示例花盆（点击下方「一键摆入」或「放入 3D 房间」即可正式保存到本机）',
   tabRoom:'🏡 我的 3D 房间',
   tabSim:'🧪 3D 模拟养花任务',
   moveSpot:'↔ 换个摆放位',
   simThis:'🧪 模拟 30 天预测',
   spotNames:{sill:'窗台',shelf:'墙面隔板',desk:'实木边桌',rug:'编织地毯区',floor:'采光地面位'},
   spotMovedMsg:(n,z)=>`已将「${n}」挪到${z}`,
 }:lang==='it'?{
   title:'Giardino 3D in stanza',
   sub:'Trascina per ruotare la stanza e clicca qualsiasi vaso per spostarlo, aggiornare lo stato o segnare il controllo.',
   hint:'Trascina per ruotare in 3D · Tocca un vaso',
   countFmt:n=>`${n} piante nella stanza`,
   dueFmt:n=>`${n} da controllare`,
   demoBadge:'Anteprima dimostrativa',
   rooms:[['','Tutte'],['living','Soggiorno'],['bedroom','Camera'],['balcony','Davanzale'],['office','Scrivania'],['bathroom','Bagno']],
   cams:[['iso','3D Isometria',56,44],['front','Vista finestra',68,22],['top','Pianta dall’alto',24,45]],
   moodDay:'☀️ Luce giorno',moodNight:'🌙 Luce sera',
   emptyTitle:'La tua stanza 3D è pronta',
   emptyDesc:'Prova subito con 3 piante facili (Monstera, Pothos, Sansevieria) per vedere la stanza prendere vita, oppure aggiungi le tue.',
   demoBtn:'+ Aggiungi 3 piante di prova',
   addTitle:'Aggiungi una pianta alla stanza',
   addBtn:'+ Metti nella stanza 3D',
   roomLbl:'Stanza (la pianta si sposta subito in 3D)',
   healthLbl:'Stato della pianta',
   noteLbl:'Nota vaso e finestra',
   notePh:'es. terracotta 14cm, finestra sud',
   dateLbl:'Prossimo controllo',
   healths:[['','Normale'],['thriving','In salute'],['watch','Da monitorare'],['recover','In ripresa / quarantena']],
   done7:'✓ Controllata (+7g)',
   done14:'+14g',
   viewGuide:'Scheda pianta →',
   removeBtn:'Rimuovi',
   unscheduled:'Nessuna data',
   overdue:'Scaduto · ',
   today:'Oggi · ',
   next:'Prossimo · ',
   recoveryTag:'Diario recupero attivo',
   petMap:{safe:'Sicura cani/gatti (ASPCA)',caution:'Verifica specie o spine',toxic:'Tossica per animali'},
   savedMsg:n=>`${n} aggiunta al giardino 3D`,
   movedMsg:(n,r)=>`${n} spostata in ${r}`,
   checkedMsg:(n,d)=>`${n} controllata · prossimo ${d}`,
   removedMsg:n=>`${n} rimossa dalla stanza`,
   demoAdded:'3 piante aggiunte! Clicca un vaso o trascina la stanza.',
   previewNote:'Vaso di anteprima: clicca il pulsante sotto per salvare nel tuo giardino.',
   tabRoom:'🏡 Stanza 3D',
   tabSim:'🧪 Sfide & Simulatore 3D',
   moveSpot:'↔ Sposta vaso',
   simThis:'🧪 Simula 30g',
   spotNames:{sill:'davanzale',shelf:'mensola',desk:'scrivania',rug:'tappeto',floor:'pavimento luminoso'},
   spotMovedMsg:(n,z)=>`${n} spostata su ${z}`,
 }:{
   title:'3D Room Garden Studio',
   sub:'Drag to orbit the sunlit room, then click any potted plant to move spots, log health, or check off care.',
   hint:'Drag to rotate 3D room · Click any pot',
   countFmt:n=>`${n} in room`,
   dueFmt:n=>`${n} due now`,
   demoBadge:'Starter preview',
   rooms:[['','All rooms'],['living','Living room'],['bedroom','Bedroom'],['balcony','Balcony / sill'],['office','Office / desk'],['bathroom','Bathroom']],
   cams:[['iso','3D Isometric',56,44],['front','Window view',68,22],['top','Top-down',24,45]],
   moodDay:'☀️ Daylight',moodNight:'🌙 Evening',
   emptyTitle:'Your 3D sunlit room is ready',
   emptyDesc:'Drop in 3 classic starter plants (Monstera, Golden pothos, Snake plant) to explore the 3D room, or add your own plants below.',
   demoBtn:'+ Add 3 starter plants',
   addTitle:'Place a plant in the 3D room',
   addBtn:'+ Add to 3D room',
   roomLbl:'Room placement (moves live in 3D)',
   healthLbl:'Plant health',
   noteLbl:'Pot & window note',
   notePh:'e.g. 14cm terracotta, south sill',
   dateLbl:'Next check date',
   healths:[['','Normal'],['thriving','Thriving'],['watch','Watch closely'],['recover','Recovering / quarantine']],
   done7:'✓ Checked (+7d)',
   done14:'+14d',
   viewGuide:'Care profile →',
   removeBtn:'Remove',
   unscheduled:'No date set',
   overdue:'Overdue · ',
   today:'Due today · ',
   next:'Next check · ',
   recoveryTag:'Recovery log active',
   petMap:{safe:'Pet-safe (ASPCA)',caution:'Check species / spines',toxic:'Toxic to cats & dogs'},
   savedMsg:n=>`Placed ${n} in your 3D room`,
   movedMsg:(n,r)=>`Moved ${n} to ${r}`,
   checkedMsg:(n,d)=>`Checked ${n} · next check ${d}`,
   removedMsg:n=>`Removed ${n} from the room`,
   demoAdded:'Added 3 starter plants! Drag the room or tap any pot.',
   previewNote:'Preview placeholder — click below to save into your personal garden.',
   tabRoom:'🏡 My 3D Room',
   tabSim:'🧪 3D Care Lab & Missions',
   moveSpot:'↔ Move spot',
   simThis:'🧪 Simulate 30d',
   spotNames:{sill:'windowsill',shelf:'wall shelf',desk:'oak desk',rug:'woven rug',floor:'sunlit floor'},
   spotMovedMsg:(n,z)=>`Moved ${n} to the ${z}`,
 };

 const el=(tag,text,props={})=>Object.assign(document.createElement(tag),text?{textContent:text}:{},props);
 const todayIso=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');};
 const addDays=(iso,days)=>{const [y,m,d]=iso.split('-').map(Number);return new Date(Date.UTC(y,m-1,d+days)).toISOString().slice(0,10);};
 const roomName=rk=>(L.rooms.find(r=>r[0]===rk)||L.rooms[0])[1];

 // 3D placement coordinates inside the 260x260 architectural diorama
 const SPOTS_KEY='plant-care.3d.spots.v1';
 const ALL_SPOTS=[
   [18,108,48,'sill'],[18,162,48,'sill'],[18,64,48,'sill'],
   [92,16,82,'shelf'],[52,16,82,'shelf'],[128,16,82,'shelf'],
   [198,48,31,'desk'],[170,48,31,'desk'],[224,48,31,'desk'],
   [104,182,2,'rug'],[168,176,2,'rug'],[132,130,2,'rug'],
   [74,218,2,'floor'],[204,208,2,'floor'],[54,202,2,'floor'],[218,126,2,'floor'],
 ];
 function loadCustomSpots(){
   try{
     const raw=JSON.parse(localStorage.getItem(SPOTS_KEY)||'{}');
     return raw&&typeof raw==='object'&&!Array.isArray(raw)?raw:{};
   }catch{return {};}
 }
 function saveCustomSpots(map){
   try{localStorage.setItem(SPOTS_KEY,JSON.stringify(map));}catch{}
 }
 const SPOTS={
   balcony:[[18,108,48],[18,162,48],[18,64,48],[54,202,2],[54,116,2]],
   bedroom:[[92,16,82],[52,16,82],[128,16,82],[118,186,2],[184,186,2]],
   office:[[198,48,31],[170,48,31],[224,48,31],[192,132,2],[220,192,2]],
   living:[[104,182,2],[168,176,2],[132,130,2],[74,218,2],[204,208,2]],
   bathroom:[[84,154,2],[152,196,2],[18,124,48],[194,138,2],[214,204,2]],
   floor:[[104,182,2],[178,172,2],[76,220,2],[148,220,2],[66,122,2],[218,126,2]],
   shelf:[[92,16,82],[52,16,82],[198,48,31],[170,48,31]],
   sill:[[18,108,48],[18,162,48],[18,64,48]],
   extra:[[132,102,2],[140,188,2],[218,214,2],[56,222,2],[210,96,2],[96,106,2]],
 };

 function readRecoverySlugs(){
   try{
     const list=JSON.parse(localStorage.getItem('plant-care.recovery.v1')||'[]');
     if(!Array.isArray(list))return new Set();
     return new Set(list.filter(r=>r&&r.due).map(r=>String(r.page||'').replace(/^(?:en|it)-/,'').replace(/\.html$/,'')));
   }catch{return new Set();}
 }

 async function loadCatalog(){
   const dataNode=document.getElementById('data');
   if(dataNode){
     const raw=JSON.parse(dataNode.textContent);
     return new Map(Object.entries(raw).map(([id,p])=>[id,{
       id,
       slug:p.slug||id.replace(/^plant-/,''),
       name:p.name,
       nameLa:p.nameLa||'',
       light:p.light||'',
       pet:p.pet||'caution',
       petLabel:p.petLabel||L.petMap[p.pet||'caution'],
       size:p.size||'medium',
       water:Boolean(p.water),
       drought:p.drought||'medium',
       waterNote:p.waterNote||'',
       url:p.url||(lang==='zh'?id+'.html':lang+'-'+id+'.html'),
     }]));
   }
   const res=await fetch('js/garden.json');
   const arr=await res.json();
   return new Map(arr.map(p=>[p.id,{
     id:p.id,
     slug:p.slug||p.id.replace(/^plant-/,''),
     name:p.nameZh,
     nameLa:p.nameLa||'',
     light:p.light||'',
     pet:p.traits?.pet||'caution',
     petLabel:L.petMap[p.traits?.pet||'caution'],
     size:p.traits?.size||'medium',
     water:Array.isArray(p.categories)&&p.categories.includes('hydroponic'),
     drought:p.traits?.drought||'medium',
     waterNote:typeof p.care==='string'?p.care:(p.care?.watering||''),
     url:p.id+'.html',
   }]));
 }

 function potClass(p){
   if(p.water)return 'g3d-pot g3d-pot--glass';
   if(p.size==='floor')return 'g3d-pot g3d-pot--slate';
   if(p.drought==='high')return 'g3d-pot';
   return 'g3d-pot g3d-pot--ceramic';
 }

 function sizePx(p){
   if(p.size==='floor')return 66;
   if(p.size==='compact')return 46;
   return 54;
 }

 function assignCoords(items,activeRoom,customSpots={}){
   const used=new Set();
   const out=new Array(items.length);
   // First honor explicitly placed custom spots so manual moves persist
   items.forEach((item,idx)=>{
     if(item.ghost)return;
     const ci=customSpots[item.id];
     if(Number.isInteger(ci)&&ci>=0&&ci<ALL_SPOTS.length){
       const pt=ALL_SPOTS[ci].slice(0,3);
       const k=pt.join(',');
       if(!used.has(k)){used.add(k);out[idx]=pt;}
     }
   });
   const pick=(pools)=>{
     for(const pool of pools){
       for(const pt of pool){
         const k=pt.join(',');
         if(!used.has(k)){used.add(k);return pt;}
       }
     }
     const n=used.size;
     return [46+((n*47)%176),92+((n*39)%134),2];
   };
   return items.map(({plant,meta},idx)=>{
     if(out[idx])return out[idx];
     const r=activeRoom||meta.room||'';
     if(r&&SPOTS[r]){
       const primary=plant.size==='floor'?[SPOTS.floor,SPOTS[r],SPOTS.extra]:[SPOTS[r],SPOTS.shelf,SPOTS.floor,SPOTS.extra];
       return pick(primary);
     }
     if(plant.size==='floor')return pick([SPOTS.floor,SPOTS.living,SPOTS.extra]);
     if(plant.size==='compact')return pick([SPOTS.sill,SPOTS.office,SPOTS.shelf,SPOTS.extra]);
     return pick([SPOTS.shelf,SPOTS.office,SPOTS.living,SPOTS.sill,SPOTS.extra]);
   });
 }

 async function boot(){
   const store=window.gardenStore;
   if(!store)return;
   let catalog;
   try{catalog=await loadCatalog();}catch{return;}
   const known=id=>catalog.has(id);

   const mountAnchor=document.querySelector('.garden .kit-links')||document.querySelector('main .kit-links')||document.querySelector('main h1');
   if(!mountAnchor)return;

   const root=el('section','',{id:'garden-3d',className:'g3d'});
   root.setAttribute('aria-labelledby','g3d-heading');
   if(document.documentElement.getAttribute('data-theme')==='dark')root.dataset.mood='night';
   mountAnchor.after(root);

   let rx=56,rz=44,activeCam='iso',activeRoom='',selectedId='',statusText='',nightMood=document.documentElement.getAttribute('data-theme')==='dark';
   let activeMode='room',simVisual=null;

   root.innerHTML=`
     <div class="g3d-head">
       <div><h2 id="g3d-heading">${L.title}</h2><p class="g3d-sub">${L.sub}</p></div>
       <div class="g3d-badges" id="g3d-badges"></div>
     </div>
     <div class="g3d-tabs" role="tablist" aria-label="${L.title}" id="g3d-tabs">
       <button type="button" role="tab" id="g3d-tab-room" aria-selected="true">${L.tabRoom}</button>
       <button type="button" role="tab" id="g3d-tab-sim" aria-selected="false">${L.tabSim}</button>
     </div>
     <div class="g3d-rooms" role="group" aria-label="${L.roomLbl}" id="g3d-rooms"></div>
     <div class="g3d-layout">
       <div class="g3d-stage-wrap">
         <div class="g3d-hint">${L.hint}</div>
         <div class="g3d-viewport" id="g3d-viewport">
           <div class="g3d-room" id="g3d-room">
             <div class="g3d-floor"></div>
             <div class="g3d-sunbeam"></div>
             <div class="g3d-rug"></div>
             <div class="g3d-wall-left"><div class="g3d-window"></div><div class="g3d-sill"></div></div>
             <div class="g3d-wall-back"><div class="g3d-shelf"></div><div class="g3d-frame"></div></div>
             <div class="g3d-table"></div>
             <div class="g3d-plants" id="g3d-plants"></div>
           </div>
         </div>
         <div class="g3d-cam" id="g3d-cam"></div>
       </div>
       <div class="g3d-panel" id="g3d-panel"></div>
       <div class="g3d-panel" id="g3d-sim-side" hidden></div>
     </div>
     <div id="g3d-sim-mount" hidden></div>`;

   const viewport=root.querySelector('#g3d-viewport');
   const plantsLayer=root.querySelector('#g3d-plants');
   const badgesEl=root.querySelector('#g3d-badges');
   const roomsEl=root.querySelector('#g3d-rooms');
   const camEl=root.querySelector('#g3d-cam');
   const panelEl=root.querySelector('#g3d-panel');
   const simSide=root.querySelector('#g3d-sim-side');
   const tabRoomBtn=root.querySelector('#g3d-tab-room');
   const tabSimBtn=root.querySelector('#g3d-tab-sim');
   const simMount=root.querySelector('#g3d-sim-mount');

   const applyAngles=()=>{
     root.style.setProperty('--rx',rx.toFixed(1)+'deg');
     root.style.setProperty('--rz',rz.toFixed(1)+'deg');
   };
   applyAngles();

   // Smooth pointer/touch orbit drag
   let dragging=false,startX=0,startY=0,startRx=rx,startRz=rz;
   viewport.addEventListener('pointerdown',e=>{
     if(e.target.closest('button'))return;
     dragging=true;startX=e.clientX;startY=e.clientY;startRx=rx;startRz=rz;
     viewport.classList.add('is-dragging');
     viewport.setPointerCapture?.(e.pointerId);
   });
   viewport.addEventListener('pointermove',e=>{
     if(!dragging)return;
     rz=Math.max(8,Math.min(82,startRz+(e.clientX-startX)*0.32));
     rx=Math.max(18,Math.min(76,startRx-(e.clientY-startY)*0.24));
     activeCam='';
     applyAngles();
     updateCamButtons();
   });
   const stopDrag=()=>{if(!dragging)return;dragging=false;viewport.classList.remove('is-dragging');};
   viewport.addEventListener('pointerup',stopDrag);
   viewport.addEventListener('pointercancel',stopDrag);

   function updateCamButtons(){
     camEl.querySelectorAll('button[data-cam]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.cam===activeCam)));
   }
   function buildCameraBar(){
     camEl.replaceChildren();
     for(const [id,label,tx,tz] of L.cams){
       const b=el('button',label,{type:'button'});
       b.dataset.cam=id;
       b.setAttribute('aria-pressed',String(activeCam===id));
       b.onclick=()=>{rx=tx;rz=tz;activeCam=id;applyAngles();updateCamButtons();};
       camEl.append(b);
     }
     const moodBtn=el('button',nightMood?L.moodDay:L.moodNight,{type:'button',id:'g3d-mood'});
     moodBtn.onclick=()=>{
       nightMood=!nightMood;
       if(nightMood)root.dataset.mood='night';else delete root.dataset.mood;
       moodBtn.textContent=nightMood?L.moodDay:L.moodNight;
     };
     camEl.append(moodBtn);
   }
   buildCameraBar();

   function buildRoomBar(){
     roomsEl.replaceChildren();
     for(const [rk,label] of L.rooms){
       const b=el('button',label,{type:'button'});
       b.dataset.room=rk;
       b.setAttribute('aria-pressed',String(activeRoom===rk));
       b.onclick=()=>{
         activeRoom=rk;
         if(rk)root.dataset.room=rk;else delete root.dataset.room;
         buildRoomBar();
         render();
       };
       roomsEl.append(b);
     }
   }
   buildRoomBar();

   function addStarterBundle(){
     const t=todayIso();
     const starters=[
       ['plant-monstera',addDays(t,3),{room:'living',health:'thriving',note:''}],
       ['plant-pothos',t,{room:'bedroom',health:'thriving',note:''}],
       ['plant-snake',addDays(t,10),{room:'balcony',health:'',note:''}],
     ];
     for(const [id,d,m] of starters){
       if(catalog.has(id)){store.set(id,d);store.setMeta(id,m);}
     }
     selectedId='plant-monstera';
     statusText=L.demoAdded;
     store.notifyExternal?.();
     render();
   }

   function renderAddSection(){
     const wrap=el('div','',{className:'g3d-addbar'});
     wrap.append(el('strong',L.addTitle));
     const row=el('div','',{className:'g3d-addbar-row'});
     const sel=el('select','',{id:'g3d-add-plant'});
     sel.setAttribute('aria-label',L.addTitle);
     for(const p of catalog.values()){
       sel.append(el('option',p.name,{value:p.id}));
     }
     const addBtn=el('button',L.addBtn,{type:'button',id:'g3d-add-btn',className:'g3d-btn g3d-btn--primary'});
     addBtn.onclick=()=>{
       const id=sel.value;
       if(!catalog.has(id))return;
       const nextDate=addDays(todayIso(),7);
       store.set(id,nextDate);
       const curMeta=store.loadMeta(known)[id]||{room:'',note:'',health:''};
       const targetRoom=activeRoom||curMeta.room||(catalog.get(id).size==='compact'?'balcony':'living');
       store.setMeta(id,{...curMeta,room:targetRoom});
       selectedId=id;
       statusText=L.savedMsg(catalog.get(id).name);
       store.notifyExternal?.();
       render();
     };
     row.append(sel,addBtn);
     wrap.append(row);
     return wrap;
   }

   function render(){
     let saved={},meta={};
     try{saved=store.load(known);meta=store.loadMeta(known);}catch{}
     const recSlugs=readRecoverySlugs();
     const today=todayIso();
     const allIds=Object.keys(saved);
     const isDemo=allIds.length===0;

     const visibleItems=isDemo
       ? [
           {id:'plant-monstera',date:'',meta:{room:'living',health:'thriving',note:''},ghost:true},
           {id:'plant-pothos',date:'',meta:{room:'bedroom',health:'thriving',note:''},ghost:true},
           {id:'plant-snake',date:'',meta:{room:'balcony',health:'',note:''},ghost:true},
         ].filter(x=>catalog.has(x.id)&&(!activeRoom||x.meta.room===activeRoom))
       : allIds.map(id=>({id,date:saved[id]||'',meta:meta[id]||{room:'',health:'',note:''},ghost:false}))
           .filter(x=>!activeRoom||(x.meta.room||'')===activeRoom);

     const dueTotal=allIds.filter(id=>saved[id]&&saved[id]<=today).length;
     badgesEl.replaceChildren();
     if(isDemo){
       badgesEl.append(el('span',L.demoBadge,{className:'g3d-pill'}));
     }else{
       badgesEl.append(el('span',L.countFmt(allIds.length),{className:'g3d-pill'}));
       if(dueTotal)badgesEl.append(el('span',L.dueFmt(dueTotal),{className:'g3d-pill g3d-pill--warn'}));
     }

     // Render 3D potted plants on room spots
     plantsLayer.replaceChildren();
     const customSpots=loadCustomSpots();
     const enriched=visibleItems.map(item=>({...item,plant:catalog.get(item.id)}));
     const coords=assignCoords(enriched,activeRoom,customSpots);

     if(!isDemo&&(!selectedId||!saved.hasOwnProperty(selectedId))){
       selectedId=enriched[0]?.id||allIds[0]||'';
     }

     enriched.forEach((item,idx)=>{
       const [x,y,z]=coords[idx];
       const p=item.plant;
       const slot=el('div','',{className:'g3d-slot'});
       slot.style.setProperty('--x',x+'px');
       slot.style.setProperty('--y',y+'px');
       slot.style.setProperty('--z',z+'px');
       slot.style.zIndex=String(Math.round(x+y+z));

       const btn=el('button','',{type:'button',className:'g3d-plant'+(item.ghost?' g3d-plant--ghost':'')});
       btn.dataset.plantId=p.id;
       if(item.meta.health)btn.dataset.health=item.meta.health;
       btn.style.setProperty('--sz',sizePx(p)+'px');
       btn.setAttribute('aria-pressed',String(!item.ghost&&selectedId===p.id));

       const isOverdue=!item.ghost&&item.date&&item.date<today;
       const isToday=!item.ghost&&item.date&&item.date===today;
       const hasRx=!item.ghost&&recSlugs.has(p.id);
       const statusShort=isOverdue?L.overdue+item.date:isToday?L.today+item.date:item.date?L.next+item.date:L.unscheduled;
       btn.setAttribute('aria-label',`${p.name} · ${roomName(item.meta.room||'')} · ${statusShort}`);

       const canopy=el('span','',{className:'g3d-canopy'});
       const img=el('img','',{src:`assets/field/${p.id}.webp`,alt:'',width:66,height:66,decoding:'async'});
       canopy.append(img);

       const pot=el('span','',{className:potClass(p)});
       const tag=el('span',p.name,{className:'g3d-tag'});

       if(isOverdue){
         btn.append(el('span','!',{className:'g3d-alert'}));
       }else if(isToday){
         btn.append(el('span','•',{className:'g3d-alert g3d-alert--today'}));
       }else if(hasRx){
         btn.append(el('span','+',{className:'g3d-alert g3d-alert--rx'}));
       }else if(p.pet==='safe'&&!item.ghost){
         btn.append(el('span','✓',{className:'g3d-alert g3d-alert--safe'}));
       }

       btn.append(canopy,pot,tag);
       btn.onclick=()=>{
         selectedId=p.id;
         statusText='';
         render();
       };
       slot.append(btn);
       plantsLayer.append(slot);
     });

     // Render Inspector Panel
     panelEl.replaceChildren();
     if(isDemo){
       const previewPlant=catalog.get(selectedId)||catalog.get('plant-monstera')||catalog.values().next().value;
       const top=el('div','',{className:'g3d-panel-top'});
       top.append(
         el('img','',{className:'g3d-thumb',src:`assets/field/${previewPlant.id}.webp`,alt:previewPlant.name,width:68,height:68}),
         (()=>{const d=el('div');d.append(el('h3',L.emptyTitle),el('p',previewPlant.name+' · '+previewPlant.light,{className:'g3d-latin'}));return d;})()
       );
       const demoBtn=el('button',L.demoBtn,{type:'button',id:'g3d-demo-btn',className:'g3d-btn g3d-btn--primary'});
       demoBtn.onclick=addStarterBundle;
       panelEl.append(top,el('p',L.emptyDesc,{className:'g3d-note'}),el('p',L.previewNote,{className:'g3d-note'}),demoBtn,renderAddSection());
       return;
     }

     const currentId=saved.hasOwnProperty(selectedId)?selectedId:allIds[0];
     const p=catalog.get(currentId);
     const curDate=saved[currentId]||'';
     const curMeta=meta[currentId]||{room:'',health:'',note:''};

     const top=el('div','',{className:'g3d-panel-top'});
     const headInfo=el('div');
     headInfo.append(el('h3',p.name));
     if(p.nameLa)headInfo.append(el('p',p.nameLa,{className:'g3d-latin'}));
     top.append(el('img','',{className:'g3d-thumb',src:`assets/field/${p.id}.webp`,alt:p.name,width:68,height:68}),headInfo);

     const chips=el('div','',{className:'g3d-meta'});
     if(p.light)chips.append(el('span',p.light,{className:'g3d-chip'}));
     chips.append(el('span',p.petLabel,{className:'g3d-chip'+(p.pet==='safe'?' g3d-chip--safe':p.pet==='toxic'?' g3d-chip--toxic':'')}));
     const datePrefix=curDate?(curDate<today?L.overdue:curDate===today?L.today:L.next):'';
     chips.append(el('span',curDate?datePrefix+curDate:L.unscheduled,{className:'g3d-chip'}));
     if(recSlugs.has(p.id))chips.append(el('span',L.recoveryTag,{className:'g3d-chip'}));

     const form=el('div','',{className:'g3d-form'});
     const roomSel=el('select','',{id:'g3d-room-sel'});
     for(const [rk,lbl] of L.rooms)roomSel.append(el('option',lbl,{value:rk}));
     roomSel.value=curMeta.room||'';
     roomSel.onchange=()=>{
       store.setMeta(currentId,{...curMeta,room:roomSel.value});
       const spots=loadCustomSpots();
       if(Object.hasOwn(spots,currentId)){delete spots[currentId];saveCustomSpots(spots);}
       statusText=L.movedMsg(p.name,roomName(roomSel.value));
       store.notifyExternal?.();
       render();
     };
     const roomLbl=el('label',L.roomLbl);roomLbl.append(roomSel);

     const healthSel=el('select','',{id:'g3d-health-sel'});
     for(const [hk,lbl] of L.healths)healthSel.append(el('option',lbl,{value:hk}));
     healthSel.value=curMeta.health||'';
     healthSel.onchange=()=>{
       store.setMeta(currentId,{...curMeta,health:healthSel.value});
       store.notifyExternal?.();
       render();
     };
     const healthLbl=el('label',L.healthLbl);healthLbl.append(healthSel);

     const noteInp=el('input','',{type:'text',id:'g3d-note-inp',maxLength:80,placeholder:L.notePh,value:curMeta.note||''});
     noteInp.onchange=()=>{
       store.setMeta(currentId,{...curMeta,note:noteInp.value.trim()});
       store.notifyExternal?.();
     };
     const noteLbl=el('label',L.noteLbl);noteLbl.append(noteInp);
     form.append(roomLbl,healthLbl,noteLbl);

     const actions=el('div','',{className:'g3d-actions'});
     const btn7=el('button',L.done7,{type:'button',id:'g3d-check-7',className:'g3d-btn g3d-btn--primary'});
     btn7.onclick=()=>{
       const d=addDays(today,7);
       store.set(currentId,d);
       statusText=L.checkedMsg(p.name,d);
       store.notifyExternal?.();
       render();
     };
     const btn14=el('button',L.done14,{type:'button',id:'g3d-check-14',className:'g3d-btn'});
     btn14.onclick=()=>{
       const d=addDays(today,14);
       store.set(currentId,d);
       statusText=L.checkedMsg(p.name,d);
       store.notifyExternal?.();
       render();
     };
     const moveBtn=el('button',L.moveSpot,{type:'button',id:'g3d-move-spot',className:'g3d-btn'});
     moveBtn.onclick=()=>{
       const spots=loadCustomSpots();
       const taken=new Set(
         enriched
           .map((it,i)=>it.id===currentId?null:coords[i].join(','))
           .filter(Boolean)
       );
       const curIdx=enriched.findIndex(it=>it.id===currentId);
       const curKey=curIdx>=0?coords[curIdx].join(','):'';
       const baseIdx=Number.isInteger(spots[currentId])?spots[currentId]:Math.max(0,ALL_SPOTS.findIndex(s=>s.slice(0,3).join(',')===curKey));
       let chosen=(baseIdx+1)%ALL_SPOTS.length;
       for(let step=1;step<=ALL_SPOTS.length;step++){
         const cand=(baseIdx+step)%ALL_SPOTS.length;
         const k=ALL_SPOTS[cand].slice(0,3).join(',');
         if(!taken.has(k)&&k!==curKey){chosen=cand;break;}
       }
       spots[currentId]=chosen;
       saveCustomSpots(spots);
       const zone=ALL_SPOTS[chosen][3];
       statusText=L.spotMovedMsg(p.name,L.spotNames[zone]||zone);
       render();
     };
     const simBtn=el('button',L.simThis,{type:'button',id:'g3d-to-sim',className:'g3d-btn'});
     simBtn.onclick=()=>{
       setMode('sim');
       if(typeof CustomEvent==='function'){
         window.dispatchEvent(new CustomEvent('garden3d:simulate',{detail:{plantId:currentId,room:curMeta.room||'living',note:curMeta.note||''}}));
       }
     };
     const profileLink=el('a',L.viewGuide,{href:p.url,className:'g3d-btn'});
     const rmBtn=el('button',L.removeBtn,{type:'button',id:'g3d-remove',className:'g3d-btn'});
     rmBtn.onclick=()=>{
       store.set(currentId,undefined);
       const spots=loadCustomSpots();
       if(Object.hasOwn(spots,currentId)){delete spots[currentId];saveCustomSpots(spots);}
       statusText=L.removedMsg(p.name);
       selectedId='';
       store.notifyExternal?.();
       render();
     };
     actions.append(btn7,btn14,moveBtn,simBtn,profileLink,rmBtn);

     const st=el('p',statusText,{className:'g3d-status',id:'g3d-status'});
     st.setAttribute('role','status');

     panelEl.append(top,chips);
     if(p.waterNote)panelEl.append(el('p',p.waterNote,{className:'g3d-note'}));
     panelEl.append(form,actions,st,renderAddSection());
   }

   function setMode(mode){
     activeMode=mode==='sim'?'sim':'room';
     tabRoomBtn.setAttribute('aria-selected',String(activeMode==='room'));
     tabSimBtn.setAttribute('aria-selected',String(activeMode==='sim'));
     roomsEl.hidden=activeMode==='sim';
     panelEl.hidden=activeMode==='sim';
     simSide.hidden=activeMode!=='sim';
     simMount.hidden=activeMode!=='sim';
     if(activeMode==='room'){
       root.style.setProperty('--g3d-beam-op','1');
       root.style.setProperty('--g3d-temp-tint','transparent');
       if(activeRoom)root.dataset.room=activeRoom;else delete root.dataset.room;
       render();
     }else if(simVisual){
       renderSimStage(simVisual);
     }
     window.dispatchEvent(new CustomEvent('garden3d:mode',{detail:{mode:activeMode}}));
   }
   tabRoomBtn.onclick=()=>setMode('room');
   tabSimBtn.onclick=()=>setMode('sim');

   function renderSimStage(state){
     simVisual=state;
     if(activeMode!=='sim')return;
     const p=catalog.get(state.plantId)||catalog.values().next().value;
     if(state.room)root.dataset.room=state.room;else delete root.dataset.room;
     const beamOp=Math.max(0.12,Math.min(1.15,(state.ppfd||120)/220));
     root.style.setProperty('--g3d-beam-op',beamOp.toFixed(2));
     const tint=state.temp<=13?'rgba(108,166,220,.16)':state.temp>=31?'rgba(232,124,52,.15)':'transparent';
     root.style.setProperty('--g3d-temp-tint',tint);
     badgesEl.replaceChildren();
     badgesEl.append(
       el('span',`${p.name} · Day ${state.day}/${state.totalDays}`,{className:'g3d-pill'}),
       el('span',`${state.score}/100`,{className:'g3d-pill'+(state.score<65?' g3d-pill--warn':'')})
     );
     plantsLayer.replaceChildren();
     const spot=state.room==='balcony'?[18,116,48]:state.room==='bedroom'?[92,16,82]:state.room==='office'?[198,48,31]:[122,158,2];
     const slot=el('div','',{className:'g3d-slot'});
     slot.style.setProperty('--x',spot[0]+'px');
     slot.style.setProperty('--y',spot[1]+'px');
     slot.style.setProperty('--z',spot[2]+'px');
     slot.style.zIndex='400';
     const btn=el('button','',{type:'button',className:'g3d-plant g3d-plant--sim'});
     btn.dataset.plantId=p.id;
     btn.dataset.simState=state.visualState||'stable';
     btn.style.setProperty('--sz',(sizePx(p)+12)+'px');
     btn.setAttribute('aria-pressed','true');
     btn.setAttribute('aria-label',`${p.name} · ${state.score}/100`);
     const canopy=el('span','',{className:'g3d-canopy'});
     canopy.append(el('img','',{src:`assets/field/${p.id}.webp`,alt:'',width:76,height:76,decoding:'async'}));
     const soilRing=el('span','',{className:'g3d-soil-ring'});
     soilRing.dataset.wet=state.moisture<25?'dry':state.moisture>75?'soaked':'moist';
     const potCls=state.potVisual==='terracotta'?'g3d-pot':state.potVisual==='ceramic'?'g3d-pot g3d-pot--ceramic':state.potVisual==='slate'?'g3d-pot g3d-pot--slate':state.potVisual==='glass'?'g3d-pot g3d-pot--glass':potClass(p);
     const pot=el('span','',{className:potCls});
     pot.dataset.potType=state.potVisual||'auto';
     const tag=el('span',`${p.name} · ${state.score}%`,{className:'g3d-tag'});
     if(state.visualState==='thriving'){
       btn.append(el('span','🌱',{className:'g3d-sprout'}));
     }else if(state.visualState==='critical'||state.visualState==='scorched'){
       btn.append(el('span','!',{className:'g3d-alert'}));
     }else if(state.visualState==='stressed'||state.visualState==='etiolated'){
       btn.append(el('span','•',{className:'g3d-alert g3d-alert--today'}));
     }
     btn.append(canopy,soilRing,pot,tag);
     slot.append(btn);
     plantsLayer.append(slot);
   }

   render();
   window.garden3dStage={
     root,panel:panelEl,simSide,simMount,catalog,lang,
     setMode,renderSimStage,getMode:()=>activeMode,
     selectPlant:id=>{selectedId=id;if(activeMode==='room')render();},
   };
   window.dispatchEvent(new CustomEvent('garden3d:ready'));
   if(location.hash==='#sim'||new URLSearchParams(location.search).get('mode')==='sim')setMode('sim');
   window.addEventListener('garden:changed',()=>{if(activeMode==='room')render();});
   window.addEventListener('storage',e=>{
     if(!e.key||e.key==='garden:v1'||e.key==='garden:meta:v1'||e.key==='plant-care.recovery.v1'){if(activeMode==='room')render();}
   });
 }

 if(window.gardenStore)boot();
 else document.addEventListener('DOMContentLoaded',boot,{once:true});
})();
