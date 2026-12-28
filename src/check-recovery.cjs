// End-to-end verification for the Trilingual Plant Recovery Log v2 (js/recovery.js + css/recovery.css)
// Covers EN visual checks, ZH/IT plant & guide inline trackers, My garden across ZH/EN/IT,
// direct creation, .ics export, JSON backup export & safe merge-import, print archive mode,
// dark mode, 320px zero-overflow, check-in updates, recovered state, deletion & corrupt storage safety.
const { chromium } = require('playwright-core');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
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
      await page.addInitScript(() => {
        window.__rxPrinted = 0;
        window.print = () => { window.__rxPrinted += 1; };
      });
      await page.route('**/*', (r) => {
        const u = new URL(r.request().url());
        const filePath = u.pathname.slice(1) || 'index.html';
        if (u.hostname === 'localhost' && fs.existsSync(filePath)) {
          return r.fulfill({ path: filePath });
        }
        return r.abort();
      });

      // 1. Start a recovery log on EN plant profile (Golden pothos)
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

      // 3. Cross-language continuity: ZH & IT plant/guide pages show inline tracker + shared Pothos record
      await page.goto('http://localhost/plant-pothos.html');
      assert.equal(await page.locator('.rx-plan--inline button.rx-primary').isVisible(), true, `ZH plant inline tracker missing at ${width}`);
      assert.ok((await page.locator('#recovery').textContent()).includes('Golden pothos'), 'ZH pothos should show cross-language recovery log');
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `Overflow on ZH pothos at ${width}`);

      await page.goto('http://localhost/watering-guide.html');
      assert.equal(await page.locator('.rx-plan--inline button.rx-primary').isVisible(), true, `ZH guide inline tracker missing at ${width}`);

      await page.goto('http://localhost/it-plant-pothos.html');
      assert.equal(await page.locator('.rx-plan--inline button.rx-primary').isVisible(), true, `IT plant inline tracker missing at ${width}`);
      assert.ok((await page.locator('#recovery').textContent()).includes('Golden pothos'), 'IT pothos should show cross-language recovery log');
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `Overflow on IT pothos at ${width}`);

      await page.goto('http://localhost/it-watering-guide.html');
      assert.equal(await page.locator('.rx-plan--inline button.rx-primary').isVisible(), true, `IT guide inline tracker missing at ${width}`);

      // 4. Open en-garden.html#recovery: verify both logs, dark mode, JSON export, print archive, .ics
      await page.goto('http://localhost/en-garden.html#recovery');
      await page.evaluate(() => document.documentElement.setAttribute('data-theme', 'dark'));
      const cards = page.locator('#recovery article');
      assert.equal(await cards.count(), 2, 'Expected 2 recovery logs in My garden');
      assert.equal(await page.locator('#recovery a[href*="en-plant-pothos.html"]').count(), 1);
      assert.equal(await page.locator('#recovery a[href*="en-leaf-specks.html"]').count(), 1);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `Overflow on en-garden at ${width}`);

      // 5. Export JSON backup & verify valid payload
      const [jsonDl] = await Promise.all([
        page.waitForEvent('download'),
        page.locator('#rx-export').click(),
      ]);
      const jsonPath = await jsonDl.path();
      const backupObj = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
      assert.equal(backupObj.version, 1);
      assert.equal(backupObj.records.length, 2);

      // 6. Test Print recovery archive mode (reveals #recovery, hides #sitter-sheet)
      await page.locator('#rx-print').click();
      assert.equal(await page.evaluate(() => window.__rxPrinted), 1);
      assert.equal(await page.evaluate(() => document.body.classList.contains('rx-printing')), true);
      await page.emulateMedia({ media: 'print' });
      assert.equal(await page.locator('#recovery').isVisible(), true, 'Recovery archive should be visible in rx-printing mode');
      assert.equal(await page.locator('#sitter-sheet').isVisible(), false, 'Sitter sheet should hide during recovery print');
      await page.emulateMedia({ media: 'screen' });
      await page.evaluate(() => window.dispatchEvent(new Event('afterprint')));
      assert.equal(await page.evaluate(() => document.body.classList.contains('rx-printing')), false);

      // 7. Download .ics for first card & verify intact RFC 5545 fields
      const [icsDl] = await Promise.all([
        page.waitForEvent('download'),
        cards.first().locator('button', { hasText: 'Calendar (.ics)' }).click(),
      ]);
      const icsText = fs.readFileSync(await icsDl.path(), 'utf8');
      assert.ok(icsText.includes('BEGIN:VCALENDAR'));
      assert.match(icsText, /DTSTART;VALUE=DATE:\d{8}/);
      assert.ok(icsText.includes('SUMMARY:Plant review - '));
      assert.ok(icsText.includes('END:VCALENDAR'));

      // 8. Add check-in & mark Recovered
      await cards.first().locator('button.rx-primary').click();
      await page.locator('dialog.rx-modal select[name="state"]').selectOption('Improving');
      await page.locator('dialog.rx-modal textarea[name="note"]').fill('No new specks on paper test.');
      await page.locator('dialog.rx-modal button.rx-primary').click();
      assert.ok((await page.locator('#recovery').textContent()).includes('2 entries · Improving'));

      await page.locator('#recovery article').last().locator('button.rx-primary').click();
      await page.locator('dialog.rx-modal select[name="state"]').selectOption('Recovered');
      assert.equal(await page.locator('dialog.rx-modal input[name="due"]').isDisabled(), true);
      await page.locator('dialog.rx-modal button.rx-primary').click();
      assert.ok((await page.locator('#recovery').textContent()).includes('Recovered'));

      // 9. Delete one record, then restore via safe merge-import (plus verify corrupt import rejected safely)
      page.once('dialog', (d) => d.accept());
      await page.locator('#recovery article').first().locator('button', { hasText: 'Delete' }).click();
      assert.equal(await page.locator('#recovery article').count(), 1);

      const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'rx-test-'));
      const validFile = path.join(tmpDir, 'valid.json');
      const badFile = path.join(tmpDir, 'bad.json');
      fs.writeFileSync(validFile, JSON.stringify(backupObj));
      fs.writeFileSync(badFile, '{not valid json');

      await page.locator('#rx-import-file').setInputFiles(badFile);
      await page.waitForFunction(() => document.querySelector('#rx-status')?.textContent.includes('Invalid backup'));
      assert.equal(await page.locator('#recovery article').count(), 1, 'Corrupt import must not touch existing records');

      await page.locator('#rx-import-file').setInputFiles(validFile);
      await page.waitForFunction(() => document.querySelector('#rx-status')?.textContent.includes('Imported 2'));
      assert.equal(await page.locator('#recovery article').count(), 2, 'Merge-import should restore deleted record without duplicating existing one');
      fs.rmSync(tmpDir, { recursive: true, force: true });

      // 10. ZH & IT My Garden direct "+ New recovery log" creation + localized links at 320px
      await page.goto('http://localhost/garden.html#recovery');
      assert.equal(await page.locator('#recovery article').count(), 2);
      await page.locator('#rx-new').click();
      await page.locator('dialog.rx-modal input[name="plant"]').fill('客厅龟背竹');
      await page.locator('dialog.rx-modal select[name="topic"]').selectOption('yellow');
      await page.locator('dialog.rx-modal textarea[name="note"]').fill('控水并移近散射光窗边');
      await page.locator('dialog.rx-modal button.rx-primary').click();
      assert.equal(await page.locator('#recovery article').count(), 3);
      assert.ok((await page.locator('#recovery').textContent()).includes('客厅龟背竹'));
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `Overflow on ZH garden at ${width}`);

      await page.goto('http://localhost/it-garden.html#recovery');
      assert.equal(await page.locator('#recovery article').count(), 3);
      assert.equal(await page.locator('#recovery a[href*="it-plant-pothos.html#care-case"]').count(), 1);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `Overflow on IT garden at ${width}`);

      // 11. Corrupt storage safety: shows warning without throwing or overwriting
      await page.evaluate(() => localStorage.setItem('plant-care.recovery.v1', '{broken-json'));
      await page.reload();
      assert.ok((await page.locator('#recovery').textContent()).includes('non disponibile'));
      assert.equal(await page.evaluate(() => localStorage.getItem('plant-care.recovery.v1')), '{broken-json');

      assert.deepEqual(errors, [], `Page errors at ${width}: ${errors.join('; ')}`);
      console.log(`recovery ${width}px (ZH/EN/IT + JSON + print) passed`);
      await ctx.close();
    }
  } finally {
    await browser.close();
  }
})();
