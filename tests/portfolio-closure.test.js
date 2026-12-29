import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";

const source = readFileSync(new URL("../js/app.js", import.meta.url), "utf8");
const functions = new Map(Array.from(source.matchAll(/^(?:async )?function (\w+)\([\s\S]*?^\}/gm), match => [match[1], match[0]]));

function loadFunctions(names, globals = {}) {
  const context = vm.createContext(globals);
  for (const name of names) {
    assert.ok(functions.has(name), name);
    vm.runInContext(functions.get(name), context);
  }
  return context;
}

const account = "JACK_MAIN_02830148";
const sold = "LU0514695690";
const held = "IE00B5BMR087";
const before = "2026-11-06";
const closure = "2026-11-11";
const after = "2026-11-12";
const basis = [
  { account_id: account, effective_date: "2025-07-01", cost_basis: 2777.40 },
  { account_id: account, effective_date: closure, cost_basis: 1842.60 },
];

const asset = (isin, closed = false, visible = true, date = closed ? closure : null, dossier = account) =>
  ({ dossier_id: dossier, isin, is_closed: closed, visible, closed_date: date });

const quote = (isin, date, value, dossier = account) =>
  ({ dossier_id: dossier, isin, snapshot_date: date, market_value: value });

const saved = (date, value, dossier = account) =>
  ({ account_id: dossier, snapshot_date: date, value });

const valuation = loadFunctions([
  "normalizeTitoliId", "getTitoliSeriesKey", "readInvestmentMarketValue", "isPortfolioPositionClosedAt",
  "indexInvestmentPositions", "valueInvestmentPositions",
  "buildClosureAwareInvestmentSnapshots", "getInvestmentValuationDate", "normalizeDashboardISODate", "dashboardDateMs",
  "getLatestInvestmentBasis", "getPreviousInvestmentBasis", "computeInvestmentsPerformanceSeries",
  "buildYearlyInvestmentsPoints", "normalizeDossierChartPointDate", "parseDossierSnapshotDate",
  "getPreviousDossierChartBasis", "buildDossierChartPointsForAccount", "buildDossierYearlyChartPoints",
  "getLatestDossierBasis", "isDossierSnapshotInRange", "buildDossierDetailRows", "buildDossierTotalsRows",
  "getDossierTotalsAccountIds", "buildDossierSnapshotsByDate", "buildDossierBasisMap",
], {
  dossierDetailDossierSelect: { value: account },
  getDossierSelectedRange: () => ({ startDate: before, endDate: "2026-12-01" }),
  getDossierTotalsSelectedRange: () => ({ startDate: before, endDate: "2026-12-01" }),
});

test("only open positions contribute today, independently of visibility and dossier", () => {
  const assets = [
    asset("OPEN_VISIBLE"), asset("OPEN_HIDDEN", false, false),
    asset("CLOSED_VISIBLE", true), asset("CLOSED_HIDDEN", true, false),
    asset("CLOSED_VISIBLE", false, true, null, "OTHER"),
  ];
  const quotes = [
    quote("OPEN_VISIBLE", closure, 40), quote("OPEN_HIDDEN", closure, 60),
    quote("CLOSED_VISIBLE", closure, 80), quote("CLOSED_HIDDEN", closure, 100),
    quote("CLOSED_VISIBLE", closure, 120, "OTHER"), quote("OPEN_VISIBLE", "2026-11-13", 2000),
  ];
  const rows = valuation.buildClosureAwareInvestmentSnapshots([saved(closure, 280)], assets, quotes, closure);
  assert.equal(rows.find(row => row.account_id === account).value, 100);
  assert.equal(rows.find(row => row.account_id === "OTHER").value, 120);
});

