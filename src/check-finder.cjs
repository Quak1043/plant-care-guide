const {chromium}=require('playwright-core'),fs=require('fs'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
 for(const width of [320,390,1280]){
 const page=await browser.newPage({viewport:{width,height:844},hasTouch:width<500,isMobile:width<500});
 page.setDefaultTimeout(3000);
 await page.route('**/*',r=>{
   const u=new URL(r.request().url()),path=u.pathname.slice(1);
   return u.hostname==='localhost'&&fs.existsSync(path)?r.fulfill({path}):r.abort();
 });
 for(const slug of ['en-index','care-en','en-articles']){
 await page.goto('http://localhost/'+slug+'.html');
 const dx=page.locator('.dx'),input=dx.locator('input'),links=dx.locator('a'),types=dx.locator('.dx-types button');
 if(process.env.VISUAL_PREVIEW)await page.screenshot({path:'_build/shots/'+slug+width+'.png'});
 assert.equal(await links.count(),3);
 for(const [query,target] of [['yellow leaves','pothos-yellow'],['root rot','pothos-rescue'],['monstera','plant-monstera'],['brown tips','plant-spider'],['yellow spots','leaf-specks']]){
   await input.fill(query);
   const urls=await links.evaluateAll(as=>as.map(a=>a.href));
   if(query==='monstera')assert(urls[0].includes('en-plant-monstera.html#visual-check'));
   assert(urls.some(x=>x.includes('/en-'+target+'.html#')),query+' '+urls);
 }
 await input.fill('zzzz');assert.equal(await links.count(),0);
 await dx.locator('.dx-field button').click();
 for(const i of [1,2,0]){
   await types.nth(i).click();
   assert.equal(await links.count(),i===1?50:i===2?31:81);
   for(const [href,img] of await links.evaluateAll(as=>as.map(a=>[a.getAttribute('href'),a.querySelector('img').getAttribute('src')]))){
    const [file,hash]=href.split('#');
    assert(fs.readFileSync(file,'utf8').includes('id="'+hash+'"'),href);
    assert(fs.existsSync(img),img);
   }
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 }
 await dx.locator('.dx-field button').click();
 assert.equal(await links.count(),3);
 console.log(slug,width,'passed');
 }
 await page.close();
 }
 }finally{await browser.close()}
})();
