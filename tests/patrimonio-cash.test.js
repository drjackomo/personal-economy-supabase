import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync } from 'node:fs';
const source = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
const html = readFileSync(new URL('../patrimonio.html', import.meta.url), 'utf8');
function extract(name) {
  const start = source.indexOf(`function ${name}(`);
  assert.ok(start >= 0);
  const rest = source.slice(start);
  const next = rest.slice(1).search(/\n(?:async )?function /);
  return next < 0 ? rest : rest.slice(0, next + 1);
}
function node() {
  return { children: [], textContent: '', classList: { values: [], add(x) { this.values.push(x); } },
    appendChild(child) { this.children.push(child); }, setAttribute(key, value) { this[key] = value; } };
}
const context = vm.createContext({ document: { createElement: node },
  formatEuro: n => `${n} €`, formatDashboardSignedEuro: n => `+${n} €`, formatDossierPercent: n => `${n * 100}%`, getValueClass: () => 'value-positive' });
vm.runInContext(readFileSync(new URL('../js/contanti.js', import.meta.url), 'utf8'), context);
for (const name of ['buildDashboardCashWealthSeries', 'buildPatrimonioCashRows', 'normalizePatrimonioRows', 'appendPatrimonioCell', 'renderPatrimonioMoneyCell', 'formatPatrimonioDelta', 'renderPatrimonioDeltaCell', 'renderPatrimonioPercentDeltaCell', 'renderPatrimonioCashComparisons']) vm.runInContext(extract(name), context);
const point = (date, value = 1000) => ({ period: date, value, patrimonyTotal: value, source: 'transactions_investments_snapshots_revolut_personal', checkingValue: 600, portfolioValue: 400, portfolioJackValue: 300, portfolioFigliValue: 100, revolutPersonalValue: 0 });
const cash = (date, amount) => ({ date, amount, owner: 'jack' });
test('HTML adds exactly one numeric column after Revolut and loads cash before app', () => {
  assert.match(html, /Revolut<\/th>\s*<th class="num">CONTANTI<\/th>\s*<th class="num">Totale/);
  assert.equal((html.match(/<th(?:\s|>)/g) || []).length, 10);
  assert.ok(html.indexOf('src="js/contanti.js') < html.indexOf('src="js/app.js'));
});
test('table keeps only original dates/order, leaves old values intact and does not double-count opening', () => {
  const base = [point('2026-10-04'), point('2026-10-06'), point('2026-10-09')];
  const before = structuredClone(base);
  const out = context.buildPatrimonioCashRows(base, [cash('2026-10-05', 30), cash('2026-10-07', -10)], '2026-10-16');
  assert.deepEqual(out.map(p => p.period), base.map(p => p.period));
  assert.equal(out[0], base[0]);
  assert.equal(out[1].patrimonyTotal, 1030);
  assert.equal(out[2].patrimonyTotal, 1020);
  assert.deepEqual(base, before);
  for (let i = 0; i < out.length; i++) for (const key of ['checkingValue', 'portfolioValue', 'portfolioJackValue', 'portfolioFigliValue', 'revolutPersonalValue']) assert.equal(out[i][key], base[i][key]);
  assert.equal(context.normalizePatrimonioRows(out)[0].period, '2026-10-09');
});
test('zero is available; future movements do not affect balances; unobservable totals are unavailable', () => {
  const base = [point('2026-10-04'), point('2026-10-05'), point('2026-10-06'), point('2026-10-20')];
  const out = context.buildPatrimonioCashRows(base, [cash('2026-10-05', 20), cash('2026-10-06', -20), cash('2026-10-20', 999)], '2026-10-16');
  assert.equal(out[2].cashValue, 0);
  assert.equal(out[2].cashAvailable, true);
  assert.equal(out[2].value, 1000);
  assert.equal(out[3].cashUnavailable, true);
  assert.ok(Number.isNaN(out[3].value));
  const unavailable = context.buildPatrimonioCashRows(base, null, '2026-10-16');
  assert.equal(unavailable[0], base[0]);
  assert.ok(unavailable.slice(1).every(p => p.cashUnavailable && Number.isNaN(p.patrimonyTotal)));
  assert.throws(() => context.buildPatrimonioCashRows(base, [], '2026-10-16'));
  const late = context.buildPatrimonioCashRows(base, [cash('2026-10-06', 5)], '2026-10-16');
  assert.equal(late[1].cashUnavailable, true);
});
test('comparisons suppress scope changes, including across months, and resume on new totals', () => {
  const before = point('2026-09-30');
  const first = { ...point('2026-10-05', 1030), cashAvailable: true };
  const next = { ...point('2026-10-06', 1040), cashAvailable: true };
  const boundary = node();
  context.renderPatrimonioCashComparisons(boundary, first, before, 1030, 1000);
  assert.ok(boundary.children.every(c => c.textContent === '—' && c['aria-label'].includes('cambio di perimetro')));
  const comparable = node();
  context.renderPatrimonioCashComparisons(comparable, next, first, 1040, 1030);
  assert.equal(comparable.children[0].textContent, '+10 €');
  assert.notEqual(comparable.children[1].textContent, '—');
  const missing = node();
  context.renderPatrimonioCashComparisons(missing, { cashUnavailable: true }, first, NaN, 1030);
  assert.ok(missing.children.every(c => c.textContent === '—' && c.title.includes('mancanti')));
});
test('renderer inserts cash in correct position and keeps detail payload unchanged', () => {
  const body = node(); let detail;
  const p = { ...point('2026-10-06', 1020), cashAvailable: true, cashValue: 20 };
  Object.assign(context, { patrimonioTableBody: body, patrimonioLayout: {}, patrimonioTableWrap: {}, patrimonioTableSubtitle: {}, patrimonioPeriodSummary: {}, patrimonioMonthSummary: {},
    patrimonioTableState: { rows: [p, point('2026-10-04')], selectedMonth: '2026-10', expandedKey: p.period },
    getPatrimonioMonthKey: p => p.period.slice(0, 7), getPatrimonioRowKey: p => p.period,
    renderPatrimonioExpandCell: row => row.appendChild(node()), formatPatrimonioDate: x => x,
    appendPatrimonioDetailRow: x => { detail = x; }, setPatrimonioTableState() {}, getPatrimonioMonthLabel: x => x,
  });
  vm.runInContext(extract('renderPatrimonioCurrentMonth'), context);
  context.renderPatrimonioCurrentMonth();
  assert.equal(body.children[0].children.length, 10);
  assert.equal(body.children[0].children[5].textContent, '0 €');
  assert.equal(body.children[0].children[6].textContent, '20 €');
  assert.equal(body.children[0].children[7].textContent, '1020 €');
  assert.equal(body.children[1].children[6].textContent, '—');
  assert.equal(body.children[1].children[7].textContent, '1000 €');
  assert.equal(detail.finecoJack, 900);
  assert.equal(detail.finecoFigli, 100);
  assert.equal(detail.portfolioValue, 400);
  assert.match(extract('appendPatrimonioDetailRow'), /cell.colSpan = 10/);
});
test('page loading handles cash errors and empty archive while retaining original observations', async () => {
  for (const fail of [true, false]) {
    let rendered;
    const status = {};
    const box = vm.createContext({ console, Intl, Date, supabaseClient: {},
      patrimonioLayout: {}, patrimonioTableWrap: {}, document: { getElementById: () => status },
      setPatrimonioTableState() {},
      fetchDashboardWealthSeries: async () => [point('2026-10-04'), point('2026-10-06')],
      fetchCashRows: async () => { if (fail) throw new Error('offline'); return []; },
      buildPatrimonioCashRows: context.buildPatrimonioCashRows,
      renderPatrimonioTable: rows => { rendered = rows; },
    });
    const start = source.indexOf('async function loadPatrimonioPage(');
    const end = source.indexOf('// Dashboard-only enrichment:', start);
    vm.runInContext(source.slice(start, end), box);
    await box.loadPatrimonioPage();
    assert.equal(rendered.length, 2);
    assert.equal(rendered[0].value, 1000);
    assert.equal(rendered[1].cashUnavailable, true);
    assert.match(status.textContent, /Contanti non disponibili/);
  }
});
