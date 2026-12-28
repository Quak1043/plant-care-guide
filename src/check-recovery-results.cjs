const {chromium}=require('playwright-core');
const fs=require('node:fs'), assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
  const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',r=>{
    const url=new URL(r.request().url()),path=url.pathname.slice(1);
    return url.hostname==='localhost'&&fs.existsSync(path)?r.fulfill({path}):r.abort();
  });
  const special=['pothos-rescue','pothos-yellow','repotting-guide','watering-guide','lighting-guide','pest-article','leaf-specks'];
  const pages=fs.readdirSync('.').filter(f=>/^en-.*\.html$/.test(f)&&/class="vc-case"|class="leaf-key"/.test(fs.readFileSync(f,'utf8')));
  assert.equal(pages.length,81);
  let count=0;
  for(const file of pages){
    await page.goto('http://localhost/'+file);
    const prompts=await page.locator('.rx-plan > div').allTextContents();
    assert.equal(prompts.length,file==='en-leaf-specks.html'?3:6,file);
    if(special.includes(file.slice(3,-5)))assert.equal(new Set(prompts).size,prompts.length,file);
    count+=prompts.length;
  }
  await page.goto('http://localhost/en-pothos-rescue.html#visual-check');
  const first=page.locator('.vc-case').first();
  await first.locator('summary').first().tap();
  await first.locator('details summary').first().tap();
  assert.match(await first.locator('.rx-plan').first().textContent(),/Leave the roots/);
  await first.locator('.rx-plan button').first().tap();
  const dialog=page.locator('dialog.rx-modal');
  await dialog.locator('input[name=plant]').fill('Kitchen pothos');
  await dialog.locator('textarea').fill('Still firm');
  await dialog.locator('.rx-primary').tap();
  await page.locator('#recovery article .rx-primary').first().tap();
  assert.match(await dialog.innerText(),/Still firm/);
  await dialog.locator('select[name=state]').selectOption('Worse');
  assert.match(await dialog.innerText(),/reassess today/);
  assert(await dialog.evaluate(d=>d.scrollWidth<=d.clientWidth));
  if(process.env.VISUAL_PREVIEW)await page.screenshot({path:'_build/shots/rx-mobile.png'});
  assert.deepEqual(errors,[]);
  console.log(count,'English recovery results and mobile follow-up verified');
 }finally{await browser.close()}
})();
