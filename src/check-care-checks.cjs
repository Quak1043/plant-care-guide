// Run from the repository root with Node, playwright-core and Chrome.
const fs = require('fs');
const assert = require('node:assert/strict');
const { chromium } = require('playwright-core');

const tools = [
  ['snake-soft', 'snake-check', ([a, b, c]) => { const p = a === 2 ? 3 : a === 0 ? 0 : b === 1 ? 3 : b === 2 ? 2 : 1; return c ? [p, c + 3] : [p]; }],
  ['succulent-collapse', 'succulent-check', ([a, b, c]) => { if (b === 2) return c ? [3, c + 3] : [3]; if (b === 1) return c === 1 ? [4, 3] : c === 2 ? [2, 5] : [2]; const out = a === 0 ? [0] : a === 2 ? [1, 3] : [1]; if (c === 2) out.push(5); else if (c === 1 && a > 0) out.push(4); return out; }],
  ['travel-water', 'travel-check', ([a, b, c]) => { const p = b === 0 ? 0 : (a === 0 || (b === 2 && a === 1)) ? 1 : c === 0 ? 2 : c === 1 ? 3 : 4; return (b !== 0 && a >= 1) ? [p, 5] : [p]; }],
  ['water-cloudy', 'water-cloudy-check', ([a, b, c]) => { const p = (b === 2 || a === 2) ? 3 : b === 1 ? 2 : a === 0 ? 0 : 1; return c ? [p, c + 3] : [p]; }],
  ['orchid-buds', 'orchid-buds-check', ([a, b, c]) => { const p = a === 2 ? 3 : a === 0 ? 0 : b > 0 ? 1 : c === 2 ? 4 : 2; return a === 1 ? [p, 5] : [p]; }],
  ['soil-crust', 'soil-crust-check', ([a, b, c]) => { const p = (a === 2 || b === 2) ? 3 : b === 0 ? 0 : a === 1 ? 1 : 2; return c ? [p, c + 3] : [p]; }],
  ['bathroom-light', 'bathroom-check', ([a, b, c]) => { const p = a === 0 ? 0 : a === 2 ? 3 : b === 0 ? 1 : 2; return c ? [p, c + 3] : [p]; }],
  ['fiddle-leaf-fig-care', 'fiddle-check', ([a, b, c]) => { const p = b === 2 ? 2 : a === 0 ? 0 : a === 1 ? 4 : b === 1 ? 1 : 3; const out = [p]; if (b === 1 && p !== 1) out.push(1); if (c) out.push(5); return out; }],
  ['calathea-care', 'calathea-check', ([a, b, c]) => { if (a === 2) { const out = [4]; if (b === 2) out.push(2); else if (b === 1) out.push(1); if (c === 1) out.push(5); else if (c === 2) out.push(3); return out; } if (a === 0) { const out = b === 2 ? [2, 0] : b === 1 ? [1, 0] : [0]; if (c === 1) out.push(5); else if (c === 2) out.push(3); return out; } const p = b === 1 ? 1 : b === 2 ? 2 : c === 1 ? 5 : c === 2 ? 3 : 4; const out = [p]; if (c === 1 && p !== 5) out.push(5); else if (c === 2 && p !== 3) out.push(3); return out; }],
  ['monstera-support', 'monstera-check', ([a, b, c]) => { const p = a === 2 ? 2 : (a === 1 || b === 1) ? 1 : 0; const out = [p]; if (c === 1) out.push(3); else if (c === 2) out.push(5); if (b === 2) out.push(4); return out; }],
  ['leaf-specks', 'specks-check', ([a, b, c]) => { const p = b === 2 ? 3 : (b === 1 || c === 1) ? 2 : a === 0 ? 0 : a === 2 ? 1 : 4; const out = [p]; if (b === 1 || b === 2 || c === 1) out.push(5); else if (p === 1) out.push(4); return out; }],
  ['phalaenopsis-care', 'phalaenopsis-check', ([a, b, c]) => { const out = [a]; if (b === 1) out.push(3); else if (b === 2) out.push(4); if (c > 0) out.push(5); return out; }],
  ['succulent-summer', 'summer-check', ([a, b, c]) => { if (b === 2) { const out = [3]; if (a === 1) out.push(0); else if (a === 2) out.push(2); if (c === 2) out.push(4); else if (c === 1) out.push(1); return out; } const out = [a === 0 ? 5 : a === 1 ? 0 : 2]; if (b === 1) out.push(3); if (c === 1) out.push(1); else if (c === 2) out.push(4); return out; }],
  ['fern-care-guide', 'fern-check', ([a, b, c]) => { const out = [c === 2 ? 2 : c === 1 ? 1 : b === 0 ? 0 : 5]; out.push(a === 0 ? 4 : 3); return out; }],
  ['air-plant-guide', 'airplant-check', ([a, b, c]) => { if (c === 2) { const out = [5]; if (a >= 1) out.push(1); if (b === 1) out.push(3); return out; } const out = [c === 1 ? 4 : 0]; if (a >= 1) out.push(1); if (b === 1) out.push(3); else if (b === 2 || c === 1) out.push(2); return out; }],
  ['propagation-guide', 'propagation-check', ([a, b, c]) => { const out = [a === 1 ? 0 : (a === 2 || b === 2) ? 3 : b === 1 ? 2 : 1]; if (c === 1) out.push(4); else if (c === 2) out.push(5); return out; }],
  ['lighting-guide', 'lighting-check', ([a, b, c]) => { const out = [a === 0 ? 0 : a === 1 ? 1 : 2]; if (b === 2) out.push(3); if (c === 1) out.push(4); else if (c === 2) out.push(5); return out; }],
  ['hydroponic-guide', 'hydroponic-check', ([a, b, c]) => { if (b === 2 || c === 2) { const out = [2]; if (b === 1) out.push(1); if (c === 2) out.push(4); return out; } const out = [b === 1 ? 1 : 0]; if (a === 0 && c === 1) out.push(3); else if (a === 2) out.push(5); else out.push(4); return out; }],
  ['cactus-guide', 'cactus-check', ([a, b, c]) => { const p = b === 2 ? 3 : b === 1 ? 2 : c === 1 ? 1 : c === 2 ? 4 : 0; const out = [p]; if (c === 1 && p !== 1) out.push(1); else if (c === 2 && p !== 4) out.push(4); if (a === 2 && p !== 0) out.push(0); else if (a === 1 && b === 1) out.push(0); else if (c === 0 && (a === 0 || b === 0)) out.push(5); return out; }],
  ['aquatic-plant-guide', 'aquatic-check', ([a, b, c]) => { const out = [a === 2 ? 2 : a === 1 ? 1 : b === 1 ? 3 : 0]; if (c === 1) out.push(4); else if (c === 2 || b === 2) out.push(5); return out; }],
  ['top10-plants', 'top10-check', ([a, b, c]) => { const out = [b === 2 ? 3 : a === 2 ? 2 : a === 1 ? 1 : 0]; if (c === 1) out.push(4); else if (c === 2) out.push(5); return out; }],
  ['article-detail', 'starter-check', ([a, b, c]) => { const out = [a === 0 ? 0 : b === 2 ? 3 : a === 2 ? 4 : (c === 1 || b === 0) ? 1 : 2]; if (c === 2) out.push(5); return out; }],
  ['araceae-guide', 'araceae-check', ([a, b, c]) => { const out = [b === 1 ? 1 : b === 2 ? 2 : 0]; if (b === 0) out.push(3); else if (b === 1 && a === 1) out.push(3); else if (b === 1 && a === 2) out.push(0); else if (b === 2) out.push(a === 0 ? 3 : 0); if (c === 1) out.push(4); else if (c === 2) out.push(5); return out; }],
  ['bulb-flower-guide', 'bulb-check', ([a, b, c]) => { const out = [a === 0 ? 0 : 1, b === 2 ? 3 : 2]; if (c === 1) out.push(4); else if (c === 2) out.push(5); return out; }],
  ['large-plant-guide', 'large-check', ([a, b, c]) => { const out = [a === 2 ? 1 : 0]; if (b === 1) out.push(2); else if (b === 2) out.push(3); if (c === 1) out.push(4); else if (c === 2) out.push(5); return out; }],
];

