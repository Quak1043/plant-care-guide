const {chromium}=require('playwright-core'),fs=require('fs'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
  const suites=[
   {
    lang:'en',
    slugs:['en-index','care-en','en-articles'],
    widths:[320,390,1280],
    queries:[['yellow leaves','en-pothos-yellow.html#'],['root rot','en-pothos-rescue.html#'],['monstera','en-plant-monstera.html#visual-check'],['brown tips','en-plant-spider.html#'],['yellow spots','en-leaf-specks.html#']],
    exactFirst:['monstera','en-plant-monstera.html#visual-check'],
   },
   {
    lang:'zh',
    slugs:['index','encyclopedia','articles'],
    widths:[320,1280],
    queries:[['黄叶','pothos-yellow.html#'],['烂根','pothos-rescue.html#'],['绿萝','plant-pothos.html#care-case'],['红蜘蛛','pest-article.html#']],
    exactFirst:['绿萝','plant-pothos.html#care-case'],
   },
   {
    lang:'it',
    slugs:['it-index','care-it','it-articles'],
    widths:[320,1280],
    queries:[['foglie gialle','it-pothos-yellow.html#'],['marciume','it-pothos-rescue.html#'],['monstera','it-plant-monstera.html#care-case'],['parassiti','it-pest-article.html#']],
    exactFirst:['monstera','it-plant-monstera.html#care-case'],
   },
  ];
  for(const suite of suites){
   for(const width of suite.widths){
    const page=await browser.newPage({viewport:{width,height:844},hasTouch:width<500,isMobile:width<500});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.setDefaultTimeout(3500);
    await page.route('**/*',r=>{
     const u=new URL(r.request().url()),path=u.pathname.slice(1)||'index.html';
     return u.hostname==='localhost'&&fs.existsSync(path)?r.fulfill({path}):r.abort();
    });
    for(const slug of suite.slugs){
     await page.goto('http://localhost/'+slug+'.html');
     const dx=page.locator('.dx'),input=dx.locator('input'),links=dx.locator('a'),types=dx.locator('.dx-types button');
     assert.equal(await links.count(),3,`${slug} ${width}: expected 3 initial links`);
     for(const [query,target] of suite.queries){
      await input.fill(query);
      const urls=await links.evaluateAll(as=>as.map(a=>a.getAttribute('href')));
      if(query===suite.exactFirst[0])assert(urls[0]?.includes(suite.exactFirst[1]),`${slug} ${width}: exact first mismatch for ${query}: ${urls[0]}`);
      assert(urls.some(x=>x&&x.includes(target)),`${slug} ${width}: missing ${target} for ${query} -> ${urls.slice(0,5)}`);
     }
     await input.fill('zzzz-no-match');assert.equal(await links.count(),0);
     await dx.locator('.dx-field button').click();
     for(const i of [1,2,0]){
      await types.nth(i).click();
      assert.equal(await links.count(),i===1?50:i===2?31:81,`${slug} ${width}: filter ${i} count`);
      if(width===320||suite.lang==='en'){
       for(const [href,img] of await links.evaluateAll(as=>as.map(a=>[a.getAttribute('href'),a.querySelector('img').getAttribute('src')]))){
        const [file,hash]=href.split('#');
        assert(fs.readFileSync(file,'utf8').includes('id="'+hash+'"'),`${slug}: missing target anchor ${href}`);
        assert(fs.existsSync(img),`${slug}: missing image ${img}`);
       }
      }
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${slug} ${width}: horizontal overflow`);
     }
     await dx.locator('.dx-field button').click();
     assert.equal(await links.count(),3);
     console.log(slug,width,'passed');
    }
    assert.deepEqual(errors,[],`${suite.lang} ${width} errors: ${errors.join('; ')}`);
    await page.close();
   }
  }
 }finally{await browser.close();}
})();
