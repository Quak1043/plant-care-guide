(()=>{
  const button=document.querySelector('.read-options button[aria-pressed]');
  if(button){
    const key='guide-large-text';
    const apply=on=>{
      document.body.classList.toggle('large-text',on);
      button.setAttribute('aria-pressed',String(on));
    };
    let saved=false;
    try{saved=localStorage.getItem(key)==='1'}catch{}
    apply(saved);
    button.hidden=false;
    button.addEventListener('click',()=>{
      const on=button.getAttribute('aria-pressed')!=='true';
      apply(on);
      try{localStorage.setItem(key,on?'1':'0')}catch{}
    });
  }
  const printBtn=document.querySelector('.read-options .print-card');
  if(printBtn){
    printBtn.hidden=false;
    printBtn.addEventListener('click',()=>window.print());
  }
})();
