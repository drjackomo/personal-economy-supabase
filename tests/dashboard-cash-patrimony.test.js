import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync } from 'node:fs';
const source = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
const cash = readFileSync(new URL('../js/contanti.js', import.meta.url), 'utf8');
function extract(name) {
  const start = source.indexOf(`function ${name}(`);
  assert.ok(start >= 0, name);
  const rest = source.slice(start);
  const next = rest.slice(1).search(/\n(?:async )?function /);
  return next < 0 ? rest : rest.slice(0, next + 1);
}
const elements = new Map();
const box = vm.createContext({ document: { getElementById(id) {
  if (!elements.has(id)) elements.set(id, { textContent: '', title: '', classList: { remove() {}, toggle() {} } });
  return elements.get(id);
} }, formatEuro: n => `${n} €` });
vm.runInContext(cash, box);
for (const name of ['buildDashboardMovingAverage', 'calcDashboardYearsBetween', 'calcDashboardBestYear', 'calcDashboardMaxDrawdown', 'formatDashboardPercent', 'updateDashboardPatrimonyInsights', 'buildDashboardPatrimonyTooltipRows', 'buildDashboardYearlyPoints', 'buildDashboardCashWealthSeries', 'dashboardCashTooltipRows', 'dashboardCashTooltipExtra', 'dashboardCashSegments', 'dashboardCashMovingAverage', 'updateDashboardCashInsights']) {
  vm.runInContext(extract(name), box);
}
const point = (date, value = 1000) => ({ period: date, filterPeriod: date.slice(0, 7), year: +date.slice(0, 4), month: +date.slice(5, 7), value, patrimonyTotal: value, checkingValue: value - 200, portfolioValue: 200, revolutPersonalValue: 0, source: 'transactions_investments_snapshots_revolut_personal' });
const row = (date, amount, owner = 'jack') => ({ date, amount, owner });
const plain = x => JSON.parse(JSON.stringify(x));
test('historical points and original input remain exactly unchanged; actual opening counted once', () => {
  const base = [point('2026-10-04'), point('2026-10-06', 1100)];
  const before = structuredClone(base);
  const out = box.buildDashboardCashWealthSeries(base, [row('2026-10-05', 50), row('2026-10-06', -10)], '2026-10-16');
  assert.equal(out[0], base[0]);
  assert.deepEqual(base, before);
  assert.deepEqual(out.map(p => [p.period, p.value]), [['2026-10-04', 1000], ['2026-10-05', 1050], ['2026-10-06', 1140]]);
});
test('cash-only dates carry previous base, include all owners and cents, zero remains available', () => {
  const out = box.buildDashboardCashWealthSeries([point('2026-10-04')], [row('2026-10-05', '0.10'), row('2026-10-05', '0.20', 'erica'), row('2026-10-07', '-0.30', 'simone')], '2026-10-16');
  assert.equal(out.at(-2).cashValue, .3);
  assert.equal(out.at(-1).cashValue, 0);
  assert.equal(out.at(-1).cashAvailable, true);
  assert.equal(out.at(-1).basePeriod, '2026-10-04');
  assert.ok(box.dashboardCashTooltipRows(out.at(-1)).some(r => r.name === 'Contanti' && r.value === '0 €'));
  assert.match(box.dashboardCashTooltipExtra(out.at(-1)), /2026-10-04/);
  assert.deepEqual(plain(box.dashboardCashTooltipRows(out[0])), plain(box.buildDashboardPatrimonyTooltipRows(out[0])));
});
test('never backfills from a later base; future cash is excluded; future base remains unchanged', () => {
  const future = point('2026-10-20');
  const out = box.buildDashboardCashWealthSeries([point('2026-10-08'), future], [row('2026-10-05', 20), row('2026-10-18', 900)], '2026-10-16');
  assert.equal(out[0].period, '2026-10-08');
  assert.equal(out[0].cashValue, 20);
  assert.equal(out.at(-1), future);
});
test('missing/invalid cash is an error; delayed first observation does not invent zero cash', () => {
  const base = [point('2026-10-04'), point('2026-10-06')];
  for (const rows of [[], [row('2026-10-05', null)], [row('2026-02-30', 2)], [row('2026-10-05', 2, 'unknown')], [row('2026-10-20', 2)]]) {
    assert.throws(() => box.buildDashboardCashWealthSeries(base, rows, '2026-10-16'));
  }
  const out = box.buildDashboardCashWealthSeries(base, [row('2026-10-09', 10)], '2026-10-16');
  assert.equal(out.find(p => p.period === '2026-10-06').cashAvailable, undefined);
  assert.equal(out.at(-1).period, '2026-10-09');
});
test('same-day checking withdrawal and cash deposit offset; earlier cash participates once', () => {
  const out = box.buildDashboardCashWealthSeries([point('2026-10-04'), point('2026-10-05', 900)], [row('2026-10-03', 20), row('2026-10-05', 100)], '2026-10-16');
  assert.equal(out.at(-1).value, 1020);
});
test('line segments never bridge perimeters; trend restarts its window', () => {
  const points = [point('2026-10-03'), point('2026-10-04'), { ...point('2026-10-05'), cashAvailable: true }, { ...point('2026-10-06'), cashAvailable: true }];
  assert.deepEqual(plain(box.dashboardCashSegments(points, points.map(p => p.value))), [[1000, 1000, null, null], [null, null, 1000, 1000]]);
  assert.deepEqual(plain(box.dashboardCashMovingAverage(points, 2)), [null, 1000, null, 1000]);
});
test('cross-perimeter statistics suppressed, including annual view; comparable best years retained', () => {
  const points = [point('2025-01-01', 100), point('2025-12-01', 110), point('2026-10-04', 200), { ...point('2026-10-05', 1000), cashAvailable: true }];
  box.updateDashboardCashInsights(points, 'month');
  assert.equal(elements.get('patrimonyCagr').textContent, '—');
  assert.equal(elements.get('patrimonyDd').textContent, '—');
  assert.match(elements.get('patrimonyBest').textContent, /2025/);
  box.updateDashboardCashInsights(box.buildDashboardYearlyPoints(points), 'year', points);
  assert.equal(elements.get('patrimonyCagr').textContent, '—');
  box.updateDashboardCashInsights(points.slice(0, 2), 'month');
  assert.notEqual(elements.get('patrimonyCagr').textContent, '—');
  assert.equal(elements.get('patrimonyCagr').title, '');
  box.updateDashboardCashInsights([points.at(-1)], 'month');
  assert.equal(elements.get('patrimonyCagr').textContent, '—');
});