test("preserves earlier valuations and replaces the morning aggregate from the sale day onwards", () => {
  const morning = { ...quote(sold, closure, 917.52), created_at: "2026-11-11T11:07:27Z" };
  const quotes = [morning, quote(held, closure, 3672.55), quote(sold, after, 999)];
  const assets = [asset(sold, true, false), asset(held)];
  const original = [saved(before, 4533.50), saved(closure, 4590.07), saved(after, 4671.55)];
  const untouched = structuredClone({ original, quotes, assets });
  const today = "2026-11-13";
  const rows = valuation.buildClosureAwareInvestmentSnapshots(original, assets, quotes, today);
  assert.deepEqual(Array.from(rows, row => row.value), [4533.50, 3672.55, 3672.55, 3672.55]);
  assert.equal(rows[0], original[0]);
  assert.deepEqual({ original, quotes, assets }, untouched);

  const points = valuation.computeInvestmentsPerformanceSeries(rows, basis);
  assert.equal(points[0].basis, 2777.40);
  assert.equal(points[1].basis, 1842.60);
  assert.equal(points[1].previousBasis, 2777.40);
  assert.equal(points[1].isCapitalChange, true);
  assert.equal((points[1].totalValue - points[1].basis).toFixed(2), "1829.95");
  assert.equal(points[1].value.toFixed(2), "99.31");
  assert.equal(valuation.buildYearlyInvestmentsPoints(points)[0].dateIso, today);

  valuation.dossierPageState = { chartSnapshots: original, snapshots: rows, basisEvents: basis };
  const dossierPoints = valuation.buildDossierChartPointsForAccount(account, [before, closure, after, today, "2026-11-14"]);
  assert.equal(dossierPoints[1].totalValue, 4590.07);
  assert.equal(dossierPoints[1].totalCostBasis, 1842.60);
  assert.equal(dossierPoints[1].value.toFixed(2), "149.11");
  assert.equal(valuation.buildDossierYearlyChartPoints(dossierPoints)[0].dateIso, after);
  for (const rows of [valuation.buildDossierDetailRows(), valuation.buildDossierTotalsRows()]) {
    assert.equal(rows[1].total, 3672.55);
    assert.equal(rows[1].basis, 1842.60);
    assert.equal(rows[1].deltaVsBasis.toFixed(2), "1829.95");
  }
});

test("a sale without a same-day aggregate gets a point, including other established dossiers", () => {
  const rows = valuation.buildClosureAwareInvestmentSnapshots(
    [saved(before, 110), saved(before, 40, "OTHER")],
    [asset(sold, true), asset(held), asset(held, false, true, null, "OTHER")],
    [quote(sold, before, 30), quote(held, before, 80), quote(held, before, 40, "OTHER")],
    after,
  );
  const closureRows = rows.filter(row => row.snapshot_date === closure);
  assert.deepEqual(Array.from(closureRows, row => row.value), [80, 40]);
});

const currentPatrimony = loadFunctions([
  "buildCurrentDashboardPortfolio", "indexInvestmentPositions", "valueInvestmentPositions",
  "normalizeTitoliId", "getTitoliSeriesKey", "getInvestmentValuationDate", "readInvestmentMarketValue",
  "buildDashboardPortfolioTotalsByDate", "fetchDashboardWealthSeries", "buildDashboardCashWealthSeries",
  "buildDashboardHybridWealthSeries", "buildPatrimonioCashRows", "dashboardCashTooltipRows",
  "buildDashboardWealthSeries", "normalizeDashboardWealthDate", "normalizeDashboardISODate",
  "buildDashboardDossierTypeMap", "calcDashboardBestYear", "calcDashboardMaxDrawdown",
  "buildDashboardPatrimonyTooltipRows", "renderDashboardValues", "getMostRecentDate",
], { console: { log() {} }, formatEuro: value => value.toFixed(2), formatDashboardDate: date => date });
vm.runInContext(readFileSync(new URL("../js/contanti.js", import.meta.url), "utf8"), currentPatrimony);

