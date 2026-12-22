(()=>{
 const key='garden:v1';
 function read(){
   const raw=localStorage.getItem(key);
   const data=raw===null?{}:JSON.parse(raw);
   if(!data||typeof data!=='object'||Array.isArray(data))throw Error('Invalid garden data');
   return data;
 }
 function isDate(value){
   if(value==='')return true;
   if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value))return false;
   const time=Date.parse(value);
   return Number.isFinite(time)&&new Date(time).toISOString().slice(0,10)===value;
 }
 window.gardenStore={
   load(known){
     return Object.fromEntries(Object.entries(read()).filter(([id,date])=>known(id)&&isDate(date)));
   },
   set(id,date){
     const latest=read();
     if(date===undefined)delete latest[id];
     else if(isDate(date))latest[id]=date;
     else throw Error('Invalid date');
     localStorage.setItem(key,JSON.stringify(latest));
   },
   exportText(known){
     return JSON.stringify(this.load(known),null,2);
   },
   merge(raw,known){
     const parsed=typeof raw==='string'?JSON.parse(raw):raw;
     if(!parsed||typeof parsed!=='object'||Array.isArray(parsed))throw Error('Invalid backup');
     let latest={};
     try{latest=read();}catch{}
     let imported=0,skipped=0;
     for(const [id,date] of Object.entries(parsed)){
       if(known(id)&&isDate(date)){latest[id]=date;imported++;}
       else skipped++;
     }
     if(!imported&&skipped)throw Error('No valid entries');
     localStorage.setItem(key,JSON.stringify(latest));
     return {imported,skipped};
   },
   rememberFocus(list,fallback){
     const active=document.activeElement;
     if(!list.contains(active))return ()=>{};
     const item=active.closest('li');
     const index=Array.from(list.children).indexOf(item);
     const url=item.querySelector('a').href;
     return ()=>{
       const same=Array.from(list.children).find(li=>li.querySelector('a').href===url);
       const next=same||list.children[index]||list.lastElementChild;
       const match=same&&Array.from(same.querySelectorAll('button,a')).find(n=>n.textContent===active.textContent);
       (match||next?.querySelector('button')||fallback).focus({preventScroll:true});
     };
   },
   watch(refresh){
     window.addEventListener('storage',e=>{if(e.key===key||e.key===null)refresh()});
     window.addEventListener('pageshow',e=>{if(e.persisted)refresh()});
   }
 };
})();
