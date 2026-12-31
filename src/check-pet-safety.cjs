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
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      await page.route('**/*', (route) => {
        const u = new URL(route.request().url());
        const file = u.pathname.slice(1) || 'index.html';
        if (u.hostname !== 'localhost' || !fs.existsSync(file)) return route.abort();
        return route.fulfill({ path: file });
      });

      // 1. Free tools hub: layout, counts, embed widget, same-language links, 320px overflow
      await page.goto(`http://localhost/${prefix}tools.html`);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320), `${prefix || 'zh'} tools hub overflow`);
      assert.equal(await page.locator('#calculators .hub-card').count(), 14);
      assert.equal(await page.locator('#planners .hub-card').count(), 14);
      assert.equal(await page.locator('#symptom-checks .hub-checks li').count(), 26);
      await page.locator('#embed-tool').selectOption('humidity');
      const embedVal = await page.locator('#embed-code').inputValue();
      assert.ok(embedVal.includes(`${prefix}humidity.html`) && !embedVal.includes('<script'), `${prefix || 'zh'} embed snippet invalid`);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320), `${prefix || 'zh'} embed widget overflow`);

      // 1b. Trilingual dark-mode toggle persists across reload at 320px
      await page.locator('#themeToggle').click();
      assert.equal(await page.evaluate(() => document.documentElement.getAttribute('data-theme')), 'dark');
      await page.reload();
      assert.equal(await page.evaluate(() => document.documentElement.getAttribute('data-theme')), 'dark');
      await page.locator('#themeToggle').click();
      assert.equal(await page.evaluate(() => document.documentElement.getAttribute('data-theme')), null);

      // 2. Pet-safety checker & safe-swap finder
      await page.goto(`http://localhost/${prefix}pet-safety.html`);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320), `${prefix || 'zh'} pet-safety overflow`);
      assert.equal(await page.locator('#pet-grid .pet-card').count(), 50);
      assert.equal(await page.locator('#pet-swap-panel').isHidden(), true);

      // Search toxic snake plant -> auto-opens safe swaps including parlor palm
      const searchTerm = prefix ? 'Sansevieria' : '虎皮兰';
      await page.locator('#pet-query').fill(searchTerm);
      assert.equal(await page.locator('#pet-grid .pet-card:not([hidden])').count(), 1);
      await page.locator('#pet-swap-panel').waitFor({ state: 'visible', timeout: 3000 });
      const swapLinks = await page.locator('#pet-swap-panel .pet-swap-card').evaluateAll((els) => els.map((a) => a.getAttribute('href')));
      assert.ok(swapLinks.length >= 3, `${prefix || 'zh'} expected >= 3 safe swaps for snake plant`);
      assert.ok(swapLinks.includes(`${prefix}plant-parlor-palm.html`), `${prefix || 'zh'} snake plant swaps should include parlor palm`);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320), `${prefix || 'zh'} swap panel overflow`);

      // Reset filters restores all 50 cards and clears URL params
      await page.locator('#pet-clear').click();
      assert.equal(await page.locator('#pet-grid .pet-card:not([hidden])').count(), 50);
      assert.equal(await page.locator('#pet-swap-panel').isHidden(), true);
      assert.equal(new URL(page.url()).search, '');

      // Click swap button on Monstera -> recommends floor-size pet-safe palms/money tree
      await page.locator('[data-swap-for="plant-monstera"]').click();
      await page.locator('#pet-swap-panel').waitFor({ state: 'visible', timeout: 3000 });
      const monsteraSwaps = await page.locator('#pet-swap-panel .pet-swap-card').evaluateAll((els) => els.map((a) => a.getAttribute('href')));
      assert.ok(monsteraSwaps.includes(`${prefix}plant-fortune.html`), `${prefix || 'zh'} monstera swaps should include money tree`);
      assert.ok(monsteraSwaps.includes(`${prefix}plant-areca-palm.html`), `${prefix || 'zh'} monstera swaps should include areca palm`);

      // Filter by status=safe and verify URL persistence across reload
      await page.locator('[data-pet-status="safe"]').click();
      assert.equal(await page.locator('#pet-grid .pet-card:not([hidden])').count(), 19);
      assert.equal(new URL(page.url()).searchParams.get('status'), 'safe');

      await page.reload();
      assert.equal(await page.locator('#pet-grid .pet-card:not([hidden])').count(), 19);
      assert.equal(await page.locator('[data-pet-status="safe"]').getAttribute('aria-pressed'), 'true');

      // Combine with light=low -> 3 low-light pet-safe plants (parlor palm, moss, cast iron plant)
      await page.locator('[data-pet-light="low"]').click();
      assert.equal(await page.locator('#pet-grid .pet-card:not([hidden])').count(), 3);

      // Invalid URL params gracefully fall back to all 50
      await page.goto(`http://localhost/${prefix}pet-safety.html?status=bogus&light=nope&plant=plant-none`);
      assert.equal(await page.locator('#pet-grid .pet-card:not([hidden])').count(), 50);
      assert.equal(await page.locator('#pet-swap-panel').isHidden(), true);

      // 2b. Home Multi-Plant Pet-Safety Batch Auditor at 320px (add toxic + safe -> verify stats, PNG export & clear)
      await page.locator('[data-audit-id="plant-monstera"]').click();
      await page.locator('[data-audit-id="plant-cast-iron-plant"]').click();
      assert.equal(await page.locator('#pet-audit-panel').isVisible(), true);
      assert.equal(await page.locator('#pet-audit-panel').getAttribute('data-count'), '2');
      assert.equal(await page.locator('#pet-audit-panel').getAttribute('data-toxic'), '1');
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320), `${prefix || 'zh'} pet-audit overflow`);
      await page.locator('#pet-audit-png').click();
      const petAuditPng = await page.evaluate(() => window.lastShareCardDataUrl || '');
      assert.ok(petAuditPng.startsWith('data:image/png;base64,') && petAuditPng.length > 5000, `${prefix || 'zh'} pet-audit PNG export failed`);
      await page.locator('#pet-audit-clear').click();
      assert.equal(await page.locator('#pet-audit-panel').isHidden(), true);

      // 3. Plant profile depth section + pre-filled tool strip + clickable FAQs + safe-swap link at 320px
      await page.goto(`http://localhost/${prefix}plant-monstera.html`);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320), `${prefix || 'zh'} monstera depth overflow`);
      assert.equal(await page.locator('#care-deep .plant-tool-strip a').count(), 5);
      assert.equal(await page.locator('#care-deep .depth-card').count(), 3);
      assert.equal(await page.locator('#plant-faq details.faq').count(), 3);
      await page.locator('#plant-faq details.faq summary').first().click();
      assert.equal(await page.locator('#plant-faq details.faq').first().evaluate((el) => el.open), true);
      assert.ok((await page.locator('.depth-swaps a').count()) >= 3, `${prefix || 'zh'} toxic plant should show safe swap links`);

      // 4. Window-light & room plant matcher at 320px: hemisphere flip, pet-safe filter & URL reload
      await page.goto(`http://localhost/${prefix}window-light.html`);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320), `${prefix || 'zh'} window-light overflow`);
      assert.equal(await page.locator('#wl-band').getAttribute('data-band'), 'bright');
      await page.locator('#wl-dir').selectOption('north');
      await page.locator('#wl-dist').selectOption('mid');
      assert.equal(await page.locator('#wl-band').getAttribute('data-band'), 'growlight');
      await page.locator('#wl-hemisphere').selectOption('south');
      await page.locator('#wl-dist').selectOption('sill');
      assert.equal(await page.locator('#wl-band').getAttribute('data-band'), 'bright');
      await page.locator('#wl-pet').selectOption('safe');
      const safeUrls = await page.locator('#wl-results a.wl-match-card').evaluateAll((els) => els.map((a) => a.getAttribute('href')));
      assert.ok(safeUrls.length >= 3 && !safeUrls.includes(`${prefix}plant-aloe.html`), `${prefix || 'zh'} pet-safe filter must exclude toxic aloe`);
      await page.reload();
      assert.equal(await page.locator('#wl-hemisphere').inputValue(), 'south');
      assert.equal(await page.locator('#wl-pet').inputValue(), 'safe');
      await page.locator('#wl-reset').click();
      assert.equal(new URL(page.url()).search, '');

      // 5. Guide 10-second verdict card + depth section + checklist + clickable FAQs at 320px
      await page.goto(`http://localhost/${prefix}lighting-guide.html`);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320), `${prefix || 'zh'} lighting-guide depth overflow`);
      assert.equal(await page.locator('.guide-tldr').count(), 1);
      assert.ok((await page.locator('.guide-tldr__cta a').count()) >= 1, `${prefix || 'zh'} guide-tldr missing direct tool link`);
      assert.equal(await page.locator('#guide-deep .guide-checklist li').count(), 3);
      assert.equal(await page.locator('#guide-faq details.faq').count(), 3);
      await page.locator('#guide-faq details.faq summary').first().click();
      assert.equal(await page.locator('#guide-faq details.faq').first().evaluate((el) => el.open), true);

      // 6. Interactive Symptom & Pest Diagnosis Wizard at 320px
      await page.goto(`http://localhost/${prefix}diagnose.html`);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320), `${prefix || 'zh'} diagnose overflow`);
      assert.equal(await page.locator('#diag-result').getAttribute('data-primary'), 'check_soil_first');
      await page.locator('#diag-group').selectOption('aroid');
      await page.locator('#diag-soil').selectOption('wet');
      assert.equal(await page.locator('#diag-result').getAttribute('data-primary'), 'overwater_rot');
      assert.equal(await page.locator('#diag-result .diag-card').count(), 2);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320), `${prefix || 'zh'} diagnose result overflow`);
      await page.reload();
      assert.equal(await page.locator('#diag-group').inputValue(), 'aroid');
      assert.equal(await page.locator('#diag-soil').inputValue(), 'wet');
      assert.equal(await page.locator('#diag-result').getAttribute('data-primary'), 'overwater_rot');
      await page.locator('#diag-symptom').selectOption('pests');
      assert.equal(await page.locator('#diag-result').getAttribute('data-primary'), 'pests_mites_thrips');
      await page.locator('#diag-reset').click();
      assert.equal(new URL(page.url()).search, '');
      await page.locator('#diag-faq details.faq summary').first().click();
      assert.equal(await page.locator('#diag-faq details.faq').first().evaluate((el) => el.open), true);

      // 7. 12-Month Seasonal Care Calendar at 320px (hemisphere flip, focus, reload, reset)
      await page.goto(`http://localhost/${prefix}calendar.html`);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320), `${prefix || 'zh'} calendar overflow`);
      await page.locator('#cal-month').selectOption('1');
      assert.equal(await page.locator('#cal-spotlight').getAttribute('data-season'), 'winter');
      await page.locator('#cal-hemisphere').selectOption('south');
      assert.equal(await page.locator('#cal-spotlight').getAttribute('data-season'), 'summer');
      await page.locator('#cal-focus').selectOption('pet');
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320), `${prefix || 'zh'} calendar spotlight overflow`);
      await page.reload();
      assert.equal(await page.locator('#cal-hemisphere').inputValue(), 'south');
      assert.equal(await page.locator('#cal-month').inputValue(), '1');
      assert.equal(await page.locator('#cal-focus').inputValue(), 'pet');
      assert.equal(await page.locator('#cal-spotlight').getAttribute('data-season'), 'summer');
      await page.locator('#cal-ics-year').click();
      const calIcs = await page.evaluate(() => window.lastCalendarIcs || '');
      assert.equal((calIcs.match(/BEGIN:VEVENT/g) || []).length, 12, `${prefix || 'zh'} calendar 12-month .ics must have 12 events`);
      assert.ok(calIcs.includes('RRULE:FREQ=YEARLY') && calIcs.includes('plant-care-south-pet-01@plant-care-guide.xyz'), `${prefix || 'zh'} calendar .ics must preserve hemisphere & focus`);
      await page.locator('#cal-reset').click();
      assert.equal(new URL(page.url()).search, '');
      await page.locator('#cal-faq details.faq summary').first().click();
      assert.equal(await page.locator('#cal-faq details.faq').first().evaluate((el) => el.open), true);

      // 8. Potting Mix Recipe Generator at 320px (presets, pot quick-fill, climate shift, reload, reset)
      await page.goto(`http://localhost/${prefix}soil-mix.html`);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320), `${prefix || 'zh'} soil-mix overflow`);
      assert.equal(await page.locator('#sm-result').getAttribute('data-preset'), 'aroid');
      assert.equal(await page.locator('#sm-result').getAttribute('data-drain-pct'), '25');
      await page.locator('#sm-climate').selectOption('humid');
      assert.equal(await page.locator('#sm-result').getAttribute('data-drain-pct'), '35');
      await page.locator('#sm-preset').selectOption('succulent');
      await page.locator('#sm-pot').selectOption('12');
      assert.equal(await page.locator('#sm-volume').inputValue(), '12');
      assert.equal(await page.locator('#sm-result').getAttribute('data-drain-pct'), '75');
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320), `${prefix || 'zh'} soil-mix result overflow`);
      await page.reload();
      assert.equal(await page.locator('#sm-preset').inputValue(), 'succulent');
      assert.equal(await page.locator('#sm-volume').inputValue(), '12');
      assert.equal(await page.locator('#sm-climate').inputValue(), 'humid');
      await page.locator('#sm-png').click();
      const smPng = await page.evaluate(() => window.lastShareCardDataUrl || '');
      assert.ok(smPng.startsWith('data:image/png;base64,') && smPng.length > 5000, `${prefix || 'zh'} soil-mix PNG export failed`);
      // Multi-pot batch shopping list: add 2 pots -> verify combined litres, reload persistence & clear
      await page.locator('#sm-add-batch').click();
      await page.locator('#sm-preset').selectOption('aroid');
      await page.locator('#sm-pot').selectOption('6');
      await page.locator('#sm-add-batch').click();
      assert.equal(await page.locator('#sm-batch').isVisible(), true);
      assert.equal(await page.locator('#sm-batch').getAttribute('data-pots'), '2');
      assert.equal(await page.locator('#sm-batch').getAttribute('data-litres'), '18');
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320), `${prefix || 'zh'} soil-mix batch overflow`);
      await page.locator('#sm-batch-clear').click();
      assert.equal(await page.locator('#sm-batch').isHidden(), true);
      await page.locator('#sm-reset').click();
      assert.equal(new URL(page.url()).search, '');
      await page.locator('#sm-faq details.faq summary').first().click();
      assert.equal(await page.locator('#sm-faq details.faq').first().evaluate((el) => el.open), true);

      // 9. 40-Plant Watering Schedule Calculator at 320px (species, terracotta vs winter, .ics, reload, reset)
      await page.goto(`http://localhost/${prefix}watering-calc.html`);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320), `${prefix || 'zh'} watering-calc overflow`);
      await page.locator('#wc-plant').selectOption('plant-monstera');
      const baseMin = Number(await page.locator('#wc-result').getAttribute('data-min-days'));
      await page.locator('#wc-season').selectOption('rest');
      await page.locator('#wc-light').selectOption('low');
      const winterMin = Number(await page.locator('#wc-result').getAttribute('data-min-days'));
      assert.ok(winterMin > baseMin, `${prefix || 'zh'} winter low-light must stretch interval (${winterMin} vs ${baseMin})`);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320), `${prefix || 'zh'} watering-calc result overflow`);
      await page.reload();
      assert.equal(await page.locator('#wc-plant').inputValue(), 'plant-monstera');
      assert.equal(await page.locator('#wc-season').inputValue(), 'rest');
      await page.locator('#wc-ics').click();
      const icsText = await page.evaluate(() => window.lastWateringIcs || '');
      assert.ok(icsText.includes('BEGIN:VCALENDAR') && icsText.includes('RRULE:FREQ=DAILY;INTERVAL='), `${prefix || 'zh'} watering-calc .ics generation failed`);
      await page.locator('#wc-png').click();
      const wcPng = await page.evaluate(() => window.lastShareCardDataUrl || '');
      assert.ok(wcPng.startsWith('data:image/png;base64,') && wcPng.length > 5000, `${prefix || 'zh'} watering-calc PNG export failed`);
      await page.locator('#wc-reset').click();
      assert.equal(new URL(page.url()).search, '');
      await page.locator('#wc-faq details.faq summary').first().click();
      assert.equal(await page.locator('#wc-faq details.faq').first().evaluate((el) => el.open), true);

      // 10. Side-by-Side 40-Plant Comparison Tool at 320px (matchup preset, swap, reload, reset)
      await page.goto(`http://localhost/${prefix}compare.html`);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320), `${prefix || 'zh'} compare overflow`);
      assert.equal(await page.locator('#cmp-result').getAttribute('data-a'), 'plant-monstera');
      assert.equal(await page.locator('#cmp-result').getAttribute('data-b'), 'plant-pothos');
      await page.locator('.cmp-preset-btn[data-a="plant-snake"][data-b="plant-zz"]').click();
      assert.equal(await page.locator('#cmp-result').getAttribute('data-a'), 'plant-snake');
      assert.equal(await page.locator('#cmp-result').getAttribute('data-b'), 'plant-zz');
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320), `${prefix || 'zh'} compare result overflow`);
      await page.locator('#cmp-swap').click();
      assert.equal(await page.locator('#cmp-result').getAttribute('data-a'), 'plant-zz');
      await page.reload();
      assert.equal(await page.locator('#cmp-a').inputValue(), 'plant-zz');
      assert.equal(await page.locator('#cmp-b').inputValue(), 'plant-snake');
      await page.locator('#cmp-png').click();
      const cmpPng = await page.evaluate(() => window.lastShareCardDataUrl || '');
      assert.ok(cmpPng.startsWith('data:image/png;base64,') && cmpPng.length > 5000, `${prefix || 'zh'} compare PNG export failed`);
      await page.locator('#cmp-reset').click();
      assert.equal(new URL(page.url()).search, '');
      await page.locator('#cmp-faq details.faq summary').first().click();
      assert.equal(await page.locator('#cmp-faq details.faq').first().evaluate((el) => el.open), true);

      // 11. 5-Step Houseplant Finder Quiz at 320px (strict ASPCA filter, compare-top-2 CTA, reload, reset)
      await page.goto(`http://localhost/${prefix}quiz.html`);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320), `${prefix || 'zh'} quiz overflow`);
      assert.equal(await page.locator('#qz-result .qz-card').count(), 3);
      await page.locator('#qz-pet').selectOption('safe');
      await page.locator('#qz-light').selectOption('low');
      const cardPets = await page.locator('#qz-result .qz-card').evaluateAll((els) => els.map((e) => e.dataset.pet));
      assert.ok(cardPets.length === 3 && cardPets.every((v) => v === 'safe'), `${prefix || 'zh'} quiz pet-safe filter leaked non-safe species: ${cardPets}`);
      assert.equal(await page.locator('#qz-result').getAttribute('data-top'), 'plant-parlor-palm');
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320), `${prefix || 'zh'} quiz result overflow`);
      await page.reload();
      assert.equal(await page.locator('#qz-pet').inputValue(), 'safe');
      assert.equal(await page.locator('#qz-light').inputValue(), 'low');
      assert.equal(await page.locator('#qz-result .qz-card img').count(), 3);
      assert.doesNotMatch(await page.locator('#qz-result').innerText(), /\d+%/);
      if (prefix === 'en-') {
        const tips = await page.locator('.qz-placement').allTextContents();
        assert.equal(new Set(tips).size, 3);
      }
      const cmpHref = await page.locator('.qz-compare-cta a').getAttribute('href');
      assert.ok(cmpHref && cmpHref.startsWith(`${prefix}compare.html#prefill?a=plant-parlor-palm&b=`), `${prefix || 'zh'} unexpected compare CTA: ${cmpHref}`);
      await page.locator('#qz-png').click();
      const qzPng = await page.evaluate(() => window.lastShareCardDataUrl || '');
      assert.ok(qzPng.startsWith('data:image/png;base64,') && qzPng.length > 5000, `${prefix || 'zh'} quiz PNG export failed`);
      await page.locator('#qz-reset').click();
      assert.equal(new URL(page.url()).search, '');
      await page.locator('#qz-faq details.faq summary').first().click();
      assert.equal(await page.locator('#qz-faq details.faq').first().evaluate((el) => el.open), true);

      await page.goto('http://localhost/' + cmpHref);
      const pair = new URLSearchParams(cmpHref.split('?')[1]);
      for (const key of ['a','b']) {
        assert.equal(await page.locator('#cmp-' + key).inputValue(), pair.get(key));
        assert.equal(await page.locator('#cmp-result').getAttribute('data-' + key), pair.get(key));
      }

      // 11b. LED Grow-Light Distance & Daily Hours Calculator at 320px
      await page.goto(`http://localhost/${prefix}grow-light.html`);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320), `${prefix || 'zh'} grow-light overflow`);
      assert.equal(await page.locator('#gl-result').getAttribute('data-status'), 'optimal');
      await page.locator('#gl-plant').selectOption('low');
      await page.locator('#gl-lamp').selectOption('panel');
      await page.locator('#gl-dist').fill('15');
      assert.equal(await page.locator('#gl-result').getAttribute('data-status'), 'too-close');
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320), `${prefix || 'zh'} grow-light result overflow`);
      await page.reload();
      assert.equal(await page.locator('#gl-lamp').inputValue(), 'panel');
      assert.equal(await page.locator('#gl-dist').inputValue(), '15');
      await page.locator('#gl-png').click();
      const glPng = await page.evaluate(() => window.lastShareCardDataUrl || '');
      assert.ok(glPng.startsWith('data:image/png;base64,') && glPng.length > 5000, `${prefix || 'zh'} grow-light PNG export failed`);
      await page.locator('#gl-reset').click();
      assert.equal(new URL(page.url()).search, '');
      await page.locator('#gl-faq details.faq summary').first().click();
      assert.equal(await page.locator('#gl-faq details.faq').first().evaluate((el) => el.open), true);

      // 11c. Indoor Humidity & VPD Risk Calculator at 320px (C/F toggle, radiator dry risk, PNG card, reload, reset)
      await page.goto(`http://localhost/${prefix}humidity.html`);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320), `${prefix || 'zh'} humidity overflow`);
      await page.locator('#hm-group').selectOption('ferns');
      await page.locator('#hm-rh').fill('32');
      await page.locator('#hm-air').selectOption('radiator');
      assert.equal(await page.locator('#hm-result').getAttribute('data-status'), 'critical-dry');
      await page.locator('#hm-unit').selectOption('f');
      assert.equal(await page.locator('#hm-temp').inputValue(), '72');
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320), `${prefix || 'zh'} humidity result overflow`);
      await page.reload();
      assert.equal(await page.locator('#hm-group').inputValue(), 'ferns');
      assert.equal(await page.locator('#hm-unit').inputValue(), 'f');
      assert.equal(await page.locator('#hm-air').inputValue(), 'radiator');
      await page.locator('#hm-png').click();
      const hmPng = await page.evaluate(() => window.lastShareCardDataUrl || '');
      assert.ok(hmPng.startsWith('data:image/png;base64,') && hmPng.length > 5000, `${prefix || 'zh'} humidity PNG export failed`);
      await page.locator('#hm-reset').click();
      assert.equal(new URL(page.url()).search, '');
      await page.locator('#hm-faq details.faq summary').first().click();
      assert.equal(await page.locator('#hm-faq details.faq').first().evaluate((el) => el.open), true);

      // 11d. 47-Plant Propagation & Rooting Timeline Planner at 320px
      await page.goto(`http://localhost/${prefix}propagate.html`);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320), `${prefix || 'zh'} propagate overflow`);
      assert.equal(await page.locator('#pr-result').getAttribute('data-method'), 'water');
      await page.locator('#pr-plant').selectOption('plant-parlor-palm');
      await page.locator('#pr-method').selectOption('leaf');
      assert.equal(await page.locator('#pr-result').getAttribute('data-mismatch'), '1');
      await page.locator('#pr-switch-best').click();
      assert.equal(await page.locator('#pr-result').getAttribute('data-mismatch'), '0');
      assert.equal(await page.locator('#pr-method').inputValue(), 'division');
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320), `${prefix || 'zh'} propagate result overflow`);
      await page.reload();
      assert.equal(await page.locator('#pr-plant').inputValue(), 'plant-parlor-palm');
      assert.equal(await page.locator('#pr-method').inputValue(), 'division');
      await page.locator('#pr-png').click();
      const prPng = await page.evaluate(() => window.lastShareCardDataUrl || '');
      assert.ok(prPng.startsWith('data:image/png;base64,') && prPng.length > 5000, `${prefix || 'zh'} propagate PNG export failed`);
      await page.locator('#pr-reset').click();
      assert.equal(new URL(page.url()).search, '');
      await page.locator('#pr-faq details.faq summary').first().click();
      assert.equal(await page.locator('#pr-faq details.faq').first().evaluate((el) => el.open), true);

      // 11e. Repotting Readiness & Safe Pot-Size Scorer at 320px
      await page.goto(`http://localhost/${prefix}repot-check.html`);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320), `${prefix || 'zh'} repot-check overflow`);
      assert.equal(await page.locator('#rc-result').getAttribute('data-verdict'), 'ready');
      await page.locator('#rc-health').selectOption('rot');
      assert.equal(await page.locator('#rc-result').getAttribute('data-verdict'), 'emergency');
      await page.reload();
      assert.equal(await page.locator('#rc-health').inputValue(), 'rot');
      await page.locator('#rc-png').click();
      const rcPng = await page.evaluate(() => window.lastShareCardDataUrl || '');
      assert.ok(rcPng.startsWith('data:image/png;base64,') && rcPng.length > 5000, `${prefix || 'zh'} repot-check PNG export failed`);
      await page.locator('#rc-reset').click();
      assert.equal(new URL(page.url()).search, '');

      // 11f. Fertiliser & NPK Planner at 320px
      await page.goto(`http://localhost/${prefix}feed-calc.html`);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320), `${prefix || 'zh'} feed-calc overflow`);
      assert.equal(await page.locator('#fc-result').getAttribute('data-action'), 'feed');
      await page.locator('#fc-group').selectOption('carnivorous');
      assert.equal(await page.locator('#fc-result').getAttribute('data-action'), 'never');
      await page.reload();
      assert.equal(await page.locator('#fc-group').inputValue(), 'carnivorous');
      await page.locator('#fc-png').click();
      const fcPng = await page.evaluate(() => window.lastShareCardDataUrl || '');
      assert.ok(fcPng.startsWith('data:image/png;base64,') && fcPng.length > 5000, `${prefix || 'zh'} feed-calc PNG export failed`);
      await page.locator('#fc-reset').click();
      assert.equal(new URL(page.url()).search, '');

      // 11g. Vacation & Travel Survival Planner at 320px
      await page.goto(`http://localhost/${prefix}vacation.html`);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320), `${prefix || 'zh'} vacation overflow`);
      assert.equal(await page.locator('#vc-result').getAttribute('data-tier'), 'solo');
      await page.locator('#vc-trip').selectOption('two');
      await page.locator('#vc-group').selectOption('thirsty');
      await page.locator('#vc-pot').selectOption('terracotta');
      assert.equal(await page.locator('#vc-result').getAttribute('data-tier'), 'sitter');
      await page.reload();
      assert.equal(await page.locator('#vc-group').inputValue(), 'thirsty');
      await page.locator('#vc-png').click();
      const vcPng = await page.evaluate(() => window.lastShareCardDataUrl || '');
      assert.ok(vcPng.startsWith('data:image/png;base64,') && vcPng.length > 5000, `${prefix || 'zh'} vacation PNG export failed`);
      await page.locator('#vc-reset').click();
      assert.equal(new URL(page.url()).search, '');

      // 11h. Indoor Pest Identifier & Safe Treatment Matrix at 320px (clue filter, / shortcut, PNG export, reload, reset)
      await page.goto(`http://localhost/${prefix}pests.html`);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320), `${prefix || 'zh'} pests overflow`);
      assert.equal(await page.locator('#ps-grid .ps-card').count(), 7);
      assert.equal(await page.locator('#ps-result').getAttribute('data-pest'), 'fungus-gnats');
      await page.locator('#ps-clue').selectOption('webbing');
      assert.equal(await page.locator('#ps-grid .ps-card:not([hidden])').count(), 1);
      assert.equal(await page.locator('#ps-result').getAttribute('data-pest'), 'spider-mites');
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320), `${prefix || 'zh'} pests result overflow`);
      await page.reload();
      assert.equal(await page.locator('#ps-clue').inputValue(), 'webbing');
      assert.equal(await page.locator('#ps-result').getAttribute('data-pest'), 'spider-mites');
      await page.locator('#ps-png').click();
      const psPng = await page.evaluate(() => window.lastShareCardDataUrl || '');
      assert.ok(psPng.startsWith('data:image/png;base64,') && psPng.length > 5000, `${prefix || 'zh'} pests PNG export failed`);
      await page.locator('#ps-reset').click();
      assert.equal(new URL(page.url()).search, '');
      assert.equal(await page.locator('#ps-grid .ps-card:not([hidden])').count(), 7);
      // Verify global "/" keyboard quick-search focuses #ps-query
      await page.locator('h1').click();
      await page.keyboard.press('/');
      assert.equal(await page.evaluate(() => document.activeElement && document.activeElement.id), 'ps-query');
      await page.locator('#ps-faq details.faq summary').first().click();
      assert.equal(await page.locator('#ps-faq details.faq').first().evaluate((el) => el.open), true);

      // 11i. Room-by-Room Houseplant Finder & Microclimate Planner at 320px
      await page.goto(`http://localhost/${prefix}rooms.html`);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320), `${prefix || 'zh'} rooms overflow`);
      assert.equal(await page.locator('#rm-result').getAttribute('data-room'), 'bedroom');
      await page.locator('#rm-room').selectOption('hallway');
      await page.locator('#rm-pet').selectOption('safe');
      const hallwayPets = await page.locator('#rm-result .wl-match-card').evaluateAll((els) => els.map((e) => e.dataset.pet));
      assert.ok(hallwayPets.length >= 2 && hallwayPets.every((v) => v === 'safe'), `${prefix || 'zh'} rooms pet-safe filter leaked non-safe plants: ${hallwayPets}`);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320), `${prefix || 'zh'} rooms result overflow`);
      await page.reload();
      assert.equal(await page.locator('#rm-room').inputValue(), 'hallway');
      assert.equal(await page.locator('#rm-pet').inputValue(), 'safe');
      await page.locator('#rm-png').click();
      const rmPng = await page.evaluate(() => window.lastShareCardDataUrl || '');
      assert.ok(rmPng.startsWith('data:image/png;base64,') && rmPng.length > 5000, `${prefix || 'zh'} rooms PNG export failed`);
      await page.locator('#rm-reset').click();
      assert.equal(new URL(page.url()).search, '');
      await page.locator('#rm-faq details.faq summary').first().click();
      assert.equal(await page.locator('#rm-faq details.faq').first().evaluate((el) => el.open), true);

      // 11j. New Plant 30-Day Acclimation & Quarantine Planner at 320px
      await page.goto(`http://localhost/${prefix}acclimate.html`);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320), `${prefix || 'zh'} acclimate overflow`);
      assert.equal(await page.locator('#ac-result').getAttribute('data-verdict'), 'wait');
      await page.locator('#ac-state').selectOption('soggy');
      await page.locator('#ac-pets').selectOption('pets');
      assert.equal(await page.locator('#ac-result').getAttribute('data-verdict'), 'emergency');
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320), `${prefix || 'zh'} acclimate result overflow`);
      await page.reload();
      assert.equal(await page.locator('#ac-state').inputValue(), 'soggy');
      assert.equal(await page.locator('#ac-pets').inputValue(), 'pets');
      await page.locator('#ac-png').click();
      const acPng = await page.evaluate(() => window.lastShareCardDataUrl || '');
      assert.ok(acPng.startsWith('data:image/png;base64,') && acPng.length > 5000, `${prefix || 'zh'} acclimate PNG export failed`);
      await page.locator('#ac-reset').click();
      assert.equal(new URL(page.url()).search, '');
      await page.locator('#ac-faq details.faq summary').first().click();
      assert.equal(await page.locator('#ac-faq details.faq').first().evaluate((el) => el.open), true);

      // 11k. Homepage authority proof bar & 320px zero-overflow check
      await page.goto(`http://localhost/${prefix}index.html`);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320), `${prefix || 'zh'} homepage overflow`);
      assert.equal(await page.locator('.proof-bar .proof-item').count(), 4);

      // 12. Category depth guide + trust pages at 320px (zero thin pages & zero overflow)
      await page.goto(`http://localhost/${prefix}category-air-plant.html`);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320), `${prefix || 'zh'} category-air-plant overflow`);
      assert.equal(await page.locator('#cat-guide .depth-card').count(), 2);
      assert.ok((await page.locator('#cat-guide .plant-tool-strip a').count()) >= 4, `${prefix || 'zh'} category tool strip missing links`);
      assert.equal(await page.locator('#cat-faq details.faq').count(), 2);
      await page.locator('#cat-faq details.faq summary').first().click();
      assert.equal(await page.locator('#cat-faq details.faq').first().evaluate((el) => el.open), true);

      for (const trust of ['about.html', 'contact.html', 'credits.html', 'privacy.html']) {
        await page.goto(`http://localhost/${prefix}${trust}`);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320), `${prefix || 'zh'} ${trust} overflow`);
      }

      // 13. Newly added high-demand species at 320px (50-species milestone)
      for (const sp of ['plant-peace-lily.html', 'plant-christmas-cactus.html', 'plant-heartleaf-philodendron.html', 'plant-prayer-plant.html', 'plant-string-of-hearts.html', 'plant-anthurium.html', 'plant-cast-iron-plant.html']) {
        await page.goto(`http://localhost/${prefix}${sp}`);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320), `${prefix || 'zh'} ${sp} overflow`);
        assert.equal(await page.locator('#care-deep .depth-card').count(), 3);
        assert.equal(await page.locator('#plant-faq details.faq').count(), 3);
      }

      assert.deepEqual(errors, [], `${prefix || 'zh'} page errors: ${errors.join('; ')}`);
      await context.close();
      console.log(`${prefix || 'zh'} tools hub, quiz, compare, watering-calc, soil-mix, diagnose, calendar & pet-safety passed`);
    }));
  } finally {
    await browser.close();
  }
})();
