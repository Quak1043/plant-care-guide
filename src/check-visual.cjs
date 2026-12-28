// Run from the repository root with Node, playwright-core and Chrome.
const fs=require('fs'),{chromium}=require('playwright-core');
(async()=>{let b=await chromium.launch({channel:'chrome',headless:true});try{
await Promise.all([320,390,1280].map(async width=>{
const p=await b.newPage({viewport:{width,height:844},javaScriptEnabled:width!==390,hasTouch:width<500,isMobile:width<500});
p.on('pageerror',e=>console.log(width,e.message));await p.route('**/*',r=>{let u=new URL(r.request().url()),path=u.pathname.slice(1);if(u.hostname!=='localhost'||!fs.existsSync(path))return r.abort();return r.fulfill({path})})
const assert=require('node:assert/strict')
p.setDefaultTimeout(4000)
const slugs=Object.keys(JSON.parse(fs.readFileSync('src/data/guide-depth.json','utf8')))
const plants=Object.keys(JSON.parse(fs.readFileSync('src/data/profile-practice.json','utf8')))
for(const slug of [...plants,...slugs]){
 await p.goto('http://localhost/en-'+slug+'.html#visual-check')
 if(slug==='leaf-specks'){
  await p.goto('http://localhost/en-leaf-specks.html#yellow-spots')
  const rows=p.locator('#yellow-spots summary')
  assert.equal(await rows.count(),3)
  for(const row of await rows.all())await row.press('Enter')
  assert.equal(await p.locator('#yellow-spots details[open]').count(),3)
  continue
 }
 const box=p.locator('#visual-check'),cases=box.locator('.vc-case')
 assert.equal(await cases.count(),3)
 const preview=process.env.VISUAL_PREVIEW && ['plant-pothos','watering-guide','lighting-guide','pest-article'].includes(slug)
 if(preview && width!==390)await box.screenshot({path:'_build/shots/'+slug+width+'-closed.png'})
 for(const card of await cases.all()){
  const top=card.locator(':scope > summary')
  if(width<500)await top.tap()
  else await top.press('Enter')
  const photo=top.locator('img')
  if(await photo.count()){
   await photo.evaluate(img=>img.decode())
   assert(await photo.evaluate(img=>img.naturalWidth>0))
  }
  assert.equal(await card.locator('details').count(),2)
  for(const choice of await card.locator('details').all()){
   const control=choice.locator('summary')
   assert((await control.boundingBox()).height>=44)
   await control.press('Space')
   assert.equal(await card.locator('details[open]').count(),1)
   const link=choice.locator('a')
   assert(await link.isVisible())
   if(['watering-guide','lighting-guide','pest-article'].includes(slug)){
    assert(await link.evaluate(a=>!!document.querySelector(a.hash) || a.pathname!==location.pathname))
   }
   const dest=new URL(await link.getAttribute('href'),p.url())
   assert(fs.readFileSync(dest.pathname.slice(1),'utf8').includes('id="'+dest.hash.slice(1)+'"'),dest.href)
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
   if(preview && width===320 && slug==='plant-pothos' && dest.hash==='#care-case')await box.screenshot({path:'_build/shots/plant-open.png'})
   if(preview && width===320 && slug==='watering-guide' && dest.hash==='#journal')await box.screenshot({path:'_build/shots/water-open.png'})
  }
  await top.press('Enter')
 }
 console.log(width,slug,'passed')
}
}))
}finally{await b.close()}})()