test("Patrimonio uses the four dossier snapshots for 11 November while current cards keep their own source", async () => {
  const dossiers = [
    { account_id: account, type: "ADULT", visible: true },
    { account_id: "OTHER", type: "ADULT", visible: true },
    { account_id: "CHILD_ONE", type: "CHILD", visible: true },
    { account_id: "CHILD_TWO", type: "CHILD", visible: true },
  ];
  const assets = [
    asset(sold, true, false), asset(held, false, false), asset(held, false, true, null, "OTHER"),
    asset(sold, false, true, null, "CHILD_ONE"), asset(sold, false, true, null, "CHILD_TWO"),
  ];
  const basket = date => [
    quote(held, date, 3672.55), quote(held, date, 150000, "OTHER"),
    quote(sold, date, 12000, "CHILD_ONE"), quote(sold, date, 12035.24, "CHILD_TWO"),
  ];
  const quotes = [...basket(closure), quote(sold, closure, 917.52)];
  assert.equal(quotes.reduce((sum, row) => sum + row.market_value, 0).toFixed(2), "178625.31");
  const cc = { date: closure, balance: 42089.37 };
  const revolut = { date: before, revolut_personal: 2411.85, revolut_join: 1000, revolut_deposit: 1000 };
  const snapshots = date => [
    saved(date, date === before ? 4590.07 : 3672.55), saved(date, 150000, "OTHER"),
    saved(date, 12000, "CHILD_ONE"), saved(date, 12035.24, "CHILD_TWO"),
  ];
  const data = {
    patrimony_history: [{ period: "2025-12", year: 2025, month: 12, patrimony_total: 200000 }],
    transactions: [{ date: before, balance: cc.balance }, cc, { date: after, balance: cc.balance }],
    investments_snapshots: [...snapshots(before), ...snapshots(closure)],
    revolut_snapshots: [revolut],
    dossiers,
  };
  const reads = [];
  currentPatrimony.fetchDashboardPagedRows = async (table, select, configure) => {
    assert.ok(Object.hasOwn(data, table), `Unexpected table: ${table}`);
    reads.push(table);
    const query = {
      eq() { return this; }, gte() { return this; }, lte() { return this; },
      not() { return this; }, order() { return this; },
    };
    configure(query);
    if (table === "investments_snapshots") assert.match(select, /account_id,snapshot_date,created_at,value/);
    return data[table];
  };

  const series = await currentPatrimony.fetchDashboardWealthSeries();
  const cash = [{ date: before, owner: "jack", amount: 100 }];
  const table = currentPatrimony.buildPatrimonioCashRows(series, cash, after);
  const chart = currentPatrimony.buildDashboardCashWealthSeries(series, cash, after);
  assert.deepEqual(reads, ["patrimony_history", "transactions", "investments_snapshots", "revolut_snapshots", "dossiers"]);
  assert.deepEqual(structuredClone(chart), structuredClone(table));
  assert.equal(table[0].patrimonyTotal, 200000);
  assert.deepEqual(Array.from(table.slice(1), point => [point.period, point.portfolioValue]), [
    [before, 178625.31], [closure, 177707.79], [after, 177707.79],
  ]);
  const sale = table[2];
  assert.equal(sale.portfolioJackValue, 153672.55);
  assert.equal(sale.portfolioFigliValue, 24035.24);
  assert.equal(sale.patrimonyTotal, 222309.01);
  const tooltip = currentPatrimony.dashboardCashTooltipRows(chart[2]);
  assert.equal(tooltip.find(row => row.name === "Portafoglio").value, "177707.79");
  assert.equal(tooltip.find(row => row.name === "Totale Fineco").value, "219797.16");
  assert.equal(tooltip.find(row => row.name === "Totale").value, "222309.01");
  assert.equal((sale.value - table[1].value).toFixed(2), "-917.52");
  assert.equal(currentPatrimony.calcDashboardMaxDrawdown(chart.slice(1)).toFixed(6),
    ((sale.value - table[1].value) / table[1].value).toFixed(6));

  const portfolio = currentPatrimony.buildCurrentDashboardPortfolio(
    dossiers, assets, [...quotes, quote(sold, after, 917.52)], after,
  );
  const cards = new Map();
  currentPatrimony.setDashboardText = (id, value) => cards.set(id, value);
  currentPatrimony.renderDashboardValues({ cc, portfolio, revolut });
  assert.equal(cards.get("dashboard-portfolio-value"), "177707.79");
  assert.equal(cards.get("dashboard-fineco-value"), "219797.16");
  assert.equal(cards.get("dashboard-cc-value"), "42089.37");
  assert.equal(cards.get("dashboard-portfolio-date"), closure);
  assert.equal(cards.get("dashboard-fineco-date"), closure);
});

test("Patrimonio keeps April observations and carries dossier totals through partial saves", () => {
  const dates = ["2026-04-25", "2026-04-28", "2026-04-29", "2026-04-30",
    "2026-05-01", "2026-05-02", "2026-05-04", "2026-05-05"];
  const child = "CHILD";
  const newAccount = "NEW";
  const dossiers = [{ account_id: account }, { account_id: child, type: "CHILD", is_closed: true, visible: false }];
  const rows = [
    saved(dates[0], 100), saved(dates[0], 25, child),
    saved(dates[1], 110), saved(dates[1], 120),
    saved(dates[2], 130), saved(dates[2], null, child),
    saved(dates[4], 140),
    saved(dates[6], 150), saved(dates[6], 0, child),
    saved(dates[7], 160), saved(dates[7], 50, newAccount),
  ];
  const points = currentPatrimony.buildDashboardHybridWealthSeries(
    [], dates.map(date => ({ date, balance: 1000 })), rows, [], dossiers,
  );
  assert.deepEqual(Array.from(points, point => point.period), dates);
  assert.deepEqual(Array.from(points, point => point.portfolioValue), [125, 145, 155, 155, 165, 165, 150, 210]);
  assert.deepEqual(Array.from(points, point => point.portfolioFigliValue), [25, 25, 25, 25, 25, 25, 0, 0]);
  assert.ok(points.every(point => Number.isFinite(point.value)));
});

