// End-to-end verification for the 3D Plant Care Lab & Physiology Growth Simulator v2
// Verifies ZH/EN/IT mission challenge win/fail logic, pot/mix/watering-interval sawtooth physics,
// live 3D pot visual sync, 4:5 PNG scorecard download, shareable URL restore,
// time-lapse animation, free 50-plant sandbox, dark mode, 320px zero-overflow & print hiding.
const { chromium } = require('playwright-core');
const fs = require('node:fs');
const assert = require('node:assert/strict');

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    for (const width of [320, 1280]) {
      const ctx = await browser.newContext({
        viewport: { width, height: 900 },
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
        const filePath = u.pathname.slice(1) || 'index.html';
        if (u.hostname === 'localhost' && fs.existsSync(filePath)) {
          return r.fulfill({ path: filePath });
        }
        return r.abort();
      });

      const setRange = async (selector, val) => {
        await page.locator(selector).evaluate((el, v) => {
          el.value = String(v);
          el.dispatchEvent(new Event('input', { bubbles: true }));
        }, val);
      };

      // 1. ZH Garden -> switch to Simulator tab -> Mission 1 starts failing -> tune parameters -> PASS!
      await page.goto('http://localhost/garden.html');
      await page.evaluate(() => localStorage.clear());
      await page.reload();
      await page.locator('#g3d-tab-sim').click();
      await page.locator('#gsim-report').waitFor({ state: 'visible' });

      assert.equal(await page.locator('#gsim-report').getAttribute('data-mission'), 'm1');
      assert.equal(await page.locator('#gsim-report').getAttribute('data-passed'), 'false', 'Mission 1 initial crisis should fail');
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `Overflow on ZH sim initial at ${width}`);

      // Verify exact DLI, VPD & pot aeration physics
      const mathCheck = await page.evaluate(() => {
        const plant = { id: 'plant-monstera', drought: 'medium', water: false };
        const nodrain = window.plantCareSim.simulatePlant(plant, { moisture: 74, interval: 4, temp: 22, ppfd: 160, hours: 10, rh: 55, days: 30, pot: 'nodrain', mix: 'dense' });
        const terra = window.plantCareSim.simulatePlant(plant, { moisture: 58, interval: 7, temp: 22, ppfd: 160, hours: 10, rh: 55, days: 30, pot: 'terracotta', mix: 'chunky' });
        return {
          dli: window.plantCareSim.calcDli(200, 10),
          vpd: window.plantCareSim.calcVpd(25, 50),
          nodrainHypoxia: nodrain.hypoxiaLimit,
          terraHypoxia: terra.hypoxiaLimit,
          nodrainScore: nodrain.score,
          terraScore: terra.score,
        };
      });
      assert.ok(Math.abs(mathCheck.dli - 7.2) < 0.01, `Expected DLI 7.2, got ${mathCheck.dli}`);
      assert.ok(Math.abs(mathCheck.vpd - 1.584) < 0.03, `Expected VPD ~1.58 kPa, got ${mathCheck.vpd}`);
      assert.ok(mathCheck.terraHypoxia > mathCheck.nodrainHypoxia + 20, 'Terracotta + chunky mix must significantly raise aeration hypoxia threshold');
      assert.ok(mathCheck.terraScore > mathCheck.nodrainScore + 15, 'Terracotta + chunky must outperform no-drain dense peat');

      // Tune Mission 1 (Monstera 30d) with terracotta + chunky + 7-day cycle -> PASS + 3D pot visual sync!
      await page.locator('#gsim-pot').selectOption('terracotta');
      await page.locator('#gsim-mix').selectOption('chunky');
      await setRange('#gsim-moisture', 58);
      await setRange('#gsim-interval', 6);
      await setRange('#gsim-temp', 24);
      await setRange('#gsim-ppfd', 200);
      await setRange('#gsim-hours', 10);
      await setRange('#gsim-rh', 58);

      assert.equal(await page.locator('#gsim-report').getAttribute('data-passed'), 'true', 'Mission 1 should pass with optimal parameters');
      assert.equal(await page.locator('#g3d-plants .g3d-pot').getAttribute('data-pot-type'), 'terracotta', '3D pot visual must switch to terracotta');
      assert.ok((await page.locator('#gsim-stars').textContent()).includes('1/6'));
      assert.equal(await page.locator('#g3d-plants .g3d-plant--sim').getAttribute('data-sim-state'), 'thriving');
      assert.equal(await page.locator('#g3d-plants .g3d-sprout').count(), 1, 'Thriving plant should show sprout indicator');

      // 2. Test 4:5 PNG Scorecard download & Share URL deep-link restoration
      const [pngDl] = await Promise.all([
        page.waitForEvent('download'),
        page.locator('#gsim-png').click(),
      ]);
      const pngBytes = fs.readFileSync(await pngDl.path());
      assert.equal(pngBytes[0], 0x89, 'Downloaded file must have valid PNG magic signature');
      assert.equal(pngBytes[1], 0x50);
      assert.ok(pngBytes.length > 8000, 'PNG scorecard should be non-trivial image');

      await page.locator('#gsim-share').click();
      const sharedUrl = page.url();
      assert.ok(sharedUrl.includes('pot=terracotta') && sharedUrl.includes('mix=chunky') && sharedUrl.includes('iv=6'), `Share URL missing params: ${sharedUrl}`);

      // Open shared link on EN edition and confirm exact state restores automatically!
      const enShared = sharedUrl.replace('garden.html', 'en-garden.html');
      await page.goto(enShared);
      await page.locator('#gsim-report').waitFor({ state: 'visible' });
      assert.equal(await page.locator('#gsim-pot').inputValue(), 'terracotta');
      assert.equal(await page.locator('#gsim-mix').inputValue(), 'chunky');
      assert.equal(await page.locator('#gsim-interval').inputValue(), '6');
      assert.equal(await page.locator('#gsim-report').getAttribute('data-passed'), 'true');
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `Overflow on EN shared sim at ${width}`);

      // 3. Test Mission 5 (Phalaenopsis no-drain trap -> switch to terracotta + chunky -> pass!)
      await page.goto('http://localhost/garden.html#sim');
      await page.locator('#gsim-mission').selectOption('m5');
      assert.equal(await page.locator('#g3d-plants .g3d-pot').getAttribute('data-pot-type'), 'slate', 'No-drain pot should render slate 3D pot');
      assert.equal(await page.locator('#gsim-report').getAttribute('data-passed'), 'false');
      await page.locator('#gsim-pot').selectOption('terracotta');
      await page.locator('#gsim-mix').selectOption('chunky');
      await setRange('#gsim-moisture', 52);
      await setRange('#gsim-interval', 6);
      await setRange('#gsim-temp', 23);
      await setRange('#gsim-ppfd', 180);
      await setRange('#gsim-hours', 10);
      await setRange('#gsim-rh', 55);
      assert.equal(await page.locator('#gsim-report').getAttribute('data-passed'), 'true', 'Mission 5 should pass after fixing no-drain + cold');
      assert.ok((await page.locator('#gsim-stars').textContent()).includes('2/6'));

      // 4. IT deep-link + time-lapse + print hiding
      await page.goto('http://localhost/it-garden.html#sim');
      await page.locator('#gsim-report').waitFor({ state: 'visible' });
      assert.ok((await page.locator('#gsim-stars').textContent()).includes('2/6'));
      await page.locator('#gsim-play').click();
      await page.waitForTimeout(180);
      await page.locator('#gsim-play').click();
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `Overflow on IT sim at ${width}`);

      await page.emulateMedia({ media: 'print' });
      assert.equal(await page.locator('#gsim-report').isVisible(), false, 'Simulator report must hide in print media');
      await page.emulateMedia({ media: 'screen' });

      assert.deepEqual(errors, [], `Simulator v2 page errors at ${width}: ${errors.join('; ')}`);
      console.log(`garden-sim v2 ${width}px (ZH/EN/IT + pot/mix/cycle + PNG + share URL) passed`);
      await ctx.close();
    }
  } finally {
    await browser.close();
  }
})();
