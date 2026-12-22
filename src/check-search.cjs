// Run from the repository root with Node, playwright-core and Chrome.
const fs=require('fs'),{chromium}=require('playwright-core');
(async()=>{let b=await chromium.launch({channel:'chrome',headless:true});try{
await Promise.all(['','en-','it-'].map(async l=>{
const p=await b.newPage({viewport:{width:320,height:844},javaScriptEnabled:true,deviceScaleFactor:2,isMobile:true});
p.on('pageerror',e=>console.log(l||"zh",e.message));await p.route('**/*',r=>{let u=new URL(r.request().url()),path=u.pathname.slice(1);if(u.hostname!=='localhost'||!fs.existsSync(path))return r.abort();return r.fulfill({path})})
const assert=require('node:assert/strict')

const zh=!l
const file=zh?'encyclopedia.html':'care-'+l.slice(0,2)+'.html'
await p.goto('http://localhost/'+file)
const input=p.locator(zh?'#plant-query':'#filter')
const cards=p.locator(zh?'.plant-card:visible':'.tile:visible')
assert.equal(await cards.count(),40)
await input.fill((zh?'绿萝':'pothos')+'   Epipremnum')
console.log(l||'zh','matches',await cards.count())
assert.equal(await cards.count(),1)
if(l==='it-'){
 await input.fill('perche piegano')
 assert(await cards.count()>0)
}
await input.fill('xyzzy-no-results')
assert.equal(await cards.count(),0)
await p.locator('.clear-query').click({timeout:2000})
assert.equal(await cards.count(),40)
assert(await input.evaluate(e=>document.activeElement===e))
assert(await p.evaluate(()=>document.documentElement.scrollWidth<=320))
if(zh){
 const pill=p.locator('.filter-pill[data-filter="light"]:not([data-value="all"])').first()
 await pill.click()
 assert(await cards.count()<40)
 await input.fill('zzz')
 await p.locator('.clear-query').click()
 assert.equal(await cards.count(),40)
 assert.equal(await pill.getAttribute('aria-pressed'),'false')
}
if(!zh){
 await p.goto('http://localhost/'+l+'articles.html?q=xyzzy')
 assert.equal(await p.locator('.story:visible').count(),0)
 await p.locator('.clear-query').click({timeout:2000})
 assert.equal(await p.locator('.story:visible').count(),31)
}
console.log(l||'zh','passed')
}))
}finally{await b.close()}})()