test("current portfolio distinguishes full liquidation from missing quotes and keeps the existing card perimeter", () => {
  const dossiers = [
    { account_id: account, type: "ADULT", visible: true },
    { account_id: "ARCHIVED", type: "CHILD", visible: true, is_closed: true },
  ];
  const assets = [asset(sold, true), asset(held, false, true, null, "ARCHIVED")];
  const liquidated = currentPatrimony.buildCurrentDashboardPortfolio(dossiers, assets, [], closure);
  assert.equal(liquidated.hasData, true);
  assert.equal(liquidated.jack, 0);
  const missing = currentPatrimony.buildCurrentDashboardPortfolio(dossiers, [...assets, asset(held)], [], closure);
  assert.equal(missing.hasData, false);
  assert.ok(Number.isNaN(missing.jack));
  assert.equal(currentPatrimony.buildCurrentDashboardPortfolio(dossiers, [], [], closure).hasData, false);

  const hiddenDossier = { account_id: "HIDDEN", type: "CHILD", visible: false };
  const withHidden = currentPatrimony.buildCurrentDashboardPortfolio(
    [...dossiers, hiddenDossier],
    [...assets, asset(held, false, false, null, "HIDDEN")],
    [quote(held, closure, 50, "HIDDEN")],
    closure,
  );
  assert.equal(withHidden.figli, 0);
  assert.equal(withHidden.date, null);
});

test("each closure uses its own date and a later registry entry does not invalidate earlier points", () => {
  const later = "2026-11-13";
  const newer = { ...asset("NEW"), created_at: `${later}T10:00:00Z` };
  const rows = valuation.buildClosureAwareInvestmentSnapshots(
    [saved(before, 110), saved(closure, 110)],
    [asset(sold, true), asset(held, true, true, after), newer],
    [quote(sold, before, 30), quote(held, before, 80), quote("NEW", later, 50)],
    later,
  );
  assert.deepEqual(Array.from(rows, row => [row.snapshot_date, row.value]), [
    [before, 110], [closure, 80], [after, 0], [later, 50],
  ]);
});

test("fully closed positions yield zero and an undated legacy closure preserves history", () => {
  const original = [saved(before, 100)];
  for (const date of [null, closure]) {
    const rows = valuation.buildClosureAwareInvestmentSnapshots(
      original, [asset(sold, true, false, date)], [], after,
    );
    assert.equal(rows[0], original[0]);
    assert.equal(rows.at(-1).value, 0);
    assert.equal(rows.some(row => row.snapshot_date === closure), date === closure);
  }
});

test("missing, null and future quotes do not turn into zero or fall back to a stale total", () => {
  const rows = valuation.buildClosureAwareInvestmentSnapshots(
    [saved(closure, 4590.07)],
    [asset(sold, true), asset(held), asset("MISSING", false, false)],
    [quote(held, closure, 3672.55), quote("MISSING", closure, null), quote("MISSING", after, 50)],
    closure,
  );
  assert.equal(rows[0].value, null);
  const points = valuation.computeInvestmentsPerformanceSeries(rows, basis);
  assert.equal(points[0].totalValue, null);
  assert.equal(points[0].value, null);
  valuation.dossierPageState = { chartSnapshots: [saved(closure, null)], snapshots: rows, basisEvents: basis };
  const [point] = valuation.buildDossierChartPointsForAccount(account, [closure]);
  assert.equal(point.totalValue, null);
  assert.equal(point.value, null);
  assert.ok(Number.isNaN(valuation.buildDossierDetailRows()[0].total));
  assert.ok(Number.isNaN(valuation.buildDossierTotalsRows()[0].total));
});

