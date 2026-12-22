// Run from the repository root with Node, playwright-core and Chrome.
const fs=require('fs'),{chromium}=require('playwright-core');
(async()=>{let b=await chromium.launch({channel:'chrome',headless:true});try{
await Promise.all(['','en-','it-'].map(async l=>{
const p=await b.newPage({viewport:{width:320,height:844},javaScriptEnabled:true,deviceScaleFactor:2,isMobile:true});
p.on('pageerror',e=>console.log(l||"zh",e.message));await p.route('**/*',r=>{let u=new URL(r.request().url()),path=u.pathname.slice(1);if(u.hostname!=='localhost'||!fs.existsSync(path))return r.abort();return r.fulfill({path})})
const assert=require('node:assert/strict')
await p.goto('http://localhost/'+l+'repotting-guide.html#soil-volume')
const f=p.locator('#soil-volume'),out=f.locator('output'),share=f.locator('[readonly]'),button=f.locator('button')
await button.click()
assert.match(await out.innerText(),/1[.,]90 L/)
assert(await p.evaluate(()=>document.documentElement.scrollWidth<=320))
await f.locator('[name=dim3]').fill('16')
assert(await share.isHidden())
await button.click()
assert(!/ L$/.test(await out.innerText()))
for(let j of [3,4])await f.locator('[name=dim'+j+']').fill('0')
await button.click()
assert.match(await out.innerText(),/2[.,]69 L/)
const u=await share.inputValue()
await p.goto('about:blank');await p.goto(u)
assert.match(await out.innerText(),/2[.,]69 L/)
for(const suffix of ['bad','20,15,20','501,12,15,0,0','0,12,15,0,0']){
 await p.goto(u.split('=')[0]+'='+suffix)
 await p.waitForFunction(()=>document.querySelector('#soil-volume div').hidden,null,{timeout:2000})
 assert.match(await out.innerText(),l==='it-'?/non sono valide/:l==='en-'?/Invalid measurements/:/尺寸无效/)
 assert.equal(await share.inputValue(),'')
 assert(await f.locator('input[type=number]').evaluateAll(inputs=>inputs.length===5&&inputs.every(i=>i.value==='')))
 await p.goto(u)
 await share.waitFor({state:'visible'})
 assert.match(await out.innerText(),/2[.,]69 L/)
}
console.log(l,'ok')
}))
}finally{await b.close()}})()
