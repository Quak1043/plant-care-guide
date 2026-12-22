// Run from the repository root with Node, playwright-core and Chrome.
const fs=require('fs'),{chromium}=require('playwright-core');
(async()=>{let b=await chromium.launch({channel:'chrome',headless:true});try{
await Promise.all(['','en-','it-'].map(async l=>{
const p=await b.newPage({viewport:{width:320,height:844},javaScriptEnabled:true,deviceScaleFactor:2,isMobile:true});
p.on('pageerror',e=>console.log(l||"zh",e.message));await p.route('**/*',r=>{let u=new URL(r.request().url()),path=u.pathname.slice(1);if(u.hostname!=='localhost'||!fs.existsSync(path))return r.abort();return r.fulfill({path})})
const assert=require('node:assert/strict')
await p.clock.setFixedTime(new Date(2026,11,31,23,59))
await p.goto('http://localhost/'+l+'garden.html')
const apply=p.locator('#apply-date'), day=p.locator(l?'#day':'#when')
await p.waitForFunction(()=>!document.querySelector('#apply-date').disabled,null,{timeout:5000})
await p.clock.setFixedTime(new Date(2027,0,1,0,1))
await p.evaluate(()=>window.dispatchEvent(new Event('focus')))
assert.equal(await day.getAttribute('min'),'2027-01-01')
await apply.evaluate(b=>b.click())
assert.equal(await day.inputValue(),'2027-01-01')
await p.selectOption('#care-month','2')
await p.clock.setFixedTime(new Date(2027,1,2))
await apply.evaluate(b=>b.click())
assert.equal(await day.inputValue(),'2027-03-01')
assert.equal(await day.getAttribute('min'),'2027-02-02')
console.log(l||'zh','calendar passed')
}))
}finally{await b.close()}})()
