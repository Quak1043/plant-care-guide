(()=>{
  const button=document.querySelector('.read-options button');
  if(!button)return;
  const key='guide-large-text';
  function apply(on){
    document.body.classList.toggle('large-text',on);
    button.setAttribute('aria-pressed',String(on));
  }
  let saved=false;
  try{saved=localStorage.getItem(key)==='1'}catch{}
  apply(saved);
  button.hidden=false;
  button.addEventListener('click',()=>{
    const on=button.getAttribute('aria-pressed')!=='true';
    apply(on);
    try{localStorage.setItem(key,on?'1':'0')}catch{}
  });
})();