(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    await Promise.all(['', 'en-', 'it-'].map(async (l) => {
      const p = await b.newPage({ viewport: { width: 320, height: 844 }, javaScriptEnabled: true, deviceScaleFactor: 2, isMobile: true });
      const errors = [];
      p.on('pageerror', (e) => errors.push(e.message));
      const fallback = await b.newPage({ viewport: { width: 320, height: 844 }, javaScriptEnabled: false });
      for (const page of [p, fallback]) await page.route('**/*', (r) => {
        const u = new URL(r.request().url());
        const path = u.pathname.slice(1);
        if (u.hostname !== 'localhost' || !fs.existsSync(path)) return r.abort();
        return r.fulfill({ path });
      });
      for (const [slug, anchor, expectFn] of tools) {
        const url = 'http://localhost/' + l + slug + '.html#' + anchor;
        await Promise.all([p.goto(url), fallback.goto(url)]);
        const section = fallback.locator('#' + anchor);
        assert.equal(await section.locator('form[hidden]').count(), 1, url);
        const tips = section.locator('[aria-live] p:visible');
        assert.equal(await tips.count(), 6, url);
        assert.ok(await section.locator('form').isHidden(), url);
        assert.ok(await tips.evaluateAll(els => els.every(el =>
          !el.closest('[aria-hidden="true"],[inert]') && el.textContent.trim())), url);
        await p.evaluate(([anchorId, fnSrc]) => {
          const fn = eval('(' + fnSrc + ')');
          const box = document.getElementById(anchorId);
          if (!box || !box.querySelector('form').offsetWidth) throw Error('hidden form ' + anchorId);
          if (document.documentElement.scrollWidth > 320) throw Error('overflow ' + anchorId);
          const inputs = box.querySelectorAll('select');
          const results = [...box.querySelectorAll('[aria-live] p')];
          if (results.length !== 6 || results.some(t => !t.hidden)) throw Error('initial tips ' + anchorId);
          const labels = [...inputs].map(i => i.labels[0]?.firstChild?.textContent.trim());
          if (labels.length !== 3 || labels.some(name => !name) || new Set(labels).size !== 3)
            throw Error('missing or duplicate label ' + anchorId);
          for (const input of inputs) {
            const values = [...input.options].map(o => o.value);
            if (!input.required || input.selectedIndex !== 0 || values.join('|') !== '|0|1|2')
              throw Error('invalid choices ' + anchorId);
          }
          for (let i = 0; i < 27; i++) {
            const choices = [i % 3, Math.floor(i / 3) % 3, Math.floor(i / 9)];
            inputs.forEach((s, j) => { s.value = String(choices[j]); });
            inputs[0].dispatchEvent(new Event('change', { bubbles: true }));
            if (results.some((el) => el.offsetWidth)) throw Error('stale output ' + anchorId);
            box.querySelector('button').click();
            const visible = [...box.querySelectorAll('[aria-live] p')].filter((el) => el.offsetWidth).map((el) => results.indexOf(el));
            const expected = [...fn(choices)];
            if (visible.join(',') !== expected.join(',')) throw Error(anchorId + ' ' + choices + ' got ' + visible + ' want ' + expected);
            if (document.documentElement.scrollWidth > 320) throw Error('overflow after submit ' + anchorId);
          }
        }, [anchor, expectFn.toString()]);
      }
      const gardenUrl = 'http://localhost/' + l + 'garden.html';
      await Promise.all([p.goto(gardenUrl), fallback.goto(gardenUrl)]);
      for (const label of ['detail-choice-label', 'care-month-label', 'care-plant-label']) {
        assert.ok(await fallback.locator('#' + label).isHidden(), gardenUrl + ' empty selector label visible without JS');
        assert.ok(await p.locator('#' + label).isVisible(), gardenUrl + ' selector did not initialize');
      }
      for (const selector of ['detail-choice', 'care-month', 'care-plant']) {
        assert.ok((await p.locator('#' + selector + ' option').count()) > 0, gardenUrl + ' selector has no options');
      }
      assert.ok(await fallback.locator('noscript a').count() >= 3, gardenUrl + ' no-JS links missing');
      assert.ok(await fallback.locator('#care-month').isHidden(), gardenUrl + ' empty month selector visible without JS');

      const repotUrl = 'http://localhost/' + l + 'repotting-guide.html';
      await Promise.all([p.goto(repotUrl), fallback.goto(repotUrl)]);
      for (const id of ['pot-fit', 'soil-volume']) {
        assert.ok(await p.locator('#' + id).isVisible(), repotUrl + ' calculator hidden with JS');
        assert.ok(await fallback.locator('#' + id).isVisible(), repotUrl + ' calculator hidden without JS');
      }
      assert.ok(await fallback.locator('noscript').innerText().then(text => /18 cm|18厘米/.test(text) && /1[,.]9/.test(text)), repotUrl + ' no-JS example missing');

      if (!l) {
        await p.goto('http://localhost/404.html');
        assert.equal(await p.locator('main').count(), 1);
        assert.equal(await p.locator('nav[aria-label="Choose a language"] a').count(), 3);
        assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= 320), '404 page overflows at 320px');
      }
      assert.deepEqual(errors, [], 'pageerrors on ' + (l || 'zh'));
      console.log((l || 'zh-') + ' passed (' + tools.length + ' tools x 27)');
    }));
  } finally {
    await b.close();
  }
})();
