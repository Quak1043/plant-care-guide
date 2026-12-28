(()=>{
 const key='garden:v1';
 const metaKey='garden:meta:v1';
 const rooms=new Set(['','living','bedroom','balcony','office','bathroom']);
 const healths=new Set(['','thriving','watch','recover']);
 const emit=name=>{try{if(typeof CustomEvent==='function')window.dispatchEvent(new CustomEvent(name));}catch{}};
 function read(){
   const raw=localStorage.getItem(key);
   const data=raw===null?{}:JSON.parse(raw);
   if(!data||typeof data!=='object'||Array.isArray(data))throw Error('Invalid garden data');
   return data;
 }
 function readMeta(){
   try{
     const raw=localStorage.getItem(metaKey);
     const data=raw===null?{}:JSON.parse(raw);
     return data&&typeof data==='object'&&!Array.isArray(data)?data:{};
   }catch{return {};}
 }
 function cleanMeta(entry){
   if(!entry||typeof entry!=='object')return {room:'',note:'',health:''};
   const room=typeof entry.room==='string'&&rooms.has(entry.room)?entry.room:'';
   const note=typeof entry.note==='string'?entry.note.trim().slice(0,80):'';
   const health=typeof entry.health==='string'&&healths.has(entry.health)?entry.health:'';
   return {room,note,health};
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
     if(date===undefined){
       delete latest[id];
       try{const m=readMeta();if(id in m){delete m[id];localStorage.setItem(metaKey,JSON.stringify(m));}}catch{}
     }
     else if(isDate(date))latest[id]=date;
     else throw Error('Invalid date');
     localStorage.setItem(key,JSON.stringify(latest));
     emit('garden:changed');
   },
   loadMeta(known){
     return Object.fromEntries(Object.entries(readMeta()).filter(([id])=>known(id)).map(([id,v])=>[id,cleanMeta(v)]));
   },
   setMeta(id,info){
     const m=readMeta();
     const clean=cleanMeta(info);
     if(!clean.room&&!clean.note&&!clean.health)delete m[id];
     else m[id]=clean;
     localStorage.setItem(metaKey,JSON.stringify(m));
     emit('garden:changed');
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
     emit('garden:changed');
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
     window.addEventListener('storage',e=>{if(e.key===key||e.key===metaKey||e.key===null)refresh()});
     window.addEventListener('garden:external',()=>refresh());
     window.addEventListener('pageshow',e=>{if(e.persisted)refresh()});
   },
   notifyExternal(){
     emit('garden:external');
   }
 };
})();
