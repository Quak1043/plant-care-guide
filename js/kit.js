(()=>{
 const el=id=>document.getElementById(id);
 const data=JSON.parse(el('kit-data').textContent);
 const lang=document.documentElement.lang;
 const zh=lang.startsWith('zh'), it=lang==='it';
 const sign=el('sign-choice'),detail=el('detail-choice');
 function recommend(){
  const item=data.cases[detail.value];
  el('clue').textContent=item[2];
  el('advice').textContent=item[3];
  el('follow').href=item[1];
 }
 function reset(){
  detail.replaceChildren();
  data.cases.forEach((item,index)=>{
   if(item[0]===sign.selectedIndex)detail.add(new Option(item[2],index));
  });
  el('detail-choice-label').hidden=false;
  detail.hidden=false;
  recommend();
 }
 sign.onchange=reset;
 detail.onchange=recommend;
 reset();
 const exposure=el(zh?'light':'exposure');
 if(!zh)exposure.add(new Option(it?'Senza luce':'No light','none'));
 el('shadow').selectedIndex=zh?[1,0,2,3][exposure.selectedIndex]:exposure.selectedIndex;
 el('apply-light').onclick=()=>{
  const idx=el('shadow').selectedIndex;
  exposure.selectedIndex=zh?[1,0,2,3][idx]:idx;
  if(!zh)el('choose').open=true;
  exposure.dispatchEvent(new Event('change'));
  exposure.focus();
  el('choose').scrollIntoView();
 };
 const month=el('care-month'),hemisphere=el('hemisphere'),plant=el('care-plant');
 const target=el(zh?'target':'first'),day=el(zh?'when':'day');
 let now,midnightTimer,manualMonth=false;
 for(let n=0;n<12;n++)month.add(new Option(new Intl.DateTimeFormat(lang,{month:'long'}).format(new Date(2024,n,1)),n));
 el('care-month-label').hidden=false;
 month.hidden=false;
 const localDate=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
 function syncToday(){
  now=new Date();
  const tomorrow=new Date(now);
  tomorrow.setHours(24,0,0,0);
  clearTimeout(midnightTimer);
  midnightTimer=setTimeout(refresh,tomorrow-now);
  day.min=localDate(now);
  if(!manualMonth)month.selectedIndex=now.getMonth();
 }
 function nextDate(){
  const m=month.selectedIndex;
  return m===now.getMonth()?now:new Date(now.getFullYear()+(m<now.getMonth()?1:0),m,1);
 }
 function refresh(){
  syncToday();
  el('date-preview').textContent=(zh?'建议复查日期（可修改）':it?'Data modificabile · ':'Suggested check · ')+nextDate().toLocaleDateString(lang);
  el('month-note').textContent=data.months[(month.selectedIndex+6*hemisphere.selectedIndex)%12];
  el('plant-note').textContent=data.tips[plant.value]||'';
 }
 function init(){
  plant.replaceChildren(...Array.from(target.options,o=>new Option(o.text,o.value)));
  if(target.options.length){
   el('care-plant-label').hidden=false;
   plant.hidden=false;
  }
  plant.value=target.value;
  el('apply-date').disabled=!plant.value;
  refresh();
 }
 if(!target.options.length)new MutationObserver((_,observer)=>{if(target.options.length){observer.disconnect();init()}}).observe(target,{childList:true});
 init();
 target.addEventListener('change',()=>{plant.value=target.value;refresh()});
 month.onchange=()=>{manualMonth=month.selectedIndex!==new Date().getMonth();refresh()};
 hemisphere.onchange=plant.onchange=refresh;
 window.addEventListener('focus',refresh);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});
 el('apply-date').onclick=()=>{
  target.value=plant.value;
  target.dispatchEvent(new Event('change'));
  day.value=localDate(nextDate());
  day.focus();
  el('plan').scrollIntoView();
 };
})();
