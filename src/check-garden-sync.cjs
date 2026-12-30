const fs=require('fs'),{chromium}=require('playwright-core'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome'});
 try{
  const c=await b.newContext({viewport:{width:360,height:800}});
  const errors=[];
  await c.route('**/*',r=>{
   const u=new URL(r.request().url()),path=u.pathname.slice(1);
   return u.hostname==='localhost'&&fs.existsSync(path)?r.fulfill({path}):r.abort();
  });
  const tabs=await Promise.all(['','en-','it-'].map(async l=>{
   const p=await c.newPage();
   p.setDefaultTimeout(4000);
   p.on('pageerror',e=>errors.push(e.message));
   await p.goto('http://localhost/'+l+'garden.html');
   await p.locator(l?'#first option':'#target option').first().waitFor({state:'attached'});
   return p;
  }));
  const [zh,en,it]=tabs;
  async function save(p,id,date){
   await p.locator(p===zh?'#target':'#first').selectOption(id);
   await p.locator(p===zh?'#when':'#day').fill(date);
   await p.locator(p===zh?'#schedule':'#plan').evaluate(f=>f.requestSubmit());
  }
  const state=()=>zh.evaluate(()=>JSON.parse(localStorage.getItem('garden:v1')));
  await save(zh,'plant-pothos','2031-02-01');
  await en.locator('#saved li').waitFor();
  // Verify room tag, health badge, custom pot note, summary dashboard & cross-tab sync
  await en.locator('#first').selectOption('plant-aloe');
  await en.locator('#day').fill('2031-03-01');
  await en.locator('#room').selectOption('balcony');
  await en.locator('#health').selectOption('recover');
  await en.locator('#note').fill('14cm terracotta south sill');
  await en.locator('#plan').evaluate(f=>f.requestSubmit());
  await it.locator('#saved li').nth(1).waitFor();
  await zh.waitForFunction(()=>document.getElementById('tasks')?.textContent.includes('14cm terracotta south sill'));
  assert.equal(await zh.locator('#tasks .garden-health-tag--recover').count(),1);
  assert.equal(await it.locator('#saved .garden-health-tag--recover').count(),1);
  assert.equal(await zh.locator('#garden-summary .garden-dash-card').count(),4);
  assert.ok((await it.locator('#garden-rooms .facet-pill').count())>=2);
  // Test room filter hides non-matching plant, then reset to All rooms
  await it.locator('#garden-rooms .facet-pill').nth(1).click();
  assert.equal(await it.locator('#saved li').count(),1);
  await it.locator('#garden-rooms .facet-pill').first().click();
  assert.equal(await it.locator('#saved li').count(),2);
  assert.deepEqual(await state(),{'plant-pothos':'2031-02-01','plant-aloe':'2031-03-01'});
  // Batch .ics export across all scheduled plants
  for (const tab of [zh, en, it]) {
    await tab.bringToFront();
    assert.equal(await tab.locator('#garden-ics-all').isDisabled(), false);
    const dl = tab.waitForEvent('download');
    await tab.locator('#garden-ics-all').click();
    const ics = fs.readFileSync(await (await dl).path(), 'utf8');
    assert.equal((ics.match(/BEGIN:VEVENT/g) || []).length, 2);
    assert.ok(ics.includes('DTSTART:20310201T090000') && ics.includes('DTSTART:20310301T090000'));
    assert.ok(ics.includes('END:VCALENDAR'));
  }
  await save(it,'plant-pothos','2032-02-29');
  const item=zh.locator('#tasks li').filter({hasText:'2032-02-29'});
  await item.locator('button').filter({hasText:'完成检查'}).press('Enter');
  assert.equal(await zh.evaluate(()=>document.activeElement.textContent),'改期');
  await en.locator('#saved li').filter({hasText:'2031-03-01'}).getByText('Remove').click();
  await zh.waitForFunction(()=>document.querySelectorAll('#tasks li').length===1);
  assert.deepEqual(await state(),{'plant-pothos':''});
  assert.equal(await en.locator('#garden-export').isDisabled(),false);
  assert.equal(await en.locator('#garden-ics-all').isDisabled(),true);
  assert.equal(await zh.locator('#garden-ics-all').isDisabled(),true);
  await en.locator('#garden-import-file').setInputFiles({
    name:'garden-backup.json',
    mimeType:'application/json',
    buffer:Buffer.from(JSON.stringify({'plant-snake':'2033-05-05','invalid-id':'2033-01-01'}))
  });
  await zh.waitForFunction(()=>document.querySelectorAll('#tasks li').length===2);
  await it.waitForFunction(()=>document.querySelectorAll('#saved li').length===2);
  assert.deepEqual(await state(),{'plant-pothos':'','plant-snake':'2033-05-05'});
  await zh.locator('#garden-import-file').setInputFiles({
    name:'broken.json',
    mimeType:'application/json',
    buffer:Buffer.from('{not valid json')
  });
  await zh.waitForFunction(()=>document.getElementById('saved').textContent.includes('无效'));
  assert.deepEqual(await state(),{'plant-pothos':'','plant-snake':'2033-05-05'});
  await en.evaluate(()=>localStorage.setItem('garden:v1','{corrupted'));
  await en.locator('#garden-import-file').setInputFiles({
    name:'recover.json',
    mimeType:'application/json',
    buffer:Buffer.from(JSON.stringify({'plant-pothos':'2020-01-01'}))
  });
  await en.waitForFunction(()=>document.querySelector('#saved li')?.textContent.includes('Overdue 2020-01-01'));
  await en.locator('#first').selectOption('plant-pothos');
  assert.equal(await en.locator('#day').evaluate(d=>d.checkValidity()),true);
  await en.evaluate(()=>localStorage.removeItem('garden:v1'));
  await it.waitForFunction(()=>!document.querySelectorAll('#saved li').length);
  assert.equal(await it.locator('#garden-export').isDisabled(),true);
  // The old URL still appears in search. Both link formats must surface the profile before the log.
  for(const param of ['?plant=plant-pilea','#prefill?plant=plant-pilea']){
   await en.goto('http://localhost/en-garden.html'+param);
   const care=en.locator('main h1 + a.example-jump');
   assert.equal(await care.getAttribute('href'),'en-plant-pilea.html#pilea-light');
   assert.ok((await care.boundingBox()).y<480);
   await en.locator('#first').selectOption('plant-jade');
   assert.equal(await care.getAttribute('href'),'en-plant-jade.html');
  }
  await en.goto('http://localhost/en-garden.html#prefill?plant=plant-prayer-plant&section=plan');
  await en.waitForFunction(()=>document.querySelector('#first').value==='plant-prayer-plant');
  await en.waitForFunction(()=>document.querySelector('#plan').getBoundingClientRect().top<innerHeight);
  assert.deepEqual(errors,[]);
  console.log('Three-tab save, sync, backup export/import, reschedule, completion, focus, remove and clear passed');
 }finally{await b.close()}
})();
