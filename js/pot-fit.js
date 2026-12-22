const fit=document.getElementById('pot-fit');
if(fit){
 fit.addEventListener('submit',event=>{
  event.preventDefault();
  const out=fit.querySelector('output');
  out.value='';
  const pot=fit.elements.pot.valueAsNumber,ball=fit.elements.ball.valueAsNumber;
  if(!fit.checkValidity()||!Number.isFinite(pot)||!Number.isFinite(ball)||pot<=0||ball<=0)return;
  const gap=(Math.round(pot*10)-Math.round(ball*10))/20;
  const lang=document.documentElement.lang;
  const n=new Intl.NumberFormat(lang,{maximumFractionDigits:2}).format(Math.abs(gap));
  const messages=gap>0?['每侧约留 '+n+' 厘米。','About '+n+' cm on each side.','Circa '+n+' cm per lato.']:
  gap===0?['两侧没有填土空间。','No space for mix at the sides.','Non resta spazio laterale per il terriccio.']:
  ['盆口偏小，直径还差 '+new Intl.NumberFormat(lang).format(-2*gap)+' 厘米。','The pot is too narrow for the root ball.','Il vaso è troppo stretto per la zolla.'];
  out.value=messages[lang==='it'?2:lang==='en'?1:0];
 });
 fit.addEventListener('input',()=>fit.querySelector('output').value='');
}

const soil=document.getElementById('soil-volume');
if(soil){
 const dims=Array.from(soil.querySelectorAll('input[type=number]'));
 const out=soil.querySelector('output');
 const share=soil.querySelector('input[readonly]');
 const panel=soil.querySelector('div');
 const locale=document.documentElement.lang;
 const pick=(zh,en,it)=>locale.startsWith('it')?it:locale.startsWith('en')?en:zh;
 const clear=()=>{out.value='';panel.hidden=true;share.value=''};
 function estimate(){
  clear();
  if(!soil.checkValidity())return;
  const values=dims.map(input=>input.valueAsNumber);
  const [top,base,h,d,depth]=values;
  // The root ball starts at the soil line. Check both ends of its cylinder.
  const lower=top+(base-top)*depth/h;
  if((d===0)!==(depth===0)||depth>h||d>Math.min(top,lower)+1e-9){
   out.value=pick('请检查根团能否放到所需深度。空盆时根团两项均填 0。','Check the root ball fits at its full depth. For an empty pot use two zeros.','Verifica che la zolla entri fino in fondo. Per un vaso vuoto inserisci due zeri.');
   return;
  }
  const litres=Math.max(0,Math.PI*(h*(top*top+top*base+base*base)-3*d*d*depth)/12000);
  const fmt=new Intl.NumberFormat(locale,{maximumFractionDigits:2,minimumFractionDigits:2});
  out.value=pick('预计需新土约 ','Estimated new mix: ','Terriccio nuovo stimato: ')+(litres>0&&litres<0.01?'< '+fmt.format(0.01):fmt.format(litres))+' L';
  const url=new URL(location.href);
  url.search='';
  url.hash='soil-volume?cm='+values.join(',');
  share.value=url.href;
  panel.hidden=false;
 }
 function restore(){
  if(!location.hash.startsWith('#soil-volume?'))return;
  clear();
  const match=location.hash.match(/^#soil-volume\?cm=(\d{1,3}(?:\.\d)?(?:,\d{1,3}(?:\.\d)?){4})$/);
  const values=match?.[1].split(',').map(Number);
  if(!values||values.some((n,j)=>n>500||(j<3&&n===0))){
   dims.forEach(input=>input.value='');
   out.value=pick('分享链接中的尺寸无效，请重新输入。','Invalid measurements in this link. Enter your measurements again.','Le misure nel link non sono valide. Inseriscile di nuovo.');
   soil.scrollIntoView();
   return;
  }
  dims.forEach((input,j)=>input.value=values[j]);
  estimate();
  soil.scrollIntoView();
 }
 soil.addEventListener('submit',event=>{event.preventDefault();estimate()});
 soil.addEventListener('input',clear);
 share.addEventListener('click',()=>share.select());
 window.addEventListener('hashchange',restore);
 restore();
}
