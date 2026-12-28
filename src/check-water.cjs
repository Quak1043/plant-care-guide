// Run from the repository root with Node, playwright-core and Chrome.
const fs=require('fs'),{chromium}=require('playwright-core');
(async()=>{let b=await chromium.launch({channel:'chrome',headless:true});try{
await Promise.all(['','en-','it-'].map(async l=>{
const p=await b.newPage({viewport:{width:320,height:844},javaScriptEnabled:true,deviceScaleFactor:2,isMobile:true});
p.on('pageerror',e=>console.log(l||"zh",e.message));await p.route('**/*',r=>{let u=new URL(r.request().url()),path=u.pathname.slice(1);if(u.hostname!=='localhost'||!fs.existsSync(path))return r.abort();return r.fulfill({path})})
const assert=require('node:assert/strict')

await p.goto('http://localhost/'+l+'watering-guide.html#waterLog')
const rows=[{pot:'Rose',day:'2026-01-02',id:'r'}, {pot:'Fern',day:'2026-01-01',id:'a'}, {pot:'Fern',day:'2026-01-04',id:'a'}, {pot:'Oak',day:'2026-01-05'},null,{pot:'bad',day:'2026-02-31'}]
const key='plant-care.water.v1'
await p.evaluate(([key,rows])=>localStorage.setItem(key,JSON.stringify(rows)),[key,rows])
await p.reload()
const tools=p.locator('.log-tools'),filter=tools.locator('select'),list=p.locator('#waterEntries li')
assert.equal(await list.count(),4)
assert.equal(await list.locator('button:disabled').count(),3)
await filter.selectOption('Fern')
assert.equal(await list.count(),2)
assert.match(await list.first().innerText(),/01-04/)
assert.match(await p.locator('#waterSummary').innerText(),/3/)
const download=p.waitForEvent('download')
await tools.locator('#water-export').click()
assert.deepEqual(JSON.parse(fs.readFileSync(await (await download).path(),'utf8')),rows)
await filter.selectOption('Rose')
await list.locator('button').click()
const stored=()=>p.evaluate(key=>JSON.parse(localStorage.getItem(key)),key)
assert.deepEqual(await stored(),rows.slice(1))
const form=p.locator('#waterLog')
await form.locator('[name=pot]').fill('Green')
if(l)await form.locator('[name=soil]').fill('Dry')
await form.evaluate(f=>{
 const d=f.elements.day, original=d.value
 d.value=''
 f.dispatchEvent(new Event('submit',{cancelable:true}))
 d.value=original
})
assert.deepEqual(await stored(),rows.slice(1))
await form.locator('button').click()
assert.equal((await stored())[0].pot,'Green')
assert.deepEqual((await stored()).slice(1),rows.slice(1))

// Safe JSON merge import, idempotent dedupe, interval summary, visual trend bars, invalid guard & corruption recovery
const backupPayload=JSON.stringify([
 {pot:'Monstera',day:'2026-01-06',soil:'Dry 3cm',action:'Watered'},
 {pot:'Monstera',day:'2026-01-13',soil:'Dry 3cm',action:'Watered'},
 {pot:'Monstera',day:'2026-01-23',soil:'Dry 3cm',action:'Watered'},
 {pot:'BadFuture',day:'2099-01-01',soil:'Dry'}
])
await p.locator('#water-import-file').setInputFiles({name:'water-backup.json',mimeType:'application/json',buffer:Buffer.from(backupPayload)})
await filter.selectOption('Monstera')
assert.equal(await list.count(),3)
assert.match(await p.locator('#waterSummary').innerText(),/7/)
assert.equal(await p.locator('#waterTrend').isVisible(),true)
assert.equal(await p.locator('#waterTrend .water-trend__row').count(),2)
const beforeDedupe=(await stored()).length
await p.locator('#water-import-file').setInputFiles({name:'water-backup.json',mimeType:'application/json',buffer:Buffer.from(backupPayload)})
assert.equal((await stored()).length,beforeDedupe)
await p.locator('#water-import-file').setInputFiles({name:'broken.json',mimeType:'application/json',buffer:Buffer.from('{broken')})
assert.equal((await stored()).length,beforeDedupe)
await p.evaluate(key=>localStorage.setItem(key,'{corrupted'),key)
await p.locator('#water-import-file').setInputFiles({name:'recover.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify([{pot:'Pothos',day:'2026-02-01',soil:'Light'}]))})
await p.waitForFunction(k=>{try{return JSON.parse(localStorage.getItem(k)).length===1}catch{return false}},key)
assert.equal((await stored()).length,1)
assert.equal((await stored())[0].pot,'Pothos')
assert(await p.evaluate(()=>document.documentElement.scrollWidth<=320))
console.log(l||'zh','passed')
}))
}finally{await b.close()}})()