test("Titoli charts the closure-day quote with its pre-sale basis and never synthesizes a quote", () => {
  const titoli = loadFunctions([
    "normalizeTitoliData", "isPortfolioPositionClosedAt", "getFirstDefined", "isTitoliDossierActive",
    "sortTitoliDossiers", "normalizeTitoliId", "getTitoliDossierId", "getTitoliDossierLabel",
    "getTitoliDossierOrder", "getTitoliAssetDossierId", "getTitoliAssetIsin", "getTitoliAssetName",
    "getTitoliAssetId", "getTitoliSeriesKey", "buildTitoliBasisMap", "computeTitoliBasisAtDate",
    "getTitoliBasisDate", "getTitoliBasisDossierId", "getTitoliBasisIsin", "getTitoliBasisAmount",
    "normalizeDashboardISODate", "getTitoliSnapshotDate", "getTitoliSnapshotDossierId",
    "getTitoliSnapshotIsin", "getTitoliSnapshotValue", "parseTitoliValue", "normalizeTitoliSingleSeparatorNumber",
    "buildTitoliChartPoints", "buildTitoliChartModel",
  ], { getTitoliChartRange: () => ({ start: before, end: after }), titoliState: { mode: "month" } });

  const otherClosed = "OTHER_CLOSED";
  const normalized = titoli.normalizeTitoliData({
    dossiers: [{ account_id: account, visible: true }],
    assets: [asset(sold, true, false), asset(held, false, false), asset(otherClosed, true)],
    snapshots: [
      quote(sold, before, 900), quote(sold, closure, 917.52), quote(sold, after, 999),
      quote(held, closure, 3672.55), quote(otherClosed, before, 100),
    ],
    basisEvents: [
      { dossier_id: account, isin: sold, effective_date: before, cost_basis: 934.80 },
      { dossier_id: account, isin: sold, effective_date: closure, cost_basis: 0 },
      { dossier_id: account, isin: held, effective_date: before, cost_basis: 0 },
      { dossier_id: account, isin: otherClosed, effective_date: before, cost_basis: 90 },
    ],
    basisAvailable: true,
  });
  const closedSeries = normalized.allSeries.find(series => series.isin === sold);
  const openSeries = normalized.allSeries.find(series => series.isin === held);
  const closureRow = closedSeries.rows[1];
  assert.equal(closureRow.value, 917.52);
  assert.equal(closureRow.onClosureDate, true);
  assert.equal(closureRow.costBasis, 934.80);
  assert.equal(closureRow.deltaBasis.toFixed(2), "-17.28");
  assert.equal(closureRow.pctBasis.toFixed(2), "-1.85");
  assert.deepEqual(Array.from(titoli.buildTitoliChartPoints(closedSeries), point => point.dateIso), [before, closure]);
  const withoutClosureQuote = normalized.allSeries.find(series => series.isin === otherClosed);
  assert.deepEqual(Array.from(titoli.buildTitoliChartPoints(withoutClosureQuote), point => point.dateIso), [before]);
  titoli.getVisibleTitoliSeries = () => [closedSeries, withoutClosureQuote];
  const model = titoli.buildTitoliChartModel();
  assert.equal(model.series[0].meta[1].value, 917.52);
  assert.equal(model.series[0].pointRadii[1], 4);
  assert.equal(model.series[1].values[1], null);
  titoli.titoliState.mode = "year";
  assert.equal(titoli.buildTitoliChartPoints(closedSeries)[0].dateIso, closure);
  assert.equal(openSeries.rows[0].outsideHolding, false);
  assert.equal(openSeries.rows[0].costBasis, 0);
});

test("Titoli series selector marks visible closed positions and keeps their controls enabled", () => {
  const list = { innerHTML: "" };
  const titoliState = {
    normalized: { allSeries: [
      { key: "open", name: "Titolo aperto", visible: true, isClosed: false },
      { key: "closed", name: "XTR MSCI CHINA 1CC", isin: sold, visible: true, isClosed: true },
      { key: "hidden-open", name: "Aperto nascosto", visible: false, isClosed: false },
      { key: "hidden-closed", name: "Chiuso nascosto", visible: false, isClosed: true },
    ] },
    seriesVisibility: { closed: false },
  };
  const titoli = loadFunctions(["renderTitoliSeriesPanelList", "escapeTitoliHtml"], {
    titoliSeriesList: list,
    titoliState,
  });
  titoli.renderTitoliSeriesPanelList();
  assert.match(list.innerHTML, /class="dossier-series-row">[\s\S]*>Titolo aperto<\/span>/);
  assert.match(list.innerHTML, /class="dossier-series-row is-closed">[\s\S]*>XTR MSCI CHINA 1CC \(CHIUSO\)<\/span>/);
  assert.match(list.innerHTML, /data-titoli-series-check="closed"\s*>/);
  assert.match(list.innerHTML, /data-titoli-series-solo="closed">/);
  assert.doesNotMatch(list.innerHTML, /hidden-|disabled/);

  titoliState.seriesSearch = sold.toLowerCase();
  titoli.renderTitoliSeriesPanelList();
  assert.match(list.innerHTML, /XTR MSCI CHINA 1CC \(CHIUSO\)/);
  assert.doesNotMatch(list.innerHTML, /Titolo aperto/);
});

