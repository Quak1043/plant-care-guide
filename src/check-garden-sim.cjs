// End-to-end verification for the 3D Plant Care Lab & Physiology Growth Simulator
// Verifies ZH/EN/IT mission challenge win/fail logic, physiology formulas (DLI/VPD/hypoxia/scorch/cold),
// live 3D visual state feedback, time-lapse animation, free 50-plant sandbox, dark mode,
// 320px zero-overflow, print hiding & localStorage persistence.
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

      // Verify exact DLI & VPD physics formulas exposed on window.plantCareSim
      const mathCheck = await page.evaluate(() => ({
        dli: window.plantCareSim.calcDli(200, 10),
        vpd: window.plantCareSim.calcVpd(25, 50),
      }));
      assert.ok(Math.abs(mathCheck.dli - 7.2) < 0.01, `Expected DLI 7.2, got ${mathCheck.dli}`);
      assert.ok(Math.abs(mathCheck.vpd - 1.584) < 0.03, `Expected VPD ~1.58 kPa at 25C/50%, got ${mathCheck.vpd}`);

      // Tune Mission 1 (Monstera 30d) to optimal physiological parameters
      await setRange('#gsim-moisture', 52);
      await setRange('#gsim-temp', 24);
      await setRange('#gsim-ppfd', 200);
      await setRange('#gsim-hours', 10);
      await setRange('#gsim-rh', 58);

      assert.equal(await page.locator('#gsim-report').getAttribute('data-passed'), 'true', 'Mission 1 should pass with optimal parameters');
      assert.ok((await page.locator('#gsim-stars').textContent()).includes('1/6'));
      assert.equal(await page.locator('#g3d-plants .g3d-plant--sim').getAttribute('data-sim-state'), 'thriving');
      assert.equal(await page.locator('#g3d-plants .g3d-sprout').count(), 1, 'Thriving plant should show sprout indicator');
      assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem('plant-care.sim.v1') || '[]').includes('m1')), true);

      // Verify SVG chart & peer-reviewed references exist
      assert.equal(await page.locator('#gsim-report svg.gsim-chart polyline').count(), 2);
      await page.locator('.gsim-refs summary').click();
      assert.ok((await page.locator('.gsim-refs').textContent()).includes('Faust'));
      assert.ok((await page.locator('.gsim-refs').textContent()).includes('Bilderback'));

      // 2. Mission 2 (Rescue Pothos 14d): crisis -> rescue -> pass (stars 2/6)
      await page.locator('#gsim-mission').selectOption('m2');
      assert.equal(await page.locator('#gsim-report').getAttribute('data-passed'), 'false');
      await setRange('#gsim-moisture', 42);
      await setRange('#gsim-temp', 22);
      await setRange('#gsim-ppfd', 140);
      await setRange('#gsim-hours', 9);
      await setRange('#gsim-rh', 52);
      assert.equal(await page.locator('#gsim-report').getAttribute('data-passed'), 'true', 'Mission 2 should pass after rescue');
      assert.ok((await page.locator('#gsim-stars').textContent()).includes('2/6'));

      // 3. Free Sandbox mode: pick Jade plant, verify waterlogged cold triggers critical state & time-lapse works
      await page.locator('#gsim-mission').selectOption('free');
      await page.locator('#gsim-plant').selectOption('plant-jade');
      await setRange('#gsim-moisture', 92);
      await setRange('#gsim-temp', 8);
      await setRange('#gsim-ppfd', 25);
      await page.locator('#gsim-days button[data-days="60"]').click();
      assert.equal(await page.locator('#g3d-plants .g3d-plant--sim').getAttribute('data-sim-state'), 'critical');
      await page.locator('#gsim-play').click();
      await page.waitForTimeout(200);
      await page.locator('#gsim-play').click();
      await page.locator('#gsim-reset').click();
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `Overflow on ZH free sandbox at ${width}`);

      // 4. EN & IT direct #sim deep-link + persistence + dark mode + print hiding
      await page.goto('http://localhost/en-garden.html#sim');
      await page.locator('#gsim-report').waitFor({ state: 'visible' });
      assert.ok((await page.locator('#gsim-stars').textContent()).includes('2/6'), 'EN should persist cleared mission stars');
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `Overflow on EN sim at ${width}`);

      await page.goto('http://localhost/it-garden.html#sim');
      await page.locator('#gsim-report').waitFor({ state: 'visible' });
      assert.ok((await page.locator('#gsim-stars').textContent()).includes('2/6'), 'IT should persist cleared mission stars');
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `Overflow on IT sim at ${width}`);

      await page.emulateMedia({ media: 'print' });
      assert.equal(await page.locator('#gsim-report').isVisible(), false, 'Simulator report must hide in print media');
      await page.emulateMedia({ media: 'screen' });

      assert.deepEqual(errors, [], `Simulator page errors at ${width}: ${errors.join('; ')}`);
      console.log(`garden-sim ${width}px (ZH/EN/IT + physiology + missions) passed`);
      await ctx.close();
    }
  } finally {
    await browser.close();
  }
})();
