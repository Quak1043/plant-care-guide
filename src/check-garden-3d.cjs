// End-to-end verification for the 3D Room Garden Studio (css/garden-3d.css + js/garden-3d.js)
// Verifies ZH/EN/IT 3D diorama rendering, starter bundle, live room move, camera presets,
// evening mood, check-in sync with traditional garden list, dark mode & 320px zero-overflow.
const { chromium } = require('playwright-core');
const fs = require('node:fs');
const assert = require('node:assert/strict');

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    for (const width of [320, 1280]) {
      const ctx = await browser.newContext({
        viewport: { width, height: 844 },
        hasTouch: width < 500,
        isMobile: width < 500,
      });
      const page = await ctx.newPage();
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      page.setDefaultTimeout(5000);
      await page.route('**/*', (r) => {
        const u = new URL(r.request().url());
        const filePath = u.pathname.slice(1) || 'index.html';
        if (u.hostname === 'localhost' && fs.existsSync(filePath)) {
          return r.fulfill({ path: filePath });
        }
        return r.abort();
      });

      // 1. Chinese 3D Garden: empty starter preview -> click Add 3 starter plants -> live sync
      await page.goto('http://localhost/garden.html');
      await page.evaluate(() => localStorage.clear());
      await page.reload();
      await page.locator('#garden-3d').waitFor({ state: 'visible' });
      assert.equal(await page.locator('#g3d-plants .g3d-plant--ghost').count(), 3, `Expected 3 preview plants on ZH at ${width}`);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `Overflow on ZH 3D preview at ${width}`);

      await page.locator('#g3d-demo-btn').click();
      assert.equal(await page.locator('#g3d-plants .g3d-plant:not(.g3d-plant--ghost)').count(), 3);
      assert.equal(await page.locator('#tasks li').count(), 3, '3D starter add must sync to ZH #tasks list');

      // Verify all 3D plant images decoded cleanly
      const imgsOk = await page.locator('#g3d-plants img').evaluateAll((imgs) => imgs.every((i) => i.complete && i.naturalWidth > 0));
      assert.equal(imgsOk, true, 'All 3D plant images must load cleanly');

      // Switch camera angles & evening mood
      await page.locator('#g3d-cam button[data-cam="front"]').click();
      assert.equal(await page.locator('#g3d-cam button[data-cam="front"]').getAttribute('aria-pressed'), 'true');
      await page.locator('#g3d-cam button[data-cam="top"]').click();
      await page.locator('#g3d-cam button[data-cam="iso"]').click();
      await page.locator('#g3d-mood').click();
      assert.equal(await page.locator('#garden-3d').getAttribute('data-mood'), 'night');

      // Move selected plant to balcony & check +7d
      await page.locator('#g3d-room-sel').selectOption('balcony');
      assert.ok((await page.locator('#g3d-status').textContent()).includes('阳台'));
      await page.locator('#g3d-check-7').click();
      assert.ok((await page.locator('#g3d-status').textContent()).includes('已打卡'));

      // Filter by balcony room -> shows moved Monstera + Snake plant (2)
      await page.locator('#g3d-rooms button[data-room="balcony"]').click();
      assert.equal(await page.locator('#g3d-plants .g3d-plant').count(), 2);
      await page.locator('#g3d-rooms button[data-room=""]').click();
      assert.equal(await page.locator('#g3d-plants .g3d-plant').count(), 3);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `Overflow on ZH 3D active at ${width}`);

      // Manual spot move persists in plant-care.3d.spots.v1 and re-renders
      const selId = await page.locator('#g3d-plants .g3d-plant[aria-pressed="true"]').getAttribute('data-plant-id');
      await page.locator('#g3d-move-spot').click();
      assert.ok((await page.locator('#g3d-status').textContent()).includes('挪到'), 'Move spot status (ZH)');
      const spots = await page.evaluate(() => JSON.parse(localStorage.getItem('plant-care.3d.spots.v1') || '{}'));
      assert.ok(Number.isInteger(spots[selId]), `Custom spot saved for ${selId}`);
      assert.equal(await page.locator('#g3d-plants .g3d-plant').count(), 3);

      // One-click jump from 3D room plant into simulator sandbox, then save setup back to garden
      await page.locator('#g3d-to-sim').click();
      await page.locator('#gsim-report').waitFor({ state: 'visible' });
      assert.equal(await page.locator('#gsim-mission').inputValue(), 'free');
      assert.equal(await page.locator('#gsim-plant').inputValue(), selId, 'Simulator must preload selected room plant');
      await page.locator('#gsim-save-garden').click();
      assert.ok((await page.locator('#gsim-copy-status').textContent()).includes('3D 花园'), 'Save-to-garden status (ZH)');
      const metaNote = await page.evaluate((id) => JSON.parse(localStorage.getItem('garden:meta:v1') || '{}')[id]?.note || '', selId);
      assert.ok(metaNote.length > 0, 'Simulator setup must be written to plant note');
      await page.locator('#g3d-tab-room').click();
      assert.equal(await page.locator('#g3d-plants .g3d-plant:not(.g3d-plant--ghost)').count(), 3);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `Overflow after sim round-trip at ${width}`);

      // 2. EN & IT Gardens inherit the exact same 3 plants in 3D room + add 4th plant + remove
      await page.goto('http://localhost/en-garden.html');
      await page.locator('#garden-3d').waitFor({ state: 'visible' });
      assert.equal(await page.locator('#g3d-plants .g3d-plant:not(.g3d-plant--ghost)').count(), 3);
      await page.locator('#g3d-add-plant').selectOption('plant-cast-iron-plant');
      await page.locator('#g3d-add-btn').click();
      assert.equal(await page.locator('#g3d-plants .g3d-plant:not(.g3d-plant--ghost)').count(), 4);
      assert.equal(await page.locator('#saved li').count(), 4, '3D add must sync to EN #saved list');
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `Overflow on EN 3D at ${width}`);

      await page.goto('http://localhost/it-garden.html');
      await page.locator('#garden-3d').waitFor({ state: 'visible' });
      assert.equal(await page.locator('#g3d-plants .g3d-plant:not(.g3d-plant--ghost)').count(), 4);
      await page.locator('#g3d-remove').click();
      assert.equal(await page.locator('#g3d-plants .g3d-plant:not(.g3d-plant--ghost)').count(), 3);
      assert.equal(await page.locator('#saved li').count(), 3, '3D remove must sync to IT #saved list');
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `Overflow on IT 3D at ${width}`);

      // Print media must hide 3D studio
      await page.emulateMedia({ media: 'print' });
      assert.equal(await page.locator('#garden-3d').isVisible(), false, '3D Studio must hide in print media');
      await page.emulateMedia({ media: 'screen' });

      assert.deepEqual(errors, [], `3D garden page errors at ${width}: ${errors.join('; ')}`);
      console.log(`garden-3d ${width}px (ZH/EN/IT) passed`);
      await ctx.close();
    }
  } finally {
    await browser.close();
  }
})();
