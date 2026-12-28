(()=>{
 const root=document.querySelector('.dx');
 if(!root)return;
 const get=s=>root.querySelector(s), field=get('input'), clear=get('.dx-field button'), results=get('.dx-links');
 const buttons=[...root.querySelectorAll('.dx-types button')], initial=[...results.children];
 const prefix=root.dataset.prefix??'en-';
 const plantHash=root.dataset.plantHash||'visual-check';
 const guideHash=root.dataset.guideHash||'visual-check';
 const leafHash=root.dataset.leafHash||'yellow-spots';
 const foundFmt=root.dataset.found||'{n} checks found';
 const emptyMsg=root.dataset.empty||'No matches. Try a shorter name or clear the filters.';
 const clean=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
   .replace(/[-.,?？、·，。]/g,' ')
   .replace(/\b(leaves|leaf|turning|plants?|foglie|foglia|piante|pianta)\b/g,' ')
   .replace(/yellowing|chlorosis/g,'yellow')
   .replace(/wilting|limp|drooping|sagging/g,'droop')
   .replace(/crispy|crisp|crunchy/g,'brown')
   .replace(/mushy|soggy|rotting/g,'rot')
   .replace(/falling|dropping|shedding/g,'drop')
   .replace(/\b(tip|spot|root|pest|edge|bud|mite)s\b/g,'$1')
   .replace(/ingiallimento|giall[aeio]/g,'giall')
   .replace(/marciume|marci[aeio]/g,'marci')
   .replace(/secc[ah]e?/g,'secc')
   .replace(/parassit[io]/g,'parassit')
   .replace(/\s+/g,' ').trim();
 const rows=JSON.parse(get('script').textContent).map(([key,title,labels,tags])=>({
   key,title,labels,plant:key.startsWith('plant-'),
   texts:labels.split(' · ').map(label=>clean([['plant-sundew','plant-evergreen','plant-turtle-back','plant-dragon-bone'].includes(key)?'':key,title,label,tags].join(' ')))
 }));
 let type=0, browse=false;
 function render(){
   const q=field.value.trim(), cleaned=clean(q), words=cleaned?cleaned.split(/\s+/):[''];
   clear.hidden=!q&&!type&&!browse;
   buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===type)));
   if(!q&&!type&&!browse){results.replaceChildren(...initial);get('.dx-status').textContent='';return}
   const matches=rows.filter(r=>(!type||r.plant===(type===1))&&r.texts.some(text=>words.every(w=>text.includes(w))));
   if(cleaned){
     const exact=r=>r.plant && (clean(r.title)===cleaned||clean(r.key)===cleaned||r.title.toLowerCase()===q.toLowerCase());
     matches.sort((a,b)=>Number(exact(b))-Number(exact(a)));
   }
   get('.dx-status').textContent=matches.length?foundFmt.replace('{n}',String(matches.length)):emptyMsg;
   results.replaceChildren(...matches.map(r=>{
     const a=initial[0].cloneNode(true),img=a.querySelector('img');
     const hash=r.key==='leaf-specks'?leafHash:r.plant?plantHash:guideHash;
     a.href=prefix+r.key+'.html#'+hash;
     img.alt=r.title;img.loading='lazy';img.src='assets/field/'+r.key+'.webp';
     a.querySelector('b').textContent=r.title;
     a.querySelector('small').textContent=r.labels;
     return a;
   }));
 }
 field.addEventListener('input',render);
 buttons.forEach((b,i)=>b.onclick=()=>{type=i;browse=true;render()});
 clear.onclick=()=>{field.value='';type=0;browse=false;render();field.focus()};
 get('.dx-controls').hidden=false;
 window.addEventListener('pageshow',render);
})();
