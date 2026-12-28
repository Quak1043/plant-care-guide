// Run from the repository root with Node, playwright-core and Chrome.
const fs=require('fs'),{chromium}=require('playwright-core');
(async()=>{let b=await chromium.launch({channel:'chrome',headless:true});try{
await Promise.all([320,390,1280].map(async width=>{
const p=await b.newPage({viewport:{width,height:844},javaScriptEnabled:width!==390,hasTouch:width<500,isMobile:width<500});
p.on('pageerror',e=>console.log(width,e.message));await p.route('**/*',r=>{let u=new URL(r.request().url()),path=u.pathname.slice(1);if(u.hostname!=='localhost'||!fs.existsSync(path))return r.abort();return r.fulfill({path})})
const assert=require('node:assert/strict')
p.setDefaultTimeout(4000)
for(const slug of ['pothos-yellow','pothos-rescue','repotting-guide']){
 await p.goto('http://localhost/en-'+slug+'.html#visual-check')
 const box=p.locator('#visual-check'),cases=box.locator('.vc-case')
 assert.equal(await cases.count(),3)
 if(process.env.VISUAL_PREVIEW && width===320)await box.screenshot({path:'_build/shots/'+slug+'-closed.png'})
 for(const card of await cases.all()){
  const top=card.locator(':scope > summary')
  if(width<500)await top.tap()
  else await top.press('Enter')
  assert.equal(await card.locator('details').count(),2)
  for(const choice of await card.locator('details').all()){
   const control=choice.locator('summary')
   assert((await control.boundingBox()).height>=44)
   await control.press('Space')
   assert.equal(await card.locator('details[open]').count(),1)
   const link=choice.locator('a')
   assert(await link.isVisible())
   const dest=new URL(await link.getAttribute('href'),p.url())
   assert(fs.readFileSync(dest.pathname.slice(1),'utf8').includes('id="'+dest.hash.slice(1)+'"'),dest.href)
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
   if(process.env.VISUAL_PREVIEW && width===320 && slug==='repotting-guide')await box.screenshot({path:'_build/shots/pot-open.png'})
  }
  await top.press('Enter')
 }
 console.log(width,slug,'passed')
}
}))
}finally{await b.close()}})()
