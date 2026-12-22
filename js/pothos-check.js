{
 const box=document.getElementById('pothos-check');
 const form=box.querySelector('form');
 const tips=box.querySelectorAll('[aria-live] p');
 const reset=()=>tips.forEach(p=>p.hidden=true);
 reset();
 form.hidden=false;
 form.addEventListener('change',reset);
 form.addEventListener('submit',event=>{
  event.preventDefault();
  const [soil,light,roots]=Array.from(form.querySelectorAll('select'),s=>Number(s.value));
  reset();
  tips[roots===2?3:soil].hidden=false;
  if(light)tips[3+light].hidden=false;
 });
}
