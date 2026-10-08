import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync } from 'node:fs';
const source = readFileSync(new URL('../js/contanti.js', import.meta.url), 'utf8');
const box = vm.createContext({ console });
vm.runInContext(source, box);
const fields = (amount, direction = 'income') => Object.fromEntries(Object.entries({ amount, direction, date: '2026-10-05', description: ' Spesa ', owner: 'jack' }).map(([key, value]) => [key, key === 'direction' ? { checked: value === 'income' } : { value }]));
test('cash signed payload supports Italian decimals and rejects invalid amounts', () => {
  for (const raw of ['1234,50', '1.234,50', '1234.50']) {
    assert.equal(box.cashPayload(fields(raw)).amount, 1234.5);
    assert.equal(box.cashPayload(fields(raw, 'expense')).amount, -1234.5);
  }
  for (const raw of ['0', '-10', 'abc', '1,234', '1e2', '10000000000']) assert.throws(() => box.cashPayload(fields(raw)));
  const payload = box.cashPayload(fields('10'));
  assert.equal(payload.description, 'Spesa');
  assert.deepEqual(Object.keys(payload).sort(), ['amount', 'date', 'description', 'owner']);
  const invalid = fields('10'); invalid.date.value = '2026-02-30';
  assert.throws(() => box.cashPayload(invalid));
});
test('full-dataset totals use integer cents and remain independent of owner paging', () => {
  const rows = [{ owner: 'jack', amount: '0.10' }, { owner: 'jack', amount: '0.20' }, { owner: 'erica', amount: '-12.30' }, { owner: 'simone', amount: 5 }];
  const totals = box.cashTotals(rows);
  assert.equal(totals.jack.net, 30); assert.equal(totals.erica.expense, -1230);
  assert.equal(totals.totale.income, 530); assert.equal(totals.totale.net, -700);
  const page = box.cashPage(rows, 'jack', '1', 2);
  assert.equal(page.rows.length, 1); assert.equal(page.pages, 2); assert.equal(totals.totale.net, -700);
  assert.equal(box.cashPage(rows, 'erica', '10', 5).page, 1);
  assert.equal(box.cashPage([], 'all', 'all', 8).pages, 1);
  assert.equal(box.cashPage(rows, 'all', 'all', 1).rows.length, 4);
});
test('dataset fetch continues beyond server caps and never returns partial data on error', async () => {
  const dataset = Array.from({ length: 1205 }, (_, id) => ({ id }));
  const ranges = [], orders = [];
  const client = { from(table) {
    assert.equal(table, 'cash_transactions');
    return { select() { return this; }, order(key, options) { orders.push([key, options.ascending]); return this; },
      async range(start, end) { ranges.push([start, end]); return { data: dataset.slice(start, Math.min(start + 300, end + 1)) }; } };
  } };
  assert.equal((await box.fetchCashRows(client)).length, 1205);
  assert.deepEqual(ranges.map(range => range[0]), [0, 300, 600, 900, 1200, 1205]);
  assert.deepEqual(orders.slice(0, 2), [['date', false], ['id', false]]);
  client.from = () => ({ select() { return this; }, order() { return this; }, range: async () => ({ error: new Error('offline') }) });
  await assert.rejects(box.fetchCashRows(client), /offline/);
});