test("Admin requires a valid date when closed and saves null when open", () => {
  const admin = loadFunctions(["validateAdminPortfolioAssetFormData", "buildAdminPortfolioAssetPayload"]);
  const form = { asset_name: "Test", isin: sold, dossier_id: account, visible: false, is_closed: true };
  for (const date of [null, "2026-02-30", "11/11/2026"]) {
    assert.match(admin.validateAdminPortfolioAssetFormData({ ...form, closed_date: date }), /data di chiusura/);
  }
  const valid = { ...form, closed_date: closure };
  assert.equal(admin.validateAdminPortfolioAssetFormData(valid), "");
  assert.equal(admin.buildAdminPortfolioAssetPayload(valid).closed_date, closure);
  const reopened = admin.buildAdminPortfolioAssetPayload({ ...valid, is_closed: false });
  assert.equal(reopened.closed_date, null);
  assert.equal(reopened.visible, false);
});

test("Admin cancels reopening before any write and persists null only after confirmation", async () => {
  let confirmed = false;
  const writes = [];
  const original = { id: 4, is_closed: true, closed_date: closure };
  const closedInput = { checked: false };
  const dateInput = { value: "", disabled: true };
  const admin = loadFunctions([
    "saveAdminPortfolioAsset", "validateAdminPortfolioAssetFormData", "buildAdminPortfolioAssetPayload",
    "syncAdminPortfolioAssetClosedDate",
  ], {
    collectAdminPortfolioAssetFormData: () => ({
      id: "4", asset_name: "Test", isin: sold, dossier_id: account, is_closed: false, visible: true,
    }),
    adminPortfolioAssetsState: { selectedAsset: original },
    adminPortfolioAssetIsClosedInput: closedInput,
    adminPortfolioAssetClosedDateInput: dateInput,
    window: { confirm: () => confirmed },
    supabaseClient: {
      from: () => ({
        update(payload) {
          writes.push(payload);
          return this;
        },
        eq() { return this; },
        select() { return this; },
        single() { return { data: { id: 4 } }; },
      }),
    },
    reloadAdminPortfolioAssetsAfterSave: () => {},
  });
  await admin.saveAdminPortfolioAsset();
  assert.equal(writes.length, 0);
  assert.equal(closedInput.checked, true);
  assert.equal(dateInput.value, closure);
  confirmed = true;
  await admin.saveAdminPortfolioAsset();
  assert.equal(writes.length, 1);
  assert.equal(writes[0].closed_date, null);
});