function asyncHarness(cashPromise) {
  let resolveBase;
  const basePromise = new Promise(resolve => { resolveBase = resolve; });
  const status = { textContent: '' };
  const renders = [];
  const context = vm.createContext({ console, Intl, Date,
    wealthTrendCanvas: {}, supabaseClient: {}, wealthTrendSeries: [],
    patrimonyState: { range: { start: '', end: '', preset: 'all' } },
    document: { getElementById: () => status },
    fetchCashRows: () => cashPromise,
    fetchDashboardWealthSeries: () => basePromise,
    buildDashboardCashWealthSeries: box.buildDashboardCashWealthSeries,
    setWealthTrendState() {}, hideWealthTrendTooltip() {},
    initPatrimonyState(points) { context.patrimonyState.range.end = points.at(-1).filterPeriod; },
    applyPatrimonyPreset() { context.patrimonyState.range.end = context.wealthTrendSeries.at(-1).filterPeriod; },
    refreshDashboardWealthTrend() { renders.push(plain(context.wealthTrendSeries)); },
  });
  const start = source.indexOf('async function loadDashboardWealthTrend(');
  const end = source.indexOf('\nfunction initPatrimonyControls(', start);
  vm.runInContext(source.slice(start, end), context);
  return { context, status, renders, resolveBase };
}
test('async cash completion preserves a custom range entered during loading', async () => {
  let resolveCash;
  const harness = asyncHarness(new Promise(resolve => { resolveCash = resolve; }));
  const pending = harness.context.loadDashboardWealthTrend();
  harness.resolveBase([point('2026-10-04')]);
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(harness.renders.length, 1);
  harness.context.patrimonyState.range = { start: '2026-09', end: '2026-09', preset: 'custom' };
  resolveCash([row('2026-10-05', 30)]);
  await pending;
  assert.equal(harness.context.patrimonyState.range.end, '2026-09');
  assert.equal(harness.renders.length, 2);
  assert.equal(harness.renders.at(-1).at(-1).value, 1030);
});
test('cash loading failure and empty archive preserve base and show explicit warning', async () => {
  for (const request of [Promise.resolve([]), Promise.reject(new Error('offline'))]) {
    const harness = asyncHarness(request);
    const pending = harness.context.loadDashboardWealthTrend();
    harness.resolveBase([point('2026-10-04')]);
    await pending;
    assert.equal(harness.context.wealthTrendSeries[0].value, 1000);
    assert.match(harness.status.textContent, /Contanti non inclusi/);
  }
});
test('automatic all range extends to cash-only dates after asynchronous load', async () => {
  const harness = asyncHarness(Promise.resolve([row('2026-10-05', 30)]));
  const pending = harness.context.loadDashboardWealthTrend();
  harness.resolveBase([point('2026-09-30')]);
  await pending;
  assert.equal(harness.context.patrimonyState.range.end, '2026-10');
});
test('chart configuration splits lines and fills without adding artificial observations', () => {
  let config;
  Object.assign(box, { wealthTrendCanvas: { classList: { remove() {}, add() {} } }, wealthTrendChart: null,
    wealthTrendLegend: {}, patrimonyState: { mode: 'month', trend: true },
    computeDashboardNiceRange: () => ({ min: 0, max: 2000, step: 500 }),
    formatDashboardAxisEuro: x => x,
    DashboardMiniLookerChart: function(options) { config = options; },
  });
  vm.runInContext(extract('drawDashboardWealthChart'), box);
  const points = [point('2026-10-04'), { ...point('2026-10-05', 1030), cashAvailable: true, cashValue: 30, basePeriod: '2026-10-04' }];
  box.drawDashboardWealthChart(points);
  assert.deepEqual(plain(config.labels), ['2026-10-04', '2026-10-05']);
  assert.deepEqual(plain(config.series[0].values), [1000, null]);
  assert.deepEqual(plain(config.series[1].values), [null, 1030]);
  assert.ok(config.series.every(s => s.spanGaps === false));
  assert.equal(config.series[1].pointRadii[1], 3);
  assert.ok(config.tooltipRows(1).some(r => r.name === 'Contanti'));
  assert.ok(!config.tooltipRows(0).some(r => r.name === 'Contanti'));
});
