(()=>{
 const key='plant-care.recovery.v1';
 const page=location.pathname.split('/').pop()||'index.html';
 const lang=(document.documentElement.lang||'en').slice(0,2);
 const L=lang==='zh'?{
   code:'zh',locale:'zh-CN',gardenUrl:'garden.html',prefix:'',
   heading:'植物复查与恢复追踪本',
   empty:'在任意植物图鉴或指南点击「加入复查追踪」，或点上方「+ 新建复查追踪」即可保存第一条记录。',
   noteLocal:'仅保存在当前浏览器 · 独立于浇水记录，支持下方导出或合并导入 JSON 备份。',
   newBtn:'+ 新建复查追踪',exportBtn:'导出备份 (JSON)',importBtn:'导入备份 (JSON)',printBtn:'打印恢复档案',
   startTitle:'新建复查追踪',addTitle:'追加复查记录',close:'关闭',
   plantLbl:'植物名称或昵称',topicLbl:'排查重点',stateLbl:'当前状态',noteLbl:'养护与观察备注',
   notePh:'有什么变化？做了什么处理？',dueLbl:'下次复查日期',
   saveHint:'仅保存在本机浏览器。保存后可导出 .ics 日历提醒，或在「我的花园」导出 JSON 备份。',
   saveBtn:'保存复查记录',enterPlant:'请输入植物名称。',missingRec:'该记录已不存在，请刷新页面。',
   warning:'浏览器存储不可用，请检查权限或剩余空间。现有记录未被覆盖。',
   states:{Watching:'观察中',Improving:'好转中',Unchanged:'暂无变化',Worse:'有加重',Recovered:'已恢复'},
   recovered:'已恢复',reviewDue:'今日到期 · ',reviewAt:'下次复查 · ',
   entriesFmt:(n,st)=>`${n} 条记录 · ${st}`,
   addCheckIn:'追加复查',calBtn:'导出日历 (.ics)',delBtn:'删除',
   delConfirm:'确定删除这条恢复追踪记录及全部历史备注吗？',
   calHint:'导入系统日历即可按时提醒；后续修改不会自动同步已导入的日历事件。',
   savedBadge:'✓ 复查记录已保存',allInGarden:'在「我的花园」查看全部恢复记录 →',
   openCheck:'打开原排查页 →',recheckIn:d=>`建议 ${d} 天后复查`,
   trackBtn:'加入复查追踪',inlineLead:'记录处理措施与复查日期，支持进度跟踪与 .ics 日历提醒',
   importedFmt:(a,s)=>`已导入 ${a} 条`+(s?` · 跳过 ${s} 条`:''),
   badImport:'备份文件格式无效，现有记录保持不变。',
   calSummary:'植物复查 - ',calAlarm:'检查你的植物状态',
   defaultPrompt:'与今天的照片或状态对照，确认新叶长势或异常是否扩大，再决定下一步养护。',
   topics:[
     ['pests','虫害排查',2,'重点翻看同一片叶背与邻近盆栽，记录是否还有移动黑点、丝网或黏液。'],
     ['rot','烂根与茎基发软',1,'不反复脱盆，轻捏茎基确认硬度；若发软蔓延或出现酸腐味立即复检根系。'],
     ['spots','叶斑与焦边',2,'自然光下拍同一片叶子，对照边缘是否继续扩大并数一数新增斑点。'],
     ['yellow','黄叶追踪',3,'数一数新增黄叶数量，记录是底叶还是新叶以及盆土中下层干湿。'],
     ['water','浇水与萎蔫',1,'对比叶片挺拔度与端盆重量；即便表土干了也要先探中层湿度再浇水。'],
     ['repot','换盆缓苗',5,'检查底孔排水与叶片是否挺立，避免刚换盆又反复扒根查看。'],
     ['light','采光与徒长',7,'对照同角度照片，观察新芽朝向与节间距是否恢复紧凑。'],
     ['buds','花苞与掉蕾',5,'数一数未开花苞数量并记录环境温度、位置或通风变化。'],
     ['prop','扦插与分株生根',7,'观察切口与顶端是否坚挺，切忌拔出来检查有没有长根。'],
   ],
 }:lang==='it'?{
   code:'it',locale:'it-IT',gardenUrl:'it-garden.html',prefix:'it-',
   heading:'Diario di recupero',
   empty:'Scegli “Avvia diario recupero” su una pianta o guida, oppure clicca “+ Nuova scheda” qui sopra.',
   noteLocal:'Salvato solo in questo browser · Separato dal diario annaffiature, con backup JSON qui sopra.',
   newBtn:'+ Nuova scheda',exportBtn:'Esporta backup (JSON)',importBtn:'Importa backup (JSON)',printBtn:'Stampa archivio',
   startTitle:'Avvia diario di recupero',addTitle:'Aggiungi controllo',close:'Chiudi',
   plantLbl:'Pianta o soprannome',topicLbl:'Focus del controllo',stateLbl:'Andamento',noteLbl:'Nota di cura',
   notePh:'Cosa è cambiato? Quale intervento hai fatto?',dueLbl:'Data prossimo controllo',
   saveHint:'Salvato solo in questo browser. Dopo il salvataggio puoi esportare il file calendario (.ics) o il backup JSON.',
   saveBtn:'Salva controllo',enterPlant:'Inserisci il nome della pianta.',missingRec:'Scheda non più disponibile. Ricarica la pagina.',
   warning:'Archivio del browser non disponibile. I dati esistenti non sono stati sovrascritti.',
   states:{Watching:'In osservazione',Improving:'In miglioramento',Unchanged:'Invariata',Worse:'Peggiorata',Recovered:'Ripresa'},
   recovered:'Ripresa',reviewDue:'Controllo oggi · ',reviewAt:'Controllo · ',
   entriesFmt:(n,st)=>`${n} voci · ${st}`,
   addCheckIn:'Aggiungi controllo',calBtn:'Calendario (.ics)',delBtn:'Elimina',
   delConfirm:'Eliminare questa scheda di recupero e tutte le sue note?',
   calHint:'Importa il file nel calendario. Le modifiche successive non aggiornano gli eventi già importati.',
   savedBadge:'✓ Controllo salvato',allInGarden:'Tutti i recuperi in Il mio giardino →',
   openCheck:'Apri verifica originale →',recheckIn:d=>`Ricontrolla tra ${d} ${d===1?'giorno':'giorni'}`,
   trackBtn:'Avvia diario recupero',inlineLead:'Salva intervento, stato e promemoria .ics per seguire la ripresa della pianta',
   importedFmt:(a,s)=>`Importate ${a}`+(s?` · ignorate ${s}`:''),
   badImport:'File di backup non valido. Le schede esistenti restano invariate.',
   calSummary:'Controllo pianta - ',calAlarm:'Controlla la tua pianta',
   defaultPrompt:'Confronta la stessa parte con la foto di oggi e verifica nuova crescita o danni prima di intervenire ancora.',
   topics:[
     ['pests','Parassiti',2,'Controlla la pagina inferiore della stessa foglia e le piante vicine cercando puntini mobili, ragnatele o melata.'],
     ['rot','Marciume / fusto molle',1,'Controlla la base del fusto senza svasare di nuovo; se la mollezza avanza o odora di marcio ricontrolla subito le radici.'],
     ['spots','Macchie e scottature',2,'Fotografa la stessa foglia alla luce naturale e confronta i bordi danneggiati con oggi.'],
     ['yellow','Foglie gialle',3,'Conta le nuove foglie gialle, annota se sono vecchie o nuove e verifica l’umidità interna del substrato.'],
     ['water','Annaffiatura e floscezza',1,'Confronta tonicità e peso del vaso rispetto a oggi prima di bagnare di nuovo.'],
     ['repot','Rinvaso e radici',5,'Verifica drenaggio e tenuta delle foglie senza disturbare le radici per controllarle.'],
     ['light','Luce e fusti allungati',7,'Confronta i nuovi getti e la direzione verso la finestra con una foto dallo stesso angolo.'],
     ['buds','Boccioli e fioritura',5,'Conta i boccioli chiusi e annota eventuali cadute o sbalzi di temperatura.'],
     ['prop','Talee e divisioni',7,'Controlla la sodezza dei tessuti e i nuovi germogli senza tirare la base per verificare le radici.'],
   ],
 }:{
   code:'en',locale:'en',gardenUrl:'en-garden.html',prefix:'en-',
   heading:'Recovery log',
   empty:'Choose “Track recovery” on a plant check, or click “+ New recovery log” above to save your first note.',
   noteLocal:'This browser only · Separate from watering dates; export or import JSON backups above.',
   newBtn:'+ New recovery log',exportBtn:'Export backup (JSON)',importBtn:'Import backup (JSON)',printBtn:'Print archive',
   startTitle:'Start a recovery log',addTitle:'Add a check-in',close:'Close',
   plantLbl:'Plant or nickname',topicLbl:'Focus area',stateLbl:'Progress',noteLbl:'Care note',
   notePh:'What changed? What did you do?',dueLbl:'Review date',
   saveHint:'Saved in this browser only. Import the calendar file after saving for a reminder outside the site.',
   saveBtn:'Save check-in',enterPlant:'Enter a plant name.',missingRec:'Record no longer available. Reload the page.',
   warning:'Storage unavailable. Check browser permissions or free space. Existing records were not overwritten.',
   states:{Watching:'Watching',Improving:'Improving',Unchanged:'Unchanged',Worse:'Worse',Recovered:'Recovered'},
   recovered:'Recovered',reviewDue:'Review due · ',reviewAt:'Review · ',
   entriesFmt:(n,st)=>`${n} entries · ${st}`,
   addCheckIn:'Add check-in',calBtn:'Calendar (.ics)',delBtn:'Delete',
   delConfirm:'Delete this recovery log and all its notes?',
   calHint:'Import the file in your calendar. Changes here won’t update imported events.',
   savedBadge:'✓ Check-in saved',allInGarden:'All recovery logs in My garden →',
   openCheck:'Open original check →',recheckIn:d=>`Recheck in ${d} ${d===1?'day':'days'}`,
   trackBtn:'Track recovery',inlineLead:'Save your check-in note, progress and .ics review reminder in this browser',
   importedFmt:(a,s)=>`Imported ${a}`+(s?` · skipped ${s}`:''),
   badImport:'Invalid backup file. Existing recovery logs unchanged.',
   calSummary:'Plant review - ',calAlarm:'Check your plant',
   defaultPrompt:'Compare the same part with a photo from today. Record new growth or spreading damage before changing care again.',
   topics:[
     ['pests','Pests & webbing',2,'Inspect the same leaf underside and nearby plants. Note any moving dots, fresh webbing or sticky patches.'],
     ['rot','Root rot / soft stem',1,'Check the stem base without unpotting again. If softness spreads or a foul smell develops, reassess roots promptly.'],
     ['spots','Leaf spots & scorch',2,'Photograph the same leaf in daylight. Compare the damaged edge with today’s photo and count new marks.'],
     ['yellow','Yellowing leaves',3,'Count newly yellow leaves. Note whether they are older or new and how damp the mix feels.'],
     ['water','Watering & droop',1,'Compare leaf posture and moisture with today. Check before watering again, even if the surface looks dry.'],
     ['repot','Repotting recovery',5,'Check whether the pot drains freely and whether leaves hold their shape. Avoid disturbing roots just to inspect them.'],
     ['light','Light & stretching',7,'Compare the newest growth and its direction toward the window. Keep a photo from the same angle.'],
     ['buds','Buds & blooms',5,'Count unopened buds and note any fresh drops. Record changes in temperature or position.'],
     ['prop','Cuttings & division',7,'Look for firm tissue and new growth. Avoid pulling on the base to test for roots.'],
   ],
 };

 const enHost=document.querySelector('#yellow-spots.leaf-key,#visual-check:has(.vc-case)');
 const garden=page==='garden.html'||page==='en-garden.html'||page==='it-garden.html';
 const inlineHost=!enHost&&!garden?(document.querySelector('.guide-tldr')||document.querySelector('#care-case')):null;
 if(!garden&&!enHost&&!inlineHost)return;

 const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;};
 const button=(label,fn,cls)=>{const b=el('button',label,cls);b.type='button';b.onclick=fn;return b;};
 const stripLang=p=>String(p||'').replace(/^(?:en|it)-/,'');
 const localizePage=p=>{const s=stripLang(p);return s?L.prefix+s:'';};
 const stateLabel=st=>L.states[st]||st;
 const isValidPage=p=>p===''||/^(?:(?:en|it)-)?[a-z0-9-]+\.html$/.test(p);

 function date(days=0){
   const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+days);
   return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
 }
 function pretty(day){return new Date(day+'T12:00:00').toLocaleDateString(L.locale,{month:'short',day:'numeric',year:'numeric'});}

 const topicTests=[
   ['pests',/mites?|webbing|insect|aphid|mealy|scale\b|pest|speck|cotton|sticky|thrips|虫|红蜘蛛|粉蚧|介壳|蓟马|小黑飞|parassit|ragnetto|cocciniglia|tripid|afid/],
   ['rot',/rot\b|mushy|soft stem|slips off|collapse|sour|slim|烂根|黑根|发软|化水|黑腐|marci|molle|marciume|rescue|snake-soft|succulent-collapse/],
   ['spots',/spot|patch|scorch|crispy|brown|burn|斑|焦边|晒伤|灼|macchi|scottatur|punte secche|leaf-specks/],
   ['yellow',/yellow|pale|黄叶|发黄|褪绿|giall|clorosi|pothos-yellow/],
   ['water',/droop|wilt|water|dry|moist|soggy|limp|浇水|萎蔫|积水|干透|下垂|annaffi|flosc|umid|watering-guide|travel-water|water-cloudy/],
   ['repot',/repot|pot size|bound|roots|换盆|盘根|土壤|白霜|rinvas|substrat|terriccio|repotting-guide|soil-crust/],
   ['light',/light|lean|leggy|stretch|gap|bare|光照|徒长|暗|北窗|耐阴|luce|finestra|lighting-guide|bathroom-light/],
   ['buds',/bud|bloom|flower|花苞|掉蕾|开花|球根|bocciol|fior|orchid-buds|bulb-flower|phalaenopsis/],
   ['prop',/cutting|propagat|pup|division|扦插|繁殖|分株|生根|tale|propagaz|division|propagation-guide/],
 ];
 function pickTopic(text){
   const low=String(text||'').toLowerCase();
   const hit=topicTests.find(([,re])=>re.test(low));
   const row=hit?L.topics.find(t=>t[0]===hit[0]):null;
   return row?{id:row[0],title:row[1],days:row[2],prompt:row[3]}:{id:'general',title:L.heading,days:5,prompt:L.defaultPrompt};
 }

 function validRecord(r){
   return Boolean(
     r&&typeof r==='object'&&isValidPage(r.page)&&typeof r.id==='string'&&r.id.length>0&&r.id.length<=80&&
     typeof r.name==='string'&&typeof r.due==='string'&&Array.isArray(r.log)&&
     r.log.every(l=>l&&typeof l==='object'&&typeof l.day==='string'&&typeof l.state==='string')
   );
 }
 function read(){
   const data=JSON.parse(localStorage.getItem(key)??'[]');
   if(!Array.isArray(data)||!data.every(validRecord))throw Error('Invalid recovery storage');
   return data;
 }
 function mergeImport(rawText){
   const parsed=JSON.parse(rawText);
   const list=Array.isArray(parsed)?parsed:Array.isArray(parsed?.records)?parsed.records:null;
   if(!list)throw Error('Invalid backup structure');
   const current=read();
   const map=new Map(current.map(r=>[r.id,r]));
   let imported=0,skipped=0;
   for(const item of list){
     if(!validRecord(item)||!item.name.trim()){skipped++;continue;}
     const clean={
       id:item.id.slice(0,80),
       page:item.page,
       name:item.name.trim().slice(0,76),
       label:String(item.label||'').slice(0,160),
       action:String(item.action||'').slice(0,500),
       days:Number(item.days)>0?Math.min(90,Number(item.days)):5,
       prompt:String(item.prompt||L.defaultPrompt).slice(0,500),
       due:/^\d{4}-\d{2}-\d{2}$/.test(item.due)?item.due:'',
       log:item.log.slice(-50).map(l=>({
         day:String(l.day).slice(0,10),
         state:L.states[l.state]?l.state:'Watching',
         note:String(l.note||'').slice(0,400),
       })),
     };
     const prev=map.get(clean.id);
     if(prev){
       const seen=new Set(prev.log.map(l=>`${l.day}|${l.state}|${l.note}`));
       const mergedLog=[...prev.log];
       for(const l of clean.log){
         const sig=`${l.day}|${l.state}|${l.note}`;
         if(!seen.has(sig)){mergedLog.push(l);seen.add(sig);}
       }
       map.set(clean.id,{...prev,name:clean.name||prev.name,due:clean.due!==''?clean.due:prev.due,log:mergedLog});
     }else{
       map.set(clean.id,clean);
     }
     imported++;
   }
   localStorage.setItem(key,JSON.stringify([...map.values()]));
   return {imported,skipped};
 }

 const journal=el('section','','rx rx-book');journal.id='recovery';journal.tabIndex=-1;
 if(enHost)enHost.after(journal);
 else if(inlineHost)inlineHost.after(journal);
 else{
   const anchor=document.querySelector('main h1 + a.example-jump')||document.querySelector('.garden .kit-links')||document.querySelector('main h1');
   anchor.after(journal);
 }

 const modal=el('dialog','','rx rx-modal');
 modal.setAttribute('aria-labelledby','rx-heading');
 document.body.append(modal);

 function foldIcs(line){
   const enc=new TextEncoder();
   if(enc.encode(line).length<=72)return line;
   let out='',cur='',bytes=0;
   for(const ch of line){
     const len=enc.encode(ch).length;
     if(bytes+len>70){out+=cur+'\r\n ';cur=ch;bytes=len+1;}
     else{cur+=ch;bytes+=len;}
   }
   return out+cur;
 }
 function calendar(r){
   const stamp=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';
   const esc=s=>String(s||'').replace(/\\/g,'\\\\').replace(/[;,]/g,'\\$&').replace(/\r?\n/g,'\\n');
   const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Plant Care Guide//Review//'+L.code.toUpperCase(),'BEGIN:VEVENT',
    'UID:'+r.id+'@plant-care-guide.xyz','DTSTAMP:'+stamp,'SEQUENCE:'+r.log.length,
    'DTSTART;VALUE=DATE:'+r.due.replaceAll('-',''),'SUMMARY:'+L.calSummary+esc(r.name),
    'DESCRIPTION:'+esc((r.label?r.label+' — ':'')+r.prompt),'URL:https://plant-care-guide.xyz/'+L.gardenUrl+'#recovery',
    'BEGIN:VALARM','TRIGGER:PT9H','ACTION:DISPLAY','DESCRIPTION:'+L.calAlarm,'END:VALARM','END:VEVENT','END:VCALENDAR',''];
   const data=lines.map(foldIcs).join('\r\n');
   const a=el('a');a.href=URL.createObjectURL(new Blob([data],{type:'text/calendar;charset=utf-8'}));
   a.download='plant-review-'+r.due+'.ics';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
 }

 function edit(r,fresh=false,showTopic=false){
   const stateOpts=Object.entries(L.states).map(([val,txt])=>`<option value="${val}">${txt}</option>`).join('');
   const topicField=showTopic
     ?`<label>${L.topicLbl}<select name="topic">${L.topics.map(t=>`<option value="${t[0]}">${t[1]}</option>`).join('')}</select></label>`
     :'';
   modal.innerHTML=`<form><header><h2 id="rx-heading"></h2><button type="button" aria-label="${L.close}">×</button></header>
   <strong></strong><p></p><label>${L.plantLbl}<input name="plant" required maxlength="76"></label>
   ${topicField}
   <label>${L.stateLbl}<select name="state">${stateOpts}</select></label>
   <label>${L.noteLbl}<textarea name="note" rows="2" maxlength="400" placeholder="${L.notePh}"></textarea></label>
   <label>${L.dueLbl}<input name="due" type="date" required></label>
   <small>${L.saveHint}</small>
   <div role="alert"></div><button class="rx-primary">${L.saveBtn}</button></form>`;
   const form=modal.querySelector('form'),{plant,state,note,due,topic}=form.elements;
   form.querySelector('h2').textContent=fresh?L.startTitle:L.addTitle;
   const lblEl=form.querySelector('strong'),promptEl=form.querySelector('p');
   lblEl.textContent=r.label;
   promptEl.textContent=r.prompt;
   form.querySelector('button').onclick=()=>modal.close();
   plant.value=r.name;due.min=date();due.value=date(Number(r.days)||5);
   if(topic){
     const applyTopic=()=>{
       const hit=L.topics.find(t=>t[0]===topic.value)||L.topics[0];
       r.label=hit[1];r.days=hit[2];r.prompt=hit[3];
       lblEl.textContent=hit[1];promptEl.textContent=hit[3];
       if(!due.disabled)due.value=date(hit[2]);
     };
     topic.onchange=applyTopic;
     applyTopic();
   }
   state.onchange=()=>{due.disabled=due.parentElement.hidden=state.value==='Recovered';};
   form.onsubmit=e=>{
     e.preventDefault();
     const alert=form.querySelector('[role=alert]');
     if(!plant.value.trim()){alert.textContent=L.enterPlant;return;}
     try{
       const all=read(),current=fresh?r:all.find(x=>x.id===r.id);
       if(!current){alert.textContent=L.missingRec;return;}
       const next={...current,name:plant.value.trim(),due:due.disabled?'':due.value,
         log:[...current.log,{day:date(),note:note.value.trim(),state:state.value}]};
       localStorage.setItem(key,JSON.stringify([next,...all.filter(x=>x.id!==r.id)]));
     }catch{alert.textContent=L.warning;return;}
     modal.close();render(r.id);
   };
   if(lang==='en'){
     const last=r.log.at(-1);
     if(last){
       promptEl.after(el('div','Last check · '+pretty(last.day)+' · '+stateLabel(last.state)+(last.note?' — '+last.note:''),'rx-last'));
       state.value=last.state==='Recovered'?'Watching':last.state;
     }
     const tip=el('div','If damage is spreading, reassess today. You can shorten the review interval below.','rx-last');
     state.parentElement.after(tip);
     const update=()=>{tip.hidden=state.value!=='Worse'};
     state.addEventListener('change',update);
     update();
   }
   modal.showModal();
 }

 let statusMsg='';
 function render(selected){
   journal.replaceChildren(el('h2',L.heading));
   let allRows;
   try{allRows=read();}catch{journal.hidden=false;journal.append(el('p',L.warning));return;}
   const rows=allRows.filter(r=>garden||stripLang(r.page)===stripLang(page));
   journal.hidden=!garden&&!rows.length;

   if(garden){
     const bar=el('div','','rx-toolbar');
     const newBtn=button(L.newBtn,()=>{
       const def=L.topics[0];
       edit({page:'',id:crypto.randomUUID(),name:'',label:def[1],action:def[3],days:def[2],prompt:def[3],log:[]},true,true);
     },'rx-primary');
     newBtn.id='rx-new';
     const expBtn=button(L.exportBtn,()=>{
       try{
         const payload=JSON.stringify({version:1,exportedAt:new Date().toISOString(),records:read()},null,2);
         const a=el('a');a.href=URL.createObjectURL(new Blob([payload],{type:'application/json'}));
         a.download='plant-care-recovery.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
       }catch{statusMsg=L.warning;render();}
     });
     expBtn.id='rx-export';expBtn.disabled=!rows.length;
     const impInput=el('input');impInput.type='file';impInput.id='rx-import-file';impInput.accept='application/json,.json';impInput.hidden=true;
     const impBtn=button(L.importBtn,()=>impInput.click());impBtn.id='rx-import';
     impInput.onchange=async()=>{
       const file=impInput.files?.[0];impInput.value='';
       if(!file)return;
       try{
         const {imported,skipped}=mergeImport(await file.text());
         statusMsg=L.importedFmt(imported,skipped);
         render();
       }catch{statusMsg=L.badImport;render();}
     };
     const printBtn=button(L.printBtn,()=>{
       journal.querySelectorAll('details').forEach(d=>{d.open=true;});
       document.body.classList.add('rx-printing');
       const cleanup=()=>{document.body.classList.remove('rx-printing');window.removeEventListener('afterprint',cleanup);};
       window.addEventListener('afterprint',cleanup);
       window.print();
       setTimeout(cleanup,1500);
     });
     printBtn.id='rx-print';printBtn.disabled=!rows.length;
     bar.append(newBtn,expBtn,impBtn,printBtn,impInput);
     const statusEl=el('p',statusMsg,'rx-status');statusEl.id='rx-status';statusEl.setAttribute('role','status');
     journal.append(bar,statusEl);
   }

   if(!rows.length){journal.append(el('p',L.empty));return;}
   rows.sort((a,b)=>(a.due||'z').localeCompare(b.due||'z'));
   journal.append(el('small',L.noteLocal));
   let focus;
   for(const r of rows){
     const card=el('article'),last=r.log.at(-1)||{day:date(),state:'Watching',note:''};
     card.tabIndex=-1;
     const due=r.due&&r.due<=date();
     card.append(
       el('span',!r.due?L.recovered:(due?L.reviewDue:L.reviewAt)+pretty(r.due),due?'rx-due':'rx-date'),
       el('h3',r.name),el('b',r.label),el('p',r.prompt)
     );
     const history=el('details');
     history.append(el('summary',L.entriesFmt(r.log.length,stateLabel(last.state))),el('p',r.action));
     for(const item of [...r.log].reverse()){
       history.append(el('p',pretty(item.day)+' · '+stateLabel(item.state)+(item.note?' — '+item.note:'')));
     }
     card.append(history);
     const controls=el('div','','rx-actions');
     controls.append(button(L.addCheckIn,()=>edit(r),'rx-primary'));
     if(r.due)controls.append(button(L.calBtn,()=>calendar(r)));
     controls.append(button(L.delBtn,()=>{
       if(!confirm(L.delConfirm))return;
       try{localStorage.setItem(key,JSON.stringify(read().filter(x=>x.id!==r.id)));statusMsg='';render();}
       catch{journal.append(el('p',L.warning));}
     }));
     card.append(controls);
     if(garden&&r.page){
       const dest=localizePage(r.page);
       const base=stripLang(r.page);
       const hash=lang==='en'?(base==='leaf-specks.html'?'#yellow-spots':'#visual-check'):(base.startsWith('plant-')?'#care-case':'#guide-deep');
       const srcLink=el('a',L.openCheck,'rx-src-link');
       srcLink.href=dest+hash;
       card.append(srcLink);
     }
     if(r.due)card.append(el('small',L.calHint));
     if(r.id===selected){card.prepend(el('strong',L.savedBadge,'rx-saved'));focus=card;}
     journal.append(card);
   }
   if(!garden){const a=el('a',L.allInGarden);a.href=L.gardenUrl+'#recovery';journal.append(a);}
   if(focus){focus.focus();focus.scrollIntoView({block:'nearest'});}
 }

 // Use the chosen answer before broad symptom keywords (e.g. brown roots vs leaf edges).
 const reviews={
   'pothos-rescue':{
     'Firm and springy':[3,'Leave the roots in place. Compare leaf posture and pot weight. If wilting spreads while the mix stays wet, check drainage.'],
     'Soft or hollow':[1,'Check the stem at soil level for spreading softness or a sour smell. Avoid repeatedly lifting the root ball.'],
     'Some roots remain':[1,'Check the drainage holes and empty any standing water. Record whether the stem base is still firm.'],
     'No firm roots':[1,'Check any rescued node for softening. A firm section can take time to root. Keep the leaves out of the water.'],
     'A firm node remains':[2,'Inspect the node and water clarity. Refresh cloudy water and record whether the cut end stays firm.'],
     'Only loose leaves':[1,'Look along the remaining stem for a firm joint where a leaf was attached. A loose leaf alone cannot regrow a vine.']
   },
   'pothos-yellow':{
     'Yes, still wet':[1,'Lift the pot again. If it stays heavy and another leaf wilts, inspect drainage and root firmness before watering.'],
     'No, it feels light':[1,'Check the centre again and compare leaf posture. Count fresh yellow leaves separately from old ones.'],
     'Dry throughout':[1,'Check that the centre absorbed water and the saucer is empty. Record whether limp blades have lifted.'],
     'Still damp':[2,'Compare the dry margin with a photo. Note any new crisp edges and exposure to a heater or midday sun.'],
     'Only the sunny side':[3,'Compare the window side with a shaded leaf. Look for fresh bleaching after filtering the sun.'],
     'Both sides affected':[1,'Inspect both leaf undersides with a lens. Record moving specks or webbing and check nearby plants.']
   },
   'repotting-guide':{
     'Loose mix remains':[7,'Record how long the current pot stays moist. One exposed root alone does not call for a larger pot.'],
     'Mostly circling roots':[3,'Compare pot weight with the day it was watered. Note whether water reached the centre or ran down the sides.'],
     'Yes, it dries fast':[3,'After moving up a size, compare the original root ball and new mix. Record which dries first.'],
     'Centre stays wet':[1,'Check the drain holes and lift the pot. If the centre stays wet while leaves wilt, inspect root health before upsizing.'],
     'Yes, after pruning':[1,'Check for fresh wilting or a soft stem base. Leave the remaining roots undisturbed if the plant is stable.'],
     'No, roots are intact':[5,'Check moisture near the pot wall and in the original root ball. Note if the outer mix stays wet much longer.']
   },
   'watering-guide':{
     'Damp below':[1,'Check at the same depth and lift the pot. Wait if the mix is still damp for this species.'],
     'Dry below':[1,'Compare pot weight with today. Check whether moisture reached the centre if you watered.'],
     'Dark damp crumbs':[1,'Repeat the skewer check at the same depth. Record whether the crumbs are lighter and less sticky.'],
     'Almost nothing':[1,'Compare two points in the pot. Look for a dry core even if water passed through the drain hole.'],
     'Still heavy':[1,'Empty any trapped water. If the pot remains heavy and leaves sag, check the drainage path.'],
     'Much lighter':[1,'Record the weight after draining as a reference. Check leaf posture before deciding on more water.']
   },
   'lighting-guide':{
     'Mostly wall':[7,'Compare the newest stem gap with the last one. Check for fresh scorch before moving closer again.'],
     'Open sky':[1,'Record when the window casts shadows on the leaves in the morning and afternoon.'],
     'Sharp edges':[1,'Repeat at midday. Note how long sharp shadows last and whether the blades heat up near the glass.'],
     'Soft edges':[1,'Compare the shadow at leaf height with one near the window at the same hour.'],
     'Sunny side only':[3,'Look for fresh pale areas on exposed leaves after shading. Existing bleached patches may persist.'],
     'Both sides':[2,'Compare both sides of the plant for new marks. Inspect the undersides before reducing light.']
   },
   'pest-article':{
     'Cottony clump':[2,'Check leaf joints and folded growth for fresh tufts. Keep the plant separate while you inspect its neighbours.'],
     'Flat ring':[1,'Inspect the dry surface again. If a discoloured patch remains in the tissue, photograph its edge.'],
     'Tiny rounded dots':[2,'Repeat the white paper test under the same leaf. Look for moving dots and fine webbing along the veins.'],
     'Slender insects':[2,'Check folded growth for new silver scars or black flecks. Compare the number of moving insects.'],
     'Raised bumps':[2,'Inspect the same vein and nearby stems. Record any new bumps or sticky residue.'],
     'Flat discolouration':[2,'Compare the marked area with a photo. Count new spots and check whether the edge expanded.']
   },
   'leaf-specks':{
     'Tiny yellow dots':[2,'Repeat the white paper test on the same leaf. Check for movement and fine threads along the veins.'],
     'Pale patch near glass':[3,'Compare the shaded and exposed leaves for fresh bleaching after filtering strong sun.'],
     'Yellow rim, brown centre':[2,'Compare spot width against the same ruler. Keep the plant separate if new spots appear.']
   }
 };

 if(enHost){
   for(const answer of enHost.querySelectorAll('.vc-case details, .leaf-key > details')){
     const parent=answer.closest('.vc-case'),label=(parent||answer).querySelector('summary span').textContent.trim();
     const action=answer.querySelector('p').textContent.trim();
     const choice=parent?answer.querySelector('summary').textContent.trim():'';
     const picked=pickTopic(label+' '+choice);
     const plan=reviews[page.slice(3,-5)]?.[choice||label];
     const fallback=plan?{days:plan[0],prompt:plan[1]}:
       /cutting|propagation/i.test(label)?pickTopic('cutting'):
       picked.id==='general'?pickTopic(action):picked;
     const box=el('div','','rx rx-plan');
     box.append(el('strong',L.recheckIn(fallback.days)),el('div',fallback.prompt),button(L.trackBtn,()=>{
       const title=document.querySelector('main h1').textContent.trim();
       edit({page,id:crypto.randomUUID(),name:page.startsWith('en-plant-')?title:'',label:label+(choice?' · '+choice:''),action,days:fallback.days,prompt:fallback.prompt,log:[]},true);
     },'rx-primary'));
     answer.querySelector('p').after(box);
   }
 }else if(inlineHost){
   const title=document.querySelector('main h1')?.textContent.trim()||'';
   const picked=pickTopic(page+' '+title+' '+(inlineHost.textContent||''));
   const box=el('div','','rx rx-plan rx-plan--inline');
   box.append(el('strong',L.recheckIn(picked.days)+' · '+picked.title),el('div',L.inlineLead),button(L.trackBtn,()=>{
     const isPlant=stripLang(page).startsWith('plant-');
     edit({page,id:crypto.randomUUID(),name:isPlant?title:'',label:title||picked.title,action:picked.prompt,days:picked.days,prompt:picked.prompt,log:[]},true);
   },'rx-primary'));
   inlineHost.after(box);
 }

 render();
 window.addEventListener('storage',e=>{if(!e.key||e.key===key)render();});
 window.addEventListener('pageshow',()=>render());
})();
