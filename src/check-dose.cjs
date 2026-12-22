// Run from the repository root with Node, playwright-core and Chrome.
const fs=require('fs'),{chromium}=require('playwright-core');
(async()=>{let b=await chromium.launch({channel:'chrome',headless:true});try{
await Promise.all(['','en-','it-'].map(async l=>{
const p=await b.newPage({viewport:{width:320,height:844},javaScriptEnabled:true,deviceScaleFactor:2,isMobile:true});
p.on('pageerror',e=>console.log(l||"zh",e.message));await p.route('**/*',r=>{let u=new URL(r.request().url()),path=u.pathname.slice(1);if(u.hostname!=='localhost'||!fs.existsSync(path))return r.abort();return r.fulfill({path})})
const assert=require('node:assert/strict')

await p.goto('http://localhost/'+l+'fertilizer-guide.html#dose')
const f=p.locator('#dose'),result=f.locator('output')
const field=n=>f.locator('[name='+n+']')
const run=async (a,b,c,unit)=>{
 if(await field('unit').inputValue()!==unit){
  await field('unit').selectOption(unit)
  assert.equal(await field('water').inputValue(),'')
  assert.equal(await result.innerText(),'')
 }
 for(const [k,v] of Object.entries({concentrate:a,baseWater:b,water:c}))await field(k).fill(String(v))
 await f.locator('button').click()
 const text=await result.innerText()
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=320),l+' overflow')
 return text
}
assert.match(await run(10,5,1.5,'L'),/3 /)
assert.match(await run(10,5,1500,'ml'),/3 /)
assert.match(await run(2,1,500,'ml'),/1 /)
assert.match(await run(1.5,2,300,'ml'),l==='it-'?/0,225 /:/0\.225 /)
assert.match(await run(0.5,10,100,'ml'),/不足|Less than|Meno di/)
assert.match(await run(10,1.5,250,'ml'),l==='it-'?/1,66667 /:/1\.66667 /)
assert.match(await run(1,1,9.999,'ml'),/不足|Less than|Meno di/)
assert.match(await run(1,1,10,'ml'),l==='it-'?/0,01 /:/0\.01 /)
assert.match(await run(4,2,750,'ml'),l==='it-'?/1,5 /:/1\.5 /)
assert.match(await run(1,1,1,'ml'),/不足|Less than|Meno di/)
assert.doesNotMatch(await run(1,1,10,'ml'),/不足|Less than|Meno di/)
assert.equal(await run(0,5,1,'L'),'')
assert.equal(await run(-1,-1,1,'L'),'')
console.log(l||'zh','passed')
}))
}finally{await b.close()}})()
