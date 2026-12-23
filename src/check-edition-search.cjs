// Run from the repository root with Node, playwright-core and Chrome.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const { chromium } = require('playwright-core');

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    await Promise.all(['en', 'it'].map(async (lang) => {
      const page = await browser.newPage({
        viewport: { width: 320, height: 844 },
        javaScriptEnabled: true,
        deviceScaleFactor: 2,
        isMobile: true,
      });
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      await page.route('**/*', (route) => {
        const u = new URL(route.request().url());
        const file = u.pathname.slice(1) || 'index.html';
        if (u.hostname !== 'localhost' || !fs.existsSync(file)) return route.abort();
        return route.fulfill({ path: file });
      });

      await page.goto(`http://localhost/${lang}-index.html`);
      const input = page.locator('form.findplant input[type="search"]');
      const results = page.locator('#edition-search-results');
      assert.equal(await results.isHidden(), true);

      // Search botanical name (plant + guide/tool hits)
      await input.fill('Epipremnum');
      await results.waitFor({ state: 'visible', timeout: 3000 });
      const pothosHrefs = await page.locator('.edition-search-item').evaluateAll((els) => els.map((a) => a.getAttribute('href')));
      assert.ok(pothosHrefs.includes(`${lang}-plant-pothos.html`), `${lang}: missing pothos profile hit`);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320), `${lang}: overflow with search dropdown open`);

      // Search interactive tool / guide keyword (impossible with old plant-only search)
      await input.fill(lang === 'it' ? 'concime' : 'fertiliser');
      await page.waitForFunction(
        (prefix) => [...document.querySelectorAll('.edition-search-item')].some((a) => a.getAttribute('href') === `${prefix}-fertilizer-guide.html#dose`),
        lang
      );
      const kinds = await page.locator('.edition-search-kind').allTextContents();
      assert.ok(kinds.some((k) => k === (lang === 'it' ? 'Strumento' : 'Tool')), `${lang}: missing Tool badge`);
      assert.ok(kinds.some((k) => k === (lang === 'it' ? 'Guida' : 'Guide')), `${lang}: missing Guide badge`);

      // Keyboard navigation & Escape close
      await input.press('ArrowDown');
      assert.equal(await input.getAttribute('aria-activedescendant'), 'edition-search-option-0');
      await input.press('Escape');
      assert.equal(await results.isHidden(), true);

      // Empty query shows graceful empty state + browse link
      await input.fill('xyzzy-no-match');
      await results.waitFor({ state: 'visible', timeout: 3000 });
      assert.equal(await page.locator('.edition-search-empty').count(), 1);
      const allHref = await page.locator('.edition-search-all').getAttribute('href');
      assert.equal(allHref, `care-${lang}.html?q=xyzzy-no-match`);

      // Print care card on plant profile + @media print verification
      await page.addInitScript(() => {
        window.__printed = 0;
        window.print = () => { window.__printed += 1; };
      });
      await page.goto(`http://localhost/${lang}-plant-pothos.html`);
      const printBtn = page.locator('.read-options .print-card');
      await printBtn.waitFor({ state: 'visible', timeout: 3000 });
      assert.equal(await page.locator('.sitter-card-note').isVisible(), false, `${lang}: sitter card must be hidden on screen`);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320), `${lang}: profile overflow at 320px`);
      await printBtn.click();
      assert.equal(await page.evaluate(() => window.__printed), 1, `${lang}: print button did not call window.print()`);

      await page.emulateMedia({ media: 'print' });
      assert.equal(await page.locator('.sitter-card-note').isVisible(), true, `${lang}: sitter card must appear in print media`);
      assert.equal(await page.locator('.mast').isVisible(), false, `${lang}: header mast must hide in print media`);
      assert.equal(await page.locator('.read-options').isVisible(), false, `${lang}: read-options must hide in print media`);
      await page.emulateMedia({ media: 'screen' });

      // Garden print button & dynamic printable sitter handbook
      await page.goto(`http://localhost/${lang}-garden.html`);
      await page.locator('#first').selectOption(`${lang === 'it' ? 'plant-pothos' : 'plant-pothos'}`);
      await page.locator('#plan button[type="submit"], #plan button:not([type="button"])').first().click();
      await page.locator('#sitter-sheet .sitter-card').first().waitFor({ state: 'attached', timeout: 3000 });
      assert.equal(await page.locator('#sitter-sheet').isVisible(), false, `${lang}: sitter sheet must hide on screen`);
      await page.locator('#garden-print').click();
      assert.equal(await page.evaluate(() => window.__printed), 1, `${lang}: garden print button did not call window.print()`);
      await page.emulateMedia({ media: 'print' });
      assert.equal(await page.locator('#sitter-sheet').isVisible(), true, `${lang}: sitter sheet must show in print media`);
      assert.equal(await page.locator('#sitter-sheet .sitter-card').count(), 1, `${lang}: sitter sheet should contain 1 saved card`);
      await page.emulateMedia({ media: 'screen' });

      assert.deepEqual(errors, [], `${lang} page errors: ${errors.join('; ')}`);
      console.log(`${lang} edition search, print card & PWA verified`);
    }));

    // Chinese plant profile print card & garden print button at 320px
    const zh = await browser.newPage({
      viewport: { width: 320, height: 844 },
      javaScriptEnabled: true,
      deviceScaleFactor: 2,
      isMobile: true,
    });
    const zhErrors = [];
    zh.on('pageerror', (e) => zhErrors.push(e.message));
    await zh.addInitScript(() => {
      window.__printed = 0;
      window.print = () => { window.__printed += 1; };
    });
    await zh.route('**/*', (route) => {
      const u = new URL(route.request().url());
      const file = u.pathname.slice(1) || 'index.html';
      if (u.hostname !== 'localhost' || !fs.existsSync(file)) return route.abort();
      return route.fulfill({ path: file });
    });
    await zh.goto('http://localhost/plant-pothos.html');
    await zh.locator('.read-options .print-card').waitFor({ state: 'visible', timeout: 3000 });
    assert.equal(await zh.locator('.sitter-card-note').isVisible(), false);
    assert.ok(await zh.evaluate(() => document.documentElement.scrollWidth <= 320));
    await zh.locator('.read-options .print-card').click();
    assert.equal(await zh.evaluate(() => window.__printed), 1);
    await zh.emulateMedia({ media: 'print' });
    assert.equal(await zh.locator('.sitter-card-note').isVisible(), true);
    assert.equal(await zh.locator('.mast').isVisible(), false);
    await zh.emulateMedia({ media: 'screen' });

    // Chinese homepage multi-word tool search (#globalSearch)
    await zh.goto('http://localhost/index.html');
    const zhInput = zh.locator('#globalSearch');
    await zhInput.fill('球根 计算器');
    await zh.waitForFunction(
      () => [...document.querySelectorAll('#searchResults a.result-item')].some((a) => a.getAttribute('href') === 'bulb-flower-guide.html#bulb-planner'),
      null,
      { timeout: 3000 }
    );
    await zhInput.fill('大盆 空间');
    await zh.waitForFunction(
      () => [...document.querySelectorAll('#searchResults a.result-item')].some((a) => a.getAttribute('href') === 'large-plant-guide.html#space-fit'),
      null,
      { timeout: 3000 }
    );
    assert.ok(await zh.evaluate(() => document.documentElement.scrollWidth <= 320));

    await zh.goto('http://localhost/garden.html');
    await zh.locator('#loading').waitFor({ state: 'hidden' });
    await zh.locator('#when').fill('2027-03-10');
    await zh.locator('#schedule button').click();
    await zh.locator('#sitter-sheet .sitter-card').first().waitFor({ state: 'attached', timeout: 3000 });
    assert.equal(await zh.locator('#sitter-sheet').isVisible(), false);
    await zh.locator('#garden-print').click();
    assert.equal(await zh.evaluate(() => window.__printed), 1);
    await zh.emulateMedia({ media: 'print' });
    assert.equal(await zh.locator('#sitter-sheet').isVisible(), true);
    assert.equal(await zh.locator('#sitter-sheet .sitter-card').count(), 1);
    await zh.emulateMedia({ media: 'screen' });
    assert.deepEqual(zhErrors, [], `zh page errors: ${zhErrors.join('; ')}`);
    console.log('zh search tools, print care card & garden sitter handbook verified');
  } finally {
    await browser.close();
  }
})();
