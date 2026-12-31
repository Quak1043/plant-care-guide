#!/usr/bin/env node
/**
 * Zero-dependency JS syntax & interactive tool behavioral regression suite.
 * Runs with Node.js >= 18 (no Playwright required).
 */

import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

/* ---------------------------------------------------------- 1. Syntax check */

function checkSyntax(dir, ext) {
  const files = readdirSync(join(ROOT, dir)).filter((f) => f.endsWith(ext)).sort();
  for (const file of files) {
    const res = spawnSync(process.execPath, ['--check', join(ROOT, dir, file)], {
      encoding: 'utf8',
    });
    if (res.status !== 0) {
      throw new Error(`Syntax check failed for ${dir}/${file}:\n${res.stderr}`);
    }
  }
  return files.length;
}

const jsCount = checkSyntax('js', '.js');
const mjsCount = checkSyntax('src', '.mjs');
{
  const res = spawnSync(process.execPath, ['--check', join(ROOT, 'sw.js')], { encoding: 'utf8' });
  if (res.status !== 0) throw new Error(`Syntax check failed for sw.js:\n${res.stderr}`);
}

/* --------------------------------------------------------- Minimal DOM mock */

class MockEvent {
  constructor(type, opts = {}) {
    this.type = type;
    this.bubbles = Boolean(opts.bubbles);
    this.key = opts.key || '';
    this.defaultPrevented = false;
  }
  preventDefault() {
    this.defaultPrevented = true;
  }
}

class MockElement {
  constructor(tag, props = {}) {
    this.tagName = tag.toUpperCase();
    this.id = props.id || '';
    this.name = props.name || '';
    this.type = props.type || '';
    this.className = props.className || '';
    this.attrs = new Map(Object.entries(props.attrs || {}));
    this.dataset = Object.assign({}, props.dataset || {});
    this.children = [];
    this.parent = null;
    this.listeners = new Map();
    this.hidden = Boolean(props.hidden);
    this.disabled = false;
    this.checked = Boolean(props.checked);
    this.required = Boolean(props.required);
    this.readOnly = Boolean(props.readOnly);
    this.href = props.href || '';
    this.placeholder = props.placeholder || '';
    this.value = props.value !== undefined ? String(props.value) : '';
    this.textContent = props.textContent || '';
    this.innerHTML = '';
    this.options = [];
    this.selectedIndex = 0;
    this.focused = false;
    this.selected = false;
    this.scrolled = false;
    this.open = false;
    this.validityOk = true;
  }
  get valueAsNumber() {
    return this.value === '' ? NaN : Number(this.value);
  }
  get childElementCount() {
    return this.children.length;
  }
  get lastElementChild() {
    return this.children[this.children.length - 1] || null;
  }
  get elements() {
    const list = this.querySelectorAll('input,select,textarea,button');
    for (const el of list) {
      if (el.name) list[el.name] = el;
    }
    return list;
  }
  append(...nodes) {
    for (const n of nodes) {
      if (typeof n === 'string') {
        this.textContent += n;
      } else if (n) {
        const existing = this.children.indexOf(n);
        if (existing >= 0) this.children.splice(existing, 1);
        n.parent = this;
        this.children.push(n);
      }
    }
  }
  before(...nodes) {
    if (!this.parent) return;
    const idx = this.parent.children.indexOf(this);
    if (idx < 0) return;
    for (const n of nodes) {
      if (n && typeof n !== 'string') n.parent = this.parent;
    }
    this.parent.children.splice(idx, 0, ...nodes.filter((n) => n && typeof n !== 'string'));
  }
  after(...nodes) {
    if (!this.parent) return;
    const idx = this.parent.children.indexOf(this);
    if (idx < 0) return;
    for (const n of nodes) {
      if (n && typeof n !== 'string') n.parent = this.parent;
    }
    this.parent.children.splice(idx + 1, 0, ...nodes.filter((n) => n && typeof n !== 'string'));
  }
  contains(node) {
    let cur = node;
    while (cur) {
      if (cur === this) return true;
      cur = cur.parent;
    }
    return false;
  }
  closest(selector) {
    let cur = this;
    while (cur) {
      if (cur.matches(selector)) return cur;
      cur = cur.parent;
    }
    return null;
  }
  add(opt) {
    this.options.push(opt);
    if (this.options.length === 1) {
      this.selectedIndex = 0;
      this.value = String(opt.value);
    }
  }
  replaceChildren(...nodes) {
    this.children = [];
    this.options = [];
    this.textContent = '';
    for (const n of nodes) {
      if (typeof n === 'string') {
        this.textContent += n;
      } else if (n && n.tagName === 'OPTION') {
        this.options.push(n);
      } else if (n) {
        n.parent = this;
        this.children.push(n);
      }
    }
    if (this.options.length > 0) {
      this.selectedIndex = 0;
      this.value = String(this.options[0].value);
    }
  }
  setAttribute(k, v) {
    this.attrs.set(k, String(v));
  }
  getAttribute(k) {
    return this.attrs.has(k) ? this.attrs.get(k) : null;
  }
  removeAttribute(k) {
    this.attrs.delete(k);
  }
  contains(node) {
    if (node === this) return true;
    return this.children.some((c) => c.contains(node));
  }
  addEventListener(type, fn) {
    if (!this.listeners.has(type)) this.listeners.set(type, []);
    this.listeners.get(type).push(fn);
  }
  dispatchEvent(event) {
    event.target = this;
    const direct = this['on' + event.type];
    if (typeof direct === 'function') direct.call(this, event);
    for (const fn of this.listeners.get(event.type) || []) {
      fn.call(this, event);
    }
    if (event.bubbles && this.parent) this.parent.dispatchEvent(event);
    return !event.defaultPrevented;
  }
  click() {
    if (typeof this.onclick === 'function') this.onclick(new MockEvent('click'));
    for (const fn of this.listeners.get('click') || []) fn.call(this, new MockEvent('click'));
  }
  focus() {
    this.focused = true;
  }
  select() {
    this.selected = true;
  }
  scrollIntoView() {
    this.scrolled = true;
  }
  checkValidity() {
    if (!this.validityOk) return false;
    if (this.tagName === 'FORM') {
      return this.querySelectorAll('input').every((inp) => {
        if (inp.type !== 'number') return true;
        const n = inp.valueAsNumber;
        if (!Number.isFinite(n)) return false;
        const min = inp.getAttribute('min');
        const max = inp.getAttribute('max');
        if (min !== null && n < Number(min)) return false;
        if (max !== null && n > Number(max)) return false;
        return true;
      });
    }
    return true;
  }
  reportValidity() {
    return this.checkValidity();
  }
  matches(selector) {
    return selector.split(',').some((part) => {
      const s = part.trim();
      if (!s) return false;
      if (s === '.read-options button[aria-pressed]') {
        return this.tagName === 'BUTTON' && this.attrs.has('aria-pressed') && this.parent && this.parent.className.split(/\s+/).includes('read-options');
      }
      if (s === '.read-options .print-card') {
        return this.className.split(/\s+/).includes('print-card') && this.parent && this.parent.className.split(/\s+/).includes('read-options');
      }
      if (s === '.read-options .save-garden') {
        return this.className.split(/\s+/).includes('save-garden') && this.parent && this.parent.className.split(/\s+/).includes('read-options');
      }
      if (s === '.read-options .save-garden-status') {
        return this.className.split(/\s+/).includes('save-garden-status') && this.parent && this.parent.className.split(/\s+/).includes('read-options');
      }
      if (s.startsWith('#')) return this.id === s.slice(1);
      if (s.startsWith('.')) return this.className.split(/\s+/).includes(s.slice(1));
      if (s === 'input[type=number]') return this.tagName === 'INPUT' && this.type === 'number';
      if (s === 'input[readonly]') return this.tagName === 'INPUT' && this.readOnly;
      if (s === '[data-decision]') return Boolean(this.dataset.decision);
      if (s === '[data-pet-status]') return Boolean(this.dataset.petStatus);
      if (s === '[data-pet-light]') return Boolean(this.dataset.petLight);
      if (s === '[aria-live]') return this.attrs.has('aria-live');
      if (s === '[aria-live] p') {
        return this.tagName === 'P' && this.parent && this.parent.attrs.has('aria-live');
      }
      if (s === 'form.findplant') return this.tagName === 'FORM' && this.className.split(/\s+/).includes('findplant');
      if (s === 'input[type="search"]') return this.tagName === 'INPUT' && this.type === 'search';
      if (s === 'a.edition-search-item') return this.tagName === 'A' && this.className.split(/\s+/).includes('edition-search-item');
      const attrEq = s.match(/^\[([a-z0-9-]+)="([^"]*)"\]$/i);
      if (attrEq) return this.attrs.get(attrEq[1]) === attrEq[2];
      const attrOnly = s.match(/^\[([a-z0-9-]+)\]$/i);
      if (attrOnly) return this.attrs.has(attrOnly[1]);
      return this.tagName === s.toUpperCase();
    });
  }
  querySelectorAll(selector) {
    const out = [];
    const walk = (node) => {
      for (const child of node.children) {
        if (child.matches(selector)) out.push(child);
        walk(child);
      }
    };
    walk(this);
    return out;
  }
  querySelector(selector) {
    return this.querySelectorAll(selector)[0] || null;
  }
}

function makeSandbox(lang, rootNode, { url = 'https://plant-care-guide.xyz/repotting-guide.html', storage = {} } = {}) {
  const store = new Map(Object.entries(storage));
  const loc = new URL(url);
  const winListeners = new Map();
  const doc = {
    documentElement: { lang },
    activeElement: null,
    getElementById(id) {
      return rootNode.id === id ? rootNode : rootNode.querySelector('#' + id);
    },
    querySelector(sel) {
      return rootNode.matches(sel) ? rootNode : rootNode.querySelector(sel);
    },
    querySelectorAll(sel) {
      return rootNode.querySelectorAll(sel);
    },
    createElement(tag) {
      return new MockElement(tag);
    },
    addEventListener(type, fn) {
      if (!winListeners.has('doc:' + type)) winListeners.set('doc:' + type, []);
      winListeners.get('doc:' + type).push(fn);
    },
  };
  const win = {
    document: doc,
    location: loc,
    Event: MockEvent,
    Option: function Option(text, value) {
      const o = new MockElement('option', { value: value ?? text, textContent: text });
      o.text = text;
      return o;
    },
    FormData: class FormData {
      constructor(form) {
        this._entries = form
          .querySelectorAll('input,select,textarea')
          .filter((el) => el.name)
          .map((el) => [el.name, el.value]);
      }
      [Symbol.iterator]() {
        return this._entries[Symbol.iterator]();
      }
    },
    localStorage: {
      getItem: (k) => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => store.set(k, String(v)),
    },
    URL,
    URLSearchParams,
    Blob,
    Intl,
    Date,
    Number,
    Math,
    JSON,
    Array,
    Object,
    Set,
    Map,
    Error,
    console,
    setTimeout,
    MutationObserver: class {
      observe() {}
      disconnect() {}
    },
    addEventListener(type, fn) {
      if (!winListeners.has(type)) winListeners.set(type, []);
      winListeners.get(type).push(fn);
    },
    history: {
      state: null,
      replaceState(_s, _t, u) {
        loc.href = String(u);
      },
    },
    dispatchWindowEvent(type, extra = {}) {
      const ev = Object.assign(new MockEvent(type), extra);
      for (const fn of winListeners.get(type) || []) fn(ev);
    },
  };
  win.window = win;
  return { context: vm.createContext(win), win, store };
}

function runScript(relPath, context) {
  const code = readFileSync(join(ROOT, relPath), 'utf8');
  vm.runInContext(code, context, { filename: relPath });
}

/* ------------------------------------------------- 2. Test js/pot-fit.js */

