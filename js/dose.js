(()=>{
 const form=document.getElementById('dose');
 const output=form.querySelector('output');
 const locale=document.documentElement.lang.toLowerCase().split('-')[0]||'zh';
 const t=(zh,en,it)=>locale==='it'?it:locale==='en'?en:zh;
 const format=new Intl.NumberFormat(locale,{maximumSignificantDigits:6});
 const {concentrate,baseWater,water,unit}=form.elements;
 const reset=()=>{output.value=''};
 form.addEventListener('input',reset);
 unit.addEventListener('change',()=>{
   // A previous value in litres must never be treated as millilitres.
   water.value='';
   water.placeholder=unit.value==='L'?format.format(1.5):'750';
   reset();
 });
 form.addEventListener('submit',event=>{
   event.preventDefault();
   const values=[concentrate,baseWater,water].map(field=>field.valueAsNumber);
   const [ml,litres,volume]=values;
   const amount=(ml/litres)*volume/(unit.value==='ml'?1000:1);
   if(!['ml','L'].includes(unit.value)||!values.every(n=>Number.isFinite(n)&&n>0)||!Number.isFinite(amount)){
     output.value=t('请检查三个正数和单位。','Check all three positive values and units.','Controlla i tre valori positivi e le unità.');
   }else if(amount<0.01){
     output.value=t('原液不足 0.01 毫升，请核对单位，避免估量。','Less than 0.01 ml. Check the units and do not estimate by eye.','Meno di 0,01 ml. Verifica le unità e non dosare a occhio.');
   }else{
     output.value=t('原液理论用量约 ','Calculated concentrate ≈ ','Dose teorica di concentrato ≈ ')+format.format(amount)+t(' 毫升。显示位数不代表量具精度。',' ml. Use only a measure that can read this amount.',' ml. Usa un misurino adatto a questa quantità.');
   }
 });
 form.hidden=false;
})();
