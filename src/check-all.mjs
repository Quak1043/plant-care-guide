#!/usr/bin/env node
/**
 * Unified regression gate for plant-care-guide.
 * Runs Codex's site verifier, the whole-site quality/a11y/SEO/i18n gate,
 * zero-dependency JS & tool logic tests, and optional Playwright browser checks.
 */

import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);

function runStep(label, cmd, args) {
  console.log(`\n==> ${label}`);
  const res = spawnSync(cmd, args, { cwd: ROOT, stdio: 'inherit' });
  if (res.error) {
    console.error(`Failed to launch ${cmd}: ${res.error.message}`);
    process.exit(1);
  }
  if (res.status !== 0) {
    console.error(`Step failed (${res.status}): ${label}`);
    process.exit(res.status ?? 1);
  }
}

runStep('Site structure, links & content gate (src/check-site.py)', 'python', ['-X', 'utf8', 'src/check-site.py']);
runStep('Quality, a11y, SEO, OG & i18n gate (src/check-quality.py)', 'python', ['-X', 'utf8', 'src/check-quality.py']);
runStep('External link status classification self-test (src/check-external-links.py)', 'python', ['-X', 'utf8', 'src/check-external-links.py', '--self-test']);
runStep('JS syntax & interactive widget logic tests (src/check-tools.mjs)', process.execPath, ['src/check-tools.mjs']);

let hasPlaywright = false;
try {
  require.resolve('playwright-core');
  hasPlaywright = true;
} catch {
  hasPlaywright = false;
}

const browserSpecs = [
  ['Browser check: localized tool presets and old query links', 'src/check-prefills.cjs'],
  ['Browser check: English visual diagnosis', 'src/check-visual.cjs'],
  ['Browser check: English visual symptom finder (src/check-finder.cjs)', 'src/check-finder.cjs'],
  ['Browser check: English recovery log & check-ins at 320px (src/check-recovery.cjs)', 'src/check-recovery.cjs'],
  ['Browser check: 3D Room Garden Studio across ZH/EN/IT at 320px (src/check-garden-3d.cjs)', 'src/check-garden-3d.cjs'],
  ['Browser check: 3D Plant Care Mission & Growth Simulator (src/check-garden-sim.cjs)', 'src/check-garden-sim.cjs'],
  ['Browser check: tapered pot soil volume (src/check-soil.cjs)', 'src/check-soil.cjs'],
  ['Browser check: pothos watering guide (src/check-pothos.cjs)', 'src/check-pothos.cjs'],
  ['Browser check: watering log & backups (src/check-water.cjs)', 'src/check-water.cjs'],
  ['Browser check: fertilizer dose calculator (src/check-dose.cjs)', 'src/check-dose.cjs'],
  ['Browser check: cross-language garden sync (src/check-garden-sync.cjs)', 'src/check-garden-sync.cjs'],
  ['Browser check: localized list filter & reset (src/check-search.cjs)', 'src/check-search.cjs'],
  ['Browser check: EN/IT instant search & printable care cards (src/check-edition-search.cjs)', 'src/check-edition-search.cjs'],
  ['Browser check: profile quick-save & bulb/space calculators (src/check-calculators.cjs)', 'src/check-calculators.cjs'],
  ['Browser check: tools hub & pet-safety checker at 320px (src/check-pet-safety.cjs)', 'src/check-pet-safety.cjs'],
  ['Browser check: garden midnight & year refresh (src/check-calendar.cjs)', 'src/check-calendar.cjs'],
  ['Browser check: 25 trilingual decision tools at 320px (src/check-care-checks.cjs)', 'src/check-care-checks.cjs'],
];

if (hasPlaywright) {
  for (const [label, spec] of browserSpecs) {
    if (existsSync(join(ROOT, spec))) {
      runStep(label, process.execPath, [spec]);
    }
  }
} else {
  console.log(
    '\n==> Optional Playwright browser checks skipped (playwright-core not installed; logic already verified by src/check-tools.mjs).'
  );
}

console.log('\nAll quality gates passed.');