for (const lang of ['zh-CN', 'en', 'it']) {
  const root = new MockElement('main');
  const fit = new MockElement('form', { id: 'pot-fit' });
  const ball = new MockElement('input', { name: 'ball', type: 'number', value: '12', attrs: { min: '0.1' } });
  const pot = new MockElement('input', { name: 'pot', type: 'number', value: '14', attrs: { min: '0.1' } });
  const fitOut = new MockElement('output');
  fit.append(ball, pot, fitOut);

  const soil = new MockElement('form', { id: 'soil-volume' });
  const defaults = [18, 12, 15, 10, 10];
  const dims = defaults.map((v, j) =>
    new MockElement('input', {
      name: 'dim' + j,
      type: 'number',
      value: String(v),
      attrs: { min: j < 3 ? '0.1' : '0', max: '500' },
    })
  );
  const soilOut = new MockElement('output');
  const panel = new MockElement('div', { hidden: true });
  const share = new MockElement('input', { readOnly: true });
  panel.append(share);
  soil.append(...dims, soilOut, panel);
  root.append(fit, soil);

  const { context, win } = makeSandbox(lang, root, {
    url: `https://plant-care-guide.xyz/${lang === 'zh-CN' ? '' : lang + '-'}repotting-guide.html`,
  });
  runScript('js/pot-fit.js', context);

  // Clearance: positive, zero, negative, invalid/NaN
  fit.dispatchEvent(new MockEvent('submit'));
  assert.match(fitOut.value, /1/);
  pot.value = '12';
  fit.dispatchEvent(new MockEvent('submit'));
  assert.ok(fitOut.value.length > 0 && !/NaN/.test(fitOut.value));
  pot.value = '10';
  fit.dispatchEvent(new MockEvent('submit'));
  assert.ok(fitOut.value.length > 0 && !/NaN/.test(fitOut.value));
  pot.value = '';
  fit.dispatchEvent(new MockEvent('submit'));
  assert.equal(fitOut.value, '', `NaN guard failed for pot-fit (${lang})`);

  // Soil volume: default 1.90 L, oversized ball error, empty pot 2.69 L + share URL restore
  soil.dispatchEvent(new MockEvent('submit'));
  assert.match(soilOut.value, /1[.,]90 L/, `Default soil volume failed (${lang}): ${soilOut.value}`);
  assert.equal(panel.hidden, false);
  assert.match(share.value, /#soil-volume\?cm=18,12,15,10,10$/);

  dims[3].value = '16';
  soil.dispatchEvent(new MockEvent('input'));
  assert.equal(panel.hidden, true);
  soil.dispatchEvent(new MockEvent('submit'));
  assert.ok(!/ L$/.test(soilOut.value), `Oversized root ball should reject (${lang})`);

  dims[3].value = '0';
  dims[4].value = '0';
  soil.dispatchEvent(new MockEvent('submit'));
  assert.match(soilOut.value, /2[.,]69 L/, `Empty pot volume failed (${lang}): ${soilOut.value}`);
  const savedHash = new URL(share.value).hash;

  // Restore valid hash via hashchange
  dims[0].value = '10';
  win.location.hash = savedHash;
  win.dispatchWindowEvent('hashchange');
  assert.match(soilOut.value, /2[.,]69 L/, `Hash restore failed (${lang})`);

  // Malformed shared measurements must clear stale inputs & show localized error
  for (const badHash of ['#soil-volume?cm=18,12,0,0,0', '#soil-volume?cm=999,12,15,0,0', '#soil-volume?cm=bad']) {
    win.location.hash = badHash;
    win.dispatchWindowEvent('hashchange');
    assert.equal(panel.hidden, true, `Share panel must stay hidden on malformed hash (${lang})`);
    assert.equal(share.value, '', `Share URL must stay empty on malformed hash (${lang})`);
    assert.ok(dims.every((d) => d.value === ''), `Stale inputs must be cleared on malformed hash (${lang})`);
    assert.ok(soilOut.value.length > 0 && !/ L$/.test(soilOut.value), `Error message expected for malformed hash (${lang})`);
  }
}

/* --------------------------------------------- 3. Test js/pothos-check.js */

for (const lang of ['zh-CN', 'en', 'it']) {
  const root = new MockElement('main');
  const box = new MockElement('section', { id: 'pothos-check' });
  const form = new MockElement('form', { hidden: true });
  const selects = [0, 1, 2].map(() => new MockElement('select', { value: '0' }));
  form.append(...selects);
  const live = new MockElement('div', { attrs: { 'aria-live': 'polite' } });
  const tips = [0, 1, 2, 3, 4, 5].map((i) => new MockElement('p', { textContent: 'tip-' + i }));
  live.append(...tips);
  box.append(form, live);
  root.append(box);

  const { context } = makeSandbox(lang, root);
  runScript('js/pothos-check.js', context);
  assert.equal(form.hidden, false);

  for (let i = 0; i < 27; i++) {
    const [soil, light, roots] = [i % 3, Math.floor(i / 3) % 3, Math.floor(i / 9)];
    selects[0].value = String(soil);
    selects[1].value = String(light);
    selects[2].value = String(roots);
    form.dispatchEvent(new MockEvent('change'));
    assert.ok(tips.every((p) => p.hidden), 'Stale pothos guidance must hide on change');

    form.dispatchEvent(new MockEvent('submit'));
    const visible = tips.map((p, idx) => (!p.hidden ? idx : -1)).filter((idx) => idx >= 0);
    const expected = light ? [roots === 2 ? 3 : soil, light + 3] : [roots === 2 ? 3 : soil];
    assert.deepEqual(visible, expected, `Pothos matrix mismatch (${lang}) for ${[soil, light, roots]}`);
  }
}

/* -------------------------------------------------- 4. Test js/dose.js */

for (const lang of ['zh-CN', 'en', 'it']) {
  const root = new MockElement('main');
  const form = new MockElement('form', { id: 'dose', hidden: true });
  const concentrate = new MockElement('input', { name: 'concentrate', type: 'number', value: '5' });
  const baseWater = new MockElement('input', { name: 'baseWater', type: 'number', value: '1' });
  const water = new MockElement('input', { name: 'water', type: 'number', value: '500' });
  const unit = new MockElement('select', { name: 'unit', value: 'ml' });
  const out = new MockElement('output');
  form.append(concentrate, baseWater, water, unit, out);
  root.append(form);

  const { context } = makeSandbox(lang, root);
  runScript('js/dose.js', context);
  assert.equal(form.hidden, false);

  // ml mode: 5 ml/L * 500 ml = 2.5 ml
  form.dispatchEvent(new MockEvent('submit'));
  assert.match(out.value, /2[.,]5/, `Dose ml calculation failed (${lang}): ${out.value}`);

  // Unit change must clear water input to prevent litre/ml confusion
  unit.value = 'L';
  unit.dispatchEvent(new MockEvent('change'));
  assert.equal(water.value, '', `Unit change must clear previous water input (${lang})`);
  assert.equal(out.value, '', `Unit change must clear previous output (${lang})`);

  // L mode: 5 ml/L * 1.5 L = 7.5 ml
  water.value = '1.5';
  form.dispatchEvent(new MockEvent('submit'));
  assert.match(out.value, /7[.,]5/, `Dose L calculation failed (${lang}): ${out.value}`);

  // Tiny amount (< 0.01 ml) warning
  unit.value = 'ml';
  water.value = '1';
  form.dispatchEvent(new MockEvent('submit'));
  assert.match(out.value, /0[.,]01/, `Tiny dose guard failed (${lang}): ${out.value}`);

  // Zero / NaN guard
  baseWater.value = '0';
  form.dispatchEvent(new MockEvent('submit'));
  assert.ok(out.value.length > 0 && !/NaN|Infinity/.test(out.value), `Invalid dose guard failed (${lang})`);
}

/* ---------------------------------- 5. Test js/garden-store.js + editions.js */

for (const lang of ['en', 'it']) {
  const root = new MockElement('main');
  const plan = new MockElement('form', { id: 'plan' });
  const data = new MockElement('script', {
    id: 'data',
    textContent: JSON.stringify({
      'plant-pothos': { name: 'Pothos', url: `${lang}-plant-pothos.html`, html: '<p>ok</p>', light: 'Indirect', easy: true },
      'plant-snake': { name: 'Snake plant', url: `${lang}-plant-snake.html`, html: '<p>ok</p>', light: 'Low', easy: true },
    }),
  });
  const first = new MockElement('select', { id: 'first', value: 'plant-pothos' });
  const second = new MockElement('select', { id: 'second', value: 'plant-snake' });
  const day = new MockElement('input', { id: 'day', type: 'date', value: '2026-12-25' });
  const firstInfo = new MockElement('div', { id: 'firstInfo' });
  const secondInfo = new MockElement('div', { id: 'secondInfo' });
  const saved = new MockElement('ul', { id: 'saved' });
  const status = new MockElement('p', { id: 'status' });
  const cal = new MockElement('button', { id: 'calendar' });
  const mix = new MockElement('form', { id: 'mix' });
  const mInputs = [5, 2, 1, 1].map((v) => new MockElement('input', { type: 'number', value: String(v) }));
  const mOut = new MockElement('output');
  mix.append(...mInputs, mOut);
  plan.append(day);
  root.append(data, first, second, firstInfo, secondInfo, plan, saved, status, cal, mix);

  const { context, store } = makeSandbox(lang, root, {
    url: `https://plant-care-guide.xyz/${lang}-garden.html`,
    storage: { 'garden:v1': JSON.stringify({ 'plant-pothos': '2026-12-25' }) },
  });
  runScript('js/garden-store.js', context);
  runScript('js/editions.js', context);

  // Mix calculator normal + NaN guard
  mix.dispatchEvent(new MockEvent('submit'));
  assert.match(mOut.value, /L/);
  mInputs[0].value = '';
  mix.dispatchEvent(new MockEvent('submit'));
  assert.ok(!/NaN/.test(mOut.value), `editions.js #mix produced NaN (${lang})`);

  // Saved plant action buttons (Edit, Remove, Done, +7d, +14d) must have type="button" and contextual aria-label
  const btns = saved.querySelectorAll('button');
  assert.equal(btns.length, 5);
  for (const b of btns) {
    assert.equal(b.type, 'button', `editions.js action button missing type="button" (${lang})`);
    assert.match(b.getAttribute('aria-label') || '', /Pothos/, `editions.js button missing contextual aria-label (${lang})`);
  }
  context.gardenStore.setMeta('plant-pothos', { room: 'living', note: '14cm terracotta' });
  const loadedMeta = context.gardenStore.loadMeta((id) => id === 'plant-pothos');
  assert.equal(loadedMeta['plant-pothos'].room, 'living');
  assert.equal(loadedMeta['plant-pothos'].note, '14cm terracotta');

  // Per-plant synchronized write preserves other plants saved in storage
  store.set('garden:v1', JSON.stringify({ 'plant-pothos': '2026-12-25', 'plant-snake': '2026-12-28' }));
  day.value = '2026-12-30';
  plan.dispatchEvent(new MockEvent('submit'));
  const merged = JSON.parse(store.get('garden:v1'));
  assert.equal(merged['plant-pothos'], '2026-12-30');
  assert.equal(merged['plant-snake'], '2026-12-28');

  // Garden backup export & safe merge import
  const exportBtn = root.querySelector('#garden-export');
  assert.ok(exportBtn && !exportBtn.disabled, `Export button should be enabled when plants saved (${lang})`);
  const exported = JSON.parse(context.gardenStore.exportText((id) => id === 'plant-pothos' || id === 'plant-snake'));
  assert.equal(exported['plant-pothos'], '2026-12-30');
  const res = context.gardenStore.merge(
    JSON.stringify({ 'plant-snake': '2027-01-15', 'unknown-plant': '2027-01-01', 'plant-pothos': 'not-a-date' }),
    (id) => id === 'plant-pothos' || id === 'plant-snake'
  );
  assert.deepEqual({ ...res }, { imported: 1, skipped: 2 });
  const afterMerge = JSON.parse(store.get('garden:v1'));
  assert.equal(afterMerge['plant-pothos'], '2026-12-30');
  assert.equal(afterMerge['plant-snake'], '2027-01-15');
  assert.throws(() => context.gardenStore.merge('{bad-json', () => true));
  assert.throws(() => context.gardenStore.merge('{"bad":"2027-99-99"}', () => false));
  assert.deepEqual(JSON.parse(store.get('garden:v1')), afterMerge);

  // Corrupted storage must still allow recovery from a valid JSON backup
  store.set('garden:v1', '{corrupted');
  const recovered = context.gardenStore.merge(
    JSON.stringify({ 'plant-pothos': '2033-05-05' }),
    (id) => id === 'plant-pothos' || id === 'plant-snake'
  );
  assert.deepEqual({ ...recovered }, { imported: 1, skipped: 0 });
  assert.deepEqual(JSON.parse(store.get('garden:v1')), { 'plant-pothos': '2033-05-05' });

  // Past-date saved entry must not violate #day min and must label overdue in saved list
  day.min = '2026-12-22';
  store.set('garden:v1', JSON.stringify({ 'plant-pothos': '2026-01-01' }));
  context.dispatchWindowEvent('storage', { key: 'garden:v1' });
  assert.equal(day.value, '', `Past saved date must not populate #day below min (${lang})`);
  const savedText = saved.querySelectorAll('li').map((li) => li.textContent).join(' ');
  assert.match(savedText, lang === 'it' ? /Scaduto 2026-01-01/ : /Overdue 2026-01-01/, `Overdue badge missing (${lang}): ${savedText}`);
  const sitterSheet = root.querySelector('#sitter-sheet');
  assert.ok(sitterSheet && sitterSheet.querySelectorAll('.sitter-card').length === 1, `Sitter handbook must render 1 saved card (${lang})`);
  const icsAllBtn = root.querySelector('#garden-ics-all');
  assert.ok(icsAllBtn && !icsAllBtn.disabled, `Batch .ics button should be enabled when a check date is scheduled (${lang})`);
}

/* ---------------------------------------------- 6. Test js/water-log.js */

for (const lang of ['zh-CN', 'en', 'it']) {
  const root = new MockElement('main');
  const form = new MockElement('form', { id: 'waterLog', hidden: true });
  const pot = new MockElement('input', { name: 'pot', value: 'Window Pothos' });
  const day = new MockElement('input', { name: 'day', type: 'date', value: '' });
  const soil = new MockElement('input', { name: 'soil', value: 'Dry 3cm' });
  const action = new MockElement('input', { name: 'action', value: 'Watered' });
  const memo = new MockElement('input', { name: 'memo', value: 'Drained well' });
  form.append(pot, day, soil, action, memo);
  const list = new MockElement('ul', { id: 'waterEntries' });
  const status = new MockElement('p', { id: 'logStatus' });
  const pots = new MockElement('datalist', { id: 'pots' });
  root.append(form, list, status, pots);

  const { context } = makeSandbox(lang, root);
  runScript('js/water-log.js', context);
  assert.equal(form.hidden, false);
  assert.match(day.value, /^\d{4}-\d{2}-\d{2}$/);

  // Reject future dates
  const today = day.value;
  day.value = '2099-01-01';
  form.dispatchEvent(new MockEvent('submit'));
  assert.equal(list.children.length, 0, `Future date must be rejected (${lang})`);

  // Valid submission
  day.value = today;
  form.dispatchEvent(new MockEvent('submit'));
  assert.equal(list.children.length, 1);
  assert.equal(memo.value, '');

  const rmBtn = list.querySelector('button');
  assert.equal(rmBtn.type, 'button');
  assert.match(rmBtn.getAttribute('aria-label') || '', /Window Pothos/);
  rmBtn.click();
  assert.equal(list.children.length, 0);

  // Merge-import backup, deduplication & observed interval summary
  const imp = context.waterLogImport(
    JSON.stringify([
      { pot: 'Window Pothos', day: '2026-01-01', soil: 'Dry', action: 'Watered' },
      { pot: 'Window Pothos', day: '2026-01-08', soil: 'Dry', action: 'Watered' },
      { pot: 'FuturePlant', day: '2099-01-01', soil: 'Dry' },
    ])
  );
  assert.deepEqual({ ...imp }, { imported: 2, dupes: 0, skipped: 1 });
  const imp2 = context.waterLogImport(
    JSON.stringify([{ pot: 'Window Pothos', day: '2026-01-01', soil: 'Dry', action: 'Watered' }])
  );
  assert.deepEqual({ ...imp2 }, { imported: 0, dupes: 1, skipped: 0 });
  assert.throws(() => context.waterLogImport('{invalid'));
  assert.throws(() => context.waterLogImport('[{"pot":"","day":"bad"}]'));

  // Corrupted storage resilience
  const { context: badCtx } = makeSandbox(lang, root, {
    storage: { 'plant-care.water.v1': '{broken' },
  });
  runScript('js/water-log.js', badCtx);
  assert.ok(status.textContent.length > 0);
  const rec = badCtx.waterLogImport(JSON.stringify([{ pot: 'Recovered', day: '2026-01-05', soil: 'Moist' }]));
  assert.deepEqual({ ...rec }, { imported: 1, dupes: 0, skipped: 0 });
}

/* ----------------------------------------------- 7. Test js/list-filter.js */

for (const lang of ['en', 'it']) {
  const root = new MockElement('main');
  const filter = new MockElement('input', { id: 'filter', type: 'search' });
  const count = new MockElement('output', { id: 'count' });
  const tile1 = new MockElement('a', { className: 'tile', textContent: 'Phalaenopsis orchidea umidità radici' });
  const tile2 = new MockElement('a', { className: 'tile', textContent: 'Monstera deliciosa foglia' });
  root.append(filter, count, tile1, tile2);

  const { context, win } = makeSandbox(lang, root, {
    url: `https://plant-care-guide.xyz/care-${lang}.html?q=umidita+radici`,
  });
  runScript('js/list-filter.js', context);

  // Accent-insensitive multi-word match from ?q=
  assert.equal(tile1.hidden, false, `Accent/multi-word match failed (${lang})`);
  assert.equal(tile2.hidden, true, `Non-matching card should hide (${lang})`);
  const resetBtn = root.querySelector('.clear-query');
  assert.ok(resetBtn && !resetBtn.hidden, `Reset button must show when filtered (${lang})`);

  // Click reset clears query, URL param, and restores all tiles
  resetBtn.click();
  assert.equal(filter.value, '');
  assert.equal(tile1.hidden, false);
  assert.equal(tile2.hidden, false);
  assert.equal(resetBtn.hidden, true);
  assert.equal(new URL(win.location.href).searchParams.has('q'), false);

  // Multi-facet filtering + shareable URL state + invalid param guard
  const fRoot = new MockElement('main');
  const fInput = new MockElement('input', { id: 'filter', type: 'search' });
  const fCount = new MockElement('output', { id: 'count' });
  const pAll = new MockElement('button', { className: 'facet-pill', dataset: { facet: 'pet', value: 'all' } });
  const pSafe = new MockElement('button', { className: 'facet-pill', dataset: { facet: 'pet', value: 'safe' } });
  const cAll = new MockElement('button', { className: 'facet-pill', dataset: { facet: 'care', value: 'all' } });
  const cDrought = new MockElement('button', { className: 'facet-pill', dataset: { facet: 'care', value: 'drought' } });
  const tSafe = new MockElement('a', {
    className: 'tile',
    textContent: 'Haworthia window plant',
    dataset: { light: 'indirect', diff: 'easy', pet: 'safe', drought: 'high', size: 'compact' },
  });
  const tToxic = new MockElement('a', {
    className: 'tile',
    textContent: 'Snake plant sansevieria',
    dataset: { light: 'low', diff: 'easy', pet: 'toxic', drought: 'high', size: 'medium' },
  });
  const tMoist = new MockElement('a', {
    className: 'tile',
    textContent: 'Calathea peacock',
    dataset: { light: 'indirect', diff: 'advanced', pet: 'safe', drought: 'low', size: 'medium' },
  });
  fRoot.append(fInput, fCount, pAll, pSafe, cAll, cDrought, tSafe, tToxic, tMoist);

  const { context: fCtx, win: fWin } = makeSandbox(lang, fRoot, {
    url: `https://plant-care-guide.xyz/care-${lang}.html?pet=safe&size=invalid`,
  });
  runScript('js/list-filter.js', fCtx);
  assert.equal(tSafe.hidden, false, `Pet-safe tile should show (${lang})`);
  assert.equal(tMoist.hidden, false, `Pet-safe calathea should show (${lang})`);
  assert.equal(tToxic.hidden, true, `Toxic snake plant must hide when pet=safe (${lang})`);
  assert.equal(pSafe.getAttribute('aria-pressed'), 'true');

  cDrought.click();
  assert.equal(tSafe.hidden, false, `Pet-safe drought tile should match combo (${lang})`);
  assert.equal(tMoist.hidden, true, `Moist calathea must hide when care=drought (${lang})`);
  assert.equal(new URL(fWin.location.href).searchParams.get('care'), 'drought');

  const fReset = fRoot.querySelector('.clear-query');
  assert.ok(fReset && !fReset.hidden);
  fReset.click();
  assert.equal(tSafe.hidden, false);
  assert.equal(tToxic.hidden, false);
  assert.equal(tMoist.hidden, false);
  assert.equal(pSafe.getAttribute('aria-pressed'), 'false');
  assert.equal(new URL(fWin.location.href).searchParams.has('pet'), false);
  assert.equal(new URL(fWin.location.href).searchParams.has('care'), false);
}

/* ------------------------------------ 8. Test js/edition-search.js & reader.js */

for (const lang of ['en', 'it']) {
  const root = new MockElement('main');
  const form = new MockElement('form', { className: 'findplant', attrs: { action: `care-${lang}.html` } });
  const input = new MockElement('input', { type: 'search', name: 'q' });
  form.append(input);
  root.append(form);

  const sampleIndex = JSON.parse(readFileSync(join(ROOT, 'js', `search-index-${lang}.json`), 'utf8'));
  let pendingTimer = null;
  const { context, win } = makeSandbox(lang, root, { url: `https://plant-care-guide.xyz/${lang}-index.html` });
  win.setTimeout = (fn) => { pendingTimer = fn; return 1; };
  win.clearTimeout = () => { pendingTimer = null; };
  context.fetch = () => Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(sampleIndex) });

  runScript('js/edition-search.js', context);
  const listbox = root.querySelector('#edition-search-results');
  assert.ok(listbox && listbox.hidden, `Edition search listbox must start hidden (${lang})`);
  assert.equal(input.getAttribute('role'), 'combobox');

  input.value = lang === 'it' ? 'concime' : 'fertiliser';
  input.dispatchEvent(new MockEvent('input'));
  assert.ok(typeof pendingTimer === 'function');
  await pendingTimer();
  assert.equal(listbox.hidden, false, `Edition search should open on match (${lang})`);
  const opts = listbox.querySelectorAll('a.edition-search-item');
  assert.ok(opts.length >= 2, `Edition search should match guide + tool (${lang})`);
  assert.ok(opts.some((a) => a.href.includes('#dose')), `Edition search should surface dose tool (${lang})`);

  input.dispatchEvent(new MockEvent('keydown', { key: 'ArrowDown' }));
  await Promise.resolve();
  assert.equal(input.getAttribute('aria-activedescendant'), 'edition-search-option-0');

  input.dispatchEvent(new MockEvent('keydown', { key: 'Escape' }));
  assert.equal(listbox.hidden, true, `Escape must close edition search (${lang})`);
}

