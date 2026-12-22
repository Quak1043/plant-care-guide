const fs=require('fs'),{chromium}=require('playwright-core');
(async()=>{let b=await chromium.launch({channel:'chrome',headless:true});try{
await Promise.all(['','en-','it-'].map(async l=>{
const p=await b.newPage({viewport:{width:320,height:844},javaScriptEnabled:true,deviceScaleFactor:2,isMobile:true});
p.on('pageerror',e=>console.log(l,e.message));await p.route('**/*',r=>{let u=new URL(r.request().url()),path=u.pathname.slice(1);if(u.hostname!=='localhost'||!fs.existsSync(path))return r.abort();return r.fulfill({path})})
const assert=require('node:assert/strict')
for(const slug of ['pothos-yellow','pothos-rescue']){
 await p.goto('http://localhost/'+l+slug+'.html#pothos-check')
 const count=await p.evaluate(()=>{
  const box=document.querySelector('#pothos-check')
  if(!box.querySelector('form').offsetWidth||document.documentElement.scrollWidth>320)throw Error('mobile layout')
  const inputs=box.querySelectorAll('select')
  const results=[...box.querySelectorAll('[aria-live] p')]
  let n=0
  for(let i=0;i<27;i++){
   const choices=[i%3,Math.floor(i/3)%3,Math.floor(i/9)]
   inputs.forEach((s,j)=>s.value=choices[j])
   inputs[0].dispatchEvent(new Event('change',{bubbles:true}))
   if(results.some(p=>p.offsetWidth))throw Error('stale output')
   box.querySelector('button').click()
   const visible=results.map((p,j)=>p.offsetWidth?j:-1).filter(j=>j>=0)
   const [soil,light,root]=choices
   if(visible[0]!== (root===2?3:soil)||visible.length!==(light?2:1)||light&&visible[1]!==light+3||document.documentElement.scrollWidth>320)throw Error(choices+' '+visible)
   n++
  }
  return n
 })
 console.log(l+slug,count)
}
}))
}finally{await b.close()}})()
