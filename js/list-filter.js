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
 const search=matcher(cards);
 function apply(){
   const matches=search();
   let n=0;
   for(const card of cards){
     card.hidden=!matches(card);
     if(!card.hidden)n++;
   }
   info.replaceChildren(n+' / '+cards.length,hint);
   update(n,!!query.value);
 }
 bind(apply);
 query.value=new URLSearchParams(location.search).get('q')||'';
 query.oninput=apply;
 apply();
})();
