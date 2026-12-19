'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const docs = path.join(__dirname, '..', 'docs');
const html = fs.readFileSync(path.join(docs, 'index.html'), 'utf8');
const source = fs.readFileSync(path.join(docs, 'demo.js'), 'utf8');
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);

function boot() {
  const elements = new Map();
  function element() {
    return {
      value: '', _text: '', children: [], listeners: {},
      get textContent() { return this._text; },
      set textContent(value) { this._text = String(value); },
      addEventListener(type, fn) { this.listeners[type] = fn; },
      click() { assert.equal(typeof this.listeners.click, 'function'); this.listeners.click(); },
      replaceChildren() { this.children = []; },
      append(...children) { this.children.push(...children); }
    };
  }
  for (const id of ids) elements.set(id, element());
  const get = id => { assert.ok(elements.has(id), 'missing HTML id: ' + id); return elements.get(id); };
  for (const id of ['balance','recipient','transfers','stock','orders','rejected']) {
    const value = html.match(new RegExp('<strong id="' + id + '">([^<]+)</strong>'));
    assert.ok(value, 'missing initial display: ' + id);
    get(id).textContent = value[1];
  }
  get('amount').value = '12.50';
  get('key').value = 'payment-001';
  get('orderKey').value = 'order-001';
  get('skills').value = 'java, spring boot, kafka';
  vm.runInNewContext(source, { document: { getElementById: get, createElement: element } }, { timeout: 1000 });
  return { get, click: id => get(id).click(), text: id => get(id).textContent };
}

test('HTML IDs are unique and fragment links resolve', () => {
  assert.equal(new Set(ids).size, ids.length);
  for (const m of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(m[1]), m[1]);
  assert.ok(ids.includes('sportshub')); // preserve historic demo links
  assert.ok(ids.includes('sports-club'));
});

test('same payment key debits only once and returns the same receipt', () => {
  const d = boot(); d.click('pay'); d.click('pay');
  assert.equal(d.text('balance'), '₹87.50');
  assert.equal(d.text('recipient'), '₹12.50');
  assert.equal(d.text('transfers'), '1');
  assert.match(d.text('paymentResult'), /Replay: original receipt PAY-001/);
});

test('changed amount on the same key is rejected without new debit', () => {
  const d = boot(); d.click('pay'); d.get('amount').value = '20.00'; d.click('pay');
  assert.match(d.text('paymentResult'), /Conflict/);
  assert.equal(d.text('balance'), '₹87.50');
  assert.equal(d.text('transfers'), '1');
});

test('invalid and insufficient payments do not mutate state', () => {
  const d = boot();
  for (const amount of ['-1', '0', '1.234', '101']) {
    d.get('amount').value = amount; d.click('pay');
    assert.equal(d.text('balance'), '₹100.00');
    assert.equal(d.text('transfers'), '0');
  }
  d.get('amount').value = '100.00'; d.click('pay');
  assert.equal(d.text('balance'), '₹0.00');
  assert.equal(d.text('transfers'), '1');
  d.click('payReset');
  assert.equal(d.text('balance'), '₹100.00');
  assert.equal(d.text('transfers'), '0');
});

test('checkout replay does not reserve stock again', () => {
  const d = boot(); d.click('order'); d.click('order');
  assert.equal(d.text('stock'), '9');
  assert.equal(d.text('orders'), '1');
  assert.match(d.text('orderResult'), /Original receipt/);
});

test('40 sequential purchases cannot oversell 10 units', () => {
  const d = boot(); d.click('burst');
  assert.equal(d.text('stock'), '0');
  assert.equal(d.text('orders'), '10');
  assert.equal(d.text('rejected'), '30');
  d.click('order'); assert.equal(d.text('stock'), '0'); assert.equal(d.text('orders'), '10');
  d.click('stockReset'); assert.equal(d.text('stock'), '10'); assert.equal(d.text('orders'), '0');
});

test('ranking is deterministic and normalized for repeated skills', () => {
  const d = boot();
  assert.match(d.get('results').children[0].children[0].textContent, /Backend Engineer — 3\/3/);
  d.get('skills').value = ' PYTHON, python, qdrant '; d.click('rank');
  assert.match(d.get('results').children[0].children[0].textContent, /Search Platform Developer — 2\/2/);
  assert.match(d.get('results').children[0].children[1].textContent, /python, qdrant/);
});

test('unknown skills remain explicit and blank input stays safe', () => {
  const d = boot(); d.get('skills').value = 'unknown-skill'; d.click('rank');
  for (const row of d.get('results').children) assert.match(row.children[1].textContent, /Matched: none/);
  d.get('skills').value = ''; d.click('rank');
  assert.equal(d.get('results').children.length, 3);
});
