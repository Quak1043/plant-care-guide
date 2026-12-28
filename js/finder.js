(()=>{
 const root=document.querySelector('.dx');
 if(!root)return;
 const get=s=>root.querySelector(s), field=get('input'), clear=get('.dx-field button'), results=get('.dx-links');
 const buttons=[...root.querySelectorAll('.dx-types button')], initial=[...results.children];
 const clean=s=>s.toLowerCase().replace(/[-.,?]/g,' ').replace(/\b(leaves|leaf|turning|plants?)\b/g,' ').replace(/yellowing|chlorosis/g,'yellow').replace(/wilting|limp|drooping|sagging/g,'droop').replace(/crispy|crisp|crunchy/g,'brown').replace(/mushy|soggy|rotting/g,'rot').replace(/falling|dropping|shedding/g,'drop').replace(/\b(tip|spot|root|pest|edge|bud|mite)s\b/g,'$1').trim();
 const rows=JSON.parse(get('script').textContent).map(([key,title,labels,tags])=>({
   key,title,labels,plant:key.startsWith('plant-'),texts:labels.split(' · ').map(label=>clean([['plant-sundew','plant-evergreen','plant-turtle-back','plant-dragon-bone'].includes(key)?'':key,title,label,tags].join(' ')))
 }));
 let type=0, browse=false;
 function render(){
   const q=field.value.trim(), words=clean(q).split(/\s+/);
   clear.hidden=!q&&!type&&!browse;
   buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===type)));
   if(!q&&!type&&!browse){results.replaceChildren(...initial);get('.dx-status').textContent='';return}
   const matches=rows.filter(r=>(!type||r.plant===(type===1))&&r.texts.some(text=>words.every(w=>text.includes(w))));
   // An exact species lookup should lead to its profile, ahead of related guides.
   if(clean(q)){
     const exact=r=>r.plant && (clean(r.title)===clean(q)||clean(r.key)===clean(q));
     matches.sort((a,b)=>Number(exact(b))-Number(exact(a)));
   }
   get('.dx-status').textContent=matches.length?matches.length+' checks found':'No matches. Try a shorter name or clear the filters.';
   results.replaceChildren(...matches.map(r=>{
     const a=initial[0].cloneNode(true),img=a.querySelector('img');
     a.href='en-'+r.key+'.html#'+(r.key==='leaf-specks'?'yellow-spots':'visual-check');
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