test("Dashboard Investimenti reads only dossier snapshots and effective basis events across April and May", async () => {
  const dossier = "JACK_ADV_8145340";
  const dates = ["2026-04-25", "2026-04-28", "2026-04-29", "2026-05-01", "2026-05-04", "2026-05-05"];
  const values = [114098.79, 124216.67, 124216.85, 124036.67, 123156.11, 143325.09];
  const bases = [111050.99, 121056.99, 121056.99, 121056.99, 121056.99, 141062.99];
  const data = {
    investments_snapshots: dates.flatMap((date, index) => [
      saved(date, values[index], dossier), saved(date, 4200),
    ]),
    investments_basis_events: [
      { account_id: account, effective_date: "2025-07-01", cost_basis: 2777.40 },
      { account_id: dossier, effective_date: "2026-04-16", cost_basis: bases[0] },
      { account_id: dossier, effective_date: dates[1], cost_basis: bases[1] },
      { account_id: dossier, effective_date: dates[5], cost_basis: bases[5] },
    ],
    portfolio_assets: [asset("IE000F6ZDJ09", true, true, "2026-04-16", dossier)],
    portfolio_snapshots: [quote("IE000F6ZDJ09", dates[0], 30024.30, dossier)],
  };
  const reads = [];
  const indicators = new Map(["invCagr", "invBest", "invDd"].map(id => [
    id, { textContent: "", classList: { toggle() {}, remove() {} } },
  ]));
  let chart;
  const dashboard = loadFunctions([
    "fetchDashboardInvestmentsPerformanceSeries", "fetchAllInvestmentsSnapshots", "fetchDashboardPagedRows",
    "computeInvestmentsPerformanceSeries", "normalizeDashboardISODate", "readInvestmentMarketValue",
    "dashboardDateMs", "getLatestInvestmentBasis", "getPreviousInvestmentBasis", "buildYearlyInvestmentsPoints",
    "renderInvestmentsPerformanceChart", "buildDashboardMovingAverage", "calcDashboardPctStep",
    "formatDashboardPctValue", "formatDashboardPctAxis", "formatDashboardSignedEuro",
    "updateInvestmentsInsights", "calcBestInvestmentsPeriod", "calcDashboardYearsBetween",
    "calcDashboardMaxDrawdown", "formatDashboardPercent", "formatDashboardMonthYearFromISO",
    "parseDashboardISODate",
  ], {
    supabaseClient: {
      from(table) {
        reads.push(table);
        return {
          select() { return this; },
          order() { return this; },
          range(from, to) { return { data: data[table].slice(from, to + 1), error: null }; },
        };
      },
    },
    investmentsCanvas: { classList: { remove() {}, add() {} } },
    investmentsLegend: null,
    investmentsChart: null,
    investmentsViewState: { baseMode: "month" },
    setInvestmentsMeta() {},
    setInvestmentsSubtitle() {},
    buildInvestmentsRangeText: () => "",
    buildInvestmentsSubtitle: () => "",
    formatEuro: amount => amount.toFixed(2),
    DashboardMiniLookerChart: function (config) { chart = config; this.destroy = () => {}; },
    document: { getElementById: id => indicators.get(id) },
  });

  const points = await dashboard.fetchDashboardInvestmentsPerformanceSeries();
  data.portfolio_assets[0].closed_date = "2026-05-04";
  data.portfolio_snapshots = [];
  assert.deepEqual(structuredClone(await dashboard.fetchDashboardInvestmentsPerformanceSeries()), structuredClone(points));
  assert.deepEqual(reads, [
    "investments_snapshots", "investments_basis_events", "investments_snapshots", "investments_basis_events",
  ]);
  assert.deepEqual(Array.from(points, point => point.dateIso), dates);
  const returns = values.map((value, index) => ((value + 4200) / (bases[index] + 2777.40) - 1) * 100);
  assert.deepEqual(Array.from(points, point => point.value.toFixed(8)), returns.map(value => value.toFixed(8)));

  dashboard.renderInvestmentsPerformanceChart(points, "month");
  assert.deepEqual(Array.from(chart.labels), dates);
  assert.ok(chart.series[0].values.every(Number.isFinite));
  const tooltip = chart.tooltipExtra(1);
  assert.equal(tooltip[0], "Valore: 128416.67");
  assert.equal(tooltip[1], "Carico: 123834.39");
  assert.match(tooltip[2], /10006\.00/);

  dashboard.renderInvestmentsPerformanceChart(points, "year");
  assert.deepEqual(Array.from(chart.labels), ["2026"]);
  assert.equal(chart.series[0].values[0], points.at(-1).value);
  dashboard.renderInvestmentsPerformanceChart(points, "trend");
  assert.deepEqual(Array.from(chart.series[0].values), Array.from(points, point => point.value));
  assert.equal(chart.series[1].key, "trend");

  dashboard.updateInvestmentsInsights(points, "month");
  const average = (1 + returns.at(-1) / 100) / (1 + returns[0] / 100) - 1;
  assert.equal(indicators.get("invCagr").textContent, dashboard.formatDashboardPercent(average));
  assert.equal(indicators.get("invBest").textContent,
    `Apr 2026 (${dashboard.formatDashboardPercent(Math.max(...returns) / 100)})`);
  assert.equal(indicators.get("invDd").textContent,
    dashboard.formatDashboardPercent((Math.min(...returns) - returns[0]) / returns[0]));
});

