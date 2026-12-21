const fit=document.getElementById('pot-fit');
fit.addEventListener('submit',event=>{
 event.preventDefault();
 const gap=(Math.round(fit.elements.pot.valueAsNumber*10)-Math.round(fit.elements.ball.valueAsNumber*10))/20;
 const lang=document.documentElement.lang;
 const n=new Intl.NumberFormat(lang,{maximumFractionDigits:2}).format(Math.abs(gap));
 const messages=gap>0?['每侧约留 '+n+' 厘米。','About '+n+' cm on each side.','Circa '+n+' cm per lato.']:
 gap===0?['两侧没有填土空间。','No space for mix at the sides.','Non resta spazio laterale per il terriccio.']:
 ['盆口偏小，直径还差 '+new Intl.NumberFormat(lang).format(-2*gap)+' 厘米。','The pot is too narrow for the root ball.','Il vaso è troppo stretto per la zolla.'];
 fit.querySelector('output').value=messages[lang==='it'?2:lang==='en'?1:0];
});
fit.addEventListener('input',()=>fit.querySelector('output').value='');
