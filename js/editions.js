const get=id=>document.getElementById(id);
const it=document.documentElement.lang==='it';
const filter=get('filter');
if(filter){
  const cards=[...document.querySelectorAll('.tile,main>ul>li')];
  filter.oninput=()=>{
    let n=0;
    for(const card of cards){
      card.hidden=!card.textContent.toLowerCase().includes(filter.value.trim().toLowerCase());
      if(!card.hidden)n++;
    }
    get('count').textContent=n+' / '+cards.length;
  };
  filter.value=new URLSearchParams(location.search).get('q')||'';
  filter.oninput();
}
if(get('plan')){
  const data=JSON.parse(get('data').textContent);
  const first=get('first'),second=get('second'),day=get('day');
  const key='garden:v1';
  const params=new URLSearchParams(location.search);
  first.value=Object.hasOwn(data,params.get('plant'))?params.get('plant'):first.value;
  second.selectedIndex=first.selectedIndex===0?1:0;
  let saved={},writable=true;
  const fail=()=>get('status').textContent=it?'Salvataggio non disponibile':'Storage unavailable';
  try{
    saved=JSON.parse(localStorage.getItem(key)||'{}');
    if(!saved||typeof saved!=='object'||Array.isArray(saved))throw Error();
  }catch{saved={};writable=false;fail();}
  function render(){
    get('saved').replaceChildren();
    for(const [id,date] of Object.entries(saved)){
      if(!Object.hasOwn(data,id))continue;
      const item=document.createElement('li'),link=document.createElement('a'),remove=document.createElement('button');
      link.href=data[id].url;
      link.textContent=data[id].name;
      remove.textContent=it?'Rimuovi':'Remove';
      remove.onclick=()=>{delete saved[id];save();if(first.value===id)day.value='';};
      item.append(link,' '+date,remove);
      get('saved').append(item);
    }
  }
  function save(){
    if(!writable)return fail();
    try{localStorage.setItem(key,JSON.stringify(saved));render();}
    catch{fail();}
  }
  first.onchange=()=>{
    get('firstInfo').innerHTML=data[first.value].html;
    day.value=saved[first.value]||'';
    for(const link of document.querySelectorAll('.editions a')){
      const url=new URL(link.href);
      url.searchParams.set('plant',first.value);
      link.href=url.href;
    }
  };
  second.onchange=()=>get('secondInfo').innerHTML=data[second.value].html;
  first.onchange();second.onchange();render();
  get('plan').onsubmit=e=>{e.preventDefault();saved[first.value]=day.value;save();};
  get('calendar').onclick=()=>{
    if(!day.value){day.required=true;day.reportValidity();day.required=false;return;}
    const stamp=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';
    const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Plant Care Guide//Garden//EN','BEGIN:VEVENT',
      'UID:'+first.value+'-'+day.value+'@plant-care-guide.xyz','DTSTAMP:'+stamp,
      'DTSTART:'+day.value.replaceAll('-','')+'T090000','DURATION:PT15M',
      'SUMMARY:'+(it?'Controlla ':'Check ')+data[first.value].name,'END:VEVENT','END:VCALENDAR',''];
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([lines.join('\r\n')],{type:'text/calendar'}));
    a.download=first.value+'.ics';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  };
  get('mix').oninput=()=>get('mix').querySelector('output').value='';
  get('mix').onsubmit=e=>{
    e.preventDefault();
    const [litres,...parts]=Array.from(e.target.querySelectorAll('input'),x=>x.valueAsNumber);
    const total=parts.reduce((a,b)=>a+b,0);
    e.target.querySelector('output').value=total?parts.map((n,i)=>'ABC'[i]+' '+(litres*n/total).toLocaleString(it?'it':'en')+' L').join(' · '):(it?'Inserisci almeno una parte':'Enter at least one part');
  };
}
if(get('dose')){
  const form=get('dose');
  form.oninput=()=>form.querySelector('output').value='';
  form.onsubmit=e=>{
    e.preventDefault();
    form.querySelector('output').value=(form.elements[0].valueAsNumber*form.elements[1].valueAsNumber).toLocaleString(it?'it':'en',{maximumFractionDigits:6})+' ml';
  };
}
if(get('exposure')){
  const choices=Object.values(JSON.parse(get('data').textContent));
  get('simple').onchange=get('exposure').onchange=()=>{
    get('matches').replaceChildren();
    for(const p of choices.filter(p=>p.light===get('exposure').value&&(!get('simple').checked||p.easy))){
      const li=document.createElement('li'),a=document.createElement('a');
      a.href=p.url;a.textContent=p.name;li.append(a);get('matches').append(li);
    }
    if(!get('matches').childElementCount)get('matches').textContent=it?'Nessun risultato':'No matches';
  };
  get('exposure').onchange();
}
