(()=>{
 const key='plant-care.recovery.v1', page=location.pathname.split('/').pop();
 const host=document.querySelector('#yellow-spots.leaf-key,#visual-check:has(.vc-case)');
 const garden=page==='en-garden.html';
 if(!garden&&!host)return;
 const el=(tag,text,cls)=>{
   const node=document.createElement(tag);
   if(text)node.textContent=text;
   if(cls)node.className=cls;
   return node;
 };
 const button=(label,fn,cls)=>{
   const b=el('button',label,cls);b.type='button';b.onclick=fn;return b;
 };
 function date(days=0){
   const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+days);
   return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
 }
 function pretty(day){return new Date(day+'T12:00:00').toLocaleDateString('en',{month:'short',day:'numeric',year:'numeric'})}
 const topics=[
  [/mites?|webbing|insect|aphid|mealy|scale\b|pest|speck|cotton|sticky|thrips/,2,'Inspect the same leaf underside and nearby plants. Note any moving dots, fresh webbing or sticky patches.'],
  [/rot\b|mushy|soft stem|slips off|collapse|sour|slim/,1,'Check the stem base without unpotting again. If softness spreads or a foul smell develops, reassess roots promptly.'],
  [/spot|patch|scorch|crispy|brown|burn/,2,'Photograph the same leaf in daylight. Compare the damaged edge with today’s photo and count new marks.'],
  [/yellow|pale/,3,'Count newly yellow leaves. Note whether they are older or new and how damp the mix feels.'],
  [/droop|wilt|water|dry|moist|soggy|limp/,1,'Compare leaf posture and moisture with today. Check before watering again, even if the surface looks dry.'],
  [/repot|pot size|bound|roots/,5,'Check whether the pot drains freely and whether leaves hold their shape. Avoid disturbing roots just to inspect them.'],
  [/light|lean|leggy|stretch|gap|bare/,7,'Compare the newest growth and its direction toward the window. Keep a photo from the same angle.'],
  [/bud|bloom|flower/,5,'Count unopened buds and note any fresh drops. Record changes in temperature or position.'],
  [/cutting|propagat|pup|division/,7,'Look for firm tissue and new growth. Avoid pulling on the base to test for roots.']
 ];
 function read(){
   const data=JSON.parse(localStorage.getItem(key)??'[]');
   if(!Array.isArray(data)||!data.every(r=>r&&/^en-[a-z0-9-]+\.html$/.test(r.page)&&Array.isArray(r.log)&&typeof r.due==='string'&&typeof r.id==='string'&&r.log.every(l=>l&&typeof l.day==='string')))throw Error();
   return data;
 }
 const journal=el('section','','rx rx-book');journal.id='recovery';journal.tabIndex=-1;
 (host||document.querySelector('main h1')).after(journal);
 const modal=el('dialog','','rx rx-modal');
 modal.setAttribute('aria-labelledby','rx-heading');document.body.append(modal);
 const warning='Storage unavailable. Check browser permissions or free space. Existing records were not overwritten.';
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
   const escape=s=>s.replace(/\\/g,'\\\\').replace(/[;,]/g,'\\$&').replace(/\r?\n/g,'\\n');
   const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Plant Care Guide//Review//EN','BEGIN:VEVENT',
    'UID:'+r.id+'@plant-care-guide.xyz','DTSTAMP:'+stamp,'SEQUENCE:'+r.log.length,
    'DTSTART;VALUE=DATE:'+r.due.replaceAll('-',''),'SUMMARY:Plant review - '+escape(r.name),
    'DESCRIPTION:'+escape(r.label+' — '+r.prompt),'URL:https://plant-care-guide.xyz/en-garden.html#recovery',
    'BEGIN:VALARM','TRIGGER:PT9H','ACTION:DISPLAY','DESCRIPTION:Check your plant','END:VALARM','END:VEVENT','END:VCALENDAR',''];
   const data=lines.map(foldIcs).join('\r\n');
   const a=el('a');a.href=URL.createObjectURL(new Blob([data],{type:'text/calendar;charset=utf-8'}));
   a.download='plant-review-'+r.due+'.ics';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
 }
 function edit(r,fresh=false){
   modal.innerHTML=`<form><header><h2 id="rx-heading"></h2><button type="button" aria-label="Close">×</button></header>
   <strong></strong><p></p><label>Plant or nickname<input name="plant" required maxlength="76"></label>
   <label>Progress<select name="state"><option>Watching</option><option>Improving</option><option>Unchanged</option><option>Worse</option><option>Recovered</option></select></label>
   <label>Care note<textarea name="note" rows="2" maxlength="400" placeholder="What changed? What did you do?"></textarea></label>
   <label>Review date<input name="due" type="date" required></label>
   <small>Saved in this browser only. Import the calendar file after saving for a reminder outside the site.</small>
   <div role="alert"></div><button class="rx-primary">Save check-in</button></form>`;
   const form=modal.querySelector('form'),{plant,state,note,due}=form.elements;
   form.querySelector('h2').textContent=fresh?'Start a recovery log':'Add a check-in';
   form.querySelector('strong').textContent=r.label;
   form.querySelector('p').textContent=r.prompt;
   form.querySelector('button').onclick=()=>modal.close();
   plant.value=r.name;due.min=date();due.value=date(Number(r.days)||5);
   state.onchange=()=>{due.disabled=due.parentElement.hidden=state.value==='Recovered'};
   form.onsubmit=e=>{
     e.preventDefault();
     const alert=form.querySelector('[role=alert]');
     if(!plant.value.trim()){alert.textContent='Enter a plant name.';return}
     try{
       const all=read(),current=fresh?r:all.find(x=>x.id===r.id);
       if(!current){alert.textContent='Record no longer available. Reload the page.';return}
       const next={...current,name:plant.value.trim(),due:due.disabled?'':due.value,
         log:[...current.log,{day:date(),note:note.value.trim(),state:state.value}]};
       localStorage.setItem(key,JSON.stringify([next,...all.filter(x=>x.id!==r.id)]));
     }catch{alert.textContent=warning;return}
     modal.close();render(r.id);
   };
   modal.showModal();
 }
 function render(selected){
   journal.replaceChildren(el('h2','Recovery log'));
   let rows;
   try{rows=read().filter(r=>garden||r.page===page)}catch{journal.hidden=false;journal.append(el('p',warning));return}
   journal.hidden=!garden&&!rows.length;
   if(!rows.length){journal.append(el('p','Choose “Track recovery” on a plant check to save your first note here.'));return}
   rows.sort((a,b)=>(a.due||'z').localeCompare(b.due||'z'));
   journal.append(el('small','This browser only · Separate from watering dates and garden backups.'));
   let focus;
   for(const r of rows){
     const card=el('article'),last=r.log.at(-1);
     card.tabIndex=-1;
     const due=r.due&&r.due<=date();
     card.append(el('span',!r.due?'Recovered':(due?'Review due · ':'Review · ')+pretty(r.due),due?'rx-due':'rx-date'),el('h3',r.name),el('b',r.label),el('p',r.prompt));
     const history=el('details');history.append(el('summary',r.log.length+' entries · '+last.state),el('p',r.action));
     for(const item of [...r.log].reverse())history.append(el('p',pretty(item.day)+' · '+item.state+(item.note?' — '+item.note:'')));
     card.append(history);
     const controls=el('div','','rx-actions');
     controls.append(button('Add check-in',()=>edit(r),'rx-primary'));
     if(r.due)controls.append(button('Calendar (.ics)',()=>calendar(r)));
     controls.append(button('Delete',()=>{
       if(!confirm('Delete this recovery log and all its notes?'))return;
       try{localStorage.setItem(key,JSON.stringify(read().filter(x=>x.id!==r.id)));render()}catch{journal.append(el('p',warning))}
     }));
     card.append(controls);
     if(garden){const srcLink=el('a','Open original check →');srcLink.href=r.page+(r.page==='en-leaf-specks.html'?'#yellow-spots':'#visual-check');card.append(srcLink);}
     if(r.due)card.append(el('small','Import the file in your calendar. Changes here won’t update imported events.'));
     if(r.id===selected){card.prepend(el('strong','✓ Check-in saved','rx-saved'));focus=card}
     journal.append(card);
   }
   if(!garden){const a=el('a','All recovery logs in My garden →');a.href='en-garden.html#recovery';journal.append(a)}
   if(focus){focus.focus();focus.scrollIntoView({block:'nearest'})}
 }
 for(const answer of host?.querySelectorAll('.vc-case details, .leaf-key > details')||[]){
   const parent=answer.closest('.vc-case'),label=(parent||answer).querySelector('summary span').textContent.trim();
   const action=answer.querySelector('p').textContent.trim();
   const choice=parent?answer.querySelector('summary').textContent.trim():'';
   const [,days,prompt]=topics.find(([test])=>test.test((label+' '+choice).toLowerCase()))||
      topics.find(([test])=>test.test(action.toLowerCase()))||[null,5,'Compare the same part with a photo from today. Record new growth or spreading damage before changing care again.'];
   const box=el('div','','rx rx-plan');
   box.append(el('strong','Recheck in '+days+(days===1?' day':' days')),el('div',prompt),button('Track recovery',()=>{
     const title=document.querySelector('main h1').textContent.trim();
     edit({page,id:crypto.randomUUID(),name:page.startsWith('en-plant-')?title:'',label:label+(choice?' · '+choice:''),action,days,prompt,log:[]},true);
   },'rx-primary'));
   answer.querySelector('p').after(box);
 }
 render();
 window.addEventListener('storage',e=>{if(!e.key||e.key===key)render()});
 window.addEventListener('pageshow',()=>render());
})();
