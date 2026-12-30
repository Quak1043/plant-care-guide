// Validate both published links and older bookmarked query URLs.
const {chromium}=require('playwright-core');
const fs=require('node:fs'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
  const ids={'watering-calc':['wc-plant','plant=plant-snake'],'soil-mix':['sm-preset','preset=succulent'],
    compare:['cmp-a','a=plant-snake&b=plant-pothos'],diagnose:['diag-group','group=succulent'],
    propagate:['pr-plant','plant=plant-snake'],acclimate:['ac-group','group=orchid'],
    rooms:['rm-room','room=bathroom'],'grow-light':['gl-plant','plant=cutting'],
    garden:['first','plant=plant-snake'], 'pet-safety':['pet-grid','status=safe']};
  await Promise.all(['','en-','it-'].map(async prefix=>{
   const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true});
   const errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.route('**/*',r=>{
     const u=new URL(r.request().url()),path=u.pathname.slice(1);
     if(u.hostname==='localhost'&&fs.existsSync(path))return r.fulfill({path});
     return r.abort();
   });
   for(const [tool,[field,params]] of Object.entries(ids)){
    const id=field==='first'&&!prefix?'target':field;
    for(const mark of ['#prefill?','?']){
     await page.goto('http://localhost/'+prefix+tool+'.html'+mark+params);
     if(tool==='pet-safety'){
       assert.equal(await page.locator('[data-pet-status=safe]').first().getAttribute('aria-pressed'),'true');
     }else{
       const value=params.split('&')[0].split('=')[1];
       await page.waitForFunction(([id,v])=>document.getElementById(id)?.value===v,[id,value],{timeout:3000}).catch(()=>assert.fail(page.url()+' failed '+id));
       if(tool==='compare')assert.equal(await page.locator('#cmp-b').inputValue(),'plant-pothos');
     }
    }
   }
   assert.deepEqual(errors,[]);
   console.log(prefix||'zh', '10 preset targets and legacy query links passed');
  }));
 }finally{await browser.close()}
})();