test("Dossier charts each account from recorded snapshots even when the table reconstruction has April gaps", async () => {
  const dates = ["2026-04-25", "2026-04-28", "2026-04-29", "2026-05-01", "2026-05-04", "2026-05-05"];
  const accounts = ["JACK_ADV_8145340", account, "SIMONE_ADV_487853", "ERICA_ADV_488271"];
  const advanceValues = [114098.79, 124216.67, 124216.85, 124036.67, 123156.11, 143325.09];
  const savedSnapshots = dates.flatMap((date, index) => accounts.map((accountId, group) =>
    saved(date, group === 0 ? advanceValues[index] : 4000 + 1000 * group + index, accountId)));
  const events = accounts.map((accountId, group) => ({
    account_id: accountId, effective_date: "2026-04-16", cost_basis: group === 0 ? 111050.99 : 3500 + 1000 * group,
  }));
  events.push(
    { account_id: accounts[0], effective_date: dates[1], cost_basis: 121056.99 },
    { account_id: accounts[0], effective_date: dates[5], cost_basis: 141062.99 },
  );
  const position = asset("IE000F6ZDJ09", true, true, "2026-04-16", accounts[0]);
  let chart;
  const page = loadFunctions([
    "fetchDossierBaseData", "buildDossierChartGlobalLabels", "buildDossierChartPointsForAccount",
    "getDossierChartBounds", "normalizeDossierChartPointDate", "parseDossierSnapshotDate",
    "readInvestmentMarketValue", "getPreviousDossierChartBasis",
  ], {
    console: { log() {}, error(error) { throw new Error(error); } },
    supabaseClient: { from(table) {
      assert.ok(table === "dossiers" || table === "portfolio_assets", table);
      return { select: () => ({ data: table === "dossiers" ? accounts.map(account_id => ({ account_id })) : [position] }) };
    } },
    fetchAllInvestmentsSnapshots: async () => savedSnapshots,
    fetchDashboardPagedRows: async (table) => {
      assert.equal(table, "investments_basis_events");
      return events;
    },
    fetchClosureAwareInvestmentSnapshots: async snapshots => {
      assert.equal(snapshots, savedSnapshots);
      assert.ok(chart, "The chart renders before reading individual assets for the tables");
      return snapshots.map(row => row.account_id === accounts[0] && row.snapshot_date >= position.closed_date
        ? { ...row, value: null } : row);
    },
    loadPortfolioAssetProfiles: async () => new Map(),
    logAssetProfilesDebug() {},
    populateDossierControls() {},
    renderDossierDetailTable() {},
    renderDossierTotalsTable() {},
    initializeDossierChartData() {
      const labels = page.buildDossierChartGlobalLabels(accounts);
      chart = { labels, points: accounts.map(id => page.buildDossierChartPointsForAccount(id, labels)) };
    },
  });

  await page.fetchDossierBaseData();
  const firstChart = structuredClone(chart);
  assert.deepEqual(firstChart.labels, dates);
  assert.equal(page.dossierPageState.snapshots.find(row => row.account_id === accounts[0]).value, null);
  assert.deepEqual(structuredClone(page.getDossierChartBounds()), { min: "2026-04", max: "2026-05" });
  for (const [group, series] of firstChart.points.entries()) {
    for (const [index, point] of series.entries()) {
      const savedValue = savedSnapshots.find(row => row.account_id === accounts[group] && row.snapshot_date === dates[index]).value;
      const expectedBasis = events.filter(event => event.account_id === accounts[group] && event.effective_date <= dates[index]).at(-1).cost_basis;
      assert.equal(point.totalValue, savedValue);
      assert.equal(point.totalCostBasis, expectedBasis);
      assert.equal(point.value, (savedValue / expectedBasis - 1) * 100);
    }
  }
  const combined = valuation.computeInvestmentsPerformanceSeries(savedSnapshots, events);
  for (const [index, point] of combined.entries()) {
    const parts = firstChart.points.map(series => series[index]);
    const value = parts.reduce((sum, entry) => sum + entry.totalValue, 0);
    const cost = parts.reduce((sum, entry) => sum + entry.totalCostBasis, 0);
    assert.equal(point.value.toFixed(10), ((value / cost - 1) * 100).toFixed(10));
  }

  position.closed_date = "2026-05-04";
  chart = null;
  await page.fetchDossierBaseData();
  assert.deepEqual(structuredClone(chart), firstChart);
});