{
  const root = new MockElement('main');
  const opts = new MockElement('div', { className: 'read-options' });
  const aaBtn = new MockElement('button', { hidden: true, attrs: { 'aria-pressed': 'false' } });
  const printBtn = new MockElement('button', { className: 'print-card', hidden: true });
  opts.append(aaBtn, printBtn);
  root.append(opts);

  let printed = 0;
  const { context, win } = makeSandbox('en', root);
  win.print = () => { printed += 1; };
  context.document.body = { classList: { toggle() {} } };
  runScript('js/reader.js', context);
  assert.equal(aaBtn.hidden, false);
  assert.equal(printBtn.hidden, false);
  printBtn.click();
  assert.equal(printed, 1, 'Print care card button must invoke window.print()');
}

/* -------------------------------- 9. Test js/garden-quick.js & calculators.js */

for (const lang of ['zh-CN', 'en', 'it']) {
  const root = new MockElement('main');
  const opts = new MockElement('div', { className: 'read-options' });
  const saveBtn = new MockElement('button', {
    className: 'save-garden',
    hidden: true,
    dataset: { plant: 'plant-monstera' },
    attrs: { 'aria-pressed': 'false' },
  });
  const status = new MockElement('span', { className: 'save-garden-status' });
  opts.append(saveBtn, status);
  root.append(opts);

  const { context, store } = makeSandbox(lang, root, {
    storage: { 'garden:v1': JSON.stringify({ 'plant-pothos': '2027-01-01' }) },
  });
  runScript('js/garden-store.js', context);
  runScript('js/garden-quick.js', context);
  assert.equal(saveBtn.hidden, false);
  assert.equal(saveBtn.getAttribute('aria-pressed'), 'false');

  // Click saves plant without clobbering other plants
  saveBtn.click();
  assert.equal(saveBtn.getAttribute('aria-pressed'), 'true');
  assert.deepEqual(JSON.parse(store.get('garden:v1')), {
    'plant-pothos': '2027-01-01',
    'plant-monstera': '',
  });

  // Cross-tab storage sync removes plant and updates button
  store.set('garden:v1', JSON.stringify({ 'plant-pothos': '2027-01-01' }));
  context.dispatchWindowEvent('storage', { key: 'garden:v1' });
  assert.equal(saveBtn.getAttribute('aria-pressed'), 'false');

  // Bulb bloom backwards planner (unchilled vs prechilled vs paperwhite + invalid hash)
  const bRoot = new MockElement('main');
  const bForm = new MockElement('form', { id: 'bulb-planner' });
  const bBulb = new MockElement('select', { name: 'bulb', value: 'hyacinth' });
  const bChill = new MockElement('select', { name: 'chilled', value: 'unchilled' });
  const bDate = new MockElement('input', { name: 'bloom', type: 'date', value: '2027-02-14' });
  const bOut = new MockElement('output');
  const bShareDiv = new MockElement('div', { className: 'calc-share', hidden: true });
  const bShare = new MockElement('input', { readOnly: true });
  bShareDiv.append(bShare);
  bForm.append(bBulb, bChill, bDate, bOut, bShareDiv);
  bRoot.append(bForm);

  const { context: bCtx } = makeSandbox(lang, bRoot, {
    url: 'https://plant-care-guide.xyz/bulb-flower-guide.html',
  });
  runScript('js/calculators.js', bCtx);
  bForm.dispatchEvent(new MockEvent('submit'));
  assert.match(bOut.value, /2026-11-01/, `Hyacinth 15w backwards from 2027-02-14 should start 2026-11-01 (${lang})`);
  assert.match(bOut.value, /2027-01-24/, `Hyacinth forcing move date should be 2027-01-24 (${lang})`);
  assert.equal(bShareDiv.hidden, false);
  assert.match(bShare.value, /#bulb-planner\?b=hyacinth,unchilled,2027-02-14$/);

  bBulb.value = 'paperwhite';
  bForm.dispatchEvent(new MockEvent('submit'));
  assert.match(bOut.value, /2027-01-10/, `Paperwhite 5w backwards from 2027-02-14 should start 2027-01-10 (${lang})`);

  // Invalid hash restore guard
  const { context: badBulbCtx } = makeSandbox(lang, bRoot, {
    url: 'https://plant-care-guide.xyz/bulb-flower-guide.html#bulb-planner?b=unknown,bad,2027-99-99',
  });
  runScript('js/calculators.js', badBulbCtx);
  assert.ok(bOut.value.length > 0 && bShareDiv.hidden === true, `Invalid bulb hash must warn & hide share (${lang})`);

  // Large floor plant space-fit calculator
  const sRoot = new MockElement('main');
  const sForm = new MockElement('form', { id: 'space-fit' });
  const sW = new MockElement('input', { name: 'width', type: 'number', value: '120' });
  const sC = new MockElement('input', { name: 'walkway', type: 'number', value: '40' });
  const sH = new MockElement('input', { name: 'height', type: 'number', value: '240' });
  const sP = new MockElement('input', { name: 'pot', type: 'number', value: '32' });
  const sOut = new MockElement('output');
  const sList = new MockElement('ul', { className: 'calc-results' });
  const sShareDiv = new MockElement('div', { className: 'calc-share', hidden: true });
  const sShare = new MockElement('input', { readOnly: true });
  const sData = new MockElement('script', {
    id: 'space-fit-data',
    textContent: JSON.stringify([
      { id: 'plant-fortune', name: 'Money tree', url: 'en-plant-fortune.html', spread: 65, height: 150, pet: 'safe' },
      { id: 'plant-bird-of-paradise', name: 'Bird of paradise', url: 'en-plant-bird-of-paradise.html', spread: 110, height: 200, pet: 'toxic' },
    ]),
  });
  sShareDiv.append(sShare);
  sForm.append(sW, sC, sH, sP, sOut, sList, sShareDiv, sData);
  sRoot.append(sForm);

  const { context: sCtx } = makeSandbox(lang, sRoot, {
    url: 'https://plant-care-guide.xyz/large-plant-guide.html',
  });
  runScript('js/calculators.js', sCtx);
  sForm.dispatchEvent(new MockEvent('submit'));
  assert.equal(sList.children.length, 1, `80cm usable spread should fit Money tree (65) but not Bird of paradise (110) (${lang})`);
  assert.match(sShare.value, /#space-fit\?cm=120,40,240,32$/);

  sC.value = '100';
  sForm.dispatchEvent(new MockEvent('submit'));
  assert.equal(sList.children.length, 0, `20cm usable spread < 32cm pot must warn and list 0 plants (${lang})`);

  // Pet-safety checker & safe-swap finder
  const pRoot = new MockElement('main');
  const pQuery = new MockElement('input', { id: 'pet-query', type: 'search' });
  const pCount = new MockElement('output', { id: 'pet-count' });
  const pClear = new MockElement('button', { id: 'pet-clear', hidden: true });
  const pSwap = new MockElement('section', { id: 'pet-swap-panel', hidden: true });
  const pStatusAll = new MockElement('button', { dataset: { petStatus: 'all' } });
  const pStatusSafe = new MockElement('button', { dataset: { petStatus: 'safe' } });
  const pLightAll = new MockElement('button', { dataset: { petLight: 'all' } });
  const pLightLow = new MockElement('button', { dataset: { petLight: 'low' } });
  const pGrid = new MockElement('div', { id: 'pet-grid' });
  const cSnake = new MockElement('article', { className: 'pet-card', dataset: { id: 'plant-snake', pet: 'toxic', light: 'low' } });
  const bSnake = new MockElement('button', { className: 'pet-swap-btn', dataset: { swapFor: 'plant-snake' } });
  cSnake.append(bSnake);
  const cPalm = new MockElement('article', { className: 'pet-card', dataset: { id: 'plant-parlor-palm', pet: 'safe', light: 'low' } });
  const cSpider = new MockElement('article', { className: 'pet-card', dataset: { id: 'plant-spider', pet: 'safe', light: 'indirect' } });
  pGrid.append(cSnake, cPalm, cSpider);
  const pData = new MockElement('script', {
    id: 'pet-safety-data',
    textContent: JSON.stringify([
      { id: 'plant-snake', name: 'Snake plant', latin: 'Sansevieria trifasciata', search: 'Snake plant Sansevieria 虎皮兰', pet: 'toxic', petLabel: 'Toxic', light: 'low', lightLabel: 'Low light', droughtLabel: 'Drought-tolerant', note: 'Toxic to cats and dogs.', url: 'en-plant-snake.html', swaps: ['plant-parlor-palm', 'plant-spider'] },
      { id: 'plant-parlor-palm', name: 'Parlour palm', latin: 'Chamaedorea elegans', search: 'Parlour palm Chamaedorea 袖珍椰子', pet: 'safe', petLabel: 'Pet-safe', light: 'low', lightLabel: 'Low light', droughtLabel: 'Moderate', note: 'Non-toxic to cats and dogs.', url: 'en-plant-parlor-palm.html', swaps: [] },
      { id: 'plant-spider', name: 'Spider plant', latin: 'Chlorophytum comosum', search: 'Spider plant Chlorophytum 吊兰', pet: 'safe', petLabel: 'Pet-safe', light: 'indirect', lightLabel: 'Indirect light', droughtLabel: 'Moderate', note: 'Non-toxic to cats and dogs.', url: 'en-plant-spider.html', swaps: [] },
    ]),
  });
  pRoot.append(pQuery, pCount, pClear, pSwap, pStatusAll, pStatusSafe, pLightAll, pLightLow, pGrid, pData);

  const { context: pCtx, win: pWin } = makeSandbox(lang, pRoot, {
    url: 'https://plant-care-guide.xyz/en-pet-safety.html?status=invalid&light=bad',
  });
  runScript('js/pet-safety.js', pCtx);
  assert.equal(cSnake.hidden, false, `Invalid params must fall back to showing all (${lang})`);
  assert.equal(pSwap.hidden, true);

  pQuery.value = 'Sansevieria';
  pQuery.dispatchEvent(new MockEvent('input'));
  assert.equal(cSnake.hidden, false);
  assert.equal(cPalm.hidden, true);
  assert.equal(pSwap.hidden, false, `Searching toxic plant must auto-open safe-swap panel (${lang})`);
  assert.equal(pSwap.querySelectorAll('.pet-swap-card').length, 2);

  pClear.click();
  assert.equal(cPalm.hidden, false);
  assert.equal(pSwap.hidden, true);
  assert.equal(new URL(pWin.location.href).search, '');

  pStatusSafe.click();
  pLightLow.click();
  assert.equal(cSnake.hidden, true);
  assert.equal(cSpider.hidden, true);
  assert.equal(cPalm.hidden, false);
  assert.equal(new URL(pWin.location.href).searchParams.get('status'), 'safe');
  assert.equal(new URL(pWin.location.href).searchParams.get('light'), 'low');

  // Window-light matcher (hemisphere flip, dark room, pet-safe combo, URL sync + invalid param guard)
  const wRoot = new MockElement('main');
  const wForm = new MockElement('form', { id: 'wl-form' });
  const wHem = new MockElement('select', { id: 'wl-hemisphere', value: 'north' });
  const wDir = new MockElement('select', { id: 'wl-dir', value: 'south' });
  const wDist = new MockElement('select', { id: 'wl-dist', value: 'near' });
  const wObs = new MockElement('select', { id: 'wl-obs', value: 'clear' });
  const wPet = new MockElement('select', { id: 'wl-pet', value: 'all' });
  const wWater = new MockElement('select', { id: 'wl-water', value: 'all' });
  const wCount = new MockElement('output', { id: 'wl-count' });
  const wCopy = new MockElement('button', { id: 'wl-copy' });
  const wReset = new MockElement('button', { id: 'wl-reset', hidden: true });
  const wCopyStatus = new MockElement('span', { id: 'wl-copy-status' });
  wForm.append(wHem, wDir, wDist, wObs, wPet, wWater, wCount, wCopy, wReset, wCopyStatus);
  const wBand = new MockElement('section', { id: 'wl-band' });
  const wResults = new MockElement('div', { id: 'wl-results' });
  const wData = new MockElement('script', {
    id: 'window-light-data',
    textContent: JSON.stringify([
      { id: 'plant-aloe', name: 'Aloe vera', latin: 'Aloe vera', light: 'bright', lightLabel: 'Bright', pet: 'toxic', petLabel: 'Toxic', drought: 'high', droughtLabel: 'Drought', easy: true, url: 'en-plant-aloe.html', tip: 'Sun' },
      { id: 'plant-lithops', name: 'Living stones', latin: 'Lithops', light: 'bright', lightLabel: 'Bright', pet: 'safe', petLabel: 'Safe', drought: 'high', droughtLabel: 'Drought', easy: false, url: 'en-plant-lithops.html', tip: 'Sun' },
      { id: 'plant-parlor-palm', name: 'Parlour palm', latin: 'Chamaedorea elegans', light: 'low', lightLabel: 'Low', pet: 'safe', petLabel: 'Safe', drought: 'medium', droughtLabel: 'Moderate', easy: true, url: 'en-plant-parlor-palm.html', tip: 'Shade' },
      { id: 'plant-snake', name: 'Snake plant', latin: 'Sansevieria trifasciata', light: 'low', lightLabel: 'Low', pet: 'toxic', petLabel: 'Toxic', drought: 'high', droughtLabel: 'Drought', easy: true, url: 'en-plant-snake.html', tip: 'Shade' },
    ]),
  });
  wRoot.append(wForm, wBand, wResults, wData);

  const { context: wCtx, win: wWin } = makeSandbox(lang, wRoot, {
    url: 'https://plant-care-guide.xyz/en-window-light.html?dir=bogus&dist=sill&hem=south',
  });
  runScript('js/window-light.js', wCtx);
  // South-facing window in Southern Hemisphere = pole-facing indirect light!
  assert.equal(wBand.dataset.band, 'indirect', `South sill in Southern Hemisphere must flip to indirect (${lang})`);

  // Flip to North sill in Southern Hemisphere = bright direct sun!
  wDir.value = 'north';
  wDir.dispatchEvent(new MockEvent('change'));
  assert.equal(wBand.dataset.band, 'bright', `North sill in Southern Hemisphere must be bright (${lang})`);
  assert.equal(wResults.children.length, 2);

  // Filter pet-safe only -> only Lithops remains in bright
  wPet.value = 'safe';
  wPet.dispatchEvent(new MockEvent('change'));
  assert.equal(wResults.children.length, 1);
  assert.equal(wResults.children[0].href, 'en-plant-lithops.html');
  assert.equal(new URL(wWin.location.href).searchParams.get('pet'), 'safe');

  // Windowless room -> growlight band
  wDir.value = 'none';
  wDir.dispatchEvent(new MockEvent('change'));
  assert.equal(wBand.dataset.band, 'growlight', `Windowless room must recommend grow light (${lang})`);
  assert.equal(wResults.children.length, 1);
  assert.equal(wResults.children[0].href, 'en-plant-parlor-palm.html');

  // Reset restores defaults and clears URL params
  wReset.click();
  assert.equal(wHem.value, 'north');
  assert.equal(wDir.value, 'south');
  assert.equal(new URL(wWin.location.href).search, '');

  // Symptom diagnosis wizard (cause ranking, invalid param fallback, URL sync, reset)
  const dRoot = new MockElement('main');
  const dForm = new MockElement('form', { id: 'diag-form' });
  const dGroup = new MockElement('select', { id: 'diag-group', value: 'any' });
  const dSym = new MockElement('select', { id: 'diag-symptom', value: 'yellow' });
  const dSoil = new MockElement('select', { id: 'diag-soil', value: 'unsure' });
  const dSum = new MockElement('output', { id: 'diag-summary' });
  const dCopy = new MockElement('button', { id: 'diag-copy' });
  const dReset = new MockElement('button', { id: 'diag-reset', hidden: true });
  const dCopyStatus = new MockElement('span', { id: 'diag-copy-status' });
  dForm.append(dGroup, dSym, dSoil, dSum, dCopy, dReset, dCopyStatus);
  const dResult = new MockElement('section', { id: 'diag-result' });
  const makeCause = (title) => ({ title, summary: 'sum', check: 'chk', avoid: 'avd', links: [{ href: 'en-tools.html', label: 'Tools' }] });
  const dData = new MockElement('script', {
    id: 'diagnose-data',
    textContent: JSON.stringify({
      causes: {
        overwater_rot: makeCause('Overwatering'),
        underwater_dry: makeCause('Underwatering'),
        check_soil_first: makeCause('Check soil'),
        succulent_rot: makeCause('Succulent rot'),
        hydro_cloudy: makeCause('Hydro cloudy'),
        humidity_water_scorch: makeCause('Dry air'),
        airplant_care: makeCause('Airplant'),
        pests_mites_thrips: makeCause('Mites & thrips'),
        soil_crust_mould: makeCause('Soil crust'),
        env_shock_drop: makeCause('Env shock'),
        low_light_stretch: makeCause('Low light'),
      },
      labels: { rank1: 'Primary', rank2: 'Also', checkTitle: 'Check: ', avoidTitle: 'Avoid: ', linksTitle: 'Links:', copied: 'Copied', summaryFmt: 'Top {n}' },
    }),
  });
  dRoot.append(dForm, dResult, dData);

  const { context: dCtx, win: dWin } = makeSandbox(lang, dRoot, {
    url: 'https://plant-care-guide.xyz/en-diagnose.html?group=bogus&symptom=nope&soil=bad',
  });
  runScript('js/diagnose.js', dCtx);
  assert.equal(dResult.dataset.primary, 'check_soil_first', `Invalid diagnose params must fall back safely (${lang})`);

  dGroup.value = 'aroid';
  dSoil.value = 'wet';
  dSoil.dispatchEvent(new MockEvent('change'));
  assert.equal(dResult.dataset.primary, 'overwater_rot', `Aroid + yellow + wet must rank overwater_rot first (${lang})`);
  assert.equal(new URL(dWin.location.href).searchParams.get('group'), 'aroid');
  assert.equal(new URL(dWin.location.href).searchParams.get('soil'), 'wet');

  dGroup.value = 'succulent';
  dSym.value = 'mushy';
  dSym.dispatchEvent(new MockEvent('change'));
  assert.equal(dResult.dataset.primary, 'succulent_rot', `Succulent + mushy must rank succulent_rot first (${lang})`);

  dGroup.value = 'any';
  dSym.value = 'pests';
  dSoil.value = 'unsure';
  dSym.dispatchEvent(new MockEvent('change'));
  assert.equal(dResult.dataset.primary, 'pests_mites_thrips', `Pests symptom must rank pests_mites_thrips first (${lang})`);

  dGroup.value = 'water';
  dSym.value = 'yellow';
  dSoil.value = 'waterjar';
  dSoil.dispatchEvent(new MockEvent('change'));
  assert.equal(dResult.dataset.primary, 'hydro_cloudy', `Waterjar clue must rank hydro_cloudy first (${lang})`);

  dReset.click();
  assert.equal(dGroup.value, 'any');
  assert.equal(dSym.value, 'yellow');
  assert.equal(new URL(dWin.location.href).search, '');

  // 12-month seasonal care calendar (hemisphere flip, focus filter, print, invalid param fallback, reset)
  const cRoot = new MockElement('main');
  const cForm = new MockElement('form', { id: 'cal-form' });
  const cHem = new MockElement('select', { id: 'cal-hemisphere', value: 'north' });
  const cMonth = new MockElement('select', { id: 'cal-month', value: '1' });
  const cFocus = new MockElement('select', { id: 'cal-focus', value: 'all' });
  const cStatus = new MockElement('output', { id: 'cal-status' });
  const cPrint = new MockElement('button', { id: 'cal-print' });
  const cIcs = new MockElement('button', { id: 'cal-ics-year' });
  const cCopy = new MockElement('button', { id: 'cal-copy' });
  const cReset = new MockElement('button', { id: 'cal-reset', hidden: true });
  const cCopyStatus = new MockElement('span', { id: 'cal-copy-status' });
  cForm.append(cHem, cMonth, cFocus, cStatus, cPrint, cIcs, cCopy, cReset, cCopyStatus);
  const cSpot = new MockElement('section', { id: 'cal-spotlight' });
  const seasonKeys = ['winter', 'winter', 'spring', 'spring', 'spring', 'summer', 'summer', 'summer', 'autumn', 'autumn', 'autumn', 'winter'];
  const cData = new MockElement('script', {
    id: 'calendar-data',
    textContent: JSON.stringify({
      months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      seasons: seasonKeys.map((sk, idx) => ({
        seasonKey: sk,
        seasonLabel: sk + '-' + idx,
        headline: 'Headline ' + idx,
        water: 'Water ' + idx,
        light: 'Light ' + idx,
        feedRepot: 'Feed ' + idx,
        watch: 'Watch ' + idx,
        focus: { foliage: 'F' + idx, succulent: 'S' + idx, orchid: 'O' + idx, pet: 'PetNote-' + idx },
        tools: [{ href: 'en-tools.html', label: 'Tools' }],
      })),
      labels: {
        southNote: 'South {m} {s}',
        northNote: 'North {m} {s}',
        waterTitle: 'Water',
        lightTitle: 'Light',
        feedTitle: 'Feed',
        watchTitle: 'Watch',
        focusTitles: { all: 'All', foliage: 'Foliage', succulent: 'Succulent', orchid: 'Orchid', pet: 'Pet' },
        focusLabels: { foliage: 'Foliage', succulent: 'Succulent', orchid: 'Orchid', pet: 'Pet' },
        toolsTitle: 'Tools:',
        copied: 'Copied',
        statusFmt: '{hem} {m} {s}',
        hemNorth: 'North',
        hemSouth: 'South',
      },
    }),
  });
  cRoot.append(cForm, cSpot, cData);

  const { context: cCtx, win: cWin } = makeSandbox(lang, cRoot, {
    url: 'https://plant-care-guide.xyz/en-calendar.html?hem=mars&month=99&focus=bogus',
  });
  let calPrintCalls = 0;
  cWin.print = () => { calPrintCalls += 1; };
  runScript('js/calendar-guide.js', cCtx);
  assert.equal(cHem.value, 'north', `Invalid hemisphere param must fall back to north (${lang})`);
  assert.equal(cFocus.value, 'all', `Invalid focus param must fall back to all (${lang})`);

  // January in North = winter; January in South = summer!
  cMonth.value = '1';
  cMonth.dispatchEvent(new MockEvent('change'));
  assert.equal(cSpot.dataset.season, 'winter', `Northern Jan must be winter (${lang})`);

  cHem.value = 'south';
  cHem.dispatchEvent(new MockEvent('change'));
  assert.equal(cSpot.dataset.season, 'summer', `Southern Jan must flip to summer (${lang})`);
  assert.equal(new URL(cWin.location.href).searchParams.get('hem'), 'south');

  cFocus.value = 'pet';
  cFocus.dispatchEvent(new MockEvent('change'));
  assert.equal(new URL(cWin.location.href).searchParams.get('focus'), 'pet');
  assert.ok(cSpot.querySelector('.cal-focus-box').querySelectorAll('p').some((p) => p.textContent.includes('PetNote-6')));

  cPrint.click();
  assert.equal(calPrintCalls, 1, `Calendar print button must invoke window.print() (${lang})`);

  cIcs.click();
  const yearIcs = cWin.lastCalendarIcs || '';
  assert.equal((yearIcs.match(/BEGIN:VEVENT/g) || []).length, 12, `Full-year .ics must contain 12 events (${lang})`);
  assert.ok(yearIcs.includes('RRULE:FREQ=YEARLY') && yearIcs.includes('PetNote-'), `Full-year .ics must repeat yearly and include focus notes (${lang})`);
  assert.ok(yearIcs.split('\r\n').every((ln) => Buffer.byteLength(ln, 'utf8') <= 75), `Full-year .ics lines must fold at 75 octets (${lang})`);

  cReset.click();
  assert.equal(cHem.value, 'north');
  assert.equal(cFocus.value, 'all');
  assert.equal(new URL(cWin.location.href).search, '');

  // Potting mix recipe generator (presets, pot quick-fill, humid/dry +10% shift, invalid URL fallback, reset)
  {
  const smRoot = new MockElement('main');
  const smForm = new MockElement('form', { id: 'sm-form' });
  const smPreset = new MockElement('select', { id: 'sm-preset', value: 'aroid' });
  const smPot = new MockElement('select', { id: 'sm-pot', value: 'custom' });
  const smVol = new MockElement('input', { id: 'sm-volume', type: 'number', value: '5' });
  const smClimate = new MockElement('select', { id: 'sm-climate', value: 'balanced' });
  const smStatus = new MockElement('output', { id: 'sm-status' });
  const smCopyList = new MockElement('button', { id: 'sm-copy-list' });
  const smCopyLink = new MockElement('button', { id: 'sm-copy-link' });
  const smReset = new MockElement('button', { id: 'sm-reset', hidden: true });
  const smCopyStatus = new MockElement('span', { id: 'sm-copy-status' });
  smForm.append(smPreset, smPot, smVol, smClimate, smStatus, smCopyList, smCopyLink, smReset, smCopyStatus);
  const smResult = new MockElement('section', { id: 'sm-result' });
  const smData = new MockElement('script', {
    id: 'soil-mix-data',
    textContent: JSON.stringify({
      presets: [
        {
          id: 'aroid',
          label: 'Chunky aroid mix',
          shortLabel: 'Aroids',
          why: 'Airy',
          avoid: 'Do not pack',
          ingredients: [
            { role: 'moisture', color: 'base', name: 'Coco coir', swap: 'Peat', pct: 40 },
            { role: 'structure', color: 'bark', name: 'Pine bark', swap: 'Coco chips', pct: 25 },
            { role: 'drainage', color: 'drain', name: 'Perlite', swap: 'Pumice', pct: 25 },
            { role: 'nutrient', color: 'compost', name: 'Castings', swap: 'Feed', pct: 10 },
          ],
          links: [{ href: 'en-plant-monstera.html', label: 'Monstera' }],
        },
        {
          id: 'succulent',
          label: 'Succulent mix',
          shortLabel: 'Succulents',
          why: 'Fast drain',
          avoid: 'No sand',
          ingredients: [
            { role: 'drainage', color: 'drain', name: 'Perlite', swap: 'Pumice', pct: 40 },
            { role: 'moisture', color: 'base', name: 'Base mix', swap: 'Coir', pct: 35 },
            { role: 'drainage', color: 'grit', name: 'Grit', swap: 'Lava', pct: 25 },
          ],
          links: [{ href: 'en-plant-aloe.html', label: 'Aloe' }],
        },
      ],
      labels: {
        totalFmt: '{vol} L ({cups} cups)',
        climateNotes: { balanced: 'Std', humid: 'Humid +10%', dry: 'Dry +10%' },
        amountFmt: '{l} L (~{cups} cups)',
        whyTitle: 'Why',
        avoidTitle: 'Avoid',
        linksTitle: 'Links:',
        copiedList: 'List copied',
        copiedLink: 'Link copied',
        listHeader: 'Recipe',
        statusFmt: '{name} {vol} L {note}',
      },
    }),
  });
  smRoot.append(smForm, smResult, smData);

  const { context: smCtx, win: smWin } = makeSandbox(lang, smRoot, {
    url: 'https://plant-care-guide.xyz/en-soil-mix.html?preset=bogus&vol=-5&climate=mars',
  });
  runScript('js/soil-mix.js', smCtx);
  assert.equal(smResult.dataset.preset, 'aroid', `Invalid soil-mix params must fall back to aroid (${lang})`);
  assert.equal(smResult.dataset.drainPct, '25', `Balanced aroid drainage must be 25% (${lang})`);

  // Humid adjustment boosts drainage +10% (25 -> 35)
  smClimate.value = 'humid';
  smClimate.dispatchEvent(new MockEvent('change'));
  assert.equal(smResult.dataset.drainPct, '35', `Humid adjustment must raise drainage by +10% (${lang})`);
  assert.equal(new URL(smWin.location.href).searchParams.get('climate'), 'humid');

  // Dry adjustment lowers drainage -10% (25 -> 15)
  smClimate.value = 'dry';
  smClimate.dispatchEvent(new MockEvent('change'));
  assert.equal(smResult.dataset.drainPct, '15', `Dry adjustment must lower drainage by 10% (${lang})`);

  // Pot preset updates volume & URL; switching to succulent recalculates drainage (65 - 10 = 55% in dry mode)
  smPot.value = '12';
  smPot.dispatchEvent(new MockEvent('change'));
  assert.equal(smVol.value, '12');
  smPreset.value = 'succulent';
  smPreset.dispatchEvent(new MockEvent('change'));
  assert.equal(smResult.dataset.preset, 'succulent');
  assert.equal(smResult.dataset.drainPct, '55', `Succulent dry mode must shift 65 -> 55% drainage (${lang})`);
  assert.equal(new URL(smWin.location.href).searchParams.get('vol'), '12');

  // Reset restores defaults & clears search
  smReset.click();
  assert.equal(smPreset.value, 'aroid');
  assert.equal(smVol.value, '5');
  assert.equal(smClimate.value, 'balanced');
  assert.equal(new URL(smWin.location.href).search, '');
  }

  // 40-plant watering schedule calculator (pot/material/light/season math, winter-grower, .ics, invalid params, reset)
  {
    const wcRoot = new MockElement('main');
    const wcForm = new MockElement('form', { id: 'wc-form' });
    const wcPlant = new MockElement('select', { id: 'wc-plant', value: 'plant-monstera' });
    const wcSize = new MockElement('select', { id: 'wc-size', value: 'medium' });
    const wcMat = new MockElement('select', { id: 'wc-mat', value: 'plastic' });
    const wcLight = new MockElement('select', { id: 'wc-light', value: 'indirect' });
    const wcSeason = new MockElement('select', { id: 'wc-season', value: 'active' });
    const wcStatus = new MockElement('output', { id: 'wc-status' });
    const wcIcs = new MockElement('button', { id: 'wc-ics' });
    const wcCopy = new MockElement('button', { id: 'wc-copy' });
    const wcReset = new MockElement('button', { id: 'wc-reset', hidden: true });
    const wcCopyStatus = new MockElement('span', { id: 'wc-copy-status' });
    wcForm.append(wcPlant, wcSize, wcMat, wcLight, wcSeason, wcStatus, wcIcs, wcCopy, wcReset, wcCopyStatus);
    const wcResult = new MockElement('section', { id: 'wc-result' });
    const wcData = new MockElement('script', {
      id: 'watering-calc-data',
      textContent: JSON.stringify({
        plants: [
          { id: 'plant-monstera', name: 'Monstera', latin: 'Monstera deliciosa', url: 'en-plant-monstera.html', min: 7, max: 10, mode: 'soil', cue: 'top3' },
          { id: 'plant-turtle-back', name: 'Elephant foot', latin: 'Dioscorea elephantipes', url: 'en-plant-turtle-back.html', min: 10, max: 16, mode: 'wintergrow', cue: 'wintergrow' },
        ],
        cues: {
          top3: { trigger: 'Top 3 cm dry', method: 'Soak and drain' },
          wintergrow: { trigger: 'Winter active, summer dry', method: 'Stop in summer' },
        },
        labels: {
          checkEvery: 'Check every {min}-{max} days',
          checkSingle: 'Check every {min} days',
          dormantStop: 'Dormant dry ({min}-{max} days)',
          triggerTitle: 'When',
          methodTitle: 'Method',
          factorsTitle: 'Factors',
          factorSoil: '{size} {mat} {light} {season}',
          factorSpecial: 'Special',
          sizeLabels: { small: 'S', medium: 'M', large: 'L' },
          matLabels: { terracotta: 'T', plastic: 'P', cachepot: 'C' },
          lightLabels: { bright: 'B', indirect: 'I', low: 'Lo' },
          seasonLabels: { active: 'Summer', rest: 'Winter' },
          linksTitle: 'Links:',
          profileBtn: '{name}',
          logBtn: 'Log',
          diagBtn: 'Diag',
          mixBtn: 'Mix',
          logHref: 'en-watering-guide.html#waterLog',
          diagHref: 'en-diagnose.html',
          mixHref: 'en-soil-mix.html',
          icsTitle: 'Check {name}',
          icsDesc: 'Cue: {cue}',
          icsDone: 'ICS ok',
          copied: 'Copied',
          statusFmt: '{name}: {range}',
        },
      }),
    });
    wcRoot.append(wcForm, wcResult, wcData);

    const { context: wcCtx, win: wcWin } = makeSandbox(lang, wcRoot, {
      url: 'https://plant-care-guide.xyz/en-watering-calc.html?plant=bogus&size=huge&season=mars',
    });
    runScript('js/watering-calc.js', wcCtx);
    assert.equal(wcResult.dataset.plant, 'plant-monstera', `Invalid watering-calc params must fall back (${lang})`);
    const baseMin = Number(wcResult.dataset.minDays);
    assert.equal(baseMin, 7);

    // Winter + large + cachepot + low light must dramatically stretch check interval
    wcSeason.value = 'rest';
    wcSize.value = 'large';
    wcMat.value = 'cachepot';
    wcLight.value = 'low';
    wcSeason.dispatchEvent(new MockEvent('change'));
    assert.ok(Number(wcResult.dataset.minDays) > baseMin * 2, `Winter low-light large pot must stretch interval (${lang})`);
    assert.equal(new URL(wcWin.location.href).searchParams.get('season'), 'rest');

    // Terracotta + small + bright + active must shorten below baseline
    wcSeason.value = 'active';
    wcSize.value = 'small';
    wcMat.value = 'terracotta';
    wcLight.value = 'bright';
    wcMat.dispatchEvent(new MockEvent('change'));
    assert.ok(Number(wcResult.dataset.minDays) < baseMin, `Small terracotta bright window must dry faster (${lang})`);

    // ICS button generates valid VCALENDAR with RRULE
    wcIcs.click();
    assert.match(wcWin.lastWateringIcs || '', /BEGIN:VCALENDAR[\s\S]*RRULE:FREQ=DAILY;INTERVAL=\d+/);

    // Winter-growing Dioscorea elephantipes stays dormant dry in active (summer) season
    wcPlant.value = 'plant-turtle-back';
    wcPlant.dispatchEvent(new MockEvent('change'));
    assert.match(wcResult.querySelector('h2').textContent, /Dormant/, `Winter grower must warn dormant in summer (${lang})`);

    wcReset.click();
    assert.equal(wcPlant.value, 'plant-monstera');
    assert.equal(new URL(wcWin.location.href).search, '');
  }

  // Side-by-side 40-plant comparison tool (invalid params, matchup preset, swap, same-plant warning, reset)
  {
    const cpRoot = new MockElement('main');
    const cpForm = new MockElement('form', { id: 'cmp-form' });
    const cpA = new MockElement('select', { id: 'cmp-a', value: 'plant-monstera' });
    const cpB = new MockElement('select', { id: 'cmp-b', value: 'plant-pothos' });
    const cpPreset = new MockElement('button', { className: 'facet-pill cmp-preset-btn', dataset: { a: 'plant-snake', b: 'plant-areca-palm' } });
    const cpStatus = new MockElement('output', { id: 'cmp-status' });
    const cpSwap = new MockElement('button', { id: 'cmp-swap' });
    const cpCopy = new MockElement('button', { id: 'cmp-copy' });
    const cpReset = new MockElement('button', { id: 'cmp-reset', hidden: true });
    const cpCopyStatus = new MockElement('span', { id: 'cmp-copy-status' });
    cpForm.append(cpA, cpB, cpPreset, cpStatus, cpSwap, cpCopy, cpReset, cpCopyStatus);
    const cpResult = new MockElement('section', { id: 'cmp-result' });
    const mkP = (id, name, lightRank, pet, drought, easy, size) => ({
      id, name, latin: name, url: `en-${id}.html`, waterUrl: `en-watering-calc.html?plant=${id}`,
      soilPreset: 'aroid', soilLabel: 'Mix', soilUrl: 'en-soil-mix.html?preset=aroid', diagUrl: 'en-diagnose.html',
      lightRank, lightLabel: 'Light', easy, diffLabel: easy ? 'Easy' : 'Adv',
      pet, petLabel: pet, petNote: pet, drought, droughtLabel: drought, humidity: 'medium', humidityLabel: 'Med', size, sizeLabel: size,
    });
    const cpData = new MockElement('script', {
      id: 'compare-data',
      textContent: JSON.stringify({
        plants: [
          mkP('plant-monstera', 'Monstera', 1, 'toxic', 'medium', true, 'floor'),
          mkP('plant-pothos', 'Pothos', 0, 'toxic', 'medium', true, 'medium'),
          mkP('plant-snake', 'Snake plant', 0, 'toxic', 'high', true, 'medium'),
          mkP('plant-areca-palm', 'Areca palm', 1, 'safe', 'medium', true, 'floor'),
        ],
        labels: {
          sameWarn: 'Same plant warning',
          colFeature: 'Feature', rowLight: 'Light', rowPet: 'Pet', rowDiff: 'Diff', rowDrought: 'Drought',
          rowHumidity: 'Humidity', rowSize: 'Size', rowSoil: 'Soil', rowTools: 'Tools',
          waterLink: 'Water', profileLink: 'Profile', pickTitleFmt: 'Choose {name}',
          reasons: { petSafe: 'Pet safe!', lowerLight: 'Low light!', drought: 'Drought!', easy: 'Easy!', compact: 'Compact!', floor: 'Floor!', bright: 'Bright!', fallback: 'Style' },
          copied: 'Copied', statusFmt: '{a} vs {b}',
        },
      }),
    });
    cpRoot.append(cpForm, cpResult, cpData);

    const { context: cpCtx, win: cpWin } = makeSandbox(lang, cpRoot, {
      url: 'https://plant-care-guide.xyz/en-compare.html?a=bogus&b=nope',
    });
    runScript('js/compare.js', cpCtx);
    assert.equal(cpResult.dataset.a, 'plant-monstera', `Invalid compare params must fall back (${lang})`);
    assert.equal(cpResult.dataset.b, 'plant-pothos');
    assert.equal(cpResult.querySelector('.cmp-verdicts').querySelectorAll('article').length, 2);

    // Preset click updates both selectors, URL & renders pet-safe verdict for Areca Palm
    cpPreset.click();
    assert.equal(cpResult.dataset.a, 'plant-snake');
    assert.equal(cpResult.dataset.b, 'plant-areca-palm');
    assert.equal(new URL(cpWin.location.href).searchParams.get('a'), 'plant-snake');
    assert.equal(new URL(cpWin.location.href).searchParams.get('b'), 'plant-areca-palm');

    // Swap flips A and B cleanly
    cpSwap.click();
    assert.equal(cpResult.dataset.a, 'plant-areca-palm');
    assert.equal(cpResult.dataset.b, 'plant-snake');

    // Selecting same plant hides verdict cards and displays same-plant warning
    cpB.value = 'plant-areca-palm';
    cpB.dispatchEvent(new MockEvent('change'));
    assert.equal(cpResult.querySelectorAll('.cmp-verdicts').length, 0);
    assert.ok(cpResult.querySelector('.diag-avoid'));

    cpReset.click();
    assert.equal(cpA.value, 'plant-monstera');
    assert.equal(cpB.value, 'plant-pothos');
    assert.equal(new URL(cpWin.location.href).search, '');
  }

  // 5-step houseplant finder quiz (strict ASPCA pet-safe filter, low-light match, compare-top-2 link, invalid params, reset)
  {
    const qzRoot = new MockElement('main');
    const qzForm = new MockElement('form', { id: 'qz-form' });
    const qzPet = new MockElement('select', { id: 'qz-pet', value: 'any' });
    const qzLight = new MockElement('select', { id: 'qz-light', value: 'indirect' });
    const qzWater = new MockElement('select', { id: 'qz-water', value: 'medium' });
    const qzSize = new MockElement('select', { id: 'qz-size', value: 'any' });
    const qzGoal = new MockElement('select', { id: 'qz-goal', value: 'beginner' });
    const qzStatus = new MockElement('output', { id: 'qz-status' });
    const qzCopy = new MockElement('button', { id: 'qz-copy' });
    const qzReset = new MockElement('button', { id: 'qz-reset', hidden: true });
    const qzCopyStatus = new MockElement('span', { id: 'qz-copy-status' });
    qzForm.append(qzPet, qzLight, qzWater, qzSize, qzGoal, qzStatus, qzCopy, qzReset, qzCopyStatus);
    const qzResult = new MockElement('section', { id: 'qz-result' });
    const mkQ = (id, name, light, pet, drought, size, easy, bloom, foliage, succulent) => ({
      id, name, latin: name, url: `en-${id}.html`, waterUrl: `en-watering-calc.html?plant=${id}`,
      soilUrl: 'en-soil-mix.html?preset=general', light, lightLabel: light, pet, petLabel: pet,
      drought, droughtLabel: drought, size, sizeLabel: size, easy, bloom, foliage, succulent, specialty: false,
    });
    const qzData = new MockElement('script', {
      id: 'quiz-data',
      textContent: JSON.stringify({
        compareBase: 'en-compare.html',
        plants: [
          mkQ('plant-snake', 'Snake', 'low', 'toxic', 'high', 'medium', true, false, true, false),
          mkQ('plant-parlor-palm', 'Parlor palm', 'low', 'safe', 'medium', 'compact', true, false, true, false),
          mkQ('plant-spider', 'Spider', 'indirect', 'safe', 'medium', 'medium', true, false, true, false),
          mkQ('plant-fortune', 'Money tree', 'indirect', 'safe', 'medium', 'floor', true, false, true, false),
          mkQ('plant-jasmine', 'Jasmine', 'bright', 'safe', 'low', 'medium', true, true, false, false),
        ],
        labels: {
          topTitle: 'Top {n}', matchFmt: '{pct}%', rank1: '#1', rank2: '#2', rank3: '#3',
          compareTop: 'Compare top 2', profileLink: 'Profile', waterLink: 'Water', soilLink: 'Soil',
          why: { petSafe: 'Safe', lightExact: 'Light', lightFlex: 'Flex', droughtMatch: 'Water', sizeMatch: 'Size', easy: 'Easy', bloom: 'Bloom', foliage: 'Foliage' },
          copied: 'Copied', statusFmt: '{n} {top}',
        },
      }),
    });
    qzRoot.append(qzForm, qzResult, qzData);

    const { context: qzCtx, win: qzWin } = makeSandbox(lang, qzRoot, {
      url: 'https://plant-care-guide.xyz/en-quiz.html?pet=bogus&light=mars&goal=nope',
    });
    runScript('js/quiz.js', qzCtx);
    assert.equal(qzPet.value, 'any', `Invalid quiz params must fall back safely (${lang})`);
    assert.equal(qzResult.querySelector('.qz-cards').querySelectorAll('article').length, 3);
    assert.match(qzResult.querySelector('.qz-compare-cta').querySelector('a').href, /^en-compare\.html#prefill\?a=plant-.*&b=plant-/);

    // Strict ASPCA pet-safe filter + low light must NEVER include toxic snake plant and must rank parlor palm #1
    qzPet.value = 'safe';
    qzLight.value = 'low';
    qzPet.dispatchEvent(new MockEvent('change'));
    const safeCards = qzResult.querySelector('.qz-cards').querySelectorAll('article');
    assert.ok(safeCards.every((c) => c.dataset.pet === 'safe'), `Pet-safe quiz must strictly exclude toxic species (${lang})`);
    assert.equal(qzResult.dataset.top, 'plant-parlor-palm', `Low-light pet-safe top pick must be parlor palm (${lang})`);
    assert.equal(new URL(qzWin.location.href).searchParams.get('pet'), 'safe');

    qzReset.click();
    assert.equal(qzPet.value, 'any');
    assert.equal(qzLight.value, 'indirect');
    assert.equal(new URL(qzWin.location.href).search, '');
  }

  // Grow-light height & daily hours calculator (scorch risk, weak light, wattage sync, invalid params, reset)
  {
    const glRoot = new MockElement('main');
    const glForm = new MockElement('form', { id: 'gl-form' });
    const glPlant = new MockElement('select', { id: 'gl-plant', value: 'indirect' });
    const glLamp = new MockElement('select', { id: 'gl-lamp', value: 'bulb' });
    const glDist = new MockElement('input', { id: 'gl-dist', type: 'number', value: '30' });
    const glAmb = new MockElement('select', { id: 'gl-ambient', value: 'dim' });
    const glWatts = new MockElement('input', { id: 'gl-watts', type: 'number', value: '18' });
    const glStatus = new MockElement('output', { id: 'gl-status' });
    const glCopy = new MockElement('button', { id: 'gl-copy' });
    const glReset = new MockElement('button', { id: 'gl-reset', hidden: true });
    const glCopyStatus = new MockElement('span', { id: 'gl-copy-status' });
    glForm.append(glPlant, glLamp, glDist, glAmb, glWatts, glStatus, glCopy, glReset, glCopyStatus);
    const glResult = new MockElement('section', { id: 'gl-result' });
    const glData = new MockElement('script', {
      id: 'grow-light-data',
      textContent: JSON.stringify({
        groups: [
          { id: 'low', short: 'Low', minPpfd: 40, maxPpfd: 120, targetDli: 3.0, maxSafePpfd: 220 },
          { id: 'indirect', short: 'Indirect', minPpfd: 100, maxPpfd: 240, targetDli: 6.5, maxSafePpfd: 360 },
          { id: 'succulent', short: 'Succulent', minPpfd: 300, maxPpfd: 620, targetDli: 15.5, maxSafePpfd: 850 },
        ],
        lamps: [
          { id: 'usb', defaultWatts: 12, ppfd30: 45, minSafeCm: 12 },
          { id: 'bulb', defaultWatts: 18, ppfd30: 125, minSafeCm: 20 },
          { id: 'panel', defaultWatts: 75, ppfd30: 440, minSafeCm: 30 },
        ],
        ambient: [
          { id: 'none', dli: 0 },
          { id: 'dim', dli: 1.5 },
          { id: 'indirect', dli: 4.5 },
        ],
        labels: {
          statusOptimal: 'Opt', statusClose: 'Close', statusFar: 'Far', statusSufficient: 'Suff',
          runTimer: '{min}-{max}h', runShort: '{min}-{max}h', raiseTo: 'Raise {cm} {min}-{max}h', lowerTo: 'Lower {cm} {min}-{max}h',
          intensityTitle: 'PPFD', intensityBody: '{ppfd} {dist} {minP}-{maxP} {dli}',
          heightTitle: 'Height', heightOptimal: '{dist} {recMin}-{recMax}', heightClose: '{dist} {plant} {maxSafe} {recMin}-{recMax}', heightFar: '{dist} {recMin}-{recMax}',
          powerTitle: 'Power', powerBody: '{watts}W {avgH}h {kwh}kWh',
          linksTitle: 'Links', links: [{ href: 'en-window-light.html', label: 'Window' }],
          copied: 'Copied', statusFmt: '{plant} {dist} {ppfd} {headline}',
        },
      }),
    });
    glRoot.append(glForm, glResult, glData);

    const { context: glCtx, win: glWin } = makeSandbox(lang, glRoot, {
      url: 'https://plant-care-guide.xyz/en-grow-light.html?plant=bogus&lamp=mars&dist=999',
    });
    runScript('js/grow-light.js', glCtx);
    assert.equal(glPlant.value, 'indirect', `Invalid grow-light plant must fall back (${lang})`);
    assert.equal(glResult.dataset.status, 'optimal');
    assert.ok(Number(glResult.dataset.hours) >= 10 && Number(glResult.dataset.hours) <= 14, `Default DLI timer hours must be realistic (${lang}): ${glResult.dataset.hours}`);

    // Quantum panel at 15cm over low-light foliage must flag scorch risk ('too-close')
    glPlant.value = 'low';
    glLamp.value = 'panel';
    glLamp.dispatchEvent(new MockEvent('change'));
    assert.equal(glWatts.value, '75', `Changing fixture must sync default wattage (${lang})`);
    glDist.value = '15';
    glDist.dispatchEvent(new MockEvent('input'));
    assert.equal(glResult.dataset.status, 'too-close', `Quantum panel at 15cm over low-light must warn too-close (${lang})`);
    assert.equal(new URL(glWin.location.href).searchParams.get('lamp'), 'panel');

    // Weak USB lamp at 60cm over succulents in windowless room must flag 'too-far'
    glPlant.value = 'succulent';
    glLamp.value = 'usb';
    glLamp.dispatchEvent(new MockEvent('change'));
    glAmb.value = 'none';
    glDist.value = '60';
    glDist.dispatchEvent(new MockEvent('input'));
    assert.equal(glResult.dataset.status, 'too-far', `USB lamp at 60cm over succulents must warn too-far (${lang})`);

    glReset.click();
    assert.equal(glPlant.value, 'indirect');
    assert.equal(glLamp.value, 'bulb');
    assert.equal(glWatts.value, '18');
    assert.equal(new URL(glWin.location.href).search, '');
  }

  // Indoor Humidity & VPD Calculator (js/humidity.js)
  {
    const hmRoot = new MockElement('main');
    const hmForm = new MockElement('form', { id: 'hm-form' });
    const hmGroup = new MockElement('select', { id: 'hm-group', value: 'tropical' });
    const hmTemp = new MockElement('input', { id: 'hm-temp', value: '22' });
    const hmUnit = new MockElement('select', { id: 'hm-unit', value: 'c' });
    const hmRh = new MockElement('input', { id: 'hm-rh', value: '40' });
    const hmAir = new MockElement('select', { id: 'hm-air', value: 'calm' });
    const hmStatus = new MockElement('output', { id: 'hm-status' });
    const hmCopy = new MockElement('button', { id: 'hm-copy' });
    const hmPng = new MockElement('button', { id: 'hm-png' });
    const hmCopyStatus = new MockElement('span', { id: 'hm-copy-status' });
    const hmReset = new MockElement('button', { id: 'hm-reset', hidden: true });
    const hmResult = new MockElement('section', { id: 'hm-result' });
    const hmData = new MockElement('script', {
      id: 'humidity-data',
      textContent: JSON.stringify({
        groups: [
          { id: 'ferns', short: 'Ferns', minRh: 55, maxRh: 75, minVpd: 0.45, maxVpd: 1.0, idealText: '55-75%' },
          { id: 'tropical', short: 'Tropical', minRh: 45, maxRh: 65, minVpd: 0.6, maxVpd: 1.3, idealText: '45-65%' },
          { id: 'succulent', short: 'Succulent', minRh: 20, maxRh: 48, minVpd: 1.0, maxVpd: 2.3, idealText: '20-48%' },
        ],
        airModes: [
          { id: 'calm', rhDelta: 0, tempDelta: 0 },
          { id: 'radiator', rhDelta: -10, tempDelta: 2.5 },
          { id: 'cluster', rhDelta: 5, tempDelta: 0 },
        ],
        recommendations: {
          veryDry: [{ id: 'plant-snake', name: 'Snake plant', href: 'en-plant-snake.html' }],
          moderateDry: [{ id: 'plant-pothos', name: 'Pothos', href: 'en-plant-pothos.html' }],
          balanced: [{ id: 'plant-monstera', name: 'Monstera', href: 'en-plant-monstera.html' }],
          humid: [{ id: 'plant-prayer-plant', name: 'Prayer plant', href: 'en-plant-prayer-plant.html' }],
        },
        labels: {
          statusOptimal: 'Optimal',
          statusDry: 'Dry',
          statusCriticalDry: 'Critical',
          statusHumid: 'Humid',
          headlineOptimal: '{group} {rh}% {vpd}',
          headlineDry: '{group} {rh}% {vpd}',
          headlineCritical: '{group} {rh}% {vpd}',
          headlineHumid: '{group} {rh}% {vpd}',
          links: [],
        },
      }),
    });
    hmForm.append(hmGroup, hmTemp, hmUnit, hmRh, hmAir, hmStatus, hmCopy, hmPng, hmCopyStatus, hmReset);
    hmRoot.append(hmForm, hmResult, hmData);

    const { context: hmCtx, win: hmWin } = makeSandbox(lang, hmRoot, {
      url: 'https://plant-care-guide.xyz/en-humidity.html?group=bogus&rh=999&temp=999',
    });
    runScript('js/humidity.js', hmCtx);
    assert.equal(hmGroup.value, 'tropical', `Invalid humidity group must fall back (${lang})`);
    assert.equal(hmRh.value, '40', `Invalid RH must fall back (${lang})`);
    // 22°C, 40% RH -> SVP ≈ 2.64 kPa, VPD ≈ 1.59 kPa -> dry for tropical
    assert.equal(hmResult.dataset.status, 'dry');
    assert.ok(Number(hmResult.dataset.vpd) > 1.5 && Number(hmResult.dataset.vpd) < 1.7);

    // Radiator mode over ferns at 35% -> effective 25% RH -> critical-dry
    hmGroup.value = 'ferns';
    hmRh.value = '35';
    hmAir.value = 'radiator';
    hmAir.dispatchEvent(new MockEvent('change'));
    assert.equal(hmResult.dataset.rh, '25');
    assert.equal(hmResult.dataset.status, 'critical-dry');

    // Switching C -> F converts 22°C -> 72°F cleanly
    hmUnit.value = 'f';
    hmUnit.dispatchEvent(new MockEvent('change'));
    assert.equal(hmTemp.value, '72');

    // Succulents at 80% RH -> too humid
    hmGroup.value = 'succulent';
    hmAir.value = 'calm';
    hmRh.value = '80';
    hmRh.dispatchEvent(new MockEvent('input'));
    assert.equal(hmResult.dataset.status, 'humid');

    hmReset.click();
    assert.equal(hmGroup.value, 'tropical');
    assert.equal(hmUnit.value, 'c');
    assert.equal(hmTemp.value, '22');
    assert.equal(new URL(hmWin.location.href).search, '');
  }

  // 47-Plant Propagation & Rooting Timeline Planner (js/propagate.js)
  {
    const prRoot = new MockElement('main');
    const prForm = new MockElement('form', { id: 'pr-form' });
    const prPlant = new MockElement('select', { id: 'pr-plant', value: 'plant-monstera' });
    const prMethod = new MockElement('select', { id: 'pr-method', value: 'auto' });
    const prSeason = new MockElement('select', { id: 'pr-season', value: 'spring' });
    const prWarmth = new MockElement('select', { id: 'pr-warmth', value: 'warm' });
    const prStatus = new MockElement('output', { id: 'pr-status' });
    const prCopy = new MockElement('button', { id: 'pr-copy' });
    const prPng = new MockElement('button', { id: 'pr-png' });
    const prCopyStatus = new MockElement('span', { id: 'pr-copy-status' });
    const prReset = new MockElement('button', { id: 'pr-reset', hidden: true });
    const prResult = new MockElement('section', { id: 'pr-result' });
    const prData = new MockElement('script', {
      id: 'propagate-data',
      textContent: JSON.stringify({
        plants: [
          { id: 'plant-monstera', name: 'Monstera', latin: 'Monstera deliciosa', url: 'en-plant-monstera.html', best: 'water', ok: ['water', 'soil'], callous: [0, 1], root: [18, 35], pot: [42, 65], rate: 'high', tip: 'monstera' },
          { id: 'plant-parlor-palm', name: 'Parlour palm', latin: 'Chamaedorea elegans', url: 'en-plant-parlor-palm.html', best: 'division', ok: ['division'], callous: [0, 0], root: [21, 35], pot: [30, 45], rate: 'med', tip: 'palm' },
        ],
        tips: { monstera: 'Keep a stem node.', palm: 'Palms only divide.' },
        labels: {
          methods: { auto: 'Best', water: 'Water', soil: 'Soil', division: 'Division', leaf: 'Leaf' },
          headlineFmt: '{plant} {rMin}-{rMax}',
          headlineDivision: '{plant} div {pMin}-{pMax}',
          mismatchMsg: 'Mismatch {chosen} -> {best}',
          switchBtn: 'Switch to {best}',
          stage1Tag: '1', stage2Tag: '2', stage3Tag: '3',
          stage1TitleNow: 'Now', stage1TitleWait: '{cMin}-{cMax}',
          stage2Title: '{rMin}-{rMax}', stage2TitleDiv: 'Div',
          stage3Title: '{pMin}-{pMax}',
        },
      }),
    });
    prForm.append(prPlant, prMethod, prSeason, prWarmth, prStatus, prCopy, prPng, prCopyStatus, prReset);
    prRoot.append(prForm, prResult, prData);

    const { context: prCtx, win: prWin } = makeSandbox(lang, prRoot, {
      url: 'https://plant-care-guide.xyz/en-propagate.html?plant=bogus&method=laser',
    });
    runScript('js/propagate.js', prCtx);
    assert.equal(prPlant.value, 'plant-monstera');
    assert.equal(prResult.dataset.method, 'water');
    assert.equal(prResult.dataset.mismatch, '0');
    const springRoot = Number(prResult.dataset.rootMin);

    // Winter + cool must stretch rooting days significantly
    prSeason.value = 'winter';
    prWarmth.value = 'cool';
    prWarmth.dispatchEvent(new MockEvent('change'));
    assert.ok(Number(prResult.dataset.rootMin) > springRoot, `Winter cool must stretch rooting (${lang})`);

    // Leaf cutting on parlour palm must flag mismatch and fall back to division
    prPlant.value = 'plant-parlor-palm';
    prMethod.value = 'leaf';
    prMethod.dispatchEvent(new MockEvent('change'));
    assert.equal(prResult.dataset.mismatch, '1', `Palm leaf cutting must warn mismatch (${lang})`);
    assert.equal(prResult.dataset.method, 'division');

    prReset.click();
    assert.equal(prPlant.value, 'plant-monstera');
    assert.equal(prMethod.value, 'auto');
    assert.equal(new URL(prWin.location.href).search, '');
  }

  // Repotting Readiness Scorer (js/repot-check.js)
  {
    const rcRoot = new MockElement('main');
    const rcForm = new MockElement('form', { id: 'rc-form' });
    const rcGroup = new MockElement('select', { id: 'rc-group', value: 'aroid' });
    const rcRoots = new MockElement('select', { id: 'rc-roots', value: 'burst' });
    const rcAge = new MockElement('select', { id: 'rc-age', value: 'old' });
    const rcSeason = new MockElement('select', { id: 'rc-season', value: 'spring' });
    const rcHealth = new MockElement('select', { id: 'rc-health', value: 'healthy' });
    const rcPot = new MockElement('input', { id: 'rc-pot', value: '14' });
    const rcStatus = new MockElement('output', { id: 'rc-status' });
    const rcCopy = new MockElement('button', { id: 'rc-copy' });
    const rcPng = new MockElement('button', { id: 'rc-png' });
    const rcCopyStatus = new MockElement('span', { id: 'rc-copy-status' });
    const rcReset = new MockElement('button', { id: 'rc-reset', hidden: true });
    const rcResult = new MockElement('section', { id: 'rc-result' });
    const rcData = new MockElement('script', {
      id: 'repot-check-data',
      textContent: JSON.stringify({
        groups: [
          { id: 'aroid', short: 'Aroids', snugBonus: 0, soilPreset: 'aroid', stepSmall: 3, stepLarge: 5, cadence: '1-2y' },
          { id: 'snug', short: 'Snug', snugBonus: -18, soilPreset: 'snake', stepSmall: 2, stepLarge: 3, cadence: '2-3y' },
        ],
        rootClues: [{ id: 'burst', score: 45 }, { id: 'none', score: 5 }],
        ages: [{ id: 'new', score: 0 }, { id: 'old', score: 28 }],
        seasons: [{ id: 'spring', score: 20 }, { id: 'winter', score: -12 }],
        healths: [{ id: 'healthy' }, { id: 'rot' }, { id: 'bloom' }, { id: 'justbought' }],
        labels: { statusReady: 'Ready {score}', statusEmergency: 'Emergency', statusHold: 'Hold {score}', statusSoon: 'Soon {score}' },
      }),
    });
    rcForm.append(rcGroup, rcRoots, rcAge, rcSeason, rcHealth, rcPot, rcStatus, rcCopy, rcPng, rcCopyStatus, rcReset);
    rcRoot.append(rcForm, rcResult, rcData);
    const { context: rcCtx, win: rcWin } = makeSandbox(lang, rcRoot, {
      url: 'https://plant-care-guide.xyz/en-repot-check.html?pot=999&group=nope',
    });
    runScript('js/repot-check.js', rcCtx);
    assert.equal(rcPot.value, '14');
    assert.equal(rcResult.dataset.verdict, 'ready');
    assert.equal(rcResult.dataset.nextPot, '17');
    rcHealth.value = 'rot';
    rcSeason.value = 'winter';
    rcHealth.dispatchEvent(new MockEvent('change'));
    assert.equal(rcResult.dataset.verdict, 'emergency');
    assert.equal(rcResult.dataset.nextPot, '14');
    rcHealth.value = 'justbought';
    rcHealth.dispatchEvent(new MockEvent('change'));
    assert.equal(rcResult.dataset.verdict, 'hold');
    rcReset.click();
    assert.equal(new URL(rcWin.location.href).search, '');
  }

  // Fertiliser & NPK Planner (js/feed-calc.js)
  {
    const fcRoot = new MockElement('main');
    const fcForm = new MockElement('form', { id: 'fc-form' });
    const fcGroup = new MockElement('select', { id: 'fc-group', value: 'foliage' });
    const fcSeason = new MockElement('select', { id: 'fc-season', value: 'spring' });
    const fcState = new MockElement('select', { id: 'fc-state', value: 'ready' });
    const fcStatus = new MockElement('output', { id: 'fc-status' });
    const fcCopy = new MockElement('button', { id: 'fc-copy' });
    const fcPng = new MockElement('button', { id: 'fc-png' });
    const fcCopyStatus = new MockElement('span', { id: 'fc-copy-status' });
    const fcReset = new MockElement('button', { id: 'fc-reset', hidden: true });
    const fcResult = new MockElement('section', { id: 'fc-result' });
    const fcData = new MockElement('script', {
      id: 'feed-calc-data',
      textContent: JSON.stringify({
        groups: [
          { id: 'foliage', short: 'Foliage', npk: '3-1-2', strength: '50%', cadenceSpring: '2-4w', cadenceAutumn: '6w', flush: '2-3m' },
          { id: 'carnivorous', short: 'Bog', npk: '0-0-0', strength: '0%', cadenceSpring: 'Never', cadenceAutumn: 'Never', flush: 'Distilled' },
        ],
        seasons: [{ id: 'spring' }, { id: 'winter' }],
        states: [{ id: 'ready' }, { id: 'repotted' }, { id: 'stressed' }],
        labels: { statusFeed: 'Feed', statusHold: 'Hold', statusNever: 'Never' },
      }),
    });
    fcForm.append(fcGroup, fcSeason, fcState, fcStatus, fcCopy, fcPng, fcCopyStatus, fcReset);
    fcRoot.append(fcForm, fcResult, fcData);
    const { context: fcCtx, win: fcWin } = makeSandbox(lang, fcRoot);
    runScript('js/feed-calc.js', fcCtx);
    assert.equal(fcResult.dataset.action, 'feed');
    fcState.value = 'repotted';
    fcState.dispatchEvent(new MockEvent('change'));
    assert.equal(fcResult.dataset.action, 'hold');
    fcState.value = 'ready';
    fcGroup.value = 'carnivorous';
    fcGroup.dispatchEvent(new MockEvent('change'));
    assert.equal(fcResult.dataset.action, 'never');
    fcReset.click();
    assert.equal(new URL(fcWin.location.href).search, '');
  }

  // Vacation Survival Planner (js/vacation.js)
  {
    const vcRoot = new MockElement('main');
    const vcForm = new MockElement('form', { id: 'vc-form' });
    const vcTrip = new MockElement('select', { id: 'vc-trip', value: 'week' });
    const vcGroup = new MockElement('select', { id: 'vc-group', value: 'standard' });
    const vcPot = new MockElement('select', { id: 'vc-pot', value: 'plastic' });
    const vcClim = new MockElement('select', { id: 'vc-climate', value: 'cool' });
    const vcStatus = new MockElement('output', { id: 'vc-status' });
    const vcCopy = new MockElement('button', { id: 'vc-copy' });
    const vcPng = new MockElement('button', { id: 'vc-png' });
    const vcCopyStatus = new MockElement('span', { id: 'vc-copy-status' });
    const vcReset = new MockElement('button', { id: 'vc-reset', hidden: true });
    const vcResult = new MockElement('section', { id: 'vc-result' });
    const vcData = new MockElement('script', {
      id: 'vacation-data',
      textContent: JSON.stringify({
        groups: [
          { id: 'drought', short: 'Drought', safeDays: 21 },
          { id: 'standard', short: 'Standard', safeDays: 10 },
          { id: 'thirsty', short: 'Thirsty', safeDays: 5 },
        ],
        trips: [{ id: 'week', days: 8 }, { id: 'two', days: 14 }],
        pots: [{ id: 'plastic', factor: 1.0 }, { id: 'terracotta', factor: 0.72 }],
        climates: [{ id: 'cool', factor: 1.15 }, { id: 'warm', factor: 0.78 }],
        labels: { statusSolo: 'Solo', statusPrep: 'Prep', statusSitter: 'Sitter' },
      }),
    });
    vcForm.append(vcTrip, vcGroup, vcPot, vcClim, vcStatus, vcCopy, vcPng, vcCopyStatus, vcReset);
    vcRoot.append(vcForm, vcResult, vcData);
    const { context: vcCtx, win: vcWin } = makeSandbox(lang, vcRoot);
    runScript('js/vacation.js', vcCtx);
    assert.equal(vcResult.dataset.tier, 'solo');
    vcTrip.value = 'two';
    vcGroup.value = 'thirsty';
    vcPot.value = 'terracotta';
    vcClim.value = 'warm';
    vcClim.dispatchEvent(new MockEvent('change'));
    assert.equal(vcResult.dataset.tier, 'sitter');
    vcReset.click();
    assert.equal(new URL(vcWin.location.href).search, '');
  }

  // Indoor Pest Identifier & Safe Treatment Matrix (js/pests.js)
  {
    const psRoot = new MockElement('main');
    const psForm = new MockElement('form', { id: 'ps-form' });
    const psClue = new MockElement('select', { id: 'ps-clue', value: 'all' });
    const psLoc = new MockElement('select', { id: 'ps-loc', value: 'all' });
    const psQuery = new MockElement('input', { id: 'ps-query', value: '' });
    const psStatus = new MockElement('output', { id: 'ps-status' });
    const psCopy = new MockElement('button', { id: 'ps-copy' });
    const psPng = new MockElement('button', { id: 'ps-png' });
    const psCopyStatus = new MockElement('span', { id: 'ps-copy-status' });
    const psReset = new MockElement('button', { id: 'ps-reset', hidden: true });
    const psGrid = new MockElement('div', { id: 'ps-grid' });
    const cardGnats = new MockElement('article', { attrs: { 'data-pest-card': 'fungus-gnats' } });
    const btnGnats = new MockElement('button', { attrs: { 'data-select-pest': 'fungus-gnats' } });
    cardGnats.append(btnGnats);
    const cardMites = new MockElement('article', { attrs: { 'data-pest-card': 'spider-mites' } });
    const btnMites = new MockElement('button', { attrs: { 'data-select-pest': 'spider-mites' } });
    cardMites.append(btnMites);
    psGrid.append(cardGnats, cardMites);
    const psResult = new MockElement('section', { id: 'ps-result' });
    const psData = new MockElement('script', {
      id: 'pests-data',
      textContent: JSON.stringify({
        pests: [
          { id: 'fungus-gnats', clue: 'flies', loc: 'soil', risk: 'soil', riskLabel: 'Soil', name: 'Fungus Gnats', latin: 'Bradysia', clueSummary: 'Tiny flies', confirm: 'Potato slice', petSafe: 'BTI + sticky traps', timeline: ['D1', 'D7', 'D14'], mistake: 'Overwatering', keywords: 'gnats soil' },
          { id: 'spider-mites', clue: 'webbing', loc: 'underside', risk: 'high', riskLabel: 'High', name: 'Spider Mites', latin: 'Tetranychus', clueSummary: 'Fine webbing', confirm: 'Paper tap', petSafe: 'Shower + soap', timeline: ['D1', 'D5', 'D10'], mistake: 'Misting only', keywords: 'mites webbing' },
        ],
        labels: { statusFmt: '{shown}/{total}:{name}', selectBtn: 'View', selectedBtn: 'Viewing' },
      }),
    });
    psForm.append(psClue, psLoc, psQuery, psStatus, psCopy, psPng, psCopyStatus, psReset);
    psRoot.append(psForm, psGrid, psResult, psData);
    const { context: psCtx, win: psWin } = makeSandbox(lang, psRoot);
    runScript('js/pests.js', psCtx);
    assert.equal(psResult.dataset.pest, 'fungus-gnats');
    assert.equal(cardGnats.hidden, false);
    assert.equal(cardMites.hidden, false);
    psClue.value = 'webbing';
    psClue.dispatchEvent(new MockEvent('change'));
    assert.equal(cardGnats.hidden, true);
    assert.equal(cardMites.hidden, false);
    assert.equal(psResult.dataset.pest, 'spider-mites');
    psReset.click();
    assert.equal(psResult.dataset.pest, 'fungus-gnats');
    assert.equal(new URL(psWin.location.href).search, '');
  }

  // Room-by-Room Plant Planner (js/rooms.js)
  {
    const rmRoot = new MockElement('main');
    const rmForm = new MockElement('form', { id: 'rm-form' });
    const rmRoom = new MockElement('select', { id: 'rm-room', value: 'bedroom' });
    const rmPet = new MockElement('select', { id: 'rm-pet', value: 'all' });
    const rmCare = new MockElement('select', { id: 'rm-care', value: 'all' });
    const rmStatus = new MockElement('output', { id: 'rm-status' });
    const rmCopy = new MockElement('button', { id: 'rm-copy' });
    const rmPng = new MockElement('button', { id: 'rm-png' });
    const rmCopyStatus = new MockElement('span', { id: 'rm-copy-status' });
    const rmReset = new MockElement('button', { id: 'rm-reset', hidden: true });
    const rmResult = new MockElement('section', { id: 'rm-result' });
    const rmData = new MockElement('script', {
      id: 'rooms-data',
      textContent: JSON.stringify({
        rooms: [
          { id: 'bedroom', label: 'Bedroom', short: 'Bedroom', badge: 'Calm', climate: 'Dry', avoid: 'Wet', bestLights: ['low', 'indirect'], preferSizes: ['medium'], preferDrought: ['high'], preferHumidity: ['low'], picks: ['plant-cast-iron-plant', 'plant-snake'] },
          { id: 'hallway', label: 'Hallway', short: 'Hallway', badge: 'Low light', climate: 'Dim', avoid: 'Sun', bestLights: ['low'], preferSizes: ['medium'], preferDrought: ['high'], preferHumidity: ['low'], picks: ['plant-cast-iron-plant', 'plant-parlor-palm', 'plant-snake'] },
        ],
        plants: [
          { id: 'plant-cast-iron-plant', name: 'Cast Iron Plant', latin: 'Aspidistra elatior', url: 'en-plant-cast-iron-plant.html', waterUrl: 'en-watering-calc.html', light: 'low', lightLabel: 'Low', easy: true, pet: 'safe', petNote: 'Safe', drought: 'high', humidity: 'low', size: 'medium' },
          { id: 'plant-parlor-palm', name: 'Parlour Palm', latin: 'Chamaedorea elegans', url: 'en-plant-parlor-palm.html', waterUrl: 'en-watering-calc.html', light: 'low', lightLabel: 'Low', easy: true, pet: 'safe', petNote: 'Safe', drought: 'medium', humidity: 'medium', size: 'compact' },
          { id: 'plant-snake', name: 'Snake Plant', latin: 'Sansevieria', url: 'en-plant-snake.html', waterUrl: 'en-watering-calc.html', light: 'low', lightLabel: 'Low', easy: true, pet: 'toxic', petNote: 'Toxic', drought: 'high', humidity: 'low', size: 'medium' },
        ],
        labels: { petLabels: { safe: 'Safe', toxic: 'Toxic' }, statusFmt: '{room}:{n}' },
      }),
    });
    rmForm.append(rmRoom, rmPet, rmCare, rmStatus, rmCopy, rmPng, rmCopyStatus, rmReset);
    rmRoot.append(rmForm, rmResult, rmData);
    const { context: rmCtx, win: rmWin } = makeSandbox(lang, rmRoot);
    runScript('js/rooms.js', rmCtx);
    assert.equal(rmResult.dataset.room, 'bedroom');
    assert.equal(rmResult.dataset.count, '3');
    rmRoom.value = 'hallway';
    rmPet.value = 'safe';
    rmPet.dispatchEvent(new MockEvent('change'));
    assert.equal(rmResult.dataset.room, 'hallway');
    assert.equal(rmResult.dataset.count, '2');
    rmReset.click();
    assert.equal(rmResult.dataset.room, 'bedroom');
    assert.equal(new URL(rmWin.location.href).search, '');
  }

  // New Plant 30-Day Acclimation Planner (js/acclimate.js)
  {
    const acRoot = new MockElement('main');
    const acForm = new MockElement('form', { id: 'ac-form' });
    const acGroup = new MockElement('select', { id: 'ac-group', value: 'foliage' });
    const acSource = new MockElement('select', { id: 'ac-source', value: 'bigbox' });
    const acState = new MockElement('select', { id: 'ac-state', value: 'healthy' });
    const acPets = new MockElement('select', { id: 'ac-pets', value: 'none' });
    const acStatus = new MockElement('output', { id: 'ac-status' });
    const acCopy = new MockElement('button', { id: 'ac-copy' });
    const acPng = new MockElement('button', { id: 'ac-png' });
    const acCopyStatus = new MockElement('span', { id: 'ac-copy-status' });
    const acReset = new MockElement('button', { id: 'ac-reset', hidden: true });
    const acResult = new MockElement('section', { id: 'ac-result' });
    const acData = new MockElement('script', {
      id: 'acclimate-data',
      textContent: JSON.stringify({
        groups: [{ id: 'foliage', short: 'Foliage', waitDays: 14, lightNote: 'Soft', waterNote: 'Check' }],
        sources: [{ id: 'bigbox', risk: 1 }, { id: 'shipped', risk: 2 }],
        states: [{ id: 'healthy', urgent: false }, { id: 'soggy', urgent: true }],
        labels: { verdictWait: 'Wait', verdictGentle: 'Gentle', verdictEmergency: 'Emergency', stepTitles: ['D1', 'D2', 'D8', 'D15'] },
      }),
    });
    acForm.append(acGroup, acSource, acState, acPets, acStatus, acCopy, acPng, acCopyStatus, acReset);
    acRoot.append(acForm, acResult, acData);
    const { context: acCtx, win: acWin } = makeSandbox(lang, acRoot);
    runScript('js/acclimate.js', acCtx);
    assert.equal(acResult.dataset.verdict, 'wait');
    acState.value = 'soggy';
    acState.dispatchEvent(new MockEvent('change'));
    assert.equal(acResult.dataset.verdict, 'emergency');
    acReset.click();
    assert.equal(acResult.dataset.verdict, 'wait');
    assert.equal(new URL(acWin.location.href).search, '');
  }

  // Club embed citation card widget (js/tools-embed.js)
  {
    const emRoot = new MockElement('main');
    const emSel = new MockElement('select', { id: 'embed-tool', value: 'tools' });
    const emCode = new MockElement('textarea', { id: 'embed-code' });
    const emPrev = new MockElement('div', { id: 'embed-preview' });
    const emCopy = new MockElement('button', { id: 'embed-copy' });
    const emStatus = new MockElement('span', { id: 'embed-status' });
    const emData = new MockElement('script', {
      id: 'embed-widget-data',
      textContent: JSON.stringify({
        items: [
          { id: 'tools', title: 'Tools Hub', desc: '45 free tools', url: 'https://plant-care-guide.xyz/en-tools.html' },
          { id: 'pet-safety', title: 'Pet Safety', desc: 'ASPCA checker', url: 'https://plant-care-guide.xyz/en-pet-safety.html' },
        ],
        labels: { openCta: 'Open', cardNote: 'Free', copied: 'Copied HTML' },
      }),
    });
    emRoot.append(emSel, emCode, emPrev, emCopy, emStatus, emData);

    const { context: emCtx } = makeSandbox(lang, emRoot);
    runScript('js/tools-embed.js', emCtx);
    assert.ok(emCode.value.includes('https://plant-care-guide.xyz/en-tools.html'), `Embed snippet must render initial URL (${lang})`);
    emSel.value = 'pet-safety';
    emSel.dispatchEvent(new MockEvent('change'));
    assert.ok(emCode.value.includes('https://plant-care-guide.xyz/en-pet-safety.html'), `Changing embed tool must update snippet (${lang})`);
    assert.ok(!emCode.value.includes('<script'), `Embed snippet must remain zero-script (${lang})`);
  }
}

/* ----------------------------------------------- 8. Test js/care-check.js */

const decisionMatrix = {
  snake: ([spot, soil, env]) => {
    const primary = spot === 2 ? 3 : spot === 0 ? 0 : soil === 1 ? 3 : soil === 2 ? 2 : 1;
    return env ? [primary, env + 3] : [primary];
  },
  succulent: ([leaves, stem, form]) => {
    if (stem === 2) return form ? [3, form + 3] : [3];
    if (stem === 1) {
      if (form === 1) return [4, 3];
      return form === 2 ? [2, 5] : [2];
    }
    const out = leaves === 0 ? [0] : leaves === 2 ? [1, 3] : [1];
    if (form === 2) out.push(5);
    else if (form === 1 && leaves > 0) out.push(4);
    return out;
  },
  travel: ([days, cycle, helper]) => {
    let primary;
    if (cycle === 0) primary = 0;
    else if (days === 0 || (cycle === 2 && days === 1)) primary = 1;
    else if (helper === 0) primary = 2;
    else if (helper === 1) primary = 3;
    else primary = 4;
    return cycle !== 0 && days >= 1 ? [primary, 5] : [primary];
  },
  cloudy: ([sample, tissue, env]) => {
    const primary = tissue === 2 || sample === 2 ? 3 : tissue === 1 ? 2 : sample === 0 ? 0 : 1;
    return env ? [primary, env + 3] : [primary];
  },
  orchid: ([drop, air, pot]) => {
    const primary = drop === 2 ? 3 : drop === 0 ? 0 : air > 0 ? 1 : pot === 2 ? 4 : 2;
    return drop === 1 ? [primary, 5] : [primary];
  },
  crust: ([where, test, habit]) => {
    const primary = where === 2 || test === 2 ? 3 : test === 0 ? 0 : where === 1 ? 1 : 2;
    return habit ? [primary, habit + 3] : [primary];
  },
  bathroom: ([win, spot, fan]) => {
    const primary = win === 0 ? 0 : win === 2 ? 3 : spot === 0 ? 1 : 2;
    return fan ? [primary, fan + 3] : [primary];
  },
  fiddle: ([loss, soil, change]) => {
    const primary = soil === 2 ? 2 : loss === 0 ? 0 : loss === 1 ? 4 : soil === 1 ? 1 : 3;
    const out = [primary];
    if (soil === 1 && primary !== 1) out.push(1);
    if (change) out.push(5);
    return out;
  },
  calathea: ([pattern, weight, water]) => {
    if (pattern === 2) {
      const out = [4];
      if (weight === 2) out.push(2);
      else if (weight === 1) out.push(1);
      if (water === 1) out.push(5);
      else if (water === 2) out.push(3);
      return out;
    }
    if (pattern === 0) {
      const out = weight === 2 ? [2, 0] : weight === 1 ? [1, 0] : [0];
      if (water === 1) out.push(5);
      else if (water === 2) out.push(3);
      return out;
    }
    const primary = weight === 1 ? 1 : weight === 2 ? 2 : water === 1 ? 5 : water === 2 ? 3 : 4;
    const out = [primary];
    if (water === 1 && primary !== 5) out.push(5);
    else if (water === 2 && primary !== 3) out.push(3);
    return out;
  },
  monstera: ([leaves, light, stem]) => {
    const primary = leaves === 2 ? 2 : leaves === 1 || light === 1 ? 1 : 0;
    const out = [primary];
    if (stem === 1) out.push(3);
    else if (stem === 2) out.push(5);
    if (light === 2) out.push(4);
    return out;
  },
  specks: ([wipe, paper, webs]) => {
    const primary = paper === 2 ? 3 : (paper === 1 || webs === 1) ? 2 : wipe === 0 ? 0 : wipe === 2 ? 1 : 4;
    const out = [primary];
    if (paper === 1 || paper === 2 || webs === 1) out.push(5);
    else if (primary === 1) out.push(4);
    return out;
  },
  phalaenopsis: ([spike, core, growth]) => {
    const out = [spike];
    if (core === 1) out.push(3);
    else if (core === 2) out.push(4);
    if (growth > 0) out.push(5);
    return out;
  },
  summer: ([group, leaf, heat]) => {
    if (leaf === 2) {
      const out = [3];
      if (group === 1) out.push(0);
      else if (group === 2) out.push(2);
      if (heat === 2) out.push(4);
      else if (heat === 1) out.push(1);
      return out;
    }
    const out = [group === 0 ? 5 : group === 1 ? 0 : 2];
    if (leaf === 1) out.push(3);
    if (heat === 1) out.push(1);
    else if (heat === 2) out.push(4);
    return out;
  },
  fern: ([kind, edge, pot]) => {
    const out = [pot === 2 ? 2 : pot === 1 ? 1 : edge === 0 ? 0 : 5];
    out.push(kind === 0 ? 4 : 3);
    return out;
  },
  airplant: ([mount, drying, curl]) => {
    if (curl === 2) {
      const out = [5];
      if (mount >= 1) out.push(1);
      if (drying === 1) out.push(3);
      return out;
    }
    const out = [curl === 1 ? 4 : 0];
    if (mount >= 1) out.push(1);
    if (drying === 1) out.push(3);
    else if (drying === 2 || curl === 1) out.push(2);
    return out;
  },
  propagation: ([material, method, sign]) => {
    const out = [material === 1 ? 0 : material === 2 || method === 2 ? 3 : method === 1 ? 2 : 1];
    if (sign === 1) out.push(4);
    else if (sign === 2) out.push(5);
    return out;
  },
  lighting: ([shadow, spot, response]) => {
    const out = [shadow === 0 ? 0 : shadow === 1 ? 1 : 2];
    if (spot === 2) out.push(3);
    if (response === 1) out.push(4);
    else if (response === 2) out.push(5);
    return out;
  },
  hydroponic: ([goal, water, roots]) => {
    if (water === 2 || roots === 2) {
      const out = [2];
      if (water === 1) out.push(1);
      if (roots === 2) out.push(4);
      return out;
    }
    const out = [water === 1 ? 1 : 0];
    if (goal === 0 && roots === 1) out.push(3);
    else if (goal === 2) out.push(5);
    else out.push(4);
    return out;
  },
  cactus: ([type, change, mix]) => {
    const primary = change === 2 ? 3 : change === 1 ? 2 : mix === 1 ? 1 : mix === 2 ? 4 : 0;
    const out = [primary];
    if (mix === 1 && primary !== 1) out.push(1);
    else if (mix === 2 && primary !== 4) out.push(4);
    if (type === 2 && primary !== 0) out.push(0);
    else if (type === 1 && change === 1) out.push(0);
    else if (mix === 0 && (type === 0 || change === 0)) out.push(5);
    return out;
  },
  aquatic: ([plant, depth, issue]) => {
    const out = [plant === 2 ? 2 : plant === 1 ? 1 : depth === 1 ? 3 : 0];
    if (issue === 1) out.push(4);
    else if (issue === 2 || depth === 2) out.push(5);
    return out;
  },
  top10: ([space, routine, trap]) => {
    const out = [routine === 2 ? 3 : space === 2 ? 2 : space === 1 ? 1 : 0];
    if (trap === 1) out.push(4);
    else if (trap === 2) out.push(5);
    return out;
  },
  starter: ([light, space, care]) => {
    const out = [light === 0 ? 0 : space === 2 ? 3 : light === 2 ? 4 : care === 1 || space === 0 ? 1 : 2];
    if (care === 2) out.push(5);
    return out;
  },
  araceae: ([plant, tie, leaf]) => {
    const out = [tie === 1 ? 1 : tie === 2 ? 2 : 0];
    if (tie === 0) out.push(3);
    else if (tie === 1 && plant === 1) out.push(3);
    else if (tie === 1 && plant === 2) out.push(0);
    else if (tie === 2) out.push(plant === 0 ? 3 : 0);
    if (leaf === 1) out.push(4);
    else if (leaf === 2) out.push(5);
    return out;
  },
  bulb: ([cold, medium, progress]) => {
    const out = [cold === 0 ? 0 : 1, medium === 2 ? 3 : 2];
    if (progress === 1) out.push(4);
    else if (progress === 2) out.push(5);
    return out;
  },
  large: ([fit, height, care]) => {
    const out = [fit === 2 ? 1 : 0];
    if (height === 1) out.push(2);
    else if (height === 2) out.push(3);
    if (care === 1) out.push(4);
    else if (care === 2) out.push(5);
    return out;
  },
};

for (const [rule, expectedFn] of Object.entries(decisionMatrix)) {
  for (const lang of ['zh-CN', 'en', 'it']) {
    const root = new MockElement('main');
    const box = new MockElement('section', { id: `${rule}-check`, dataset: { decision: rule } });
    const form = new MockElement('form', { hidden: true });
    const selects = [0, 1, 2].map(() => new MockElement('select', { value: '' }));
    form.append(...selects);
    const live = new MockElement('div', { attrs: { 'aria-live': 'polite' } });
    const tips = [0, 1, 2, 3, 4, 5].map((i) => new MockElement('p', { textContent: 'tip-' + i }));
    live.append(...tips);
    box.append(form, live);
    root.append(box);

    const { context } = makeSandbox(lang, root);
    runScript('js/care-check.js', context);
    assert.equal(form.hidden, false);

    form.dispatchEvent(new MockEvent('submit'));
    assert.ok(tips.every((p) => p.hidden), `Empty submit must stay hidden (${rule}/${lang})`);

    const matrixOutputs = new Map();
    for (let i = 0; i < 27; i++) {
      const choices = [i % 3, Math.floor(i / 3) % 3, Math.floor(i / 9)];
      selects.forEach((s, j) => { s.value = String(choices[j]); });
      form.dispatchEvent(new MockEvent('change'));
      assert.ok(tips.every((p) => p.hidden), `Stale output must hide on change (${rule}/${lang})`);

      form.dispatchEvent(new MockEvent('submit'));
      const visibleInOrder = live.children.filter((p) => !p.hidden).map((p) => tips.indexOf(p));
      assert.deepEqual(visibleInOrder, expectedFn(choices), `Decision order/result mismatch (${rule}/${lang}) for ${choices}`);
      matrixOutputs.set(choices.join(','), visibleInOrder.join(','));
    }

    if (lang === 'zh-CN') {
      // Every dropdown field must affect output in at least one combination (no dead inputs)
      for (let f = 0; f < 3; f++) {
        let affects = false;
        for (let a = 0; a < 3; a++) {
          for (let b = 0; b < 3; b++) {
            const seen = new Set();
            for (let v = 0; v < 3; v++) {
              const c = f === 0 ? [v, a, b] : f === 1 ? [a, v, b] : [a, b, v];
              seen.add(matrixOutputs.get(c.join(',')));
            }
            if (seen.size > 1) affects = true;
          }
        }
        assert.ok(affects, `Dead dropdown field ${f} in care-check rule "${rule}"`);
      }
    }
  }
}

// Semantic safety invariants independent of rule formulas
{
  const evalRule = (rule, choices) => {
    const root = new MockElement('main');
    const box = new MockElement('section', { id: `${rule}-check`, dataset: { decision: rule } });
    const form = new MockElement('form', { hidden: true });
    const selects = choices.map((v) => new MockElement('select', { value: String(v) }));
    form.append(...selects);
    const live = new MockElement('div', { attrs: { 'aria-live': 'polite' } });
    const tips = [0, 1, 2, 3, 4, 5].map((i) => new MockElement('p', { textContent: 'tip-' + i }));
    live.append(...tips);
    box.append(form, live);
    root.append(box);
    const { context } = makeSandbox('en', root);
    runScript('js/care-check.js', context);
    form.dispatchEvent(new MockEvent('submit'));
    return live.children.filter((p) => !p.hidden).map((p) => tips.indexOf(p));
  };
  assert.ok(!evalRule('succulent', [1, 1, 1]).includes(2), 'Lithops must never be told to behead');
  assert.equal(evalRule('succulent', [1, 1, 1])[0], 4, 'Lithops soft base must prioritise non-beheading tip');
  assert.equal(evalRule('hydroponic', [2, 0, 2])[0], 2, 'Hydroponic rotting roots must prioritise rot trim');
  assert.ok(!evalRule('hydroponic', [0, 2, 1]).includes(3), 'Cloudy/sour jar must not suggest potting into soil simultaneously');
  assert.equal(evalRule('calathea', [0, 2, 0])[0], 2, 'Calathea standing water must prioritise drainage even with normal dusk lifting');
  assert.ok(!evalRule('calathea', [1, 0, 0]).includes(3), 'Calathea with no draught must not output draught warning');
  assert.equal(evalRule('summer', [0, 2, 0])[0], 3, 'Summer succulent rot must prioritise isolation');
  assert.ok(!evalRule('summer', [0, 2, 0]).includes(5), 'Summer succulent rot must not tell reader to wait to water');
  assert.equal(evalRule('airplant', [0, 0, 2])[0], 5, 'Air plant base rot must prioritise stop soaking & isolate');
  assert.ok(!evalRule('airplant', [0, 0, 2]).includes(2), 'Air plant base rot must not output post-watering invert tip');
  assert.ok(evalRule('fiddle', [0, 1, 0]).includes(1), 'Fiddle-leaf fig dry nursery core must not be silently ignored');
}

console.log(
  `JS checks passed: ${jsCount} client scripts + ${mjsCount} build modules + sw.js syntax-checked; ` +
    'pot-fit, pothos-check (27x3), care-check (25 tools x 27x3), dose (3-lang), garden-store + editions + garden-quick, water-log, list-filter, edition-search, reader, calculators, pet-safety, window-light, grow-light, tools-embed, diagnose, calendar-guide, soil-mix, watering-calc, compare & quiz verified.'
);
