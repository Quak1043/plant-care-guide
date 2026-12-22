(()=>{
 const normalize=s=>s.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[’‘]/g,"'");
 const query=document.querySelector('#plant-query,#filter');
 const zh=query.id==='plant-query',it=document.documentElement.lang==='it';
 const reset=document.createElement('button');
 reset.type='button';
 reset.className='clear-query';
 reset.textContent=zh?'清除搜索和筛选':it?'Cancella ricerca':'Clear search';
 const info=zh?document.querySelector('.results-info'):document.querySelector('#count');
 const hint=document.createElement('span');
 info.append(hint);
 info.after(reset);
 function matcher(cards){
   const index=new Map(cards.map(card=>[card,normalize(card.textContent)]));
   return ()=>{
     const words=normalize(query.value).trim().split(/\s+/);
     return card=>words.every(word=>index.get(card).includes(word));
   };
 }
 function update(n,filtered){
   reset.hidden=!filtered;
   hint.textContent=n?'':zh?' · 没有匹配项，请减少关键词或清除筛选。':it?' · Nessun risultato. Prova con meno parole.':' · No matches. Try fewer words.';
 }
 function bind(clear){
   reset.onclick=()=>{
     query.value='';
     clear();
     query.focus();
     const url=new URL(location.href);
     if(url.searchParams.has('q')){
       url.searchParams.delete('q');
       history.replaceState(history.state,'',url);
     }
   };
 }
 if(zh){
   window.plantFilter={matcher,update,bind};
   return;
 }
 const cards=Array.from(document.querySelectorAll('.tile,main>ul>li'));
 const pills=Array.from(document.querySelectorAll('.facet-pill'));
 const keys=['light','pet','care','size'];
 const valid=Object.fromEntries(keys.map(k=>[k,new Set(['all'])]));
 for(const p of pills)if(valid[p.dataset.facet])valid[p.dataset.facet].add(p.dataset.value);
 const active=Object.fromEntries(keys.map(k=>[k,'all']));
 const initParams=new URLSearchParams(location.search);
 for(const k of keys){
   const v=initParams.get(k);
   if(v&&valid[k].has(v))active[k]=v;
 }
 if(pills.length)reset.textContent=it?'Cancella ricerca e filtri':'Clear search and filters';
 function syncPills(){
   for(const p of pills)p.setAttribute('aria-pressed',String(active[p.dataset.facet]===p.dataset.value));
 }
 function syncUrl(){
   const url=new URL(location.href);
   const q=query.value.trim();
   if(q)url.searchParams.set('q',q);else url.searchParams.delete('q');
   for(const k of keys){
     if(active[k]!=='all')url.searchParams.set(k,active[k]);else url.searchParams.delete(k);
   }
   if(url.href!==location.href)history.replaceState(history.state,'',url);
 }
 function matchFacet(card){
   if(active.light!=='all'&&card.dataset.light!==active.light)return false;
   if(active.pet!=='all'&&card.dataset.pet!==active.pet)return false;
   if(active.size!=='all'&&card.dataset.size!==active.size)return false;
   if(active.care==='easy'&&card.dataset.diff!=='easy')return false;
   if(active.care==='drought'&&card.dataset.drought!=='high')return false;
   return true;
 }
 const search=matcher(cards);
 function apply(writeUrl=true){
   const matches=search();
   let n=0;
   for(const card of cards){
     card.hidden=!(matches(card)&&matchFacet(card));
     if(!card.hidden)n++;
   }
   const filtered=Boolean(query.value)||keys.some(k=>active[k]!=='all');
   info.replaceChildren(n+' / '+cards.length,hint);
   update(n,filtered);
   if(writeUrl)syncUrl();
 }
 for(const p of pills){
   p.onclick=()=>{
     active[p.dataset.facet]=p.dataset.value;
     syncPills();
     apply(true);
   };
 }
 bind(()=>{
   for(const k of keys)active[k]='all';
   syncPills();
   apply(true);
 });
 query.value=initParams.get('q')||'';
 query.oninput=()=>apply(true);
 syncPills();
 apply(false);
})();
