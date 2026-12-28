// End-to-end verification for the English Plant Recovery Log (js/recovery.js + css/recovery.css)
// Covers plant profiles, guides, leaf-specks, en-garden.html#recovery, .ics export, dark mode,
// 320px zero-overflow, check-in updates, recovered state, deletion, and corrupt storage safety.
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
        acceptDownloads: true,
      });
      const page = await ctx.newPage();
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      page.setDefaultTimeout(5000);
      await page.route('**/*', (r) => {
        const u = new URL(r.request().url());
        const filePath = u.pathname.slice(1);
        if (u.hostname === 'localhost' && filePath && fs.existsSync(filePath)) {
          return r.fulfill({ path: filePath });
        }
        return r.abort();
      });

      // 1. Start a recovery log on a plant profile (Pothos)
      await page.goto('http://localhost/en-plant-pothos.html#visual-check');
      await page.evaluate(() => localStorage.clear());
      await page.reload();
      const firstCase = page.locator('#visual-check .vc-case').first();
      await firstCase.locator(':scope > summary').click();
      const firstBranch = firstCase.locator('details').first();
      await firstBranch.locator('summary').click();
      const trackBtn = firstBranch.locator('.rx-plan button.rx-primary');
      assert.equal(await trackBtn.isVisible(), true, `Track recovery button hidden at ${width}`);
      assert.ok((await trackBtn.boundingBox()).height >= 44, `Track button < 44px at ${width}`);
      await trackBtn.click();

      const modal = page.locator('dialog.rx-modal');
      assert.equal(await modal.evaluate((d) => d.open), true, 'Modal did not open');
      assert.equal(await modal.locator('input[name="plant"]').inputValue(), 'Golden pothos');
      await modal.locator('textarea[name="note"]').fill('Trimmed bare runner and moved near east window.');
      await modal.locator('button.rx-primary').click();
      assert.equal(await modal.evaluate((d) => d.open), false, 'Modal did not close on save');

      const journal = page.locator('#recovery');
      assert.equal(await journal.isVisible(), true);
      assert.ok((await journal.textContent()).includes('Check-in saved'));
      assert.ok((await journal.textContent()).includes('Golden pothos'));
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `Overflow on pothos at ${width}`);

      // 2. Start a second recovery log on en-leaf-specks.html (#yellow-spots)
      await page.goto('http://localhost/en-leaf-specks.html#yellow-spots');
      const leafRow = page.locator('#yellow-spots > details').first();
      await leafRow.locator('summary').click();
      await leafRow.locator('.rx-plan button.rx-primary').click();
      await page.locator('dialog.rx-modal input[name="plant"]').fill('Desk English Ivy');
      await page.locator('dialog.rx-modal textarea[name="note"]').fill('Isolated on hallway shelf.');
      await page.locator('dialog.rx-modal button.rx-primary').click();
      assert.ok((await page.locator('#recovery').textContent()).includes('Desk English Ivy'));
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `Overflow on leaf-specks at ${width}`);

      // 3. Verify guide page injects .rx-plan cleanly
      await page.goto('http://localhost/en-watering-guide.html#visual-check');
      const guideCase = page.locator('#visual-check .vc-case').first();
      await guideCase.locator(':scope > summary').click();
      await guideCase.locator('details').first().locator('summary').click();
      assert.equal(await guideCase.locator('.rx-plan button.rx-primary').first().isVisible(), true);

      // 4. Open en-garden.html#recovery and verify both logs, check-in update, .ics download, dark mode & delete
      await page.goto('http://localhost/en-garden.html#recovery');
      await page.evaluate(() => document.documentElement.setAttribute('data-theme', 'dark'));
      const cards = page.locator('#recovery article');
      assert.equal(await cards.count(), 2, 'Expected 2 recovery logs in My garden');
      assert.equal(await page.locator('#recovery a[href*="en-plant-pothos.html"]').count(), 1);
      assert.equal(await page.locator('#recovery a[href*="en-leaf-specks.html"]').count(), 1);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `Overflow on garden at ${width}`);

      // 5. Download .ics for the first card and validate intact RFC 5545 fields
      const [download] = await Promise.all([
        page.waitForEvent('download'),
        cards.first().locator('button', { hasText: 'Calendar (.ics)' }).click(),
      ]);
      const icsPath = await download.path();
      const icsText = fs.readFileSync(icsPath, 'utf8');
      assert.ok(icsText.includes('BEGIN:VCALENDAR'), 'Missing BEGIN:VCALENDAR');
      assert.match(icsText, /DTSTART;VALUE=DATE:\d{8}/, 'DTSTART line was broken');
      assert.ok(icsText.includes('SUMMARY:Plant review - '), 'Missing SUMMARY');
      assert.ok(icsText.includes('END:VCALENDAR'), 'Missing END:VCALENDAR');

      // 6. Add a follow-up check-in and mark second card as Recovered
      await cards.first().locator('button.rx-primary').click();
      await page.locator('dialog.rx-modal select[name="state"]').selectOption('Improving');
      await page.locator('dialog.rx-modal textarea[name="note"]').fill('No new specks on paper test.');
      await page.locator('dialog.rx-modal button.rx-primary').click();
      assert.ok((await page.locator('#recovery').textContent()).includes('2 entries · Improving'));

      await page.locator('#recovery article').last().locator('button.rx-primary').click();
      await page.locator('dialog.rx-modal select[name="state"]').selectOption('Recovered');
      assert.equal(await page.locator('dialog.rx-modal input[name="due"]').isDisabled(), true, 'Due date should disable when Recovered');
      await page.locator('dialog.rx-modal button.rx-primary').click();
      assert.ok((await page.locator('#recovery').textContent()).includes('Recovered'));

      // 7. Delete one record via confirm dialog
      page.once('dialog', (d) => d.accept());
      await page.locator('#recovery article').first().locator('button', { hasText: 'Delete' }).click();
      assert.equal(await page.locator('#recovery article').count(), 1);

      // 8. Corrupt storage safety: shows warning without throwing or overwriting
      await page.evaluate(() => localStorage.setItem('plant-care.recovery.v1', '{broken-json'));
      await page.reload();
      assert.ok((await page.locator('#recovery').textContent()).includes('Storage unavailable'));
      assert.equal(await page.evaluate(() => localStorage.getItem('plant-care.recovery.v1')), '{broken-json');

      assert.deepEqual(errors, [], `Page errors at ${width}: ${errors.join('; ')}`);
      console.log(`recovery ${width}px passed`);
      await ctx.close();
    }
  } finally {
    await browser.close();
  }
})();
