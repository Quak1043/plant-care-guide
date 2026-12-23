// Run from the repository root with Node, playwright-core and Chrome.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const { chromium } = require('playwright-core');

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    await Promise.all(['', 'en-', 'it-'].map(async (prefix) => {
      const context = await browser.newContext({
        viewport: { width: 320, height: 844 },
        javaScriptEnabled: true,
        deviceScaleFactor: 2,
        isMobile: true,
      });
      const routeLocal = async (page) => {
        await page.route('**/*', (route) => {
          const u = new URL(route.request().url());
          const file = u.pathname.slice(1) || 'index.html';
          if (u.hostname !== 'localhost' || !fs.existsSync(file)) return route.abort();
          return route.fulfill({ path: file });
        });
      };

      const errors = [];
      const page = await context.newPage();
      page.on('pageerror', (e) => errors.push(e.message));
      await routeLocal(page);

      // 1. One-click Save to My Garden on plant profile + cross-tab sync with Garden page
      const gardenPage = await context.newPage();
      gardenPage.on('pageerror', (e) => errors.push(e.message));
      await routeLocal(gardenPage);

      await page.goto(`http://localhost/${prefix}plant-monstera.html`);
      await gardenPage.goto(`http://localhost/${prefix}garden.html`);
      if (!prefix) await gardenPage.locator('#loading').waitFor({ state: 'hidden' });

      const saveBtn = page.locator('.read-options .save-garden');
      await saveBtn.waitFor({ state: 'visible', timeout: 3000 });
      assert.equal(await saveBtn.getAttribute('aria-pressed'), 'false');
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320), `${prefix || 'zh'} profile overflow`);

      await saveBtn.click();
      assert.equal(await saveBtn.getAttribute('aria-pressed'), 'true');
      const savedSelector = prefix ? '#saved li a' : '#tasks li a';
      await gardenPage.waitForFunction(
        ({ sel, target }) => [...document.querySelectorAll(sel)].some((a) => a.getAttribute('href') === target),
        { sel: savedSelector, target: `${prefix}plant-monstera.html` }
      );

      // Toggle off removes it from garden tab too
      await saveBtn.click();
      assert.equal(await saveBtn.getAttribute('aria-pressed'), 'false');
      await gardenPage.waitForFunction((sel) => document.querySelectorAll(sel).length === 0, savedSelector);
      await gardenPage.close();

      // 2. Bulb bloom backwards planner + shareable URL hash + invalid hash recovery
      await page.goto(`http://localhost/${prefix}bulb-flower-guide.html#bulb-planner`);
      const bulbForm = page.locator('#bulb-planner');
      await bulbForm.locator('button[type="submit"]').click();
      const bulbOut = bulbForm.locator('output');
      assert.match(await bulbOut.innerText(), /2026-11-01/);
      assert.match(await bulbOut.innerText(), /2027-01-24/);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320), `${prefix || 'zh'} bulb-planner overflow`);

      await bulbForm.locator('select[name="bulb"]').selectOption('tulip');
      await bulbForm.locator('select[name="chilled"]').selectOption('prechilled');
      await bulbForm.locator('button[type="submit"]').click();
      const bulbShare = await bulbForm.locator('input[readonly]').inputValue();
      assert.match(bulbShare, /#bulb-planner\?b=tulip,prechilled,2027-02-14$/);
      await page.goto('about:blank');
      await page.goto(bulbShare);
      assert.equal(await bulbForm.locator('select[name="bulb"]').inputValue(), 'tulip');
      assert.match(await bulbOut.innerText(), /2027-01-24/);

      await page.goto(`http://localhost/${prefix}bulb-flower-guide.html#bulb-planner?b=bad,no,9999-99-99`);
      assert.equal(await bulbForm.locator('.calc-share').isHidden(), true);
      assert.ok((await bulbOut.innerText()).length > 5);

      // 3. Large floor plant space-fit calculator + shareable URL hash + invalid hash recovery
      await page.goto(`http://localhost/${prefix}large-plant-guide.html#space-fit`);
      const spaceForm = page.locator('#space-fit');
      await spaceForm.locator('button[type="submit"]').click();
      const firstLinks = await spaceForm.locator('.calc-results a').evaluateAll((els) => els.map((a) => a.getAttribute('href')));
      assert.ok(firstLinks.includes(`${prefix}plant-fortune.html`), `${prefix || 'zh'} missing Money tree in 80cm fit`);
      assert.ok(!firstLinks.includes(`${prefix}plant-bird-of-paradise.html`), `${prefix || 'zh'} Bird of paradise must not fit 80cm spread`);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320), `${prefix || 'zh'} space-fit overflow`);

      await spaceForm.locator('input[name="width"]').fill('160');
      await spaceForm.locator('button[type="submit"]').click();
      const widerLinks = await spaceForm.locator('.calc-results a').evaluateAll((els) => els.map((a) => a.getAttribute('href')));
      assert.ok(widerLinks.includes(`${prefix}plant-bird-of-paradise.html`), `${prefix || 'zh'} Bird of paradise should fit 120cm spread`);
      const spaceShare = await spaceForm.locator('input[readonly]').inputValue();
      assert.match(spaceShare, /#space-fit\?cm=160,40,240,32$/);

      await page.goto('about:blank');
      await page.goto(spaceShare);
      assert.equal(await spaceForm.locator('input[name="width"]').inputValue(), '160');
      assert.equal(await spaceForm.locator('.calc-results a').count(), widerLinks.length);

      await page.goto(`http://localhost/${prefix}large-plant-guide.html#space-fit?cm=999,0,0,0`);
      assert.equal(await spaceForm.locator('.calc-share').isHidden(), true);
      assert.equal(await spaceForm.locator('.calc-results li').count(), 0);

      assert.deepEqual(errors, [], `${prefix || 'zh'} page errors: ${errors.join('; ')}`);
      await context.close();
      console.log(`${prefix || 'zh'} quick-save & calculators passed`);
    }));
  } finally {
    await browser.close();
  }
})();
