const SUPABASE_URL = "https://xtztpxvnuzdmdodfsais.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_zonUWg9hhGsoKNFV9b4pZA_bg5nXGAJ";
const ALLOWED_AUTH_EMAILS = new Set([
  "drjackomo@gmail.com",
  "giacomo.guglielmo@gmail.com",
]);

const statusElement = document.getElementById("connection-status");
const loadButton = document.getElementById("load-transactions");
const outputElement = document.getElementById("transactions-output");
const movimentiTableElement = document.getElementById("movimenti-table");
const movimentiMonthSelect = document.getElementById("movimenti-month");
const movimentiYearSelect = document.getElementById("movimenti-year");
const applyMovimentiFilterButton = document.getElementById("apply-movimenti-filter");
const movimentiPrevMonthButton = document.getElementById("movimenti-prev-month");
const movimentiNextMonthButton = document.getElementById("movimenti-next-month");
const yearlyTotalElement = document.getElementById("yearly-total");
const yearlyIncomeElement = document.getElementById("yearly-income");
const yearlyExpenseElement = document.getElementById("yearly-expense");
const openYearlyIncomeDetailButton = document.getElementById("open-yearly-income-detail");
const openYearlyExpenseDetailButton = document.getElementById("open-yearly-expense-detail");
const yearlyDetailModal = document.getElementById("yearly-detail-modal");
const yearlyDetailModalTitle = document.getElementById("yearly-detail-modal-title");
const yearlyDetailTotal = document.getElementById("yearly-detail-total");
const yearlyDetailContent = document.getElementById("yearly-detail-content");
const closeYearlyDetailModalButton = document.getElementById("close-yearly-detail-modal");
const yearlyDetailFilterOperator = document.getElementById("yearly-detail-filter-operator");
const yearlyDetailFilterValue = document.getElementById("yearly-detail-filter-value");
const yearlyDetailFilterReset = document.getElementById("yearly-detail-filter-reset");
const yearlyDetailFilterSummary = document.getElementById("yearly-detail-filter-summary");
const monthlyTotalElement = document.getElementById("monthly-total");
const monthlyIncomeElement = document.getElementById("monthly-income");
const monthlyExpenseElement = document.getElementById("monthly-expense");
const movimentiPageMessage = document.getElementById("movimenti-page-message");
const movementModal = document.getElementById("movement-modal");
const movementModalTitle = document.getElementById("movement-modal-title");
const openMovementModalButton = document.getElementById("open-movement-modal");
const openUpdateMonthToolbarButton = document.getElementById("open-update-month-toolbar");
const openUpdateMonthModalButton = document.getElementById("open-update-month-modal");
const openRevolutModalButton = document.getElementById("open-revolut-modal");
const closeMovementModalButton = document.getElementById("close-movement-modal");
const cancelMovementModalButton = document.getElementById("cancel-movement-modal");
const saveMovementPlaceholderButton = document.getElementById("save-movement-placeholder");
const movementDateInput = document.getElementById("movement-date");
const movementDescriptionInput = document.getElementById("movement-description");
const movementAmountInput = document.getElementById("movement-amount");
const tagsPageRoot = document.getElementById("tags-page");
const movementTagsRoot = document.getElementById("movement-tags");
const movementTagChips = document.getElementById("movement-tag-chips");
const movementTagsToggle = document.getElementById("movement-tags-toggle");
const movementTagsPanel = document.getElementById("movement-tags-list-panel");
const movementTagsSearch = document.getElementById("movement-tags-search");
const movementTagsList = document.getElementById("movement-tags-list");
const movementTagsStatus = document.getElementById("movement-tags-status");
const movementTagColors = [
  ["Blu", "#2563eb"], ["Verde", "#15803d"], ["Viola", "#7c3aed"],
  ["Arancio", "#c2410c"], ["Rosa", "#be185d"], ["Grigio", "#64748b"],
  ["Ciano", "#0891b2"], ["Turchese", "#0f766e"], ["Lime", "#65a30d"],
  ["Ocra", "#a16207"], ["Rosso", "#dc2626"], ["Indaco", "#4338ca"],
];
let movementTagsCatalog = [];
let movementSelectedTagIds = new Set();
let movementTagsSession = 0;
let movementOriginalTagIds = new Set();
let movementTransactionId = null;
let movementTagsReady = false;
let movementSaving = false;
let movementEditRequest = 0;

const movementTypeSwitch = document.getElementById("tipoSwitch");
const currentBalancePreview = document.getElementById("current-balance-preview");
const nextBalancePreview = document.getElementById("next-balance-preview");
const movementModalError = document.getElementById("movement-modal-error");
const updateMonthModal = document.getElementById("update-month-modal");
const closeUpdateMonthModalButton = document.getElementById("close-update-month-modal");
const cancelUpdateMonthModalButton = document.getElementById("cancel-update-month-modal");
const confirmUpdateMonthButton = document.getElementById("confirm-update-month");
const updateMonthInput = document.getElementById("update-month-input");
const updateMonthNoteInput = document.getElementById("update-month-note");
const updateMonthError = document.getElementById("update-month-error");
const revolutModal = document.getElementById("revolut-modal");
const closeRevolutModalButton = document.getElementById("close-revolut-modal");
const cancelRevolutModalButton = document.getElementById("cancel-revolut-modal");
const saveRevolutPlaceholderButton = document.getElementById("save-revolut-placeholder");
const revolutPersonalInput = document.getElementById("revolut-personal");
const revolutSharedInput = document.getElementById("revolut-shared");
const revolutDepositInput = document.getElementById("revolut-deposit");
const revolutNoteInput = document.getElementById("revolut-note");
const lastRevolutPersonalElement = document.getElementById("last-revolut-personal");
const lastRevolutSharedElement = document.getElementById("last-revolut-shared");
const lastRevolutDepositElement = document.getElementById("last-revolut-deposit");
const lastRevolutUpdatedElement = document.getElementById("last-revolut-updated");
const deleteMovementModal = document.getElementById("delete-movement-modal");
const cancelDeleteMovementButton = document.getElementById("cancel-delete-movement");
const confirmDeleteMovementButton = document.getElementById("confirm-delete-movement");
const deleteMovementModalError = document.getElementById("delete-movement-modal-error");
const titoliInsertRoot = document.getElementById("titoli-insert-root");
const titoliSnapshotDateInput = document.getElementById("titoli-snapshot-date");
const titoliWeekPicker = document.getElementById("titoli-week-picker");
const titoliPageRoot = document.getElementById("titoli-page");
const titoliChartStateElement = document.getElementById("titoli-chart-state");
const titoliChartSubtitle = document.getElementById("titoli-chart-subtitle");
const titoliChartRangeElement = document.getElementById("titoli-chart-range");
const titoliChartCanvas = document.getElementById("titoli-chart-canvas");
const titoliChartPresetSelect = document.getElementById("titoli-chart-preset");
const titoliChartFromInput = document.getElementById("titoli-chart-from");
const titoliChartToInput = document.getElementById("titoli-chart-to");
const titoliChartApplyButton = document.getElementById("titoli-chart-apply");
const titoliChartCancelButton = document.getElementById("titoli-chart-cancel");
const titoliChartToggle = document.getElementById("titoli-chart-toggle");
const titoliSeriesToggleButton = document.getElementById("titoli-series-toggle");
const titoliSeriesPanel = document.getElementById("titoli-series-panel");
const titoliSeriesSearchInput = document.getElementById("titoli-series-search");
const titoliSeriesAllButton = document.getElementById("titoli-series-all");
const titoliSeriesNoneButton = document.getElementById("titoli-series-none");
const titoliSeriesCloseButton = document.getElementById("titoli-series-close");
const titoliSeriesList = document.getElementById("titoli-series-list");
const titoliHistoryStateElement = document.getElementById("titoli-history-state");
const composizionePageRoot = document.getElementById("composizione-page");
const composizioneStateElement = document.getElementById("composizione-state");
const composizioneCardsRoot = document.getElementById("composizione-cards");
const composizioneFocusSummaryRoot = document.getElementById("composizione-focus-summary");
const composizioneTopExposuresRoot = document.getElementById("composizione-top-exposures");
const composizioneTableSubtitle = document.getElementById("composizione-table-subtitle");
const composizioneTableBody = document.querySelector("#composizione-table tbody");
const composizioneTechnicalTableBody = document.querySelector("#composizione-technical-table tbody");
const composizioneAllocationGeography = document.getElementById("composizione-allocation-geography");
const composizioneAllocationCategory = document.getElementById("composizione-allocation-category");
const composizioneAllocationRisk = document.getElementById("composizione-allocation-risk");
const composizioneAllocationSector = document.getElementById("composizione-allocation-sector");
const composizioneAllocationMix = document.getElementById("composizione-allocation-mix");
const dashboardCardsRoot = document.getElementById("dashboard-cards");
const dashboardErrorElement = document.getElementById("dashboard-error");
const patrimonioPageRoot = document.getElementById("patrimonio-page");
const patrimonioTableStateElement = document.getElementById("patrimonio-table-state");
const patrimonioTableSubtitle = document.getElementById("patrimonio-table-subtitle");
const patrimonioLayout = document.getElementById("patrimonio-layout");
const patrimonioYearSelect = document.getElementById("patrimonio-year");
const patrimonioMonthSelect = document.getElementById("patrimonio-month");
const patrimonioPrevMonthButton = document.getElementById("patrimonio-prev-month");
const patrimonioNextMonthButton = document.getElementById("patrimonio-next-month");
const patrimonioPeriodSummary = document.getElementById("patrimonio-period-summary");
const patrimonioMonthSummary = document.getElementById("patrimonio-month-summary");
const patrimonioTableWrap = document.getElementById("patrimonio-table-wrap");
const patrimonioTableBody = document.querySelector("#patrimonio-table tbody");
const wealthTrendCanvas = document.getElementById("wealth-trend-chart");
const wealthTrendLegend = document.getElementById("wealth-trend-legend");
const wealthTrendState = document.getElementById("wealth-trend-state");
const patrimonySubtitle = document.getElementById("patrimonySubtitle");
const patrimonyRangeSummary = document.getElementById("patrimonyRangeSummary");
const patrimonyPreset = document.getElementById("patrimonyPreset");
const patrimonyFrom = document.getElementById("patrimonyFrom");
const patrimonyTo = document.getElementById("patrimonyTo");
const patrimonyApply = document.getElementById("patrimonyApply");
const patrimonyReset = document.getElementById("patrimonyReset");
const patrimonyToggle = document.getElementById("patrimonyToggle");
const patrimonyTrendToggle = document.getElementById("patrimonyTrendToggle");
const investmentsCanvas = document.getElementById("investmentsChartCanvas");
const investmentsLegend = document.getElementById("investmentsLegend");
const investmentsStateElement = document.getElementById("investments-chart-state");
const investmentsSubtitle = document.getElementById("invSubtitle");
const investmentsRangeSummary = document.getElementById("invRangeSummary");
const investmentsPreset = document.getElementById("invPreset");
const investmentsFrom = document.getElementById("invFrom");
const investmentsTo = document.getElementById("invTo");
const investmentsApply = document.getElementById("invApply");
const investmentsReset = document.getElementById("invReset");
const investmentsToggle = document.getElementById("invToggle");
const dossierPageRoot = document.getElementById("dossier-page");
const dossierChartCanvas = document.getElementById("dossier-investments-chart");
const dossierChartLegend = document.getElementById("dossier-chart-legend");
const dossierChartStateElement = document.getElementById("dossier-chart-state");
const dossierChartSubtitle = document.getElementById("dossier-chart-subtitle");
const dossierChartRangeElement = document.getElementById("dossier-chart-range");
const dossierChartPreset = document.getElementById("dossier-chart-preset");
const dossierChartFromInput = document.getElementById("dossier-chart-from");
const dossierChartToInput = document.getElementById("dossier-chart-to");
const dossierChartApplyButton = document.getElementById("dossier-chart-apply");
const dossierChartCancelButton = document.getElementById("dossier-chart-cancel");
const dossierChartToggle = document.getElementById("dossier-chart-toggle");
const dossierSeriesToggleButton = document.getElementById("dossier-series-toggle");
const dossierSeriesPanel = document.getElementById("dossier-series-panel");
const dossierSeriesSearchInput = document.getElementById("dossier-series-search");
const dossierSeriesAllButton = document.getElementById("dossier-series-all");
const dossierSeriesNoneButton = document.getElementById("dossier-series-none");
const dossierSeriesList = document.getElementById("dossier-series-list");
const dossierDetailPeriodSelect = document.getElementById("dossier-detail-period");
const dossierDetailYearSelect = document.getElementById("dossier-detail-year");
const dossierDetailMonthSelect = document.getElementById("dossier-detail-month");
const dossierDetailDossierSelect = document.getElementById("dossier-detail-dossier");
const dossierDetailStateElement = document.getElementById("dossier-detail-state");
const dossierDetailTableBody = document.querySelector("#dossier-detail-table tbody");
const dossierTotalsPeriodSelect = document.getElementById("dossier-totals-period");
const dossierTotalsYearSelect = document.getElementById("dossier-totals-year");
const dossierTotalsMonthSelect = document.getElementById("dossier-totals-month");
const dossierTotalsStateElement = document.getElementById("dossier-totals-state");
const dossierTotalsTableBody = document.querySelector("#dossier-totals-table tbody");
const adminDossiersPageRoot = document.getElementById("admin-dossiers-page");
const adminDossiersStateElement = document.getElementById("admin-dossiers-state");
const adminDossiersTableBody = document.querySelector("#admin-dossiers-table tbody");
const adminDossierForm = document.getElementById("admin-dossier-form");
const adminDossierIdInput = document.getElementById("admin-dossier-id");
const adminDossierAccountIdInput = document.getElementById("admin-dossier-account-id");
const adminDossierLabelInput = document.getElementById("admin-dossier-label");
const adminDossierTypeInput = document.getElementById("admin-dossier-type");
const adminDossierVisibleInput = document.getElementById("admin-dossier-visible");
const adminDossierIsClosedInput = document.getElementById("admin-dossier-is-closed");
const adminDossierOrderInput = document.getElementById("admin-dossier-order");
const adminDossierNewButton = document.getElementById("admin-dossier-new");
const adminDossierDeleteButton = document.getElementById("admin-dossier-delete");
const adminDossierDeleteModal = document.getElementById("admin-dossier-delete-modal");
const adminDossierCancelDeleteButton = document.getElementById("admin-dossier-cancel-delete");
const adminDossierConfirmDeleteButton = document.getElementById("admin-dossier-confirm-delete");
const adminInvestmentsBasisEventsPageRoot = document.getElementById("admin-investments-basis-events-page");
const adminInvestmentsBasisEventsStateElement = document.getElementById("admin-investments-basis-events-state");
const adminInvestmentsBasisEventsTableBody = document.querySelector("#admin-investments-basis-events-table tbody");
const adminInvestmentsBasisEventForm = document.getElementById("admin-investments-basis-event-form");
const adminInvestmentsBasisEventIdInput = document.getElementById("admin-investments-basis-event-id");
const adminInvestmentsBasisEventEffectiveDateInput = document.getElementById("admin-investments-basis-event-effective-date");
const adminInvestmentsBasisEventAccountSelect = document.getElementById("admin-investments-basis-event-account-id");
const adminInvestmentsBasisEventCostBasisInput = document.getElementById("admin-investments-basis-event-cost-basis");
const adminInvestmentsBasisEventNewButton = document.getElementById("admin-investments-basis-event-new");
const adminInvestmentsBasisEventDeleteButton = document.getElementById("admin-investments-basis-event-delete");
const adminInvestmentsBasisEventDeleteModal = document.getElementById("admin-investments-basis-event-delete-modal");
const adminInvestmentsBasisEventCancelDeleteButton = document.getElementById("admin-investments-basis-event-cancel-delete");
const adminInvestmentsBasisEventConfirmDeleteButton = document.getElementById("admin-investments-basis-event-confirm-delete");
const adminPortfolioAssetsPageRoot = document.getElementById("admin-portfolio-assets-page");
const adminPortfolioAssetsStateElement = document.getElementById("admin-portfolio-assets-state");
const adminPortfolioAssetsTableBody = document.querySelector("#admin-portfolio-assets-table tbody");
const adminPortfolioAssetForm = document.getElementById("admin-portfolio-asset-form");
const adminPortfolioAssetIdInput = document.getElementById("admin-portfolio-asset-id");
const adminPortfolioAssetNameInput = document.getElementById("admin-portfolio-asset-name");
const adminPortfolioAssetIsinInput = document.getElementById("admin-portfolio-asset-isin");
const adminPortfolioAssetDossierSelect = document.getElementById("admin-portfolio-asset-dossier-id");
const adminPortfolioAssetVisibleInput = document.getElementById("admin-portfolio-asset-visible");
const adminPortfolioAssetIsClosedInput = document.getElementById("admin-portfolio-asset-is-closed");
const adminPortfolioAssetClosedDateInput = document.getElementById("admin-portfolio-asset-closed-date");
const adminPortfolioAssetNewButton = document.getElementById("admin-portfolio-asset-new");
const adminPortfolioAssetDeleteButton = document.getElementById("admin-portfolio-asset-delete");
const adminPortfolioAssetDeleteModal = document.getElementById("admin-portfolio-asset-delete-modal");
const adminPortfolioAssetCancelDeleteButton = document.getElementById("admin-portfolio-asset-cancel-delete");
const adminPortfolioAssetConfirmDeleteButton = document.getElementById("admin-portfolio-asset-confirm-delete");
const adminPortfolioBasisEventsPageRoot = document.getElementById("admin-portfolio-basis-events-page");
const adminPortfolioBasisEventsStateElement = document.getElementById("admin-portfolio-basis-events-state");
const adminPortfolioBasisEventsTableBody = document.querySelector("#admin-portfolio-basis-events-table tbody");
const adminPortfolioBasisEventForm = document.getElementById("admin-portfolio-basis-event-form");
const adminPortfolioBasisEventIdInput = document.getElementById("admin-portfolio-basis-event-id");
const adminPortfolioBasisEventEffectiveDateInput = document.getElementById("admin-portfolio-basis-event-effective-date");
const adminPortfolioBasisEventDossierSelect = document.getElementById("admin-portfolio-basis-event-dossier-id");
const adminPortfolioBasisEventAssetSelect = document.getElementById("admin-portfolio-basis-event-asset");
const adminPortfolioBasisEventIsinInput = document.getElementById("admin-portfolio-basis-event-isin");
const adminPortfolioBasisEventAssetNameInput = document.getElementById("admin-portfolio-basis-event-asset-name");
const adminPortfolioBasisEventCostBasisInput = document.getElementById("admin-portfolio-basis-event-cost-basis");
const adminPortfolioBasisEventNoteInput = document.getElementById("admin-portfolio-basis-event-note");
const adminPortfolioBasisEventNewButton = document.getElementById("admin-portfolio-basis-event-new");
const adminPortfolioBasisEventDeleteButton = document.getElementById("admin-portfolio-basis-event-delete");
const adminPortfolioBasisEventDeleteModal = document.getElementById("admin-portfolio-basis-event-delete-modal");
const adminPortfolioBasisEventCancelDeleteButton = document.getElementById("admin-portfolio-basis-event-cancel-delete");
const adminPortfolioBasisEventConfirmDeleteButton = document.getElementById("admin-portfolio-basis-event-confirm-delete");
const adminDbSchemaPageRoot = document.getElementById("admin-db-schema-page");
const adminDbSchemaStateElement = document.getElementById("admin-db-schema-state");
const adminDbSchemaTableBody = document.querySelector("#admin-db-schema-table tbody");
const adminDbSchemaTableFilter = document.getElementById("admin-db-schema-table-filter");
const adminDbSchemaSearchInput = document.getElementById("admin-db-schema-search");
const adminDbSchemaCopyButton = document.getElementById("admin-db-schema-copy");
const adminAlertModal = document.getElementById("admin-alert-modal");
const adminAlertTitle = document.getElementById("admin-alert-title");
const adminAlertMessage = document.getElementById("admin-alert-message");
const adminAlertCloseButton = document.getElementById("admin-alert-close");
const adminAlertOkButton = document.getElementById("admin-alert-ok");
const navbarRoot = document.getElementById("navbar-root");

const hasCredentials =
  SUPABASE_URL !== "INSERISCI_QUI_SUPABASE_URL" &&
  SUPABASE_ANON_KEY !== "INSERISCI_QUI_SUPABASE_ANON_KEY";

let movementCurrentBalance = null;
let movementAccountId = "FINECO_MAIN";
let movementCreateTxId = null;
let movementCheckpointsPromise = null;
let movementCheckpointsMonth = null;
let modalMode = "create";
let editingTxId = null;
let pendingDeleteTxId = null;
let yearlySummaryTransactions = [];
let yearlySummaryYear = null;
let yearlyDetailTransactions = [];
let yearlyDetailType = "income";
let titoliSelectedDate = new Date();
let titoliState = {
  mode: "month",
  range: {
    start: "",
    end: "",
    preset: "last3",
  },
  seriesSearch: "",
  seriesPanelOpen: false,
  seriesVisibility: {},
  raw: {
    dossiers: [],
    assets: [],
    snapshots: [],
    basisEvents: [],
    profiles: [],
  },
  normalized: {
    dossiers: [],
    seriesByDossier: new Map(),
    allSeries: [],
    minDate: "",
    maxDate: "",
    basisAvailable: false,
    profileMap: new Map(),
    columns: {},
  },
  chartMeta: {
    minDate: "",
    maxDate: "",
    pointCount: 0,
  },
  historySelections: {},
};
let titoliChart = null;
let portfolioCompositionState = {
  rows: [],
  summary: null,
  allocations: null,
};
let wealthTrendSeries = [];
let wealthTrendChart = null;
let adminAlertModalInitialized = false;
let investmentsSeries = [];
let investmentsChart = null;
let patrimonyState = {
  mode: "month",
  trend: false,
  range: {
    start: "",
    end: "",
    preset: "all",
  },
};
let patrimonioTableState = {
  rows: [],
  availableMonths: [],
  selectedMonth: "",
  expandedKey: "",
};
let investmentsViewState = {
  mode: "month",
  baseMode: "month",
  trend: false,
  range: {
    start: "",
    end: "",
    preset: "all",
  },
};
let dossierPageState = {
  dossiers: [],
  chartSnapshots: [],
  snapshots: [],
  basisEvents: [],
};
let dossierChart = null;
let dossierChartState = {
  mode: "month",
  range: {
    start: "",
    end: "",
    preset: "last3",
  },
  seriesVisibility: {},
  seriesSearch: "",
  seriesPanelOpen: false,
};
let adminDossiersState = {
  dossiers: [],
  selectedId: "",
  selectedDossier: null,
};
let adminInvestmentsBasisEventsState = {
  events: [],
  dossiers: [],
  selectedId: "",
  selectedEvent: null,
};
let adminPortfolioAssetsState = {
  assets: [],
  dossiers: [],
  selectedId: "",
  selectedAsset: null,
};
let adminPortfolioBasisEventsState = {
  events: [],
  dossiers: [],
  assets: [],
  selectedId: "",
  selectedEvent: null,
};
let adminDbSchemaState = {
  rows: [],
  filteredRows: [],
  selectedTable: "",
  searchTerm: "",
};

const supabaseClient = hasCredentials && window.supabase
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;
let authenticatedAppInitialized = false;
const ASSET_PROFILES_DEBUG_PREFIX = "[ASSET_PROFILES_DEBUG]";

function normalizeAssetProfileIsin(value) {
  return String(value || "").trim().toUpperCase();
}

async function loadPortfolioAssetProfiles() {
  if (!supabaseClient) {
    console.error(`${ASSET_PROFILES_DEBUG_PREFIX} Supabase client non disponibile per portfolio_asset_profiles.`);
    return [];
  }

  try {
    const { data, error } = await supabaseClient
      .from("portfolio_asset_profiles")
      .select("*");

    if (error) {
      console.error(`${ASSET_PROFILES_DEBUG_PREFIX} Errore lettura portfolio_asset_profiles:`, error);
      return [];
    }

    return data ?? [];
  } catch (error) {
    console.error(`${ASSET_PROFILES_DEBUG_PREFIX} Errore imprevisto portfolio_asset_profiles:`, error);
    return [];
  }
}

function buildAssetProfileMap(profiles) {
  const profileMap = new Map();

  (profiles || []).forEach((profile) => {
    const isin = normalizeAssetProfileIsin(profile?.isin);
    if (!isin) return;
    profileMap.set(isin, profile);
  });

  return profileMap;
}

function logAssetProfilesDebug(context, assets, profiles) {
  const profileMap = buildAssetProfileMap(profiles);
  const assetsTotal = assets?.length || 0;
  let assetsActiveEvaluated = 0;
  let assetsSkippedClosedOrHidden = 0;
  let assetsWithProfile = 0;
  let assetsWithoutProfile = 0;
  const isinsWithoutProfile = new Set();

  (assets || []).forEach((asset) => {
    const isClosed = asset?.is_closed === true;
    const isHidden = Object.prototype.hasOwnProperty.call(asset || {}, "visible") && asset?.visible === false;
    if (isClosed || isHidden) {
      assetsSkippedClosedOrHidden += 1;
      return;
    }

    const isin = normalizeAssetProfileIsin(asset?.isin);
    if (!isin) return;
    assetsActiveEvaluated += 1;

    if (profileMap.has(isin)) {
      assetsWithProfile += 1;
      return;
    }

    assetsWithoutProfile += 1;
    isinsWithoutProfile.add(isin);
  });

  console.log(`${ASSET_PROFILES_DEBUG_PREFIX} ${context}`, {
    profilesLoaded: profiles?.length || 0,
    assetsTotal,
    assetsActiveEvaluated,
    assetsSkippedClosedOrHidden,
    assetsWithProfile,
    assetsWithoutProfile,
    isinsWithoutProfile: Array.from(isinsWithoutProfile).sort(),
    sampleProfile: profiles?.[0] || null,
  });
}

async function loadNavbar() {
  if (!navbarRoot) return;

  try {
    const response = await fetch("partials/navbar.html?v=20261130-analysis-1", { cache: "no-cache" });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    navbarRoot.innerHTML = await response.text();
    const normalizePage = (value) => {
      const raw = String(value || "").split("/").pop() || "index.html";
      return raw.replace(/\.html$/i, "") || "index";
    };
    const currentPage = normalizePage(window.location.pathname);

    const navLinks = document.querySelectorAll("#navbar-root a[href]");

    navLinks.forEach((link) => {
      link.classList.remove("active");

      const linkPage = normalizePage(link.getAttribute("href"));

      if (linkPage === currentPage) {
        link.classList.add("active");
      }
    });

    document.querySelectorAll("#navbar-root .nav-dropdown").forEach((dropdown) => {
      const pages = String(dropdown.dataset.navPages || "")
        .split(",")
        .map((page) => normalizePage(page.trim()))
        .filter(Boolean);
      const toggle = dropdown.querySelector(".nav-dropdown-toggle");

      if (toggle) {
        toggle.classList.toggle("active", pages.includes(currentPage));
      }
    });
  } catch (error) {
    console.error("Errore caricamento navbar:", error);
  }
}

function addAuthLogoutToNavbar(user) {
  const topbarStatus = document.querySelector("#navbar-root .topbar-status");
  if (!topbarStatus) return;

  topbarStatus.innerHTML = "";
  const userEmail = document.createElement("span");
  const logoutButton = document.createElement("button");

  userEmail.className = "auth-navbar-user";
  userEmail.textContent = user?.email || "Account";
  logoutButton.type = "button";
  logoutButton.className = "auth-logout";
  logoutButton.textContent = "Esci";
  logoutButton.addEventListener("click", signOut);

  topbarStatus.appendChild(userEmail);
  topbarStatus.appendChild(logoutButton);
}

async function getCurrentUser() {
  if (!supabaseClient?.auth) return null;

  const { data: sessionData, error: sessionError } = await supabaseClient.auth.getSession();
  if (sessionError) {
    console.warn("[Auth] Impossibile leggere sessione corrente:", sessionError);
    return null;
  }
  if (!sessionData?.session) return null;

  const { data, error } = await supabaseClient.auth.getUser();
  if (error) {
    console.warn("[Auth] Impossibile leggere utente corrente:", error);
    return null;
  }

  return data?.user || null;
}

function isAllowedUser(user) {
  const email = String(user?.email || "").trim().toLowerCase();
  return Boolean(email && ALLOWED_AUTH_EMAILS.has(email));
}

async function signInWithGoogle() {
  if (!supabaseClient?.auth) {
    renderAuthGate("Credenziali Supabase mancanti o client non disponibile.");
    return;
  }

  const { error } = await supabaseClient.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: window.location.origin + window.location.pathname,
    },
  });

  if (error) {
    renderAuthGate(`Errore login Google: ${error.message || error}`);
  }
}

async function signOut() {
  if (supabaseClient?.auth) {
    const { error } = await supabaseClient.auth.signOut();
    if (error) console.warn("[Auth] Errore logout:", error);
  }

  authenticatedAppInitialized = false;
  movementCheckpointsPromise = null;
  movementCheckpointsMonth = null;
  renderAuthGate();
}

function createAuthBrand() {
  const brand = document.createElement("div");
  const logo = document.createElement("img");

  brand.className = "auth-brand";
  logo.className = "auth-logo";
  logo.src = "assets/favicon.svg";
  logo.alt = "";

  brand.appendChild(logo);
  return brand;
}

function renderAuthLoadingGate() {
  document.body.classList.add("is-auth-loading");
  document.body.classList.remove("is-auth-ready", "is-auth-gated");
  document.getElementById("auth-gate")?.remove();

  const gate = document.createElement("main");
  const card = document.createElement("section");
  const title = document.createElement("h1");
  const subtitle = document.createElement("p");

  gate.id = "auth-gate";
  gate.className = "auth-gate auth-loading-gate";
  card.className = "auth-card auth-loading-card";
  title.className = "auth-title";
  subtitle.className = "auth-subtitle";
  title.textContent = "Personal Economy";
  subtitle.textContent = "Caricamento...";

  card.appendChild(createAuthBrand());
  card.appendChild(title);
  card.appendChild(subtitle);
  gate.appendChild(card);
  document.body.appendChild(gate);
}

function renderAuthGate(message, user = null) {
  document.body.classList.add("is-auth-gated");
  document.body.classList.remove("is-auth-loading", "is-auth-ready");
  document.getElementById("auth-gate")?.remove();

  const gate = document.createElement("main");
  const card = document.createElement("section");
  const title = document.createElement("h1");
  const subtitle = document.createElement("p");
  const eyebrow = document.createElement("p");
  const eyebrowIcon = document.createElement("span");
  const eyebrowText = document.createElement("span");

  gate.id = "auth-gate";
  gate.className = "auth-gate";
  card.className = "auth-card";
  title.className = "auth-title";
  subtitle.className = "auth-subtitle";
  eyebrow.className = "auth-eyebrow";
  eyebrowIcon.className = "auth-eyebrow-icon";
  eyebrowIcon.setAttribute("aria-hidden", "true");
  eyebrowIcon.innerHTML = `
    <svg viewBox="0 0 24 24" focusable="false">
      <path d="M7 10V8a5 5 0 0 1 10 0v2"></path>
      <rect x="5" y="10" width="14" height="10" rx="2"></rect>
      <path d="M12 14v2"></path>
    </svg>
  `;
  eyebrowText.textContent = user ? "Account non autorizzato" : "Accesso riservato agli account autorizzati";
  title.textContent = "Personal Economy";
  subtitle.textContent = user
    ? "L'account Google usato non e abilitato ad accedere a questa applicazione."
    : "La tua piattaforma personale per patrimonio, movimenti e investimenti.";
  eyebrow.appendChild(eyebrowIcon);
  eyebrow.appendChild(eyebrowText);

  card.appendChild(createAuthBrand());
  card.appendChild(title);
  card.appendChild(subtitle);
  card.appendChild(eyebrow);

  if (user?.email) {
    const userElement = document.createElement("div");
    userElement.className = "auth-user";
    userElement.textContent = user.email;
    card.appendChild(userElement);
  }

  if (message) {
    const errorElement = document.createElement("div");
    errorElement.className = "auth-error";
    errorElement.textContent = message;
    card.appendChild(errorElement);
  }

  const actionButton = document.createElement("button");
  actionButton.type = "button";
  actionButton.className = user ? "auth-logout" : "auth-button";
  if (user) {
    actionButton.textContent = "Esci e cambia account";
  } else {
    const googleIcon = document.createElement("span");
    const buttonText = document.createElement("span");
    googleIcon.className = "auth-google-icon";
    googleIcon.setAttribute("aria-hidden", "true");
    googleIcon.innerHTML = `
      <svg viewBox="0 0 24 24" focusable="false">
        <path fill="#4285f4" d="M22.6 12.2c0-.8-.1-1.5-.2-2.2H12v4.2h5.9c-.3 1.3-1 2.4-2.1 3.1v2.6h3.4c2-1.8 3.4-4.5 3.4-7.7z"></path>
        <path fill="#34a853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.4-2.6c-.9.6-2.2 1-3.9 1-3 0-5.5-2-6.4-4.7H2.1v2.7C3.9 20.4 7.7 23 12 23z"></path>
        <path fill="#fbbc05" d="M5.6 14c-.2-.6-.4-1.3-.4-2s.1-1.4.4-2V7.3H2.1C1.4 8.7 1 10.3 1 12s.4 3.3 1.1 4.7L5.6 14z"></path>
        <path fill="#ea4335" d="M12 5.3c1.6 0 3.1.6 4.2 1.7l3.1-3.1C17.5 2.1 15 1 12 1 7.7 1 3.9 3.6 2.1 7.3L5.6 10c.9-2.7 3.4-4.7 6.4-4.7z"></path>
      </svg>
    `;
    buttonText.textContent = "Continua con Google";
    actionButton.appendChild(googleIcon);
    actionButton.appendChild(buttonText);
  }
  actionButton.addEventListener("click", user ? signOut : signInWithGoogle);
  card.appendChild(actionButton);

  if (!user) {
    const microcopy = document.createElement("p");
    microcopy.className = "auth-microcopy";
    microcopy.textContent = "Accesso sicuro tramite Google. I tuoi dati restano privati.";
    card.appendChild(microcopy);
  }

  gate.appendChild(card);
  document.body.appendChild(gate);
}

function removeAuthGate() {
  document.body.classList.remove("is-auth-gated", "is-auth-loading");
  document.body.classList.add("is-auth-ready");
  document.getElementById("auth-gate")?.remove();
}

async function initAuthenticatedApp(user) {
  if (authenticatedAppInitialized) return;
  authenticatedAppInitialized = true;

  await loadNavbar();
  if (tagsPageRoot) initTagsPage();
  if (document.getElementById("contanti-page")) initContantiPage(supabaseClient);
  addAuthLogoutToNavbar(user);
  if (document.getElementById("analisi-investimenti-page")) {
    loadInvestmentAnalysis(fetchDashboardPagedRows);
  }

  if (loadButton && statusElement && outputElement) {
    if (hasCredentials) {
      setStatus("Pronto per leggere da Supabase", "ok");
    } else {
      setStatus("Credenziali da configurare", "warning");
    }

    loadButton.addEventListener("click", loadTransactions);
  }

  if (dashboardCardsRoot) {
    loadDashboard();
  }

  if (wealthTrendCanvas) {
    initPatrimonyControls();
    loadDashboardWealthTrend();
  }

  if (patrimonioPageRoot) {
    initPatrimonioPeriodControls();
    loadPatrimonioPage();
  }

  if (investmentsCanvas) {
    initInvestmentsControls();
    loadInvestmentsPerformanceChart();
  }

  if (titoliInsertRoot && titoliSnapshotDateInput && titoliWeekPicker) {
    initTitoliInsertPage();
  }

  if (titoliPageRoot) {
    initTitoliPage();
  }

  console.log("[Composizione] compositionPageDetected", {
    compositionPageDetected: Boolean(composizionePageRoot),
    pathname: window.location.pathname,
    selectors: {
      state: Boolean(composizioneStateElement),
      cards: Boolean(composizioneCardsRoot),
      focusSummary: Boolean(composizioneFocusSummaryRoot),
      topExposures: Boolean(composizioneTopExposuresRoot),
      tableBody: Boolean(composizioneTableBody),
      technicalTableBody: Boolean(composizioneTechnicalTableBody),
      geography: Boolean(composizioneAllocationGeography),
      category: Boolean(composizioneAllocationCategory),
      risk: Boolean(composizioneAllocationRisk),
      sector: Boolean(composizioneAllocationSector),
      mix: Boolean(composizioneAllocationMix),
    },
  });
  if (composizionePageRoot) {
    loadPortfolioComposition();
  }

  if (dossierPageRoot) {
    initDossierPage();
  }

  if (adminDossiersPageRoot) {
    initAdminDossiersPage();
  }

  if (adminInvestmentsBasisEventsPageRoot) {
    initAdminInvestmentsBasisEventsPage();
  }

  if (adminPortfolioAssetsPageRoot) {
    initAdminPortfolioAssetsPage();
  }

  if (adminPortfolioBasisEventsPageRoot) {
    initAdminPortfolioBasisEventsPage();
  }

  if (adminDbSchemaPageRoot) {
    initAdminDbSchemaPage();
  }

  if (movimentiTableElement && movimentiMonthSelect && movimentiYearSelect && applyMovimentiFilterButton) {
    initMovimentiFilters();
    initMovimentiFilterPanel();
    initMovimentiPanelCollapse();
    initMovimentiMonthNavigation();
    if (
      movementModal &&
      movementModalTitle &&
      openMovementModalButton &&
      closeMovementModalButton &&
      cancelMovementModalButton &&
      saveMovementPlaceholderButton &&
      movementDateInput &&
      movementDescriptionInput &&
      movementAmountInput &&
      movementTypeSwitch &&
      currentBalancePreview &&
      nextBalancePreview &&
      movementModalError
    ) {
      initMovementModal();
    }
    if (
      updateMonthModal &&
      (openUpdateMonthToolbarButton || openUpdateMonthModalButton) &&
      closeUpdateMonthModalButton &&
      cancelUpdateMonthModalButton &&
      confirmUpdateMonthButton &&
      updateMonthInput &&
      updateMonthNoteInput &&
      updateMonthError
    ) {
      initUpdateMonthModal();
    }
    if (
      revolutModal &&
      openRevolutModalButton &&
      closeRevolutModalButton &&
      cancelRevolutModalButton &&
      saveRevolutPlaceholderButton &&
      revolutPersonalInput &&
      revolutSharedInput &&
      revolutDepositInput &&
      revolutNoteInput &&
      lastRevolutPersonalElement &&
      lastRevolutSharedElement &&
      lastRevolutDepositElement &&
      lastRevolutUpdatedElement
    ) {
      initRevolutModal();
    }
    if (window.feather) {
      window.feather.replace();
    }
    if (
      deleteMovementModal &&
      cancelDeleteMovementButton &&
      confirmDeleteMovementButton &&
      deleteMovementModalError
    ) {
      initDeleteMovementModal();
    }
    if (
      yearlyDetailModal &&
      yearlyDetailModalTitle &&
      yearlyDetailTotal &&
      yearlyDetailContent &&
      closeYearlyDetailModalButton &&
      yearlyDetailFilterOperator &&
      yearlyDetailFilterValue &&
      yearlyDetailFilterReset &&
      yearlyDetailFilterSummary &&
      openYearlyIncomeDetailButton &&
      openYearlyExpenseDetailButton
    ) {
      initYearlyDetailModal();
    }
    applyMovimentiFilterButton.addEventListener("click", loadMovimenti);
    loadMovimenti();
  }
}

async function initAuthGate() {
  renderAuthLoadingGate();

  if (!supabaseClient?.auth) {
    renderAuthGate("Credenziali Supabase mancanti o client Supabase non disponibile.");
    return;
  }

  const user = await getCurrentUser();
  if (!user) {
    renderAuthGate();
    return;
  }

  if (!isAllowedUser(user)) {
    renderAuthGate("Account non autorizzato", user);
    return;
  }

  await initAuthenticatedApp(user);
  removeAuthGate();
}

function setStatus(message, type) {
  statusElement.textContent = message;
  statusElement.className = `status status-${type}`;
}

function showOutput(value) {
  outputElement.textContent =
    typeof value === "string" ? value : JSON.stringify(value, null, 2);
}

function formatCellValue(column, value) {
  if (value === null || value === undefined) {
    return "-";
  }

  if (column === "date" || column === "created_at") {
    return new Date(value).toLocaleDateString("it-IT");
  }

  if (typeof value === "number") {
    return formatEuro(value);
  }

  return String(value);
}

function formatDate(value) {
  if (value === null || value === undefined) {
    return "-";
  }

  return new Date(value).toLocaleDateString("it-IT");
}

function formatEuro(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return "-";

  const formatted = new Intl.NumberFormat("it-IT", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    useGrouping: true,
  }).format(number);

  return `€ ${formatted}`;
}

function formatDashboardDate(value) {
  if (!value) return "—";

  const [datePart] = String(value).split("T");
  const parts = datePart.split("-");

  if (parts.length !== 3) {
    return formatDate(value);
  }

  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

function setDashboardText(id, value) {
  const element = document.getElementById(id);
  if (element) {
    element.textContent = value;
  }
}

function getMostRecentDate(firstDate, secondDate) {
  if (!firstDate) return secondDate || null;
  if (!secondDate) return firstDate;

  return new Date(firstDate) >= new Date(secondDate) ? firstDate : secondDate;
}

function setDashboardError(message) {
  if (!dashboardErrorElement) return;

  dashboardErrorElement.textContent = message || "";
  dashboardErrorElement.classList.toggle("is-visible", Boolean(message));
}

function setDashboardLoading() {
  [
    "dashboard-cc-value",
    "dashboard-portfolio-value",
    "dashboard-portfolio-jack",
    "dashboard-portfolio-figli",
    "dashboard-fineco-value",
    "dashboard-fineco-jack",
    "dashboard-fineco-figli",
    "dashboard-revolut-value",
    "dashboard-revolut-jack",
    "dashboard-revolut-join",
    "dashboard-revolut-deposit",
  ].forEach((id) => setDashboardText(id, "Carico..."));

  [
    "dashboard-cc-date",
    "dashboard-portfolio-date",
    "dashboard-fineco-date",
    "dashboard-revolut-date",
  ].forEach((id) => setDashboardText(id, "—"));
}

function renderDashboardValues({ cc, portfolio, revolut }) {
  const ccValue = readInvestmentMarketValue(cc?.balance);
  const ccTotal = Number.isFinite(ccValue) ? ccValue : null;
  const hasPortfolio = Boolean(portfolio?.hasData);
  const portfolioTotal = portfolio.jack + portfolio.figli;
  const canCalculateFineco = ccTotal !== null && hasPortfolio;
  const finecoJack = canCalculateFineco ? ccTotal + portfolio.jack : null;
  const finecoFigli = portfolio.figli;
  const finecoTotal = canCalculateFineco ? ccTotal + portfolioTotal : null;
  const revolutJack = Number(revolut?.revolut_personal);
  const revolutJoin = Number(revolut?.revolut_join);
  const revolutDeposit = Number(revolut?.revolut_deposit ?? 0);
  const revolutTotal =
    (Number.isFinite(revolutJack) ? revolutJack : 0) +
    (Number.isFinite(revolutJoin) ? revolutJoin : 0) +
    (Number.isFinite(revolutDeposit) ? revolutDeposit : 0);
  const finecoDate = getMostRecentDate(cc?.date, portfolio.date);

  setDashboardText("dashboard-cc-date", formatDashboardDate(cc?.date));
  setDashboardText("dashboard-cc-value", ccTotal === null ? "—" : formatEuro(ccTotal));

  setDashboardText("dashboard-portfolio-date", formatDashboardDate(portfolio.date));
  setDashboardText("dashboard-portfolio-value", hasPortfolio ? formatEuro(portfolioTotal) : "Incompleto");
  setDashboardText("dashboard-portfolio-jack", hasPortfolio ? formatEuro(portfolio.jack) : "—");
  setDashboardText("dashboard-portfolio-figli", hasPortfolio ? formatEuro(portfolio.figli) : "—");

  setDashboardText("dashboard-fineco-date", formatDashboardDate(finecoDate));
  setDashboardText("dashboard-fineco-value", finecoTotal === null ? "—" : formatEuro(finecoTotal));
  setDashboardText("dashboard-fineco-jack", finecoJack === null ? "—" : formatEuro(finecoJack));
  setDashboardText("dashboard-fineco-figli", hasPortfolio ? formatEuro(finecoFigli) : "—");

  setDashboardText("dashboard-revolut-date", formatDashboardDate(revolut?.date));
  setDashboardText("dashboard-revolut-value", revolut ? formatEuro(revolutTotal) : "—");
  setDashboardText("dashboard-revolut-jack", Number.isFinite(revolutJack) ? formatEuro(revolutJack) : "—");
  setDashboardText("dashboard-revolut-join", Number.isFinite(revolutJoin) ? formatEuro(revolutJoin) : "—");
  setDashboardText("dashboard-revolut-deposit", revolut ? formatEuro(Number.isFinite(revolutDeposit) ? revolutDeposit : 0) : "—");
}

async function fetchDashboardCurrentAccount() {
  const [balance, latest] = await Promise.all([
    getCurrentFinecoBalance(),
    supabaseClient.from("transactions")
      .select("date,created_at,id")
      .eq("account_id", "FINECO_MAIN")
      .order("date", { ascending: false })
      .order("created_at", { ascending: false })
      .order("id", { ascending: false })
      .limit(1),
  ]);
  if (latest.error) throw latest.error;
  return { ...(latest.data?.[0] ?? {}), balance };
}

function buildCurrentDashboardPortfolio(dossiers, assets, quotes, today) {
  const { positionsByDossier, quotesByPosition } = indexInvestmentPositions(assets, quotes);
  const activeDossiers = dossiers.filter(dossier => dossier.is_closed !== true);
  let jack = 0;
  let figli = 0;
  let date = null;
  for (const dossier of activeDossiers) {
    if (dossier.visible !== true || !["ADULT", "CHILD"].includes(dossier.type)) continue;
    const accountId = normalizeTitoliId(dossier.account_id);
    const positions = positionsByDossier.get(accountId);
    const valuation = positions ? valueInvestmentPositions(accountId, positions, quotesByPosition, today, true) : null;
    const cents = valuation ? Math.round(valuation.value * 100) : NaN;
    date = getMostRecentDate(date, valuation?.quoteDate);
    if (dossier.type === "ADULT") jack += cents;
    if (dossier.type === "CHILD") figli += cents;
  }

  const hasData = dossiers.length > 0 && Number.isFinite(jack) && Number.isFinite(figli);
  return {
    date: hasData ? date : null,
    hasData,
    jack: jack / 100,
    figli: figli / 100,
  };
}

async function fetchDashboardPortfolio() {
  const [dossiers, [assets, quotes]] = await Promise.all([
    fetchDashboardPagedRows(
      "dossiers",
      "account_id,type,is_closed,visible",
      (query) => query.order("account_id", { ascending: true }),
    ),
    fetchInvestmentPositionInputs(),
  ]);
  return buildCurrentDashboardPortfolio(dossiers, assets, quotes, getInvestmentValuationDate());
}

async function fetchDashboardRevolut() {
  const { data, error } = await supabaseClient
    .from("revolut_snapshots")
    .select("date,created_at,revolut_personal,revolut_join,revolut_deposit")
    .order("date", { ascending: false })
    .order("created_at", { ascending: false })
    .limit(1);

  if (error) throw error;
  return data?.[0] ?? null;
}

function setDashboardCashValues(value) {
  ["value", "jack", "erica", "simone"].forEach((key) => setDashboardText(`dashboard-cash-${key}`, value));
}

async function loadDashboardCash() {
  const card = document.querySelector(".dashboard-page .dashboard-card-cash");
  if (!card) return;

  card.setAttribute("aria-busy", "true");
  setDashboardCashValues("Carico...");
  setDashboardText("dashboard-cash-date", "—");
  setDashboardText("dashboard-cash-status", "");

  try {
    if (!supabaseClient) throw new Error("Client Supabase non disponibile.");
    const rows = await fetchCashRows(supabaseClient);
    const totals = cashTotals(rows);
    setDashboardText("dashboard-cash-value", formatEuro(totals.totale.net / 100));
    for (const owner of ["jack", "erica", "simone"]) {
      setDashboardText(`dashboard-cash-${owner}`, formatEuro(totals[owner].net / 100));
    }
    setDashboardText("dashboard-cash-date", formatDashboardDate(rows[0]?.date));
  } catch (error) {
    console.error("Errore caricamento contanti Dashboard:", error);
    setDashboardCashValues("—");
    setDashboardText("dashboard-cash-date", "—");
    setDashboardText("dashboard-cash-status", "Impossibile caricare i contanti. Ricarica la pagina per riprovare.");
  } finally {
    card.setAttribute("aria-busy", "false");
  }
}

async function fetchDashboardCurrentValues() {
  const [cc, portfolio, revolut] = await Promise.all([
    fetchDashboardCurrentAccount(),
    fetchDashboardPortfolio(),
    fetchDashboardRevolut(),
  ]);
  return { cc, portfolio, revolut };
}

async function loadDashboard() {
  void loadDashboardCash();
  setDashboardLoading();

  if (!supabaseClient) {
    setDashboardError("Credenziali Supabase mancanti.");
    return null;
  }

  setDashboardError("");
  try {
    const values = await fetchDashboardCurrentValues();
    renderDashboardValues(values);
  } catch (error) {
    console.error("Errore caricamento Dashboard:", error);
    setDashboardError(`Errore caricamento Dashboard: ${error.message || error}`);
    return null;
  }
}

class DashboardMiniLookerChart {
  constructor({
    canvas,
    legendEl,
    labels,
    series,
    yFormat,
    yAxisFormat,
    yTickStep,
    yTickMax,
    yMaxStep,
    xLabelFormat,
    xTooltipFormat,
    tooltipRows,
    tooltipExtra,
    tooltipMode,
    fill,
    pointRadius,
    pointHoverRadius,
    yRangePadding,
    yMinFloor,
    yMin,
    yMax,
    xLabelWidth,
    yZeroLine,
    legendFilter,
  }) {
    this.canvas = canvas;
    this.legendEl = legendEl;
    this.labels = labels || [];
    this.series = (series || []).map((item, index) => ({
      ...item,
      color: item.color || this.palette(index),
      fillColor: item.fillColor || "",
      lineWidth: item.lineWidth || 2,
      lineDash: Array.isArray(item.lineDash) ? item.lineDash : null,
      pointColors: Array.isArray(item.pointColors) ? item.pointColors : null,
      pointRadii: Array.isArray(item.pointRadii) ? item.pointRadii : null,
      on: true,
    }));
    this.yFormat = yFormat || ((value) => String(value));
    this.yAxisFormat = yAxisFormat || null;
    this.yTickStep = yTickStep || null;
    this.yTickMax = yTickMax || 10;
    this.yMaxStep = yMaxStep || null;
    this.yMin = typeof yMin === "number" ? yMin : null;
    this.yMax = typeof yMax === "number" ? yMax : null;
    this.xLabelFormat = xLabelFormat || ((label) => label);
    this.xTooltipFormat = xTooltipFormat || this.xLabelFormat;
    this.tooltipRows = typeof tooltipRows === "function" ? tooltipRows : null;
    this.tooltipExtra = tooltipExtra || null;
    this.tooltipMode = tooltipMode || "all";
    this.fill = Boolean(fill);
    this.pointRadius = typeof pointRadius === "number" ? pointRadius : 2.5;
    this.pointHoverRadius = typeof pointHoverRadius === "number" ? pointHoverRadius : 0;
    this.yRangePadding = typeof yRangePadding === "number" ? yRangePadding : null;
    this.yMinFloor = typeof yMinFloor === "number" ? yMinFloor : null;
    this.xLabelWidth = xLabelWidth || 70;
    this.yZeroLine = yZeroLine || null;
    this.legendFilter = typeof legendFilter === "function" ? legendFilter : null;
    this.tooltip = this.ensureTooltip();
    this.ctx = canvas.getContext("2d");
    this.hoverIndex = null;
    this.onMove = (event) => this.handleMove(event);
    this.onLeave = () => this.handleLeave();
    this.onResize = () => {
      this.resize();
      this.draw();
    };

    this.resize();
    this.renderLegend();
    this.draw();
    canvas.addEventListener("mousemove", this.onMove);
    canvas.addEventListener("mouseleave", this.onLeave);
    window.addEventListener("resize", this.onResize);
  }

  destroy() {
    this.canvas.removeEventListener("mousemove", this.onMove);
    this.canvas.removeEventListener("mouseleave", this.onLeave);
    window.removeEventListener("resize", this.onResize);
    if (this.tooltip) {
      this.tooltip.style.display = "none";
    }
  }

  palette(index) {
    const palette = ["#1f2937", "#2563eb", "#16a34a", "#dc2626", "#7c3aed", "#ea580c"];
    return palette[index % palette.length];
  }

  ensureTooltip() {
    let tooltip = document.getElementById("pe_tooltip");
    if (!tooltip) {
      tooltip = document.createElement("div");
      tooltip.id = "pe_tooltip";
      tooltip.className = "tooltip";
      tooltip.style.display = "none";
      document.body.appendChild(tooltip);
    }
    return tooltip;
  }

  resize() {
    const dpr = window.devicePixelRatio || 1;
    const rect = this.canvas.getBoundingClientRect();
    this.canvas.width = Math.floor(rect.width * dpr);
    this.canvas.height = Math.floor(rect.height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.width = rect.width;
    this.height = rect.height;
    this.pad = { left: 56, right: 28, top: 14, bottom: 24 };
  }

  renderLegend() {
    if (!this.legendEl) return;

    this.legendEl.innerHTML = "";
    this.series
      .filter((item) => !this.legendFilter || this.legendFilter(item))
      .forEach((item) => {
      const legendItem = document.createElement("div");
      legendItem.className = "legend-item";
      legendItem.innerHTML = `<span class="legend-dot" style="background:${item.color}"></span><span>${item.name}</span>`;
      legendItem.addEventListener("click", () => {
        item.on = !item.on;
        legendItem.classList.toggle("off", !item.on);
        this.draw();
      });
      this.legendEl.appendChild(legendItem);
    });
  }

  getActiveSeries() {
    return this.series.filter((item) => item.on);
  }

  calcYRange() {
    const active = this.getActiveSeries();
    const values = [];
    active.forEach((item) => {
      item.values.forEach((value) => {
        if (value !== null && value !== undefined && Number.isFinite(value)) values.push(value);
      });
    });

    if (!values.length) return { min: -0.01, max: 0.01 };

    const minData = Math.min(...values);
    const snapToStep = (value, step, mode) => {
      if (!Number.isFinite(value) || !Number.isFinite(step) || step <= 0) return value;
      const scaled = value / step;
      const snapped = mode === "ceil" ? Math.ceil(scaled) : Math.floor(scaled);
      return snapped * step;
    };

    if (this.yMin !== null || this.yMax !== null) {
      let min = this.yMin !== null ? this.yMin : Math.min(...values);
      let max = this.yMax !== null ? this.yMax : Math.max(...values);
      if (minData > -5) min = Math.max(min, minData - 2);
      if (this.yTickStep) {
        min = snapToStep(min, this.yTickStep, "floor");
        max = snapToStep(max, this.yTickStep, "ceil");
      }
      if (max <= min) max = min + (this.yTickStep || 1);
      return { min, max };
    }

    let min = Math.min(...values);
    let max = Math.max(...values);
    if (min === max) {
      min -= 0.01;
      max += 0.01;
    }
    if (this.yMaxStep) {
      max = Math.ceil(max / this.yMaxStep) * this.yMaxStep;
    }
    const padRatio = this.yRangePadding !== null ? this.yRangePadding : 0.08;
    const pad = (max - min) * padRatio;
    let outMin = min - pad;
    if (this.yMinFloor !== null) outMin = Math.max(this.yMinFloor, outMin);
    return { min: outMin, max: max + pad };
  }

  plotBottom() {
    return this.height - this.pad.bottom;
  }

  xAt(index) {
    const innerWidth = this.width - this.pad.left - this.pad.right;
    if (this.labels.length <= 1) return this.pad.left + innerWidth / 2;
    return this.pad.left + (index * innerWidth) / (this.labels.length - 1);
  }

  yAt(value, min, max) {
    const innerHeight = this.height - this.pad.top - this.pad.bottom;
    return this.pad.top + ((max - value) * innerHeight) / (max - min);
  }

  calcYTicks(min, max) {
    const ticks = [];
    const range = max - min;
    let step = this.yTickStep || 0;

    if (!step) {
      step = 10 ** Math.floor(Math.log10(range || 1));
      if (range / step > this.yTickMax) step *= 2;
      if (range / step > this.yTickMax) step *= 2.5;
      if (range / step > this.yTickMax) step *= 2;
    }

    const roundTo = (value) => {
      const precision = Math.max(0, 6 - Math.floor(Math.log10(Math.max(1, Math.abs(step)))));
      return Number(value.toFixed(precision));
    };
    const start = roundTo(Math.floor(min / step) * step);
    const end = roundTo(Math.ceil(max / step) * step);

    for (let value = start; value <= end + step * 0.001; value += step) ticks.push(roundTo(value));

    const lastTick = ticks.length ? ticks[ticks.length - 1] : null;
    const minTick = roundTo(min);
    if (!ticks.includes(minTick)) {
      ticks.push(minTick);
      ticks.sort((a, b) => a - b);
    } else if (lastTick !== null && lastTick > minTick) {
      ticks.sort((a, b) => a - b);
    }

    return ticks;
  }

  drawAxes(min, max) {
    const ctx = this.ctx;
    const plotBottom = this.plotBottom();
    const chartRight = this.width - this.pad.right;
    const innerWidth = this.width - this.pad.left - this.pad.right;

    ctx.clearRect(0, 0, this.width, this.height);
    ctx.strokeStyle = "rgba(0,0,0,0.06)";
    ctx.fillStyle = "rgba(55,65,81,.8)";
    ctx.font = "12px system-ui, sans-serif";
    const maxLabels = Math.max(2, Math.floor(innerWidth / this.xLabelWidth));
    const step = Math.ceil(this.labels.length / maxLabels);
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";

    const yLabelInset = 8;
    this.calcYTicks(min, max).forEach((tick) => {
      const y = this.yAt(tick, min, max);
      ctx.beginPath();
      ctx.moveTo(this.pad.left, y);
      ctx.lineTo(chartRight, y);
      ctx.stroke();
      if (y >= plotBottom - yLabelInset) return;
      const label = this.yAxisFormat ? this.yAxisFormat(tick) : this.yFormat(tick);
      const yText = Math.min(plotBottom - yLabelInset, Math.max(this.pad.top + yLabelInset, y));
      ctx.fillText(label, this.pad.left - 8, yText);
    });

    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    const xLabelOffset = 4;
    const xLabels = this.buildProgressiveXLabels(step);
    this.resolveXLabelOverlaps(xLabels).forEach(({ text, x }) => {
      ctx.fillText(text, x, plotBottom + xLabelOffset);
    });

    if (this.yZeroLine && Number.isFinite(this.yZeroLine.value)) {
      const y0 = this.yAt(this.yZeroLine.value, min, max);
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(this.pad.left, y0);
      ctx.lineTo(chartRight, y0);
      ctx.strokeStyle = this.yZeroLine.color || "rgba(55,65,81,0.35)";
      ctx.lineWidth = this.yZeroLine.width || 1;
      if (this.yZeroLine.dash) ctx.setLineDash(this.yZeroLine.dash);
      ctx.stroke();
      ctx.restore();
    }
  }

  formatXLabel(label, index) {
    const raw = this.xLabelFormat(label, index);
    if (raw === null || raw === undefined) return "";
    const text = String(raw).trim();
    if (!text) return "";
    if (text === "undefined" || text === "null" || text === "NaN") return "";
    return text;
  }

  buildProgressiveXLabels(step) {
    const monthlyLabels = this.buildMonthlyProgressiveXLabels();
    if (monthlyLabels) return monthlyLabels;

    return this.labels
      .map((label, index) => {
        if (index % step !== 0 && index !== this.labels.length - 1) return null;
        return this.makeXLabel(label, index);
      })
      .filter(Boolean);
  }

  buildMonthlyProgressiveXLabels() {
    const monthInfo = this.labels.map((label) => this.parseXLabelMonth(label));
    if (!monthInfo.length || monthInfo.some((item) => !item)) return null;

    const first = monthInfo[0];
    const last = monthInfo[monthInfo.length - 1];
    const rangeMonths = (last.year - first.year) * 12 + (last.month - first.month) + 1;
    const candidateIndexes = new Set([0, this.labels.length - 1]);
    const monthRepresentatives = new Map();

    monthInfo.forEach((item, index) => {
      const key = `${item.year}-${String(item.month).padStart(2, "0")}`;
      monthRepresentatives.set(key, { ...item, index });
    });

    monthRepresentatives.forEach((item) => {
      if (rangeMonths > 96) {
        if (item.month === 12) candidateIndexes.add(item.index);
      } else if (rangeMonths >= 24) {
        if (item.month === 4 || item.month === 8 || item.month === 12) candidateIndexes.add(item.index);
      } else {
        candidateIndexes.add(item.index);
      }
    });

    return [...candidateIndexes]
      .sort((firstIndex, secondIndex) => firstIndex - secondIndex)
      .map((index) => this.makeXLabel(this.labels[index], index))
      .filter(Boolean);
  }

  parseXLabelMonth(label) {
    const match = String(label || "").match(/^(\d{4})-(\d{2})(?:-\d{2})?$/);
    if (!match) return null;

    const year = Number(match[1]);
    const month = Number(match[2]);
    if (!Number.isFinite(year) || !Number.isFinite(month) || month < 1 || month > 12) return null;

    return { year, month };
  }

  makeXLabel(label, index) {
    const text = this.formatXLabel(label, index);
    if (typeof text !== "string" || !text.trim()) return null;

    const x = this.xAt(index);
    const width = this.ctx.measureText(text).width;

    return {
      index,
      text,
      x,
      left: x - width / 2,
      right: x + width / 2,
      isFirst: index === 0,
      isLast: index === this.labels.length - 1,
    };
  }

  resolveXLabelOverlaps(labels) {
    const minGap = 8;
    const visible = [];

    labels.forEach((label) => {
      if (label.isLast) return;

      const previous = visible.at(-1);
      if (previous && label.left < previous.right + minGap) return;

      visible.push(label);
    });

    const lastLabel = labels.find((label) => label.isLast);
    if (lastLabel) {
      while (visible.length > 0) {
        const previous = visible.at(-1);
        if (lastLabel.left >= previous.right + minGap) break;
        if (previous.isFirst) break;
        visible.pop();
      }

      visible.push(lastLabel);
    }

    return visible.sort((first, second) => first.index - second.index);
  }

  makeFillGradient(color) {
    const gradient = this.ctx.createLinearGradient(0, this.pad.top, 0, this.plotBottom());
    const base = this.parseColor(color) || { r: 37, g: 99, b: 235 };
    gradient.addColorStop(0, `rgba(${base.r},${base.g},${base.b},0.2)`);
    gradient.addColorStop(1, `rgba(${base.r},${base.g},${base.b},0)`);
    return gradient;
  }

  drawSeries(min, max) {
    const ctx = this.ctx;
    const baseline = this.plotBottom();

    this.getActiveSeries().forEach((item) => {
      if (item.spanGaps === false) {
        const segments = [];
        let segment = [];

        item.values.forEach((value, index) => {
          if (value === null || value === undefined || !Number.isFinite(value)) {
            if (segment.length > 1) segments.push(segment);
            segment = [];
            return;
          }

          segment.push({ x: this.xAt(index), y: this.yAt(value, min, max), value, index });
        });

        if (segment.length > 1) segments.push(segment);

        segments.forEach((points) => {
          ctx.beginPath();
          ctx.moveTo(points[0].x, points[0].y);
          for (let index = 1; index < points.length; index += 1) {
            ctx.lineTo(points[index].x, points[index].y);
          }
          ctx.strokeStyle = item.color;
          ctx.lineWidth = item.lineWidth;
          if (item.lineDash) ctx.setLineDash(item.lineDash);
          ctx.stroke();
          if (item.lineDash) ctx.setLineDash([]);

          if (this.fill && points.length > 1) {
            ctx.lineTo(points[points.length - 1].x, baseline);
            ctx.lineTo(points[0].x, baseline);
            ctx.closePath();
            ctx.fillStyle = this.makeFillGradient(item.fillColor || item.color);
            ctx.fill();
          }
        });

        return;
      }

      const points = item.values
        .map((value, index) => (Number.isFinite(value) ? { x: this.xAt(index), y: this.yAt(value, min, max), value, index } : null))
        .filter(Boolean);

      if (!points.length) return;

      ctx.beginPath();
      points.forEach((point, index) => {
        if (index === 0) ctx.moveTo(point.x, point.y);
        else ctx.lineTo(point.x, point.y);
      });
      ctx.strokeStyle = item.color;
      ctx.lineWidth = item.lineWidth;
      if (item.lineDash) ctx.setLineDash(item.lineDash);
      ctx.stroke();
      if (item.lineDash) ctx.setLineDash([]);

      if (this.fill && points.length > 1) {
        ctx.lineTo(this.width - this.pad.right, baseline);
        ctx.lineTo(this.pad.left, baseline);
        ctx.closePath();
        ctx.fillStyle = this.makeFillGradient(item.fillColor || item.color);
        ctx.fill();
      }
    });
  }

  drawPoints(min, max) {
    const ctx = this.ctx;

    this.getActiveSeries().forEach((item) => {
      item.values.forEach((value, index) => {
        if (!Number.isFinite(value)) return;

        const baseRadius = item.pointRadii && Number.isFinite(item.pointRadii[index])
          ? item.pointRadii[index]
          : this.pointRadius;
        const radius = this.hoverIndex === index && this.pointHoverRadius > 0
          ? this.pointHoverRadius
          : baseRadius;
        if (radius <= 0) return;

        ctx.beginPath();
        ctx.arc(this.xAt(index), this.yAt(value, min, max), radius, 0, Math.PI * 2);
        ctx.fillStyle = item.pointColors?.[index] || item.color;
        ctx.fill();
      });
    });
  }

  draw() {
    if (!this.labels.length || !this.series.length) return;

    const { min, max } = this.calcYRange();
    this.drawAxes(min, max);
    this.drawSeries(min, max);
    this.drawPoints(min, max);
  }

  handleMove(event) {
    const rect = this.canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const innerWidth = this.width - this.pad.left - this.pad.right;

    if (x < this.pad.left || x > this.pad.left + innerWidth || this.labels.length < 1) {
      this.handleLeave();
      return;
    }

    const index = this.labels.length === 1
      ? 0
      : Math.round(((x - this.pad.left) * (this.labels.length - 1)) / innerWidth);
    const activeSeries = this.getActiveSeries();
    let tooltipContext = null;
    let rows = activeSeries
      .map((item) => {
        const value = item.values[index];
        if (!Number.isFinite(value)) return null;
        return {
          name: item.name,
          value: this.yFormat(value),
          rawValue: value,
          color: item.color,
          series: item,
        };
      })
      .filter(Boolean);

    if (this.tooltipMode === "nearestSeries" && rows.length > 1) {
      const { min, max } = this.calcYRange();
      const nearest = rows
        .map((row) => ({
          row,
          distance: Math.abs(this.yAt(row.rawValue, min, max) - (event.clientY - rect.top)),
        }))
        .sort((first, second) => first.distance - second.distance)[0]?.row;

      rows = nearest ? [nearest] : [];
    }

    if (!rows.length) {
      this.handleLeave();
      return;
    }

    tooltipContext = { series: rows[0]?.series || null };
    this.hoverIndex = index;
    this.draw();
    this.renderTooltip(event, index, rows, tooltipContext);
  }

  renderTooltip(event, index, rows, tooltipContext = null) {
    const customRows = this.tooltipRows ? this.tooltipRows(index, tooltipContext, rows) : null;
    const displayRows = Array.isArray(customRows) && customRows.length ? customRows : rows;
    const extra = typeof this.tooltipExtra === "function" ? this.tooltipExtra(index, tooltipContext) : "";
    let extraHtml = "";
    if (Array.isArray(extra)) {
      extraHtml = extra
        .filter(Boolean)
        .map((line) => `<div class="note">${this.escapeHtml(line)}</div>`)
        .join("");
    } else if (extra) {
      extraHtml = `<div class="note">${this.escapeHtml(extra)}</div>`;
    }

    this.tooltip.innerHTML =
      `<div class="t">${this.escapeHtml(this.xTooltipFormat(this.labels[index], index))}</div>` +
      displayRows.map((row) => {
        const rowClass = row.className ? ` ${String(row.className).replace(/[^\w-]/g, "")}` : "";
        const dot = row.color ? `<span class="legend-dot" style="background:${this.escapeHtml(row.color)}"></span>` : "";
        return `
        <div class="row${rowClass}">
          <span class="k">${dot}${this.escapeHtml(row.name)}</span>
          <span>${this.escapeHtml(row.value)}</span>
        </div>
      `;
      }).join("") +
      extraHtml;

    this.tooltip.style.display = "block";

    const offset = 12;
    let left = event.clientX + offset;
    let top = event.clientY + offset;
    const width = this.tooltip.offsetWidth;
    const height = this.tooltip.offsetHeight;

    if (left + width > window.innerWidth - offset) {
      left = event.clientX - width - offset;
    }

    if (top + height > window.innerHeight - offset) {
      top = event.clientY - height - offset;
    }

    this.tooltip.style.left = `${left}px`;
    this.tooltip.style.top = `${top}px`;
  }

  handleLeave() {
    this.hoverIndex = null;
    this.tooltip.style.display = "none";
    this.draw();
  }

  parseColor(color) {
    const raw = String(color || "").trim();
    const hex = raw.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
    if (hex) {
      const value = hex[1];
      if (value.length === 3) {
        return {
          r: parseInt(value[0] + value[0], 16),
          g: parseInt(value[1] + value[1], 16),
          b: parseInt(value[2] + value[2], 16),
        };
      }

      return {
        r: parseInt(value.slice(0, 2), 16),
        g: parseInt(value.slice(2, 4), 16),
        b: parseInt(value.slice(4, 6), 16),
      };
    }

    const rgba = raw.match(/^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})/i);
    if (rgba) {
      return {
        r: Number(rgba[1]),
        g: Number(rgba[2]),
        b: Number(rgba[3]),
      };
    }

    return null;
  }

  escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
}

function setWealthTrendState(message, type = "info") {
  if (!wealthTrendState) return;

  wealthTrendState.textContent = message || "";
  wealthTrendState.className = `dashboard-chart-state ${message ? "is-visible" : ""} ${type ? `is-${type}` : ""}`;
}

function hideWealthTrendTooltip() {
  const tooltip = document.getElementById("pe_tooltip");
  if (tooltip) {
    tooltip.style.display = "none";
  }
}

function formatDashboardChartMonth(value) {
  const date = parseDashboardPeriod(value);
  if (!date) return value;

  const months = ["Gen", "Feb", "Mar", "Apr", "Mag", "Giu", "Lug", "Ago", "Set", "Ott", "Nov", "Dic"];
  return `${months[date.getMonth()]}-${String(date.getFullYear()).slice(-2)}`;
}

function formatDashboardChartMonthYear(value) {
  const date = parseDashboardPeriod(value);
  if (!date) return String(value || "").trim();

  const months = ["Gen", "Feb", "Mar", "Apr", "Mag", "Giu", "Lug", "Ago", "Set", "Ott", "Nov", "Dic"];
  return `${months[date.getMonth()]} ${date.getFullYear()}`;
}

function formatDashboardChartPeriodTooltip(value) {
  const date = parseDashboardPeriod(value);
  if (!date) return String(value || "").trim();

  const months = [
    "Gennaio",
    "Febbraio",
    "Marzo",
    "Aprile",
    "Maggio",
    "Giugno",
    "Luglio",
    "Agosto",
    "Settembre",
    "Ottobre",
    "Novembre",
    "Dicembre",
  ];
  return `${months[date.getMonth()]} ${date.getFullYear()}`;
}

function isDashboardDailyPatrimonyPoint(point) {
  const period = String(point?.period || "").trim();
  return /^\d{4}-\d{2}-\d{2}$/.test(period) && period >= "2026-01-01";
}

function formatDashboardCompactItalianDate(value) {
  const dateIso = normalizeDashboardISODate(value);
  const match = dateIso.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return String(value || "").trim();

  const months = ["gen", "feb", "mar", "apr", "mag", "giu", "lug", "ago", "set", "ott", "nov", "dic"];
  const day = Number(match[3]);
  const monthIndex = Number(match[2]) - 1;

  if (!Number.isFinite(day) || monthIndex < 0 || monthIndex > 11) {
    return String(value || "").trim();
  }

  return `${day} ${months[monthIndex]} ${match[1]}`;
}

function formatDashboardPatrimonyTooltip(point, fallbackLabel) {
  if (isDashboardDailyPatrimonyPoint(point)) {
    return formatDashboardCompactItalianDate(point.period);
  }

  return formatDashboardChartPeriodTooltip(point?.period || fallbackLabel);
}

function formatDashboardPatrimonyRangePoint(point, compact = false) {
  if (isDashboardDailyPatrimonyPoint(point)) {
    return formatDashboardCompactItalianDate(point.period);
  }

  return compact
    ? formatDashboardChartMonth(point?.period)
    : formatDashboardChartMonthYear(point?.period);
}

function parseDashboardPeriod(value) {
  const text = String(value || "").trim();
  const match = text.match(/^(\d{4})-(\d{2})$/);

  if (match) {
    return new Date(Number(match[1]), Number(match[2]) - 1, 1);
  }

  const date = new Date(`${text}T00:00:00`);
  return Number.isNaN(date.getTime()) ? null : date;
}

function formatDashboardAxisEuro(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return "—";

  return new Intl.NumberFormat("it-IT", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(number);
}

function niceDashboardStep(rawStep) {
  if (!Number.isFinite(rawStep) || rawStep <= 0) return 1;

  const exp = 10 ** Math.floor(Math.log10(rawStep));
  const factor = rawStep / exp;

  if (factor <= 1) return exp;
  if (factor <= 2) return 2 * exp;
  if (factor <= 2.5) return 2.5 * exp;
  if (factor <= 5) return 5 * exp;
  return 10 * exp;
}

function computeDashboardNiceRange(values, padRatio, tickCount) {
  const finiteValues = (values || []).filter((value) => Number.isFinite(value));
  if (!finiteValues.length) return { min: 0, max: 1, step: 1 };

  const minValue = Math.min(...finiteValues);
  const maxValue = Math.max(...finiteValues);
  const span = Math.max(1, maxValue - minValue);
  const padding = span * (padRatio ?? 0.2);
  const yMinRaw = Math.max(0, minValue - padding);
  const yMaxRaw = maxValue + padding;
  const ticks = tickCount || 6;
  const rawStep = (yMaxRaw - yMinRaw) / Math.max(1, ticks - 1);
  const step = niceDashboardStep(rawStep);

  return {
    min: Math.floor(yMinRaw / step) * step,
    max: Math.ceil(yMaxRaw / step) * step,
    step,
  };
}

function getPatrimonyBounds(points) {
  const periods = (points || [])
    .map((point) => String(point.filterPeriod || point.period || "").slice(0, 7))
    .filter(Boolean)
    .sort();
  if (!periods.length) return null;
  return {
    min: periods[0],
    max: periods[periods.length - 1],
  };
}

function shiftDashboardPeriod(period, deltaMonths) {
  const match = String(period || "").match(/^(\d{4})-(\d{2})$/);
  if (!match) return period;

  let monthIndex = Number(match[1]) * 12 + (Number(match[2]) - 1) + deltaMonths;
  if (monthIndex < 0) monthIndex = 0;

  const year = Math.floor(monthIndex / 12);
  const month = (monthIndex % 12) + 1;
  return `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}`;
}

function setPatrimonyRange(start, end, preset = "custom") {
  if (!start || !end) return;

  let normalizedStart = start;
  let normalizedEnd = end;

  if (normalizedStart > normalizedEnd) {
    [normalizedStart, normalizedEnd] = [normalizedEnd, normalizedStart];
  }

  patrimonyState.range = {
    start: normalizedStart,
    end: normalizedEnd,
    preset,
  };
  syncPatrimonyControls();
}

function applyPatrimonyPreset(preset) {
  const bounds = getPatrimonyBounds(wealthTrendSeries);
  if (!bounds) return;

  let start = bounds.min;
  const end = bounds.max;

  if (preset === "ytd") {
    start = `${end.slice(0, 4)}-01`;
  } else if (preset === "last12") {
    start = shiftDashboardPeriod(end, -11);
  } else if (preset === "last24") {
    start = shiftDashboardPeriod(end, -23);
  } else if (preset === "last36") {
    start = shiftDashboardPeriod(end, -35);
  } else if (preset === "last60") {
    start = shiftDashboardPeriod(end, -59);
  }

  setPatrimonyRange(start, end, preset);
}

function syncPatrimonyControls() {
  if (patrimonyPreset) patrimonyPreset.value = patrimonyState.range.preset || "all";
  if (patrimonyFrom) patrimonyFrom.value = patrimonyState.range.start || "";
  if (patrimonyTo) patrimonyTo.value = patrimonyState.range.end || "";

  if (patrimonyToggle) {
    patrimonyToggle.querySelectorAll("[data-mode]").forEach((button) => {
      button.classList.toggle("is-active", button.dataset.mode === patrimonyState.mode);
    });
  }

  if (patrimonyTrendToggle) {
    patrimonyTrendToggle.classList.toggle("is-active", Boolean(patrimonyState.trend));
  }
}

function initPatrimonyState(points) {
  const bounds = getPatrimonyBounds(points);
  if (!bounds) return;

  patrimonyState = {
    mode: "month",
    trend: false,
    range: {
      start: bounds.min,
      end: bounds.max,
      preset: "all",
    },
  };

  try {
    const mode = localStorage.getItem("supabase_patrimony_mode");
    if (mode === "month" || mode === "year") patrimonyState.mode = mode;

    const trend = localStorage.getItem("supabase_patrimony_trend_enabled");
    if (trend === "true" || trend === "false") patrimonyState.trend = trend === "true";

    const rangeRaw = localStorage.getItem("supabase_patrimony_range");
    if (rangeRaw) {
      const parsed = JSON.parse(rangeRaw);
      if (parsed?.from && parsed?.to) {
        patrimonyState.range = {
          start: parsed.from,
          end: parsed.to,
          preset: parsed.preset || "custom",
        };
      }
    }
  } catch (error) {
    console.warn("Impossibile leggere stato grafico patrimonio:", error);
  }

  patrimonyState.range.end = bounds.max;
  syncPatrimonyControls();
}

function persistPatrimonyState() {
  try {
    localStorage.setItem("supabase_patrimony_mode", patrimonyState.mode || "month");
    localStorage.setItem("supabase_patrimony_trend_enabled", patrimonyState.trend ? "true" : "false");
    localStorage.setItem("supabase_patrimony_range", JSON.stringify({
      from: patrimonyState.range?.start || "",
      to: patrimonyState.range?.end || "",
      preset: patrimonyState.range?.preset || "custom",
    }));
  } catch (error) {
    console.warn("Impossibile salvare stato grafico patrimonio:", error);
  }
}

function getFilteredPatrimonyPoints() {
  const { start, end } = patrimonyState.range;
  return wealthTrendSeries.filter((point) => {
    const period = String(point.period || "");
    const filterPeriod = String(point.filterPeriod || period.slice(0, 7) || period);
    return period && (!start || filterPeriod >= start) && (!end || filterPeriod <= end);
  });
}

function buildDashboardYearlyPoints(monthlyPoints) {
  const byYear = new Map();

  monthlyPoints.forEach((point) => {
    const year = Number.isFinite(point.year) ? point.year : Number(String(point.period || "").slice(0, 4));
    const month = Number.isFinite(point.month) ? point.month : Number(String(point.period || "").slice(5, 7));

    if (!Number.isFinite(year) || !Number.isFinite(month)) return;

    const existing = byYear.get(year);
    if (!existing || String(point.period || "") > String(existing.period || "")) {
      byYear.set(year, { ...point, year, month });
    }
  });

  return Array.from(byYear.values()).sort((a, b) => a.year - b.year);
}

function buildDashboardMovingAverage(values, windowSize) {
  const result = new Array(values.length).fill(null);
  if (!windowSize || windowSize < 2) return result;

  let sum = 0;
  let count = 0;

  values.forEach((value, index) => {
    if (Number.isFinite(value)) {
      sum += value;
      count += 1;
    }

    if (index >= windowSize) {
      const previous = values[index - windowSize];
      if (Number.isFinite(previous)) {
        sum -= previous;
        count -= 1;
      }
    }

    if (index >= windowSize - 1 && count === windowSize) {
      result[index] = sum / windowSize;
    }
  });

  return result;
}

function updateDashboardPatrimonyInsights(points, mode) {
  const cagrElement = document.getElementById("patrimonyCagr");
  const bestElement = document.getElementById("patrimonyBest");
  const drawdownElement = document.getElementById("patrimonyDd");

  if (!points || points.length < 2) {
    if (cagrElement) cagrElement.textContent = "—";
    if (bestElement) bestElement.textContent = "—";
    if (drawdownElement) {
      drawdownElement.textContent = "—";
      drawdownElement.classList.remove("neg");
    }
    return;
  }

  const first = points[0].value;
  const last = points[points.length - 1].value;
  const years = Math.max(1, calcDashboardYearsBetween(points[0], points[points.length - 1], mode));

  if (cagrElement && Number.isFinite(first) && first > 0 && Number.isFinite(last)) {
    const cagr = (last / first) ** (1 / years) - 1;
    cagrElement.textContent = formatDashboardPercent(cagr);
  } else if (cagrElement) {
    cagrElement.textContent = "—";
  }

  const best = calcDashboardBestYear(points);
  if (bestElement) {
    bestElement.textContent = best ? `${best.year} (${formatDashboardPercent(best.pct)})` : "—";
  }

  const drawdown = calcDashboardMaxDrawdown(points);
  if (drawdownElement) {
    drawdownElement.textContent = drawdown !== null ? formatDashboardPercent(drawdown) : "—";
    drawdownElement.classList.toggle("neg", Number.isFinite(drawdown) && drawdown < 0);
  }
}

function calcDashboardYearsBetween(firstPoint, lastPoint, mode) {
  if (mode === "year") return Math.max(1, (lastPoint.year || 0) - (firstPoint.year || 0));

  const firstYear = Number(String(firstPoint.period || "").slice(0, 4));
  const firstMonth = Number(String(firstPoint.period || "").slice(5, 7));
  const lastYear = Number(String(lastPoint.period || "").slice(0, 4));
  const lastMonth = Number(String(lastPoint.period || "").slice(5, 7));
  if (!Number.isFinite(firstYear) || !Number.isFinite(lastYear)) return 1;

  const months = (lastYear * 12 + (lastMonth - 1)) - (firstYear * 12 + (firstMonth - 1));
  return Math.max(1, months / 12);
}

function calcDashboardBestYear(points) {
  const byYear = {};

  points.forEach((point) => {
    const year = Number(String(point.period || "").slice(0, 4));
    if (!Number.isFinite(year)) return;
    const rows = byYear[year] || (byYear[year] = []);
    rows.push(point);
  });

  let best = null;
  Object.keys(byYear).forEach((year) => {
    const rows = byYear[year].slice().sort((a, b) => String(a.period).localeCompare(String(b.period)));
    if (rows.length < 2) return;

    const first = rows[0].value;
    const last = rows[rows.length - 1].value;
    if (!Number.isFinite(first) || first === 0 || !Number.isFinite(last)) return;

    const pct = last / first - 1;
    if (!best || pct > best.pct) best = { year, pct };
  });

  return best;
}

function calcDashboardMaxDrawdown(points) {
  let peak = -Infinity;
  let maxDrawdown = 0;

  points.forEach((point) => {
    const value = point.value;
    if (!Number.isFinite(value)) return;
    if (value > peak) peak = value;
    const drawdown = (value - peak) / peak;
    if (drawdown < maxDrawdown) maxDrawdown = drawdown;
  });

  return Number.isFinite(maxDrawdown) ? maxDrawdown : null;
}

function formatDashboardPercent(value) {
  if (!Number.isFinite(value)) return "—";

  const percent = value * 100;
  const sign = percent > 0 ? "+" : "";
  const formatted = new Intl.NumberFormat("it-IT", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(percent);

  return `${sign}${formatted}%`;
}

function buildPatrimonyRangeText(points, mode) {
  if (!points.length) return "—";

  if (mode === "year") {
    const start = points[0].year || String(points[0].period || "").slice(0, 4);
    const end = points[points.length - 1].year || String(points[points.length - 1].period || "").slice(0, 4);
    return `${start} → ${end} · ${points.length} punti`;
  }

  return `${formatDashboardPatrimonyRangePoint(points[0], true)} → ${formatDashboardPatrimonyRangePoint(points[points.length - 1], true)} · ${points.length} punti`;
}

function buildPatrimonySubtitle(points, mode) {
  if (!points.length) return "—";

  if (mode === "year") {
    const start = points[0].year || String(points[0].period || "").slice(0, 4);
    const end = points[points.length - 1].year || String(points[points.length - 1].period || "").slice(0, 4);
    return `${start} → ${end} · Anno`;
  }

  return `${formatDashboardPatrimonyRangePoint(points[0])} → ${formatDashboardPatrimonyRangePoint(points[points.length - 1])} · Mese`;
}

function buildDashboardWealthSeries(rows) {
  return (rows || []).reduce((series, row) => {
    const period = String(row.period || "").trim();
    const value = Number(row.patrimony_total);

    if (!period || !Number.isFinite(value)) {
      return series;
    }

    series.push({
      period,
      filterPeriod: period.slice(0, 7),
      year: Number(row.year),
      month: Number(row.month),
      value,
      patrimonyTotal: value,
      note: row.note || "",
    });

    return series;
  }, []);
}

async function fetchDashboardPagedRows(table, select, configureQuery, pageSize = 1000) {
  const rows = [];
  let from = 0;

  while (true) {
    const to = from + pageSize - 1;
    let query = supabaseClient.from(table).select(select);
    query = typeof configureQuery === "function" ? configureQuery(query) : query;

    const { data, error } = await query.range(from, to);
    if (error) throw error;

    const batch = data ?? [];
    rows.push(...batch);

    if (batch.length < pageSize) break;
    from += pageSize;
  }

  return rows;
}

function fetchAllInvestmentsSnapshots() {
  return fetchDashboardPagedRows(
    "investments_snapshots",
    "id,snapshot_date,account_id,value",
    (query) => query
      .order("snapshot_date", { ascending: true })
      .order("id", { ascending: true }),
  );
}

function normalizeDashboardWealthDate(value) {
  const dateIso = normalizeDashboardISODate(value);
  return /^\d{4}-\d{2}-\d{2}$/.test(dateIso) ? dateIso : "";
}

function buildDashboardDossierTypeMap(dossierRows) {
  return (dossierRows || []).reduce((typeMap, dossier) => {
    const accountId = String(dossier.account_id || dossier.dossier_id || dossier.id || "").trim().toUpperCase();
    if (!accountId) return typeMap;

    typeMap.set(accountId, String(dossier.type || "").trim().toUpperCase());
    return typeMap;
  }, new Map());
}

function buildDashboardPortfolioTotalsByDate(rows, dossierRows) {
  const dossierTypes = buildDashboardDossierTypeMap(dossierRows);
  const snapshotsByDate = new Map();

  // Rows arrive in ascending creation order within a date, so the latest valid row wins.
  for (const row of rows) {
    const date = normalizeDashboardWealthDate(row.snapshot_date);
    const accountId = String(row.account_id || "").trim().toUpperCase();
    const value = readInvestmentMarketValue(row.value);
    if (!date || !accountId || !Number.isFinite(value)) continue;

    if (!snapshotsByDate.has(date)) snapshotsByDate.set(date, new Map());
    snapshotsByDate.get(date).set(accountId, Math.round(value * 100));
  }

  const latestByDossier = new Map();
  const totals = new Map();
  for (const date of [...snapshotsByDate.keys()].sort()) {
    // A partial save updates the reported dossiers and leaves prior observations for the others.
    for (const [accountId, cents] of snapshotsByDate.get(date)) latestByDossier.set(accountId, cents);

    let jack = 0;
    let figli = 0;
    for (const [accountId, cents] of latestByDossier) {
      if (dossierTypes.get(accountId) === "CHILD") figli += cents;
      else jack += cents;
    }
    totals.set(date, { total: (jack + figli) / 100, jack: jack / 100, figli: figli / 100 });
  }

  return totals;
}

function buildDashboardHybridWealthSeries(historyRows, transactionRows, portfolioRows, revolutRows, dossierRows = []) {
  const historySeries = buildDashboardWealthSeries(historyRows);
  const portfolioTotalsByDate = buildDashboardPortfolioTotalsByDate(portfolioRows, dossierRows);
  const transactionDates = new Set();
  const portfolioDates = new Set(portfolioTotalsByDate.keys());
  const revolutDates = new Set();
  const transactionsByDate = new Map();
  const revolutTotalsByDate = new Map();

  (transactionRows || []).forEach((row) => {
    const dateIso = normalizeDashboardWealthDate(row.date);
    const balance = Number(row.balance);
    if (!dateIso || !Number.isFinite(balance)) return;

    transactionDates.add(dateIso);
    transactionsByDate.set(dateIso, {
      date: dateIso,
      created_at: row.created_at || "",
      balance,
    });
  });

  (revolutRows || []).forEach((row) => {
    const dateIso = normalizeDashboardWealthDate(row.date);
    const revolutPersonal = Number(row.revolut_personal ?? 0);
    const revolutDeposit = Number(row.revolut_deposit ?? 0);
    if (!dateIso || !Number.isFinite(revolutPersonal) || !Number.isFinite(revolutDeposit)) return;

    revolutDates.add(dateIso);
    revolutTotalsByDate.set(dateIso, {
      personal: revolutPersonal,
      deposit: Number.isFinite(revolutDeposit) ? revolutDeposit : 0,
    });
  });

  const timeline = Array.from(new Set([
    ...transactionDates,
    ...portfolioDates,
    ...revolutDates,
  ])).sort();

  let lastBalance = null;
  let lastPortfolioTotal = null;
  let lastPortfolioJack = null;
  let lastPortfolioFigli = null;
  let lastRevolutPersonal = 0;
  let lastRevolutDeposit = 0;
  const dynamicSeries = [];

  timeline.forEach((dateIso) => {
    const transaction = transactionsByDate.get(dateIso);
    if (transaction) lastBalance = transaction.balance;

    if (portfolioTotalsByDate.has(dateIso)) {
      const portfolio = portfolioTotalsByDate.get(dateIso);
      lastPortfolioTotal = portfolio.total;
      lastPortfolioJack = portfolio.jack;
      lastPortfolioFigli = portfolio.figli;
    }

    if (revolutTotalsByDate.has(dateIso)) {
      const revolutTotals = revolutTotalsByDate.get(dateIso);
      lastRevolutPersonal = revolutTotals.personal;
      lastRevolutDeposit = revolutTotals.deposit;
    }

    if (!Number.isFinite(lastBalance) || !Number.isFinite(lastPortfolioTotal)) return;

    const revolutTotalForPatrimony = lastRevolutPersonal;
    const value = Math.round((lastBalance + lastPortfolioTotal + revolutTotalForPatrimony + Number.EPSILON) * 100) / 100;
    dynamicSeries.push({
      period: dateIso,
      filterPeriod: dateIso.slice(0, 7),
      year: Number(dateIso.slice(0, 4)),
      month: Number(dateIso.slice(5, 7)),
      value,
      checkingValue: lastBalance,
      contoCorrenteValue: lastBalance,
      portfolioValue: lastPortfolioTotal,
      portfolioJackValue: Number.isFinite(lastPortfolioJack) ? lastPortfolioJack : lastPortfolioTotal,
      portfolioFigliValue: Number.isFinite(lastPortfolioFigli) ? lastPortfolioFigli : 0,
      revolutPersonalValue: lastRevolutPersonal,
      patrimonyTotal: value,
      note: "",
      source: "transactions_investments_snapshots_revolut_personal",
    });
  });

  const finalSeries = [...historySeries, ...dynamicSeries]
    .sort((first, second) => String(first.period || "").localeCompare(String(second.period || "")));

  console.log("[dashboard-patrimony] patrimony_history usati fino al 2025", {
    records: historySeries.length,
  });
  console.log("[dashboard-patrimony] transactions con balance dal 2026", {
    records: transactionRows?.length ?? 0,
  });
  console.log("[dashboard-patrimony] investments_snapshots dal 2026", {
    records: portfolioRows?.length ?? 0,
  });
  console.log("[dashboard-patrimony] revolut_snapshots dal 2026", {
    records: revolutRows?.length ?? 0,
  });
  console.log("[dashboard-patrimony] revolut_personal usato nel patrimonio", {
    value: lastRevolutPersonal,
  });
  console.log("[dashboard-patrimony] revolut_deposit letto ma escluso dal patrimonio", {
    value: lastRevolutDeposit,
  });
  console.log("[dashboard-patrimony] valore revolut totale usato nel patrimonio", {
    value: lastRevolutPersonal,
  });
  console.log("[dashboard-patrimony] punti finali generati per il grafico", {
    records: finalSeries.length,
    historyPoints: historySeries.length,
    dynamicPoints: dynamicSeries.length,
  });
  console.log("[dashboard-patrimony] primi/ultimi 5 punti finali generati", {
    first5: finalSeries.slice(0, 5),
    last5: finalSeries.slice(-5),
  });

  return finalSeries;
}

function buildDashboardPatrimonyTooltipRows(point) {
  if (!point || point.source !== "transactions_investments_snapshots_revolut_personal") return null;

  const checkingValue = Number(point.checkingValue ?? point.contoCorrenteValue);
  const portfolioValue = Number(point.portfolioValue);
  const revolutPersonalValue = Number(point.revolutPersonalValue);
  const patrimonyTotal = Number(point.patrimonyTotal ?? point.value);

  if (
    !Number.isFinite(checkingValue) ||
    !Number.isFinite(portfolioValue) ||
    !Number.isFinite(revolutPersonalValue) ||
    !Number.isFinite(patrimonyTotal)
  ) {
    return null;
  }

  const finecoTotal = checkingValue + portfolioValue;

  return [
    { name: "Conto corrente", value: formatEuro(checkingValue) },
    { name: "Portafoglio", value: formatEuro(portfolioValue) },
    { name: "Totale Fineco", value: formatEuro(finecoTotal), className: "is-subtotal" },
    { name: "Revolut", value: formatEuro(revolutPersonalValue), className: "is-revolut" },
    { name: "Totale", value: formatEuro(patrimonyTotal), className: "is-total" },
  ];
}

async function fetchDashboardWealthSeries() {
  const [historyRows, transactionRows, portfolioRows, revolutRows, dossierRows] = await Promise.all([
    fetchDashboardPagedRows(
      "patrimony_history",
      "period,year,month,patrimony_total,note",
      (query) => query
        .lte("period", "2025-12")
        .order("period", { ascending: true }),
    ),
    fetchDashboardPagedRows(
      "transactions",
      "id,date,created_at,balance",
      (query) => query
        .eq("account_id", "FINECO_MAIN")
        .gte("date", "2026-01-01")
        .not("balance", "is", null)
        .order("date", { ascending: true })
        .order("created_at", { ascending: true })
        .order("id", { ascending: true }),
    ),
    fetchDashboardPagedRows(
      "investments_snapshots",
      "id,account_id,snapshot_date,created_at,value",
      (query) => query
        .gte("snapshot_date", "2026-01-01")
        .order("snapshot_date", { ascending: true })
        .order("created_at", { ascending: true, nullsFirst: true })
        .order("id", { ascending: true }),
    ),
    fetchDashboardPagedRows(
      "revolut_snapshots",
      "date,created_at,revolut_personal,revolut_deposit",
      (query) => query
        .gte("date", "2026-01-01")
        .order("date", { ascending: true })
        .order("created_at", { ascending: true }),
    ),
    fetchDashboardPagedRows(
      "dossiers",
      "account_id,type",
      (query) => query,
    ),
  ]);

  return buildDashboardHybridWealthSeries(historyRows, transactionRows, portfolioRows, revolutRows, dossierRows);
}

function setPatrimonioTableState(message, type = "") {
  if (!patrimonioTableStateElement) return;

  patrimonioTableStateElement.textContent = message || "";
  patrimonioTableStateElement.classList.toggle("is-visible", Boolean(message));
  patrimonioTableStateElement.classList.toggle("is-error", type === "error");
}

function formatPatrimonioDate(value) {
  const dateIso = normalizeDashboardWealthDate(value);
  return dateIso ? formatDashboardCompactItalianDate(dateIso) : "—";
}

function appendPatrimonioCell(row, className = "") {
  const cell = document.createElement("td");
  if (className) cell.className = className;
  row.appendChild(cell);
  return cell;
}

function renderPatrimonioMoneyCell(cell, total) {
  cell.textContent = Number.isFinite(total) ? formatEuro(total) : "—";
}

function formatPatrimonioDelta(value) {
  if (!Number.isFinite(value)) return "—";
  if (value === 0) return formatEuro(0);

  return formatDashboardSignedEuro(value);
}

function renderPatrimonioDeltaCell(cell, total, previousTotal) {
  if (!Number.isFinite(total) || !Number.isFinite(previousTotal)) {
    cell.textContent = "—";
    cell.classList.add("value-neutral");
    return;
  }

  const delta = Math.round((total - previousTotal + Number.EPSILON) * 100) / 100;
  cell.classList.add(getValueClass(delta));
  cell.textContent = formatPatrimonioDelta(delta);
}

function renderPatrimonioPercentDeltaCell(cell, total, previousTotal) {
  if (!Number.isFinite(total) || !Number.isFinite(previousTotal) || previousTotal === 0) {
    cell.textContent = "—";
    cell.classList.add("value-neutral");
    return;
  }

  const percentDelta = (total - previousTotal) / previousTotal;
  cell.classList.add(getValueClass(percentDelta));
  cell.textContent = formatDossierPercent(percentDelta);
}

function appendPatrimonioMonthDivider(label) {
  if (!patrimonioTableBody || !label) return;

  const row = document.createElement("tr");
  const cell = document.createElement("td");

  row.className = "dossier-month-divider-row";
  cell.colSpan = 10;
  cell.textContent = label;
  row.appendChild(cell);
  patrimonioTableBody.appendChild(row);
}

function getPatrimonioRowKey(point) {
  return String(point?.period || "");
}

function renderPatrimonioExpandCell(row, point) {
  const cell = appendPatrimonioCell(row, "patrimonio-expand-cell");
  const button = document.createElement("button");
  const rowKey = getPatrimonioRowKey(point);
  const isExpanded = patrimonioTableState.expandedKey === rowKey;

  button.type = "button";
  button.className = "patrimonio-expand-button";
  button.textContent = isExpanded ? "−" : "+";
  button.setAttribute("aria-expanded", String(isExpanded));
  button.setAttribute("aria-label", `${isExpanded ? "Chiudi" : "Apri"} dettaglio ${formatPatrimonioDate(point.period)}`);
  button.addEventListener("click", () => {
    patrimonioTableState.expandedKey = isExpanded ? "" : rowKey;
    renderPatrimonioCurrentMonth();
  });

  cell.appendChild(button);
}

function calcPatrimonioShare(value, total) {
  const numericValue = Number(value);
  const numericTotal = Number(total);
  if (!Number.isFinite(numericValue) || !Number.isFinite(numericTotal) || numericTotal <= 0) return 0;

  return Math.max(0, Math.min(100, (numericValue / numericTotal) * 100));
}

function formatPatrimonioShare(value) {
  return `${new Intl.NumberFormat("it-IT", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(value)}%`;
}

function createPatrimonioDetailItem(label, value, total) {
  const item = document.createElement("div");
  const meta = document.createElement("div");
  const name = document.createElement("span");
  const amount = document.createElement("span");
  const track = document.createElement("div");
  const fill = document.createElement("div");
  const pct = calcPatrimonioShare(value, total);

  item.className = "patrimonio-detail-item";
  meta.className = "patrimonio-detail-meta";
  name.textContent = label;
  amount.textContent = `${formatEuro(value)} · ${formatPatrimonioShare(pct)}`;
  track.className = "patrimonio-detail-bar";
  fill.className = "patrimonio-detail-bar-fill";
  fill.style.width = `${pct}%`;

  meta.appendChild(name);
  meta.appendChild(amount);
  track.appendChild(fill);
  item.appendChild(meta);
  item.appendChild(track);
  return item;
}

function createPatrimonioDetailBlock(title, jackValue, figliValue, total) {
  const block = document.createElement("div");
  const heading = document.createElement("div");

  block.className = "patrimonio-detail-block";
  heading.className = "patrimonio-detail-title";
  heading.textContent = title;
  block.appendChild(heading);
  block.appendChild(createPatrimonioDetailItem("Jack", jackValue, total));
  block.appendChild(createPatrimonioDetailItem("Figli", figliValue, total));
  return block;
}

function appendPatrimonioDetailRow({
  portfolioValue,
  portfolioJackValue,
  portfolioFigliValue,
  finecoTotal,
  finecoJack,
  finecoFigli,
}) {
  if (!patrimonioTableBody) return;

  const row = document.createElement("tr");
  const cell = document.createElement("td");
  const content = document.createElement("div");

  row.className = "patrimonio-detail-row";
  cell.colSpan = 10;
  content.className = "patrimonio-detail-grid";
  content.appendChild(createPatrimonioDetailBlock("Portafoglio", portfolioJackValue, portfolioFigliValue, portfolioValue));
  content.appendChild(createPatrimonioDetailBlock("Fineco", finecoJack, finecoFigli, finecoTotal));
  cell.appendChild(content);
  row.appendChild(cell);
  patrimonioTableBody.appendChild(row);
}

function normalizePatrimonioRows(series) {
  return (series || [])
    .filter((point) => point?.source === "transactions_investments_snapshots_revolut_personal")
    .slice()
    .sort((first, second) => String(second.period || "").localeCompare(String(first.period || "")));
}

function getPatrimonioMonthKey(point) {
  return String(point?.period || "").slice(0, 7);
}

function getPatrimonioAvailableMonths(rows) {
  return Array.from(new Set((rows || []).map(getPatrimonioMonthKey).filter(Boolean))).sort();
}

function getPatrimonioMonthLabel(monthKey) {
  if (!/^\d{4}-\d{2}$/.test(monthKey)) return "—";

  return formatDossierMonthDivider(`${monthKey}-01`);
}

function populatePatrimonioYearSelect() {
  if (!patrimonioYearSelect) return;

  const years = Array.from(new Set(patrimonioTableState.availableMonths.map((monthKey) => monthKey.slice(0, 4))))
    .sort((first, second) => second.localeCompare(first));

  patrimonioYearSelect.innerHTML = "";
  years.forEach((year) => {
    const option = document.createElement("option");
    option.value = year;
    option.textContent = year;
    patrimonioYearSelect.appendChild(option);
  });
}

function populatePatrimonioMonthSelect() {
  if (!patrimonioMonthSelect) return;

  const selectedYear = String(patrimonioYearSelect?.value || patrimonioTableState.selectedMonth.slice(0, 4));
  const availableForYear = new Set(
    patrimonioTableState.availableMonths
      .filter((monthKey) => monthKey.slice(0, 4) === selectedYear)
      .map((monthKey) => monthKey.slice(5, 7)),
  );
  const monthNames = [
    "Gennaio",
    "Febbraio",
    "Marzo",
    "Aprile",
    "Maggio",
    "Giugno",
    "Luglio",
    "Agosto",
    "Settembre",
    "Ottobre",
    "Novembre",
    "Dicembre",
  ];

  patrimonioMonthSelect.innerHTML = "";
  monthNames.forEach((monthName, index) => {
    const monthValue = String(index + 1).padStart(2, "0");
    const option = document.createElement("option");
    option.value = monthValue;
    option.textContent = monthName;
    option.disabled = !availableForYear.has(monthValue);
    patrimonioMonthSelect.appendChild(option);
  });
}

function syncPatrimonioPeriodControls() {
  const selectedMonth = patrimonioTableState.selectedMonth;
  if (!selectedMonth) return;

  const selectedYear = selectedMonth.slice(0, 4);
  const selectedMonthValue = selectedMonth.slice(5, 7);

  if (patrimonioYearSelect) {
    patrimonioYearSelect.value = selectedYear;
  }
  populatePatrimonioMonthSelect();
  if (patrimonioMonthSelect) {
    patrimonioMonthSelect.value = selectedMonthValue;
  }

  const monthIndex = patrimonioTableState.availableMonths.indexOf(selectedMonth);
  if (patrimonioPrevMonthButton) {
    patrimonioPrevMonthButton.disabled = monthIndex <= 0;
  }
  if (patrimonioNextMonthButton) {
    patrimonioNextMonthButton.disabled = monthIndex < 0 || monthIndex >= patrimonioTableState.availableMonths.length - 1;
  }
}

function selectPatrimonioMonth(monthKey) {
  if (!patrimonioTableState.availableMonths.includes(monthKey)) return;

  patrimonioTableState.selectedMonth = monthKey;
  patrimonioTableState.expandedKey = "";
  syncPatrimonioPeriodControls();
  renderPatrimonioCurrentMonth();
}

function selectNearestPatrimonioMonthForYear(year) {
  const monthsForYear = patrimonioTableState.availableMonths
    .filter((monthKey) => monthKey.slice(0, 4) === String(year))
    .sort();

  if (!monthsForYear.length) return;

  const currentMonth = patrimonioTableState.selectedMonth.slice(5, 7);
  const exactMonth = monthsForYear.find((monthKey) => monthKey.slice(5, 7) === currentMonth);
  selectPatrimonioMonth(exactMonth || monthsForYear.at(-1));
}

function renderPatrimonioCurrentMonth() {
  if (!patrimonioTableBody || !patrimonioLayout) return;

  patrimonioTableBody.innerHTML = "";

  const rows = patrimonioTableState.rows;
  const selectedMonth = patrimonioTableState.selectedMonth;
  const monthRows = rows.filter((point) => getPatrimonioMonthKey(point) === selectedMonth);

  if (rows.length === 0 || !selectedMonth) {
    patrimonioLayout.hidden = false;
    if (patrimonioTableWrap) patrimonioTableWrap.hidden = true;
    setPatrimonioTableState("Nessun dato patrimoniale disponibile.");
    if (patrimonioTableSubtitle) patrimonioTableSubtitle.textContent = "—";
    if (patrimonioPeriodSummary) patrimonioPeriodSummary.textContent = "—";
    if (patrimonioMonthSummary) patrimonioMonthSummary.textContent = "—";
    return;
  }

  if (monthRows.length === 0) {
    patrimonioLayout.hidden = false;
    if (patrimonioTableWrap) patrimonioTableWrap.hidden = true;
    setPatrimonioTableState("Nessuna lettura disponibile per il mese selezionato.");
    if (patrimonioPeriodSummary) patrimonioPeriodSummary.textContent = getPatrimonioMonthLabel(selectedMonth);
    if (patrimonioMonthSummary) patrimonioMonthSummary.textContent = getPatrimonioMonthLabel(selectedMonth);
    return;
  }

  monthRows.forEach((point) => {
    const row = document.createElement("tr");
    const rowIndex = rows.findIndex((candidate) => getPatrimonioRowKey(candidate) === getPatrimonioRowKey(point));
    const checkingValue = Number(point.checkingValue ?? point.contoCorrenteValue);
    const portfolioValue = Number(point.portfolioValue);
    const portfolioJackValue = Number(point.portfolioJackValue);
    const portfolioFigliValue = Number(point.portfolioFigliValue);
    const revolutPersonalValue = Number(point.revolutPersonalValue);
    const finecoJack = checkingValue + portfolioJackValue;
    const finecoFigli = portfolioFigliValue;
    const finecoTotal = checkingValue + portfolioValue;
    const patrimonyTotal = point.cashUnavailable ? NaN : Number(point.patrimonyTotal ?? point.value);
    const previousPoint = rowIndex >= 0 ? rows[rowIndex + 1] : null;
    const previousTotal = previousPoint?.cashUnavailable ? NaN : Number(previousPoint?.patrimonyTotal ?? previousPoint?.value);

    renderPatrimonioExpandCell(row, point);
    appendPatrimonioCell(row).textContent = formatPatrimonioDate(point.period);
    renderPatrimonioMoneyCell(appendPatrimonioCell(row, "num"), checkingValue);
    renderPatrimonioMoneyCell(appendPatrimonioCell(row, "num"), portfolioValue);
    renderPatrimonioMoneyCell(appendPatrimonioCell(row, "num"), finecoTotal);
    renderPatrimonioMoneyCell(appendPatrimonioCell(row, "num"), revolutPersonalValue);
    renderPatrimonioMoneyCell(appendPatrimonioCell(row, "num"), point.cashAvailable ? point.cashValue : NaN);
    renderPatrimonioMoneyCell(appendPatrimonioCell(row, "num"), patrimonyTotal);
    renderPatrimonioCashComparisons(row, point, previousPoint, patrimonyTotal, previousTotal);

    patrimonioTableBody.appendChild(row);

    if (patrimonioTableState.expandedKey === getPatrimonioRowKey(point)) {
      appendPatrimonioDetailRow({
        portfolioValue,
        portfolioJackValue,
        portfolioFigliValue,
        finecoTotal,
        finecoJack,
        finecoFigli,
      });
    }
  });

  patrimonioLayout.hidden = false;
  if (patrimonioTableWrap) patrimonioTableWrap.hidden = false;
  setPatrimonioTableState("");

  const oldest = monthRows.at(-1)?.period;
  const newest = monthRows[0]?.period;
  if (patrimonioTableSubtitle) {
    patrimonioTableSubtitle.textContent = `${getPatrimonioMonthLabel(selectedMonth)} · ${monthRows.length} letture`;
  }
  if (patrimonioPeriodSummary) {
    patrimonioPeriodSummary.textContent = `${getPatrimonioMonthLabel(selectedMonth)} · ${monthRows.length} letture`;
  }
  if (patrimonioMonthSummary) {
    patrimonioMonthSummary.textContent = `${getPatrimonioMonthLabel(selectedMonth)} · ${monthRows.length} letture · ${formatPatrimonioDate(oldest)} → ${formatPatrimonioDate(newest)}`;
  }
}

function renderPatrimonioTable(series) {
  patrimonioTableState.rows = normalizePatrimonioRows(series);
  patrimonioTableState.availableMonths = getPatrimonioAvailableMonths(patrimonioTableState.rows);
  patrimonioTableState.selectedMonth = patrimonioTableState.availableMonths.at(-1) || "";
  patrimonioTableState.expandedKey = "";
  populatePatrimonioYearSelect();
  syncPatrimonioPeriodControls();
  renderPatrimonioCurrentMonth();
}

function initPatrimonioPeriodControls() {
  if (patrimonioYearSelect) {
    patrimonioYearSelect.addEventListener("change", () => {
      selectNearestPatrimonioMonthForYear(patrimonioYearSelect.value);
    });
  }

  if (patrimonioMonthSelect) {
    patrimonioMonthSelect.addEventListener("change", () => {
      const year = String(patrimonioYearSelect?.value || "");
      const month = String(patrimonioMonthSelect.value || "");
      selectPatrimonioMonth(`${year}-${month}`);
    });
  }

  if (patrimonioPrevMonthButton) {
    patrimonioPrevMonthButton.addEventListener("click", () => {
      const currentIndex = patrimonioTableState.availableMonths.indexOf(patrimonioTableState.selectedMonth);
      if (currentIndex > 0) {
        selectPatrimonioMonth(patrimonioTableState.availableMonths[currentIndex - 1]);
      }
    });
  }

  if (patrimonioNextMonthButton) {
    patrimonioNextMonthButton.addEventListener("click", () => {
      const currentIndex = patrimonioTableState.availableMonths.indexOf(patrimonioTableState.selectedMonth);
      if (currentIndex >= 0 && currentIndex < patrimonioTableState.availableMonths.length - 1) {
        selectPatrimonioMonth(patrimonioTableState.availableMonths[currentIndex + 1]);
      }
    });
  }
}

function buildPatrimonioCashRows(series, cashRows, today) {
  const enriched = cashRows === null ? [] : buildDashboardCashWealthSeries(series, cashRows, today);
  const byDate = new Map(enriched.map(point => [point.period, point]));
  // Keep the original observations only; cash-only dates belong to the Dashboard.
  return series.map(point => {
    if (point.period < "2026-10-05") return point;
    const updated = byDate.get(point.period);
    if (updated?.cashAvailable) return updated;
    return { ...point, cashUnavailable: true, cashAvailable: false, value: NaN, patrimonyTotal: NaN };
  });
}

function renderPatrimonioCashComparisons(row, point, previousPoint, total, previousTotal) {
  const deltaCell = appendPatrimonioCell(row, "num");
  const percentCell = appendPatrimonioCell(row, "num");
  const changedScope = previousPoint && Boolean(point.cashAvailable) !== Boolean(previousPoint.cashAvailable);
  if (changedScope || point.cashUnavailable || previousPoint?.cashUnavailable) {
    const explanation = point.cashUnavailable || previousPoint?.cashUnavailable
      ? "Confronto non disponibile: dati contanti mancanti"
      : "Confronto non disponibile: cambio di perimetro contanti";
    for (const cell of [deltaCell, percentCell]) {
      cell.textContent = "—";
      cell.classList.add("value-neutral");
      cell.title = explanation;
      cell.setAttribute("aria-label", explanation);
    }
    return;
  }
  renderPatrimonioDeltaCell(deltaCell, total, previousTotal);
  renderPatrimonioPercentDeltaCell(percentCell, total, previousTotal);
}

async function loadPatrimonioPage() {
  if (!supabaseClient) {
    if (patrimonioLayout) patrimonioLayout.hidden = false;
    if (patrimonioTableWrap) patrimonioTableWrap.hidden = true;
    setPatrimonioTableState("Credenziali Supabase mancanti.", "error");
    return;
  }

  if (patrimonioLayout) patrimonioLayout.hidden = false;
  if (patrimonioTableWrap) patrimonioTableWrap.hidden = true;
  setPatrimonioTableState("Caricamento patrimonio...");

  try {
    const [series, cashResult] = await Promise.all([
      fetchDashboardWealthSeries(),
      fetchCashRows(supabaseClient).then(rows => ({ rows }), error => ({ error })),
    ]);
    const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Rome", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
    const cashStatus = document.getElementById("patrimonio-cash-status");
    let rows;
    try {
      if (cashResult.error) throw cashResult.error;
      rows = buildPatrimonioCashRows(series, cashResult.rows, today);
      if (cashStatus) cashStatus.textContent = rows.some(point => point.cashUnavailable)
        ? "Contanti non disponibili per alcune rilevazioni: totale e confronti non calcolabili."
        : "";
    } catch (error) {
      rows = buildPatrimonioCashRows(series, null, today);
      if (cashStatus) cashStatus.textContent = `Contanti non disponibili: ${error.message || error} Totali dal 05/10/2026 non calcolabili. Ricarica la pagina per riprovare.`;
    }
    renderPatrimonioTable(rows);
  } catch (error) {
    console.error("Errore caricamento patrimonio:", error);
    if (patrimonioLayout) patrimonioLayout.hidden = false;
    if (patrimonioTableWrap) patrimonioTableWrap.hidden = true;
    setPatrimonioTableState(`Errore caricamento patrimonio: ${error.message || error}`, "error");
  }
}

// Dashboard-only enrichment: the shared Patrimonio data source stays unchanged.
function buildDashboardCashWealthSeries(baseSeries, cashRows, today) {
  const start = "2026-10-05";
  if (!cashRows.length) throw new Error("Archivio contanti vuoto.");
  const daily = new Map();
  for (const row of cashRows) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(row.date)) ||
        new Date(`${row.date}T12:00:00Z`).toISOString().slice(0, 10) !== row.date ||
        row.amount === null || row.amount === "" || !Number.isFinite(Number(row.amount)) ||
        !Object.hasOwn(CASH_OWNERS, row.owner)) throw new Error("Movimento contanti non valido.");
    if (row.date > today) continue;
    if (!daily.has(row.date)) daily.set(row.date, []);
    daily.get(row.date).push(row);
  }
  if (!daily.size) throw new Error("Nessuna rilevazione contanti disponibile alla data odierna.");
  const firstCashDate = [...daily.keys()].sort()[0];
  const availableFrom = firstCashDate > start ? firstCashDate : start;
  const bases = baseSeries.filter(p => p.source === "transactions_investments_snapshots_revolut_personal")
    .slice().sort((a, b) => a.period.localeCompare(b.period));
  const dates = [...new Set([...bases.map(p => p.period), ...daily.keys(), start])].sort();
  const result = baseSeries.filter(p => p.period < start || p.period > today);
  let index = 0, base = null, cents = 0;
  for (const date of dates) {
    if (daily.has(date)) cents += cashTotals(daily.get(date)).totale.net;
    while (index < bases.length && bases[index].period <= date) base = bases[index++];
    if (date < start || date > today || !base) continue;
    if (date < availableFrom) {
      const original = bases.find(p => p.period === date);
      if (original) result.push(original);
      continue;
    }
    const value = (Math.round(base.value * 100) + cents) / 100;
    result.push({ ...base, period: date, filterPeriod: date.slice(0, 7),
      year: Number(date.slice(0, 4)), month: Number(date.slice(5, 7)),
      value, patrimonyTotal: value, cashValue: cents / 100,
      cashAvailable: true, basePeriod: base.period });
  }
  return result.sort((a, b) => a.period.localeCompare(b.period));
}

function dashboardCashTooltipRows(point) {
  const rows = buildDashboardPatrimonyTooltipRows(point);
  if (rows && point.cashAvailable) rows.splice(rows.length - 1, 0,
    { name: "Contanti", value: formatEuro(point.cashValue) });
  return rows;
}

function dashboardCashTooltipExtra(point) {
  const notes = point.note ? [`Nota: ${point.note}`] : [];
  if (point.cashAvailable) {
    notes.push("Contanti rilevati dal 05/10/2026: cambio di perimetro, non guadagno");
    if (point.basePeriod !== point.period) notes.push(`Componenti bancarie e portafoglio: ultimo punto disponibile al ${point.basePeriod}`);
  }
  return notes.join(" · ");
}

function dashboardCashSegments(points, values) {
  return [false, true].map(available => values.map((value, i) => Boolean(points[i].cashAvailable) === available ? value : null));
}

function dashboardCashMovingAverage(points, windowSize) {
  const result = [];
  let start = 0;
  while (start < points.length) {
    let end = start + 1;
    while (end < points.length && Boolean(points[end].cashAvailable) === Boolean(points[start].cashAvailable)) end++;
    result.push(...buildDashboardMovingAverage(points.slice(start, end).map(point => point.value), windowSize));
    start = end;
  }
  return result;
}

function updateDashboardCashInsights(points, mode, comparisonPoints = points) {
  updateDashboardPatrimonyInsights(points, mode);
  const mixed = comparisonPoints.some(p => p.cashAvailable) && comparisonPoints.some(p => !p.cashAvailable);
  const explanation = "Confronto non disponibile: cambio di perimetro contanti";
  for (const id of ["patrimonyCagr", "patrimonyDd"]) {
    const element = document.getElementById(id);
    if (!element) continue;
    element.title = mixed ? explanation : "";
    if (mixed) { element.textContent = "—"; element.classList.remove("neg"); }
  }
  const mixedYears = new Set(comparisonPoints.filter(p => p.cashAvailable).map(p => String(p.period).slice(0, 4))
    .filter(year => comparisonPoints.some(p => !p.cashAvailable && String(p.period).slice(0, 4) === year)));
  const best = calcDashboardBestYear(points.filter(p => !mixedYears.has(String(p.period).slice(0, 4))));
  const element = document.getElementById("patrimonyBest");
  if (element && mixedYears.size) {
    element.textContent = best ? `${best.year} (${formatDashboardPercent(best.pct)})` : "—";
    element.title = "Esclusi gli anni che attraversano il cambio di perimetro contanti";
  } else if (element) element.title = "";
  const status = document.getElementById("patrimonyCashComparison");
  if (status) status.textContent = mixed ? explanation : "";
}

function drawDashboardWealthChart(series, comparisonPoints = series) {
  if (!wealthTrendCanvas) return;

  if (wealthTrendChart) {
    wealthTrendChart.destroy();
  }

  const labels = series.map((point) => point.period);
  const values = series.map((point) => point.value);
  const monthColor = "#4F7DF3";
  const yearColor = "#2FA36B";
  const isYearMode = patrimonyState.mode === "year";
  const lineColor = isYearMode ? yearColor : monthColor;
  const fillColor = isYearMode ? "rgba(47,163,107,0.12)" : "rgba(79,125,243,0.12)";
  const hasCash = series.some(point => point.cashAvailable);
  const firstCash = series.findIndex(point => point.cashAvailable);
  const chartSeries = (hasCash ? dashboardCashSegments(series, values) : [values]).map((segment, index) => {
    const isolated = segment.filter(Number.isFinite).length === 1;
    return {
      key: `patrimony-${index}`, name: index ? "Patrimonio con contanti" : "Patrimonio",
      values: segment, color: lineColor, fillColor, lineWidth: 2,
      spanGaps: false,
      pointRadii: series.map((point, i) => i === firstCash || isolated ? 3 : 0),
    };
  });
  const yRange = computeDashboardNiceRange(values, 0.15, 6);

  if (patrimonyState.trend) {
    chartSeries.push({
      key: "trend",
      name: "Trend",
      values: dashboardCashMovingAverage(series, isYearMode ? 3 : 6),
      spanGaps: false,
      color: isYearMode ? "#1B7F54" : "#2D4FB3",
      fillColor: "",
      lineWidth: 1.5,
      lineDash: [6, 4],
    });
  }

  wealthTrendChart = new DashboardMiniLookerChart({
    canvas: wealthTrendCanvas,
    legendEl: wealthTrendLegend,
    labels,
    series: chartSeries,
    yFormat: formatEuro,
    yAxisFormat: formatDashboardAxisEuro,
    xLabelFormat: (label, index) => {
      if (isYearMode) return String(series[index]?.year || "").trim();
      return formatDashboardChartMonth(label);
    },
    xTooltipFormat: (label, index) => {
      if (isYearMode) {
        const year = series[index]?.year || "";
        return year ? `Anno ${year}` : "";
      }
      return formatDashboardPatrimonyTooltip(series[index], label);
    },
    tooltipRows: (index) => dashboardCashTooltipRows(series[index]),
    tooltipExtra: (index) => dashboardCashTooltipExtra(series[index]),
    fill: true,
    pointRadius: 0,
    pointHoverRadius: 4,
    yTickStep: yRange.step,
    yTickMax: 6,
    yMaxStep: null,
    yRangePadding: 0,
    yMinFloor: 0,
    yMin: yRange.min,
    yMax: yRange.max,
    xLabelWidth: 80,
  });

  wealthTrendCanvas.classList.remove("chart-fade");
  void wealthTrendCanvas.offsetWidth;
  wealthTrendCanvas.classList.add("chart-fade");
  updateDashboardCashInsights(series, patrimonyState.mode, comparisonPoints);
}

function refreshDashboardWealthTrend() {
  const filteredPoints = getFilteredPatrimonyPoints();
  const chartPoints = patrimonyState.mode === "year"
    ? buildDashboardYearlyPoints(filteredPoints)
    : filteredPoints;

  if (patrimonyRangeSummary) {
    patrimonyRangeSummary.textContent = buildPatrimonyRangeText(chartPoints, patrimonyState.mode);
  }

  if (patrimonySubtitle) {
    patrimonySubtitle.textContent = buildPatrimonySubtitle(chartPoints, patrimonyState.mode);
  }

  if (!chartPoints.length) {
    setWealthTrendState("Nessun dato disponibile per il periodo selezionato.", "empty");
    if (wealthTrendChart) {
      wealthTrendChart.destroy();
      wealthTrendChart = null;
    }
    if (wealthTrendLegend) wealthTrendLegend.innerHTML = "";
    updateDashboardCashInsights([], patrimonyState.mode);
    return;
  }

  setWealthTrendState("");
  drawDashboardWealthChart(chartPoints, filteredPoints);
}

async function loadDashboardWealthTrend() {
  if (!wealthTrendCanvas) return;

  if (!supabaseClient) {
    setWealthTrendState("Credenziali Supabase mancanti.", "error");
    return;
  }

  setWealthTrendState("Carico grafico...", "info");
  hideWealthTrendTooltip();

  try {
    const cashStatus = document.getElementById("patrimonyCashStatus");
    if (cashStatus) cashStatus.textContent = "Caricamento rilevazioni contanti…";
    // Resolve failures as data immediately, avoiding an unhandled rejection while the base loads.
    const cashRequest = fetchCashRows(supabaseClient).then(rows => ({ rows }), error => ({ error }));
    wealthTrendSeries = await fetchDashboardWealthSeries();

    if (!wealthTrendSeries.length) {
      if (cashStatus) cashStatus.textContent = "Contanti non inclusi: nessuna base patrimoniale disponibile.";
      setWealthTrendState("Nessun dato completo disponibile per il grafico.", "empty");
      return;
    }

    initPatrimonyState(wealthTrendSeries);
    refreshDashboardWealthTrend();
    const baseSeries = wealthTrendSeries;
    const initialEnd = patrimonyState.range.end;
    const cashResult = await cashRequest;
    try {
      if (cashResult.error) throw cashResult.error;
      const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Rome", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
      wealthTrendSeries = buildDashboardCashWealthSeries(baseSeries, cashResult.rows, today);
      // Extend automatic ranges to new cash-only dates; preserve user-entered ranges.
      if (patrimonyState.range.preset !== "custom" && patrimonyState.range.end === initialEnd) {
        applyPatrimonyPreset(patrimonyState.range.preset || "all");
      }
      if (cashStatus) cashStatus.textContent = !wealthTrendSeries.some(p => p.cashAvailable)
        ? "Contanti non inclusi: nessuna base patrimoniale disponibile alla data delle rilevazioni."
        : baseSeries.some(p => p.period > today)
          ? "I punti futuri della serie originale sono conservati senza contanti." : "";
    } catch (error) {
      if (cashStatus) cashStatus.textContent = `Contanti non inclusi: ${error.message || error} Ricarica la pagina per riprovare.`;
    }
    refreshDashboardWealthTrend();
  } catch (error) {
    const cashStatus = document.getElementById("patrimonyCashStatus");
    if (cashStatus) cashStatus.textContent = "Contanti non inclusi: caricamento patrimonio non riuscito.";
    console.error("Errore caricamento andamento patrimonio:", error);
    setWealthTrendState(`Errore caricamento grafico: ${error.message || error}`, "error");
  }
}

function initPatrimonyControls() {
  if (patrimonyPreset) {
    patrimonyPreset.addEventListener("change", () => {
      applyPatrimonyPreset(patrimonyPreset.value);
      persistPatrimonyState();
      refreshDashboardWealthTrend();
    });
  }

  if (patrimonyApply) {
    patrimonyApply.addEventListener("click", () => {
      const start = String(patrimonyFrom?.value || "").trim();
      const end = String(patrimonyTo?.value || "").trim();

      if (!start || !end) return;

      setPatrimonyRange(start, end, "custom");
      persistPatrimonyState();
      refreshDashboardWealthTrend();
    });
  }

  if (patrimonyReset) {
    patrimonyReset.addEventListener("click", () => {
      applyPatrimonyPreset("all");
      persistPatrimonyState();
      refreshDashboardWealthTrend();
    });
  }

  if (patrimonyToggle) {
    patrimonyToggle.addEventListener("click", (event) => {
      const modeButton = event.target.closest("[data-mode]");
      if (!modeButton) return;

      patrimonyState.mode = modeButton.dataset.mode === "year" ? "year" : "month";
      syncPatrimonyControls();
      persistPatrimonyState();
      refreshDashboardWealthTrend();
    });
  }

  if (patrimonyTrendToggle) {
    patrimonyTrendToggle.addEventListener("click", () => {
      patrimonyState.trend = !patrimonyState.trend;
      syncPatrimonyControls();
      persistPatrimonyState();
      refreshDashboardWealthTrend();
    });
  }
}

function setInvestmentsState(message, type = "info") {
  if (!investmentsStateElement) return;

  investmentsStateElement.textContent = message || "";
  investmentsStateElement.className = `dashboard-chart-state ${message ? "is-visible" : ""} ${type ? `is-${type}` : ""}`;
}

function setInvestmentsMeta(text) {
  if (investmentsRangeSummary) investmentsRangeSummary.textContent = text || "—";
}

function setInvestmentsSubtitle(text) {
  if (investmentsSubtitle) investmentsSubtitle.textContent = text || "—";
}

function clearInvestmentsChart() {
  if (investmentsChart) {
    investmentsChart.destroy();
    investmentsChart = null;
  }

  if (investmentsLegend) investmentsLegend.innerHTML = "";

  if (investmentsCanvas) {
    const context = investmentsCanvas.getContext("2d");
    if (context) context.clearRect(0, 0, investmentsCanvas.width, investmentsCanvas.height);
  }
}

function normalizeDashboardISODate(value) {
  if (!value) return "";

  const text = String(value || "").trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(text)) return text;

  const italian = text.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (italian) {
    const day = String(Number(italian[1])).padStart(2, "0");
    const month = String(Number(italian[2])).padStart(2, "0");
    return `${italian[3]}-${month}-${day}`;
  }

  const parsed = new Date(text);
  if (Number.isNaN(parsed.getTime())) return "";

  const year = parsed.getFullYear();
  const month = String(parsed.getMonth() + 1).padStart(2, "0");
  const day = String(parsed.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function dashboardDateMs(isoDate) {
  const match = String(isoDate || "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return NaN;

  return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3])).getTime();
}

function parseDashboardISODate(isoDate) {
  const match = String(isoDate || "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return null;

  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  return Number.isNaN(date.getTime()) ? null : date;
}

function formatDashboardMonthYearFromISOShort(isoDate) {
  const date = parseDashboardISODate(isoDate);
  if (!date) return String(isoDate || "").trim();

  const months = ["Gen", "Feb", "Mar", "Apr", "Mag", "Giu", "Lug", "Ago", "Set", "Ott", "Nov", "Dic"];
  return `${months[date.getMonth()]}-${String(date.getFullYear()).slice(-2)}`;
}

function formatDashboardMonthYearFromISO(isoDate) {
  const date = parseDashboardISODate(isoDate);
  if (!date) return String(isoDate || "").trim();

  const months = ["Gen", "Feb", "Mar", "Apr", "Mag", "Giu", "Lug", "Ago", "Set", "Ott", "Nov", "Dic"];
  return `${months[date.getMonth()]} ${date.getFullYear()}`;
}

function formatDashboardDateLongFromISO(isoDate) {
  const date = parseDashboardISODate(isoDate);
  if (!date) return String(isoDate || "").trim();

  const months = [
    "gennaio",
    "febbraio",
    "marzo",
    "aprile",
    "maggio",
    "giugno",
    "luglio",
    "agosto",
    "settembre",
    "ottobre",
    "novembre",
    "dicembre",
  ];
  const day = String(date.getDate()).padStart(2, "0");
  return `${day} ${months[date.getMonth()]} ${date.getFullYear()}`;
}

function formatDashboardPctValue(value) {
  if (!Number.isFinite(value)) return "—";

  return new Intl.NumberFormat("it-IT", {
    style: "percent",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value / 100);
}

function formatDashboardPctAxis(value) {
  if (!Number.isFinite(value)) return "—";

  return new Intl.NumberFormat("it-IT", {
    style: "percent",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value / 100);
}

function calcDashboardPctStep(values) {
  const finiteValues = (values || []).filter((value) => Number.isFinite(value));
  if (!finiteValues.length) return 5;

  const range = Math.abs(Math.max(...finiteValues) - Math.min(...finiteValues));
  if (range <= 8) return 2;
  if (range <= 20) return 5;
  return 10;
}

function formatDashboardSignedEuro(value) {
  if (!Number.isFinite(value)) return "—";

  const sign = value >= 0 ? "+" : "-";
  return `${sign}${formatEuro(Math.abs(value))}`;
}

function getLatestInvestmentBasis(records, timestamp) {
  if (!records.length) return NaN;

  let low = 0;
  let high = records.length - 1;
  let best = NaN;

  while (low <= high) {
    const middle = Math.floor((low + high) / 2);
    if (records[middle].timestamp <= timestamp) {
      best = records[middle].cost;
      low = middle + 1;
    } else {
      high = middle - 1;
    }
  }

  return best;
}

function getPreviousInvestmentBasis(records, timestamp) {
  if (!records.length) return NaN;

  let low = 0;
  let high = records.length - 1;
  let best = NaN;

  while (low <= high) {
    const middle = Math.floor((low + high) / 2);
    if (records[middle].timestamp < timestamp) {
      best = records[middle].cost;
      low = middle + 1;
    } else {
      high = middle - 1;
    }
  }

  return best;
}

function readInvestmentMarketValue(value) {
  return value == null || String(value).trim() === "" ? NaN : Number(value);
}

function isPortfolioPositionClosedAt(position, date) {
  return position.is_closed === true && Boolean(position.closed_date) && position.closed_date <= date;
}

function getInvestmentValuationDate(date = new Date()) {
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Europe/Rome",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

function indexInvestmentPositions(assets, portfolioSnapshots) {
  const positionsByDossier = new Map();
  const quotesByPosition = new Map();

  for (const asset of assets) {
    const accountId = normalizeTitoliId(asset.dossier_id);
    const isin = normalizeTitoliId(asset.isin);
    if (!accountId || !isin) continue;
    if (!positionsByDossier.has(accountId)) positionsByDossier.set(accountId, new Map());
    const createdAt = Date.parse(asset.created_at);
    positionsByDossier.get(accountId).set(isin, {
      ...asset,
      registeredDate: Number.isFinite(createdAt) ? getInvestmentValuationDate(new Date(createdAt)) : "",
    });
  }

  for (const snapshot of portfolioSnapshots) {
    const accountId = normalizeTitoliId(snapshot.dossier_id);
    const isin = normalizeTitoliId(snapshot.isin);
    const date = snapshot.snapshot_date;
    if (!accountId || !isin || !date) continue;

    const key = getTitoliSeriesKey(accountId, isin);
    const value = readInvestmentMarketValue(snapshot.market_value);
    if (!Number.isFinite(value)) continue;
    if (!quotesByPosition.has(key)) quotesByPosition.set(key, []);
    quotesByPosition.get(key).push({ date, value });
  }
  for (const quotes of quotesByPosition.values()) {
    quotes.sort((first, second) => second.date.localeCompare(first.date));
  }

  return { positionsByDossier, quotesByPosition };
}

function valueInvestmentPositions(accountId, positions, quotesByPosition, date, current) {
  let cents = 0;
  let quoteDate = null;
  for (const [isin, position] of positions) {
    const closed = current ? position.is_closed === true : isPortfolioPositionClosedAt(position, date);
    if (closed) continue;
    const quotes = quotesByPosition.get(getTitoliSeriesKey(accountId, isin)) || [];
    const latest = quotes.find(quote => quote.date <= date);
    // A later registry entry without earlier quotes cannot contribute to this historical point.
    if (!latest && !current && position.registeredDate > date) continue;
    if (!latest) return null;
    cents += Math.round(latest.value * 100);
    if (!quoteDate || latest.date > quoteDate) quoteDate = latest.date;
  }
  return { value: cents / 100, quoteDate };
}

function buildClosureAwareInvestmentSnapshots(savedSnapshots, assets, portfolioSnapshots, today) {
  const { positionsByDossier, quotesByPosition } = indexInvestmentPositions(assets, portfolioSnapshots);
  const replacementsByDossier = new Map();
  const closureDates = new Set();

  for (const [accountId, positions] of positionsByDossier) {
    const dates = new Set([today]);
    for (const position of positions.values()) {
      if (isPortfolioPositionClosedAt(position, today)) {
        dates.add(position.closed_date);
        closureDates.add(position.closed_date);
      }
    }
    const start = [...dates].sort()[0];
    replacementsByDossier.set(accountId, { positions, dates, start });
  }

  const firstSavedDateByDossier = new Map();
  const preserved = savedSnapshots.filter((snapshot) => {
    const accountId = normalizeTitoliId(snapshot.account_id);
    const firstSavedDate = firstSavedDateByDossier.get(accountId);
    if (!firstSavedDate || snapshot.snapshot_date < firstSavedDate) {
      firstSavedDateByDossier.set(accountId, snapshot.snapshot_date);
    }
    const replacement = replacementsByDossier.get(accountId);
    if (!replacement || snapshot.snapshot_date > today || snapshot.snapshot_date < replacement.start) return true;
    replacement.dates.add(snapshot.snapshot_date);
    return false;
  });

  const preservedKeys = new Set(preserved.map((snapshot) =>
    getTitoliSeriesKey(normalizeTitoliId(snapshot.account_id), snapshot.snapshot_date),
  ));
  const reconstructed = [];
  for (const [accountId, { positions, dates }] of replacementsByDossier) {
    const firstSavedDate = firstSavedDateByDossier.get(accountId);
    // A closure point needs comparable valuations for the other already observed dossiers.
    for (const date of closureDates) {
      if (firstSavedDate <= date && !preservedKeys.has(getTitoliSeriesKey(accountId, date))) dates.add(date);
    }
    for (const date of dates) {
      const valuation = valueInvestmentPositions(accountId, positions, quotesByPosition, date, date === today);
      reconstructed.push({ account_id: accountId, snapshot_date: date, value: valuation?.value ?? null });
    }
  }

  return [...preserved, ...reconstructed].sort((first, second) => first.snapshot_date.localeCompare(second.snapshot_date));
}

let investmentPositionInputsRequest;

function fetchInvestmentPositionInputs() {
  investmentPositionInputsRequest ??= Promise.all([
    fetchDashboardPagedRows(
      "portfolio_assets",
      "id,created_at,dossier_id,isin,is_closed,closed_date",
      (query) => query.order("id", { ascending: true }),
    ),
    fetchAllTitoliPortfolioSnapshots(),
  ]).finally(() => { investmentPositionInputsRequest = null; });
  return investmentPositionInputsRequest;
}

async function fetchClosureAwareInvestmentSnapshots(savedSnapshots) {
  const [assets, portfolioSnapshots] = await fetchInvestmentPositionInputs();
  return buildClosureAwareInvestmentSnapshots(savedSnapshots, assets, portfolioSnapshots, getInvestmentValuationDate());
}

function computeInvestmentsPerformanceSeries(snapshots, basisEvents) {
  const snapshotsByDate = {};

  (snapshots || []).forEach((snapshot) => {
    const dateIso = normalizeDashboardISODate(snapshot.snapshot_date || snapshot.snapshotDate || snapshot.date);
    const accountId = String(snapshot.account_id || snapshot.accountId || "").trim().toUpperCase();
    const value = readInvestmentMarketValue(snapshot.value);
    if (!dateIso || !accountId) return;

    if (!snapshotsByDate[dateIso]) snapshotsByDate[dateIso] = {};
    snapshotsByDate[dateIso][accountId] = (snapshotsByDate[dateIso][accountId] ?? 0) + value;
  });

  const basisByAccount = {};
  const capitalChangeDates = {};

  (basisEvents || []).forEach((event, index) => {
    const dateIso = normalizeDashboardISODate(event.effective_date || event.effectiveDate || event.date);
    const accountId = String(event.account_id || event.accountId || "").trim().toUpperCase();
    const cost = Number(event.cost_basis ?? event.costBasis);
    if (!dateIso || !accountId || !Number.isFinite(cost)) return;

    capitalChangeDates[dateIso] = true;
    if (!basisByAccount[accountId]) basisByAccount[accountId] = [];
    basisByAccount[accountId].push({
      timestamp: dashboardDateMs(dateIso),
      cost,
      sequence: index,
    });
  });

  Object.keys(basisByAccount).forEach((accountId) => {
    basisByAccount[accountId].sort((first, second) => (first.timestamp - second.timestamp) || (first.sequence - second.sequence));
  });

  const points = [];

  Object.keys(snapshotsByDate).sort().forEach((dateIso) => {
    const timestamp = dashboardDateMs(dateIso);
    if (!Number.isFinite(timestamp)) return;

    const accountValues = snapshotsByDate[dateIso] || {};
    const accountIds = Object.keys(accountValues);
    if (!accountIds.length) return;

    let totalValue = 0;
    let totalBasis = 0;
    let missingBasis = false;

    accountIds.forEach((accountId) => {
      totalValue += accountValues[accountId];
      const basis = getLatestInvestmentBasis(basisByAccount[accountId] || [], timestamp);

      if (!Number.isFinite(basis)) {
        missingBasis = true;
        return;
      }

      totalBasis += basis;
    });

    const value = !missingBasis && Number.isFinite(totalValue) && totalBasis > 0 ? (totalValue / totalBasis - 1) * 100 : null;
    const isCapitalChange = Object.prototype.hasOwnProperty.call(capitalChangeDates, dateIso);
    let previousBasis = null;
    let capitalDelta = 0;

    if (isCapitalChange) {
      previousBasis = accountIds.reduce((sum, accountId) => {
        const previous = getPreviousInvestmentBasis(basisByAccount[accountId] || [], timestamp);
        return sum + (Number.isFinite(previous) ? previous : 0);
      }, 0);
      capitalDelta = Number.isFinite(totalBasis) && Number.isFinite(previousBasis)
        ? totalBasis - previousBasis
        : 0;
    }

    points.push({
      date: dateIso,
      dateIso,
      period: dateIso.slice(0, 7),
      pct: value,
      value,
      basis: totalBasis,
      previousBasis,
      totalValue: Number.isFinite(totalValue) ? totalValue : null,
      totalCostBasis: totalBasis,
      isCapitalChange,
      capitalDelta,
    });
  });

  return points.sort((first, second) => String(first.dateIso).localeCompare(String(second.dateIso)));
}

async function fetchDashboardInvestmentsPerformanceSeries() {
  const [snapshots, basisEvents] = await Promise.all([
    fetchAllInvestmentsSnapshots(),
    fetchDashboardPagedRows(
      "investments_basis_events",
      "effective_date,account_id,cost_basis",
      (query) => query
        .order("effective_date", { ascending: true })
        .order("id", { ascending: true }),
    ),
  ]);

  return computeInvestmentsPerformanceSeries(snapshots, basisEvents);
}

function getInvestmentsBounds(points) {
  return getPatrimonyBounds(points.map((point) => ({ period: point.period })));
}

function setInvestmentsRange(start, end, preset = "custom") {
  if (!start || !end) return;

  let normalizedStart = start;
  let normalizedEnd = end;

  if (normalizedStart > normalizedEnd) {
    [normalizedStart, normalizedEnd] = [normalizedEnd, normalizedStart];
  }

  investmentsViewState.range = {
    start: normalizedStart,
    end: normalizedEnd,
    preset,
  };
  syncInvestmentsControls();
}

function applyInvestmentsPreset(preset) {
  const bounds = getInvestmentsBounds(investmentsSeries);
  if (!bounds) return;

  let start = bounds.min;
  const end = bounds.max;

  if (preset === "ytd") {
    start = `${end.slice(0, 4)}-01`;
  } else if (preset === "last12") {
    start = shiftDashboardPeriod(end, -11);
  } else if (preset === "last24") {
    start = shiftDashboardPeriod(end, -23);
  } else if (preset === "last36") {
    start = shiftDashboardPeriod(end, -35);
  } else if (preset === "last60") {
    start = shiftDashboardPeriod(end, -59);
  }

  setInvestmentsRange(start, end, preset);
}

function syncInvestmentsControls() {
  if (investmentsPreset) investmentsPreset.value = investmentsViewState.range.preset || "all";
  if (investmentsFrom) investmentsFrom.value = investmentsViewState.range.start || "";
  if (investmentsTo) investmentsTo.value = investmentsViewState.range.end || "";

  if (investmentsToggle) {
    investmentsToggle.querySelectorAll("[data-mode]").forEach((button) => {
      button.classList.toggle("is-active", button.dataset.mode === investmentsViewState.mode);
    });
  }
}

function initInvestmentsState(points) {
  const bounds = getInvestmentsBounds(points);
  if (!bounds) return;

  investmentsViewState = {
    mode: "month",
    baseMode: "month",
    trend: false,
    range: {
      start: bounds.min,
      end: bounds.max,
      preset: "all",
    },
  };

  try {
    const mode = localStorage.getItem("supabase_investments_mode");
    if (mode === "month" || mode === "year" || mode === "trend") investmentsViewState.mode = mode;

    const baseMode = localStorage.getItem("supabase_investments_base_mode");
    if (baseMode === "month" || baseMode === "year") investmentsViewState.baseMode = baseMode;

    const rangeRaw = localStorage.getItem("supabase_investments_range");
    if (rangeRaw) {
      const parsed = JSON.parse(rangeRaw);
      if (parsed?.from && parsed?.to) {
        investmentsViewState.range = {
          start: parsed.from,
          end: parsed.to,
          preset: parsed.preset || "custom",
        };
      }
    }
  } catch (error) {
    console.warn("Impossibile leggere stato grafico investimenti:", error);
  }

  investmentsViewState.range.end = bounds.max;

  if (investmentsViewState.mode === "trend") {
    investmentsViewState.trend = true;
    if (!investmentsViewState.baseMode) investmentsViewState.baseMode = "month";
  } else {
    investmentsViewState.trend = false;
    investmentsViewState.baseMode = investmentsViewState.mode;
  }

  syncInvestmentsControls();
}

function persistInvestmentsState() {
  try {
    localStorage.setItem("supabase_investments_mode", investmentsViewState.mode || "month");
    localStorage.setItem("supabase_investments_base_mode", investmentsViewState.baseMode || "month");
    localStorage.setItem("supabase_investments_trend_enabled", investmentsViewState.mode === "trend" ? "true" : "false");
    localStorage.setItem("supabase_investments_range", JSON.stringify({
      from: investmentsViewState.range?.start || "",
      to: investmentsViewState.range?.end || "",
      preset: investmentsViewState.range?.preset || "custom",
    }));
  } catch (error) {
    console.warn("Impossibile salvare stato grafico investimenti:", error);
  }
}

function getFilteredInvestmentsPoints() {
  const { start, end } = investmentsViewState.range;
  return investmentsSeries.filter((point) => {
    const period = String(point.period || "");
    return period && (!start || period >= start) && (!end || period <= end);
  });
}

function buildYearlyInvestmentsPoints(monthlyPoints) {
  const byYear = new Map();

  (monthlyPoints || []).forEach((point) => {
    const period = String(point.period || "").trim();
    const year = Number(period.slice(0, 4));
    const month = Number(period.slice(5, 7));
    if (!Number.isFinite(year) || !Number.isFinite(month)) return;

    const existing = byYear.get(year);
    if (!existing || point.dateIso > existing.dateIso) {
      byYear.set(year, { ...point, year, month });
    }
  });

  return Array.from(byYear.values()).sort((first, second) => first.year - second.year);
}

function buildInvestmentsRangeText(points, mode) {
  if (!points || !points.length) return "—";

  if (mode === "year") {
    const start = points[0]?.year || String(points[0]?.period || "").slice(0, 4);
    const end = points[points.length - 1]?.year || String(points[points.length - 1]?.period || "").slice(0, 4);
    return `${start} → ${end} · ${points.length} punti`;
  }

  return `${formatDashboardChartMonth(points[0]?.period)} → ${formatDashboardChartMonth(points[points.length - 1]?.period)} · ${points.length} punti`;
}

function buildInvestmentsSubtitle(points, mode) {
  if (!points || !points.length) return "—";

  if (mode === "year") {
    const start = points[0]?.year || String(points[0]?.period || "").slice(0, 4);
    const end = points[points.length - 1]?.year || String(points[points.length - 1]?.period || "").slice(0, 4);
    return `${start} → ${end} · Anno`;
  }

  return `${formatDashboardChartMonthYear(points[0]?.period)} → ${formatDashboardChartMonthYear(points[points.length - 1]?.period)} · Mese`;
}

function renderInvestmentsPerformanceChart(points, mode) {
  if (!investmentsCanvas) return;

  if (investmentsChart) {
    investmentsChart.destroy();
  }

  const effectiveMode = mode === "trend" ? investmentsViewState.baseMode || "month" : mode;
  const sortedMonthlyPoints = (points || []).slice().sort((first, second) => String(first.period || "").localeCompare(String(second.period || "")));
  const chartPoints = effectiveMode === "year" ? buildYearlyInvestmentsPoints(sortedMonthlyPoints) : sortedMonthlyPoints;

  if (!chartPoints.length) {
    setInvestmentsMeta("—");
    setInvestmentsSubtitle("—");
    clearInvestmentsChart();
    return;
  }

  const labels = chartPoints.map((point) => effectiveMode === "year" ? String(point.year) : point.dateIso);
  const values = chartPoints.map((point) => point.value);
  const totals = chartPoints.map((point) => point.totalValue);
  const bases = chartPoints.map((point) => point.totalCostBasis);
  const capitalChanges = chartPoints.map((point) => point?.isCapitalChange === true);
  const capitalDeltas = chartPoints.map((point) => Number(point?.capitalDelta));

  setInvestmentsMeta(buildInvestmentsRangeText(chartPoints, effectiveMode));
  setInvestmentsSubtitle(buildInvestmentsSubtitle(chartPoints, effectiveMode));

  const trendEnabled = mode === "trend";
  const trendWindow = effectiveMode === "year" ? 3 : 6;
  const chartSeries = [
    {
      key: "inv",
      name: "Performance",
      values,
      color: "#4F7DF3",
      fillColor: "rgba(79,125,243,0.12)",
      lineWidth: 2,
      spanGaps: false,
      pointColors: capitalChanges.map((isChange) => isChange ? "#E38B2C" : null),
      pointRadii: capitalChanges.map((isChange) => isChange ? 4 : 0),
    },
  ];

  if (trendEnabled) {
    chartSeries.push({
      key: "trend",
      name: "Trend",
      values: buildDashboardMovingAverage(values, trendWindow),
      color: "#2D4FB3",
      fillColor: "",
      lineWidth: 1.5,
      lineDash: [6, 4],
      spanGaps: false,
    });
  }

  investmentsChart = new DashboardMiniLookerChart({
    canvas: investmentsCanvas,
    legendEl: investmentsLegend,
    labels,
    series: chartSeries,
    yFormat: formatDashboardPctValue,
    yAxisFormat: formatDashboardPctAxis,
    yTickStep: calcDashboardPctStep(values),
    yTickMax: 8,
    xLabelFormat: (label, index) => {
      if (effectiveMode === "year") return String(chartPoints[index]?.year || "").trim();
      return formatDashboardMonthYearFromISOShort(label);
    },
    xTooltipFormat: (label, index) => {
      if (effectiveMode === "year") {
        const year = chartPoints[index]?.year || "";
        return year ? `Anno ${year}` : "";
      }
      return formatDashboardDateLongFromISO(label);
    },
    xLabelWidth: 80,
    tooltipExtra: (index) => {
      const value = Number.isFinite(totals[index]) ? formatEuro(totals[index]) : "incompleto";
      const basis = Number.isFinite(bases[index]) ? formatEuro(bases[index]) : "—";
      const rows = [`Valore: ${value}`, `Carico: ${basis}`];

      if (capitalChanges[index] && Number.isFinite(capitalDeltas[index])) {
        rows.push(`Variazione capitale: ${formatDashboardSignedEuro(capitalDeltas[index])}`);
      }

      return rows;
    },
    fill: true,
    pointRadius: 0,
    pointHoverRadius: 4,
    yZeroLine: { value: 0, color: "rgba(55,65,81,0.35)", width: 1, dash: [4, 4] },
  });

  investmentsCanvas.classList.remove("chart-fade");
  void investmentsCanvas.offsetWidth;
  investmentsCanvas.classList.add("chart-fade");
}

function calcBestInvestmentsPeriod(points, mode) {
  if (!points || !points.length) return null;

  let best = null;
  points.forEach((point) => {
    if (!Number.isFinite(point.value)) return;

    const label = mode === "year"
      ? String(point.year || String(point.period || "").slice(0, 4))
      : formatDashboardMonthYearFromISO(point.dateIso);
    const pct = point.value / 100;

    if (!best || pct > best.pct) best = { label, pct };
  });

  return best;
}

function updateInvestmentsInsights(points, mode) {
  const cagrElement = document.getElementById("invCagr");
  const bestElement = document.getElementById("invBest");
  const drawdownElement = document.getElementById("invDd");

  if (!points || points.length < 2) {
    if (cagrElement) cagrElement.textContent = "—";
    if (bestElement) bestElement.textContent = "—";
    if (drawdownElement) {
      drawdownElement.textContent = "—";
      drawdownElement.classList.remove("neg");
    }
    return;
  }

  const first = points[0].value;
  const last = points[points.length - 1].value;
  const years = Math.max(1, calcDashboardYearsBetween(points[0], points[points.length - 1], mode));

  if (cagrElement && Number.isFinite(first) && Number.isFinite(last)) {
    const cagr = ((1 + last / 100) / (1 + first / 100)) ** (1 / years) - 1;
    cagrElement.textContent = formatDashboardPercent(cagr);
  } else if (cagrElement) {
    cagrElement.textContent = "—";
  }

  const best = calcBestInvestmentsPeriod(points, mode);
  if (bestElement) {
    bestElement.textContent = best ? `${best.label} (${formatDashboardPercent(best.pct)})` : "—";
  }

  const drawdown = calcDashboardMaxDrawdown(points);
  if (drawdownElement) {
    drawdownElement.textContent = drawdown !== null ? formatDashboardPercent(drawdown) : "—";
    drawdownElement.classList.toggle("neg", Number.isFinite(drawdown) && drawdown < 0);
  }
}

function refreshInvestmentsChart() {
  const filteredPoints = getFilteredInvestmentsPoints();

  if (!filteredPoints.length) {
    setInvestmentsMeta("—");
    setInvestmentsSubtitle("—");
    setInvestmentsState("Nessun dato disponibile per il periodo selezionato.", "empty");
    clearInvestmentsChart();
    updateInvestmentsInsights([], investmentsViewState.mode);
    return;
  }

  setInvestmentsState("");
  renderInvestmentsPerformanceChart(filteredPoints, investmentsViewState.mode);
  updateInvestmentsInsights(filteredPoints, investmentsViewState.mode);
}

async function loadInvestmentsPerformanceChart() {
  if (!investmentsCanvas) return;

  if (!supabaseClient) {
    setInvestmentsState("Credenziali Supabase mancanti.", "error");
    return;
  }

  setInvestmentsState("Carico investimenti...", "info");

  try {
    investmentsSeries = await fetchDashboardInvestmentsPerformanceSeries();

    if (!investmentsSeries.length) {
      setInvestmentsState("Nessun dato completo disponibile per il grafico investimenti.", "empty");
      updateInvestmentsInsights([], investmentsViewState.mode);
      return;
    }

    initInvestmentsState(investmentsSeries);
    refreshInvestmentsChart();
  } catch (error) {
    console.error("Errore caricamento andamento investimenti:", error);
    setInvestmentsState(`Errore caricamento investimenti: ${error.message || error}`, "error");
  }
}

function setInvestmentsMode(mode) {
  if (mode === "trend") {
    investmentsViewState.mode = "trend";
    investmentsViewState.trend = true;
  } else {
    investmentsViewState.mode = mode === "year" ? "year" : "month";
    investmentsViewState.baseMode = investmentsViewState.mode;
    investmentsViewState.trend = false;
  }

  syncInvestmentsControls();
  persistInvestmentsState();
  refreshInvestmentsChart();
}

function initInvestmentsControls() {
  if (investmentsPreset) {
    investmentsPreset.addEventListener("change", () => {
      applyInvestmentsPreset(investmentsPreset.value);
      persistInvestmentsState();
      refreshInvestmentsChart();
    });
  }

  if (investmentsApply) {
    investmentsApply.addEventListener("click", () => {
      const start = String(investmentsFrom?.value || "").trim();
      const end = String(investmentsTo?.value || "").trim();

      if (!start || !end) return;

      setInvestmentsRange(start, end, "custom");
      persistInvestmentsState();
      refreshInvestmentsChart();
    });
  }

  if (investmentsReset) {
    investmentsReset.addEventListener("click", () => {
      applyInvestmentsPreset("all");
      persistInvestmentsState();
      refreshInvestmentsChart();
    });
  }

  if (investmentsToggle) {
    investmentsToggle.addEventListener("click", (event) => {
      const modeButton = event.target.closest("[data-mode]");
      if (!modeButton) return;
      setInvestmentsMode(modeButton.dataset.mode);
    });
  }
}

function renderTransactionsTable(transactions) {
  outputElement.textContent = "";

  if (!transactions.length) {
    showOutput("Nessun dato");
    return;
  }

  const columns = Object.keys(transactions[0]);
  const table = document.createElement("table");
  const thead = document.createElement("thead");
  const tbody = document.createElement("tbody");
  const headerRow = document.createElement("tr");

  table.className = "transactions-table";

  columns.forEach((column) => {
    const th = document.createElement("th");
    th.textContent = column;
    headerRow.appendChild(th);
  });

  thead.appendChild(headerRow);

  transactions.forEach((transaction) => {
    const row = document.createElement("tr");

    columns.forEach((column) => {
      const td = document.createElement("td");
      td.textContent = formatCellValue(column, transaction[column]);
      row.appendChild(td);
    });

    tbody.appendChild(row);
  });

  table.appendChild(thead);
  table.appendChild(tbody);
  outputElement.appendChild(table);
}

async function loadTransactions() {
  if (!supabaseClient) {
    setStatus("Credenziali Supabase mancanti", "error");
    showOutput(
      "Sostituisci SUPABASE_URL e SUPABASE_ANON_KEY in js/app.js, poi ricarica la pagina."
    );
    return;
  }

  loadButton.disabled = true;
  setStatus("Caricamento transactions...", "warning");
  showOutput("Caricamento in corso...");

  const { data, error } = await supabaseClient
    .from("transactions")
    .select("*")
    .order("date", { ascending: false })
    .limit(10);

  loadButton.disabled = false;

  if (error) {
    setStatus("Errore lettura transactions", "error");
    showOutput(error);
    return;
  }

  setStatus(`Connessione OK - ${data.length} record caricati`, "ok");
  renderTransactionsTable(data);
}

function resetMovimentiSelection() {
  movimentiTableElement.selectedMovimenti = new Set();
  renderMovimentiSelectedSummary();
}

function renderMovimentiSelectedSummary() {
  const summary = calculateSummary([...(movimentiTableElement.selectedMovimenti || [])]);
  for (const [key, value] of Object.entries({ income: summary.income, expense: summary.expense, net: summary.total })) {
    const element = document.getElementById(`movimenti-selected-summary-${key}`);
    if (element) setSummaryAmount(element, value);
  }
}

function renderMovimentiTable(transactions) {
  resetMovimentiSelection();
  movimentiTableElement.textContent = "";

  if (!transactions.length) {
    renderMovimentiState("empty-state", "Nessun movimento trovato per il periodo selezionato");
    return;
  }

  const columns = ["Data", "Descrizione", "Tag", "Movimento", "CC Fineco", "Azioni"];
  const table = document.createElement("table");
  const thead = document.createElement("thead");
  const tbody = document.createElement("tbody");
  const headerRow = document.createElement("tr");

  table.className = "transactions-table movimenti-table";

  columns.forEach((column, index) => {
    const th = document.createElement("th");
    const columnClasses = [
      "date-column",
      "description-column",
      "tags-column",
      "amount-column",
      "balance-column",
      "actions-column",
    ];

    th.textContent = column;
    th.classList.add(columnClasses[index]);
    headerRow.appendChild(th);
  });

  thead.appendChild(headerRow);

  transactions.forEach((transaction) => {
    const row = document.createElement("tr");
    const amount = Number(transaction.amount);
    row.tabIndex = 0;
    row.setAttribute("aria-label", `Seleziona movimento: ${transaction.description || formatDate(transaction.date)}`);
    row.setAttribute("aria-selected", "false");
    const toggleSelection = () => {
      const selected = movimentiTableElement.selectedMovimenti;
      if (selected.has(transaction)) {
        selected.delete(transaction);
        row.classList.remove("is-selected");
      } else {
        selected.add(transaction);
        row.classList.add("is-selected");
      }
      row.setAttribute("aria-selected", String(selected.has(transaction)));
      renderMovimentiSelectedSummary();
    };
    row.addEventListener("click", (event) => {
      if (event.target.closest("button, a, input, select, textarea")) return;
      toggleSelection();
    });
    row.addEventListener("keydown", (event) => {
      if (event.target !== row || !["Enter", " "].includes(event.key)) return;
      event.preventDefault();
      toggleSelection();
    });
    const cells = [
      formatDate(transaction.date),
      transaction.description ?? "-",
      "",
      formatEuro(transaction.amount),
      formatEuro(transaction.balance),
      "—",
    ];

    cells.forEach((cell, index) => {
      const td = document.createElement("td");

      if (index === 1) {
        td.classList.add("description-cell", "description-column");
      }

      if (index === 3 && !Number.isNaN(amount)) {
        td.classList.add("amount-cell", "amount-column", amount >= 0 ? "amount-positive" : "amount-negative");
      }

      if (index === 4) {
        td.classList.add("amount-cell", "balance-column");
      }

      if (index === 5) {
        td.classList.add("center-cell", "actions-column");
        const actionsWrapper = document.createElement("div");
        const editButton = document.createElement("button");
        const deleteButton = document.createElement("button");

        actionsWrapper.className = "movement-actions";
        editButton.className = "action-btn edit";
        deleteButton.className = "action-btn delete";
        editButton.type = "button";
        deleteButton.type = "button";
        editButton.dataset.txId = transaction.tx_id;
        deleteButton.dataset.txId = transaction.tx_id;
        editButton.setAttribute("aria-label", "Modifica movimento");
        deleteButton.setAttribute("aria-label", "Elimina movimento");
        editButton.innerHTML = '<i data-feather="edit"></i>';
        deleteButton.innerHTML = '<i data-feather="trash-2"></i>';

        actionsWrapper.appendChild(editButton);
        actionsWrapper.appendChild(deleteButton);
        td.appendChild(actionsWrapper);
        row.appendChild(td);
        return;
      }

      td.textContent = cell;
      if (index === 2) {
        td.classList.add("tags-column");
        const tags = (transaction.tags || (transaction.transaction_tags || []).map((association) => association.tags)).filter(Boolean);
        if (tags.length) {
          const chips = document.createElement("div");
          chips.className = "movement-tag-chips movement-table-tags";
          tags.sort((a, b) => a.name.localeCompare(b.name, "it")).forEach((tag) => {
            const chip = document.createElement("span");
            chip.className = "movement-tag-chip";
            const name = document.createElement("span");
            name.textContent = tag.name;
            styleMovementTagChip(chip, tag);
            chip.append(name);
            chips.appendChild(chip);
          });
          td.appendChild(chips);
        }
      }
      row.appendChild(td);
    });

    tbody.appendChild(row);
  });

  table.appendChild(thead);
  table.appendChild(tbody);
  movimentiTableElement.appendChild(table);

  if (window.feather) {
    window.feather.replace();
  }
}

function renderMovimentiState(className, message, withSpinner = false) {
  resetMovimentiSelection();
  movimentiTableElement.textContent = "";

  const stateElement = document.createElement("div");
  stateElement.className = className;

  if (withSpinner) {
    const spinner = document.createElement("span");
    spinner.className = "spinner";
    stateElement.appendChild(spinner);
  }

  const messageElement = document.createElement("span");
  messageElement.textContent = message;
  stateElement.appendChild(messageElement);
  movimentiTableElement.appendChild(stateElement);
}

function getMovimentiDateRange() {
  const selectedMonth = Number(movimentiMonthSelect.value);
  const selectedYear = Number(movimentiYearSelect.value);
  const monthPadded = String(selectedMonth + 1).padStart(2, "0");
  const nextMonth = selectedMonth === 11 ? 1 : selectedMonth + 2;
  const nextYear = selectedMonth === 11 ? selectedYear + 1 : selectedYear;
  const nextMonthPadded = String(nextMonth).padStart(2, "0");

  return {
    startDate: `${selectedYear}-${monthPadded}-01`,
    endDateExclusive: `${nextYear}-${nextMonthPadded}-01`,
  };
}

function getMovimentiYearRange() {
  const selectedYear = Number(movimentiYearSelect.value);

  return {
    startDate: `${selectedYear}-01-01`,
    endDateExclusive: `${selectedYear + 1}-01-01`,
  };
}

function calculateSummary(transactions) {
  return transactions.reduce(
    (summary, transaction) => {
      const amount = Number(transaction.amount);

      if (!Number.isFinite(amount)) {
        return summary;
      }

      summary.total += amount;

      if (amount > 0) {
        summary.income += amount;
      }

      if (amount < 0) {
        summary.expense += amount;
      }

      return summary;
    },
    {
      total: 0,
      income: 0,
      expense: 0,
    }
  );
}

function getValueClass(value) {
  if (value > 0) return "value-positive";
  if (value < 0) return "value-negative";
  return "value-neutral";
}

function setSummaryAmount(element, value) {
  element.innerHTML = `<span class="${getValueClass(value)}">${formatEuro(value)}</span>`;
}

function setSummaryValues(values) {
  yearlyTotalElement.textContent = values.yearlyTotal;
  yearlyIncomeElement.textContent = values.yearlyIncome;
  yearlyExpenseElement.textContent = values.yearlyExpense;
  monthlyTotalElement.textContent = values.monthlyTotal;
  monthlyIncomeElement.textContent = values.monthlyIncome;
  monthlyExpenseElement.textContent = values.monthlyExpense;
}

function setSummaryLoading() {
  yearlySummaryTransactions = [];
  yearlySummaryYear = null;
  if (openYearlyIncomeDetailButton) openYearlyIncomeDetailButton.setAttribute("aria-disabled", "true");
  if (openYearlyExpenseDetailButton) openYearlyExpenseDetailButton.setAttribute("aria-disabled", "true");
  setSummaryValues({
    yearlyTotal: "Carico...",
    yearlyIncome: "Carico...",
    yearlyExpense: "Carico...",
    monthlyTotal: "Carico...",
    monthlyIncome: "Carico...",
    monthlyExpense: "Carico...",
  });
}

function setSummaryError() {
  setSummaryValues({
    yearlyTotal: "Errore",
    yearlyIncome: "Errore",
    yearlyExpense: "Errore",
    monthlyTotal: "Errore",
    monthlyIncome: "Errore",
    monthlyExpense: "Errore",
  });
}

async function loadMovimentiSummaries() {
  const summaryYear = Number(movimentiYearSelect.value);
  const yearRange = getMovimentiYearRange();
  const monthRange = getMovimentiDateRange();

  setSummaryLoading();

  try {
    const [yearResult, monthResult] = await Promise.all([
      supabaseClient
        .from("transactions")
        .select("date,description,amount")
        .eq("in_totals", true)
        .gte("date", yearRange.startDate)
        .lt("date", yearRange.endDateExclusive),
      supabaseClient
        .from("transactions")
        .select("amount")
        .eq("in_totals", true)
        .gte("date", monthRange.startDate)
        .lt("date", monthRange.endDateExclusive),
    ]);

    if (yearResult.error) {
      yearlyTotalElement.textContent = "Errore";
      yearlyIncomeElement.textContent = "Errore";
      yearlyExpenseElement.textContent = "Errore";
    } else {
      yearlySummaryTransactions = yearResult.data ?? [];
      yearlySummaryYear = summaryYear;
      const yearlySummary = calculateSummary(yearlySummaryTransactions);
      setSummaryAmount(yearlyTotalElement, yearlySummary.total);
      setSummaryAmount(yearlyIncomeElement, yearlySummary.income);
      setSummaryAmount(yearlyExpenseElement, yearlySummary.expense);
      if (openYearlyIncomeDetailButton) openYearlyIncomeDetailButton.setAttribute("aria-disabled", "false");
      if (openYearlyExpenseDetailButton) openYearlyExpenseDetailButton.setAttribute("aria-disabled", "false");
    }

    if (monthResult.error) {
      monthlyTotalElement.textContent = "Errore";
      monthlyIncomeElement.textContent = "Errore";
      monthlyExpenseElement.textContent = "Errore";
    } else {
      const monthlySummary = calculateSummary(monthResult.data ?? []);
      setSummaryAmount(monthlyTotalElement, monthlySummary.total);
      setSummaryAmount(monthlyIncomeElement, monthlySummary.income);
      setSummaryAmount(monthlyExpenseElement, monthlySummary.expense);
    }
  } catch (error) {
    setSummaryError();
  }
}

function closeYearlyDetailModal() {
  yearlyDetailModal.classList.remove("is-open");
  yearlyDetailModal.setAttribute("aria-hidden", "true");
}

function renderYearlyDetailTransactions() {
  const valueClass = yearlyDetailType === "income" ? "amount-positive" : "amount-negative";
  const filterValue = Math.abs(Number(yearlyDetailFilterValue.value));
  const hasActiveFilter = yearlyDetailFilterValue.value !== "" && Number.isFinite(filterValue);
  const transactions = hasActiveFilter
    ? yearlyDetailTransactions.filter((transaction) => {
        const absoluteAmount = Math.abs(Number(transaction.amount));
        return yearlyDetailFilterOperator.value === "greater"
          ? absoluteAmount > filterValue
          : absoluteAmount < filterValue;
      })
    : yearlyDetailTransactions;

  yearlyDetailContent.textContent = "";
  yearlyDetailFilterSummary.textContent = "";
  yearlyDetailFilterSummary.classList.toggle("is-visible", hasActiveFilter);

  if (hasActiveFilter) {
    const filteredTotal = transactions.reduce((total, transaction) => total + Number(transaction.amount), 0);
    const movementLabel = transactions.length === 1 ? "movimento" : "movimenti";
    yearlyDetailFilterSummary.textContent = `${transactions.length} ${movementLabel} · Totale filtrato: ${formatEuro(filteredTotal)}`;
  }

  if (!transactions.length) {
    const emptyState = document.createElement("div");
    emptyState.className = "empty-state yearly-detail-empty";
    emptyState.textContent = hasActiveFilter
      ? "Nessun movimento corrisponde al filtro."
      : "Nessun movimento incluso nel totale.";
    yearlyDetailContent.appendChild(emptyState);
  } else {
    const table = document.createElement("table");
    const thead = document.createElement("thead");
    const tbody = document.createElement("tbody");
    const headerRow = document.createElement("tr");

    ["Data", "Descrizione", "Importo"].forEach((column) => {
      const th = document.createElement("th");
      th.textContent = column;
      headerRow.appendChild(th);
    });
    thead.appendChild(headerRow);

    transactions.forEach((transaction) => {
      const row = document.createElement("tr");
      const dateCell = document.createElement("td");
      const descriptionCell = document.createElement("td");
      const amountCell = document.createElement("td");
      dateCell.textContent = formatDate(transaction.date);
      descriptionCell.textContent = transaction.description ?? "-";
      amountCell.textContent = formatEuro(transaction.amount);
      descriptionCell.className = "yearly-detail-description";
      amountCell.className = `yearly-detail-amount ${valueClass}`;
      row.append(dateCell, descriptionCell, amountCell);
      tbody.appendChild(row);
    });

    table.className = "transactions-table yearly-detail-table";
    table.append(thead, tbody);
    yearlyDetailContent.appendChild(table);
  }
}

function openYearlyDetailModal(type) {
  const selectedYear = yearlySummaryYear;
  if (!Number.isFinite(selectedYear)) return;

  const isIncome = type === "income";
  const label = isIncome ? "Entrate" : "Uscite";
  const valueClass = isIncome ? "amount-positive" : "amount-negative";
  const summary = calculateSummary(yearlySummaryTransactions);
  const total = isIncome ? summary.income : summary.expense;

  yearlyDetailType = type;
  yearlyDetailTransactions = yearlySummaryTransactions
    .filter((transaction) => {
      const amount = Number(transaction.amount);
      return Number.isFinite(amount) && (isIncome ? amount > 0 : amount < 0);
    })
    .sort((first, second) => String(second.date).localeCompare(String(first.date)));
  yearlyDetailFilterOperator.value = "greater";
  yearlyDetailFilterValue.value = "";
  yearlyDetailModalTitle.textContent = `${label} ${selectedYear}`;
  yearlyDetailTotal.className = `yearly-detail-total ${valueClass}`;
  yearlyDetailTotal.textContent = `${label} ${selectedYear}: ${formatEuro(total)}`;
  renderYearlyDetailTransactions();

  yearlyDetailModal.classList.add("is-open");
  yearlyDetailModal.setAttribute("aria-hidden", "false");
  closeYearlyDetailModalButton.focus();
}

function initYearlyDetailModal() {
  const bindDetailTrigger = (element, type) => {
    element.addEventListener("click", () => openYearlyDetailModal(type));
    element.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openYearlyDetailModal(type);
      }
    });
  };

  bindDetailTrigger(openYearlyIncomeDetailButton, "income");
  bindDetailTrigger(openYearlyExpenseDetailButton, "expense");
  yearlyDetailFilterOperator.addEventListener("change", renderYearlyDetailTransactions);
  yearlyDetailFilterValue.addEventListener("input", renderYearlyDetailTransactions);
  yearlyDetailFilterReset.addEventListener("click", () => {
    yearlyDetailFilterValue.value = "";
    renderYearlyDetailTransactions();
    yearlyDetailFilterValue.focus();
  });
  closeYearlyDetailModalButton.addEventListener("click", closeYearlyDetailModal);
  yearlyDetailModal.addEventListener("click", (event) => {
    if (event.target === yearlyDetailModal) closeYearlyDetailModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && yearlyDetailModal.classList.contains("is-open")) {
      closeYearlyDetailModal();
    }
  });
}

function initMovimentiFilters() {
  const currentDate = new Date();
  const currentYear = currentDate.getFullYear();
  const startYear = currentYear - 5;
  const endYear = currentYear + 1;

  movimentiMonthSelect.value = String(currentDate.getMonth());
  movimentiYearSelect.textContent = "";

  for (let year = endYear; year >= startYear; year -= 1) {
    const option = document.createElement("option");
    option.value = String(year);
    option.textContent = String(year);
    movimentiYearSelect.appendChild(option);
  }

  movimentiYearSelect.value = String(currentYear);
}

function initMovimentiPanelCollapse() {
  const layout = document.getElementById("movimenti-layout");
  const content = document.getElementById("movimenti-search-panel-content");
  const toggle = document.getElementById("movimenti-search-panel-toggle");
  if (!layout || !content || !toggle) return;
  toggle.addEventListener("click", () => {
    const collapsed = !content.hidden;
    content.hidden = collapsed;
    if (collapsed) layout.classList.add("is-search-collapsed");
    else layout.classList.remove("is-search-collapsed");
    toggle.setAttribute("aria-expanded", String(!collapsed));
    toggle.setAttribute("aria-label", collapsed ? "Apri pannello di ricerca" : "Chiudi pannello di ricerca");
    toggle.textContent = collapsed ? "›" : "‹";
  });
}

function initMovimentiFilterPanel() {
  const form = document.getElementById("movimenti-search-form");
  if (!form) return;
  const makeSelector = (prefix, chipsId, emptyLabel) => ({
    chips: document.getElementById(chipsId),
    list: document.getElementById(`${prefix}-list`),
    search: document.getElementById(`${prefix}-query`),
    catalog: [], selectedIds: new Set(), emptyLabel, prefix,
  });
  const selector = makeSelector("movimenti-search-tags", "movimenti-search-tag-chips", "Seleziona Tag");
  const excludeSelector = makeSelector("movimenti-search-exclude-tags", "movimenti-search-exclude-tag-chips", "Escludi Tag");
  selector.peer = excludeSelector;
  excludeSelector.peer = selector;
  initMovimentiSearchControls(form, selector, excludeSelector);
  const selectors = [selector, excludeSelector];
  const loadCatalog = async () => {
    for (const current of selectors) {
      document.getElementById(`${current.prefix}-toggle`).disabled = true;
      document.getElementById(`${current.prefix}-retry`).hidden = true;
      const status = document.getElementById(`${current.prefix}-status`);
      status.classList.remove("is-error");
      status.textContent = "Caricamento Tag...";
    }
    try {
      const catalog = await fetchTagsCatalog();
      for (const current of selectors) {
        current.catalog = catalog;
        renderMovementTagSelector(current);
        document.getElementById(`${current.prefix}-status`).textContent = "";
        document.getElementById(`${current.prefix}-toggle`).disabled = false;
      }
    } catch (error) {
      for (const current of selectors) {
        const status = document.getElementById(`${current.prefix}-status`);
        status.textContent = `Errore caricamento Tag: ${error.message || error}`;
        status.classList.add("is-error");
        document.getElementById(`${current.prefix}-retry`).hidden = false;
      }
    }
  };
  for (const current of selectors) {
    const toggle = document.getElementById(`${current.prefix}-toggle`);
    const panel = document.getElementById(`${current.prefix}-panel`);
    toggle.addEventListener("click", () => {
      setMovementTagPanel(panel, toggle, panel.hidden);
      if (!panel.hidden) current.search.focus();
    });
    current.search.addEventListener("input", () => renderMovementTagSelector(current));
    document.getElementById(`${current.prefix}-retry`).addEventListener("click", loadCatalog);
    document.addEventListener("click", (event) => {
      if (!toggle.contains(event.target) && !panel.contains(event.target)) setMovementTagPanel(panel, toggle, false);
    });
  }
  loadCatalog();
}

function ensureMovimentiYearOption(year) {
  const yearValue = String(year);
  if (Array.from(movimentiYearSelect.options).some((option) => option.value === yearValue)) return;

  const option = document.createElement("option");
  option.value = yearValue;
  option.textContent = yearValue;
  movimentiYearSelect.appendChild(option);
  Array.from(movimentiYearSelect.options)
    .sort((first, second) => Number(second.value) - Number(first.value))
    .forEach((sortedOption) => movimentiYearSelect.appendChild(sortedOption));
}

function changeMovimentiMonth(delta) {
  const currentMonth = Number(movimentiMonthSelect.value);
  const currentYear = Number(movimentiYearSelect.value);
  if (!Number.isFinite(currentMonth) || !Number.isFinite(currentYear)) return;

  const date = new Date(currentYear, currentMonth + delta, 1);
  const nextMonth = date.getMonth();
  const nextYear = date.getFullYear();

  ensureMovimentiYearOption(nextYear);
  movimentiMonthSelect.value = String(nextMonth);
  movimentiYearSelect.value = String(nextYear);
  loadMovimenti();
}

function initMovimentiMonthNavigation() {
  movimentiPrevMonthButton?.addEventListener("click", () => changeMovimentiMonth(-1));
  movimentiNextMonthButton?.addEventListener("click", () => changeMovimentiMonth(1));
}

function setMovementTagsStatus(message, isError = false) {
  movementTagsStatus.textContent = message;
  movementTagsStatus.classList.toggle("is-error", isError);
}

function setMovementTagPanel(panel, button, open) {
  panel.hidden = !open;
  button.setAttribute("aria-expanded", String(open));
}

function getMovementTagColor(tag) {
  return /^#[0-9a-f]{6}$/i.test(tag.color || "") ? tag.color : "#64748b";
}

function styleMovementTagChip(chip, tag) {
  const color = getMovementTagColor(tag);
  const channels = color.slice(1).match(/.{2}/g).map((hex) => {
    const value = parseInt(hex, 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  const luminance = channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
  const whiteContrast = 1.05 / (luminance + 0.05);
  const blackContrast = (luminance + 0.05) / 0.05;
  chip.style.backgroundColor = color;
  chip.style.borderColor = color;
  chip.style.color = whiteContrast >= blackContrast ? "#ffffff" : "#000000";
}

function createMovementTagDot(tag) {
  const dot = document.createElement("span");
  dot.className = "movement-tag-dot";
  dot.style.backgroundColor = getMovementTagColor(tag);
  dot.setAttribute("aria-hidden", "true");
  return dot;
}

function renderMovementTagSelector(selector) {
  const { chips, list, search, catalog, selectedIds } = selector;
  chips.replaceChildren();
  list.replaceChildren();
  const query = search.value.trim().toLocaleLowerCase("it");
  catalog.forEach((tag) => {
    const id = String(tag.id);
    if (selectedIds.has(id)) {
      const chip = document.createElement("span");
      chip.className = "movement-tag-chip";
      const name = document.createElement("span");
      name.textContent = tag.name;
      styleMovementTagChip(chip, tag);
      chip.append(name);
      chips.appendChild(chip);
    }
    if (!tag.name.toLocaleLowerCase("it").includes(query)) return;
    const label = document.createElement("label");
    label.className = "movement-tag-option";
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = selectedIds.has(id);
    checkbox.disabled = selector.peer?.selectedIds.has(id) || false;
    if (checkbox.disabled) label.title = "Tag già selezionato nell’altro filtro";
    checkbox.addEventListener("change", () => {
      if (checkbox.checked && selector.peer?.selectedIds.has(id)) return;
      if (checkbox.checked) selectedIds.add(id);
      else selectedIds.delete(id);
      renderMovementTagSelector(selector);
      if (selector.peer) renderMovementTagSelector(selector.peer);
      const index = [...list.children].findIndex((item) => item.dataset.tagId === id);
      list.children[index]?.querySelector("input")?.focus();
    });
    const name = document.createElement("span");
    name.textContent = tag.name;
    label.dataset.tagId = id;
    label.append(checkbox, createMovementTagDot(tag), name);
    list.appendChild(label);
  });
  if (selector.emptyLabel && !chips.children.length) chips.textContent = selector.emptyLabel;
  if (!list.children.length) {
    list.textContent = query ? "Nessun Tag corrisponde alla ricerca." : "Nessun Tag disponibile.";
  }
}

function renderMovementTags() {
  renderMovementTagSelector({
    chips: movementTagChips, list: movementTagsList, search: movementTagsSearch,
    catalog: movementTagsCatalog, selectedIds: movementSelectedTagIds,
  });
}

async function loadMovementTags(transactionId = null) {
  if (!movementTagsRoot) return;
  const session = ++movementTagsSession;
  movementSelectedTagIds = new Set();
  movementOriginalTagIds = new Set();
  movementTransactionId = transactionId;
  movementTagsReady = false;
  saveMovementPlaceholderButton.disabled = true;
  movementTagsCatalog = [];
  movementTagsSearch.value = "";
  setMovementTagPanel(movementTagsPanel, movementTagsToggle, false);
  renderMovementTags();
  movementTagsToggle.disabled = true;
  setMovementTagsStatus("Caricamento Tag...");
  try {
    if (!supabaseClient) throw new Error("Credenziali Supabase mancanti.");
    const [catalog, associations] = await Promise.all([
      fetchTagsCatalog(),
      transactionId === null ? Promise.resolve([]) : fetchMovementTagIds(transactionId),
    ]);
    if (session !== movementTagsSession) return;
    movementTagsCatalog = catalog;
    movementOriginalTagIds = new Set(associations.map(String));
    movementSelectedTagIds = new Set(movementOriginalTagIds);
    movementTagsReady = true;
    renderMovementTags();
    setMovementTagsStatus("");
  } catch (error) {
    if (session !== movementTagsSession) return;
    setMovementTagsStatus(`Errore caricamento Tag: ${error.message}. Riapri la modale per riprovare.`, true);
  } finally {
    if (session === movementTagsSession) {
      movementTagsToggle.disabled = !movementTagsReady;
      saveMovementPlaceholderButton.disabled = !movementTagsReady;
    }
  }
}

async function fetchMovementTagIds(transactionId) {
  const rows = [];
  for (let offset = 0; ; offset += 500) {
    const { data, error } = await supabaseClient.from("transaction_tags")
      .select("tag_id").eq("transaction_id", transactionId).order("tag_id").range(offset, offset + 499);
    if (error) throw error;
    rows.push(...(data || []).map((row) => row.tag_id));
    if (!data || data.length < 500) return rows;
  }
}

function setMovementSubmitting(submitting) {
  movementSaving = submitting;
  movementModal.querySelectorAll("input, button").forEach((element) => element.disabled = submitting);
  saveMovementPlaceholderButton.disabled = submitting || !movementTagsReady;
  movementTagsToggle.disabled = submitting || !movementTagsReady;
}

function initMovementTags() {
  if (!movementTagsRoot) return;
  movementTagsToggle.addEventListener("click", () => {
    setMovementTagPanel(movementTagsPanel, movementTagsToggle, movementTagsPanel.hidden);
    if (!movementTagsPanel.hidden) movementTagsSearch.focus();
  });
  movementTagsSearch.addEventListener("input", renderMovementTags);
  movementTagsRoot.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && event.target === movementTagsSearch) event.preventDefault();
  });
  document.addEventListener("click", (event) => {
    if (!movementTagsRoot.contains(event.target)) setMovementTagPanel(movementTagsPanel, movementTagsToggle, false);
  });
}

async function fetchTagsCatalog() {
  const catalog = [];
  const pageSize = 500;
  for (let offset = 0; ; offset += pageSize) {
    const { data, error } = await supabaseClient.from("tags").select("id,name,color")
      .order("name").order("id").range(offset, offset + pageSize - 1);
    if (error) throw error;
    catalog.push(...(data || []));
    if (!data || data.length < pageSize) return catalog;
  }
}

function initTagsPage() {
  const list = document.getElementById("tags-list");
  const form = document.getElementById("tag-form");
  const nameInput = document.getElementById("tag-name");
  const palette = document.getElementById("tag-palette");
  const colorField = document.getElementById("tag-color-field");
  const title = document.getElementById("tag-form-title");
  const saveButton = document.getElementById("tag-save");
  const cancelButton = document.getElementById("tag-cancel");
  const status = document.getElementById("tags-page-status");
  const retryButton = document.getElementById("tags-retry");
  const deleteModal = document.getElementById("delete-tag-modal");
  const deleteQuestion = document.getElementById("delete-tag-question");
  const deleteError = document.getElementById("delete-tag-error");
  const deleteConfirm = document.getElementById("confirm-delete-tag");
  const deleteCancel = document.getElementById("cancel-delete-tag");
  const deleteClose = document.getElementById("close-delete-tag");
  const editModal = document.getElementById("edit-tag-modal");
  const editForm = document.getElementById("edit-tag-form");
  const editName = document.getElementById("edit-tag-name");
  const editPalette = document.getElementById("edit-tag-palette");
  const editError = document.getElementById("edit-tag-error");
  const editSave = document.getElementById("save-edit-tag");
  const editCancel = document.getElementById("cancel-edit-tag");
  const editClose = document.getElementById("close-edit-tag");
  let editColor = null;
  let editTrigger = null;
  let pendingDeleteTag = null;
  let deleteTrigger = null;
  let deleting = false;
  let catalog = [];
  let editingId = null;
  let color = movementTagColors[0][1];
  let saving = false;
  let refreshing = false;
  const showStatus = (message, isError = false) => {
    status.textContent = message;
    status.classList.toggle("is-error", isError);
  };
  const resetForm = () => {
    editingId = null;
    nameInput.value = "";
    color = movementTagColors[0][1];
    title.textContent = "Nuovo Tag";
    saveButton.textContent = "Crea Tag";
    colorField.hidden = false;
    cancelButton.hidden = true;
    [...palette.children].forEach((button, index) => button.setAttribute("aria-pressed", String(index === 0)));
  };
  function renderTagPalette(container, selectedColor, onSelect) {
    container.replaceChildren();
    const colors = [...movementTagColors];
    if (selectedColor && !colors.some(([, value]) => value.toLowerCase() === selectedColor.toLowerCase())) {
      colors.push(["Colore attuale", selectedColor]);
    }
    colors.forEach(([label, value]) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "movement-tag-color";
      button.style.backgroundColor = value;
      button.setAttribute("aria-label", label);
      button.setAttribute("aria-pressed", String(value.toLowerCase() === selectedColor?.toLowerCase()));
      button.addEventListener("click", () => {
        onSelect(value);
        [...container.children].forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
      });
      container.appendChild(button);
    });
  }
  renderTagPalette(palette, color, (value) => color = value);
  const renderList = () => {
    list.replaceChildren();
    if (!catalog.length) list.textContent = "Nessun Tag disponibile.";
    catalog.forEach((tag) => {
      const row = document.createElement("div");
      row.className = "tags-page-row";
      const label = document.createElement("span");
      label.className = "tags-page-name";
      const name = document.createElement("span");
      name.textContent = tag.name;
      label.append(createMovementTagDot(tag), name);
      const edit = document.createElement("button");
      edit.type = "button";
      edit.className = "secondary-action tags-edit-button";
      edit.setAttribute("aria-label", `Modifica Tag ${tag.name}`);
      edit.title = "Modifica Tag";
      edit.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L9 17l-4 1 1-4z"/></svg>';
      edit.disabled = saving || refreshing;
      edit.addEventListener("click", () => {
        if (saving || refreshing) return;
        editingId = tag.id;
        editTrigger = edit;
        editName.value = tag.name;
        editColor = tag.color;
        renderTagPalette(editPalette, editColor, (value) => editColor = value);
        editError.textContent = "";
        editModal.classList.add("is-open");
        editModal.setAttribute("aria-hidden", "false");
        editName.focus();
      });
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "secondary-action tags-edit-button tags-delete-button";
      remove.setAttribute("aria-label", `Elimina Tag ${tag.name}`);
      remove.title = "Elimina Tag";
      remove.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M9 6V4h6v2M19 6l-1 14H6L5 6M10 10v6M14 10v6"/></svg>';
      remove.disabled = saving || refreshing;
      remove.addEventListener("click", () => {
        if (saving || refreshing) return;
        pendingDeleteTag = tag;
        deleteTrigger = remove;
        deleteQuestion.textContent = `Vuoi eliminare il Tag “${tag.name}”?`;
        deleteError.textContent = "";
        deleteModal.classList.add("is-open");
        deleteModal.setAttribute("aria-hidden", "false");
        deleteCancel.focus();
      });
      const actions = document.createElement("div");
      actions.className = "tags-row-actions";
      actions.append(edit, remove);
      row.append(label, actions);
      list.appendChild(row);
    });
  };
  function closeTagEditModal() {
    if (saving) return;
    editingId = null;
    editModal.classList.remove("is-open");
    editModal.setAttribute("aria-hidden", "true");
    if (editTrigger?.isConnected) editTrigger.focus();
    else retryButton.focus();
  }
  editCancel.addEventListener("click", closeTagEditModal);
  editClose.addEventListener("click", closeTagEditModal);
  editModal.addEventListener("click", (event) => {
    if (event.target === editModal) closeTagEditModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && editModal.classList.contains("is-open")) closeTagEditModal();
  });
  editForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (saving || refreshing || editingId === null) return;
    const name = editName.value.trim();
    if (!name) {
      editError.textContent = "Inserisci il nome del Tag.";
      editName.focus();
      return;
    }
    saving = true;
    editError.textContent = "";
    [...editForm.elements, ...form.elements, editClose].forEach((element) => element.disabled = true);
    retryButton.disabled = true;
    renderList();
    try {
      const { data, error } = await supabaseClient.from("tags")
        .update({ name, color: editColor }).eq("id", editingId).select("id,name,color").single();
      if (error) throw error;
      catalog = catalog.filter((tag) => String(tag.id) !== String(data.id));
      catalog.push(data);
      catalog.sort((a, b) => a.name.localeCompare(b.name, "it"));
      saving = false;
      closeTagEditModal();
      showStatus("Tag aggiornato.");
    } catch (error) {
      editError.textContent = error.code === "23505"
        ? "Esiste già un Tag con questo nome, anche con maiuscole o minuscole diverse."
        : `Errore salvataggio Tag: ${error.message}`;
    } finally {
      saving = false;
      [...editForm.elements, ...form.elements, editClose].forEach((element) => element.disabled = false);
      retryButton.disabled = false;
      renderList();
    }
  });
  function closeTagDeleteModal() {
    if (deleting) return;
    pendingDeleteTag = null;
    deleteError.textContent = "";
    deleteModal.classList.remove("is-open");
    deleteModal.setAttribute("aria-hidden", "true");
    if (deleteTrigger?.isConnected) deleteTrigger.focus();
    else retryButton.focus();
  }
  deleteCancel.addEventListener("click", closeTagDeleteModal);
  deleteClose.addEventListener("click", closeTagDeleteModal);
  deleteModal.addEventListener("click", (event) => {
    if (event.target === deleteModal) closeTagDeleteModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && deleteModal.classList.contains("is-open")) closeTagDeleteModal();
  });
  deleteConfirm.addEventListener("click", async () => {
    if (saving || refreshing || deleting || !pendingDeleteTag) return;
    const tag = pendingDeleteTag;
        deleting = true;
        saving = true;
        deleteError.textContent = "";
        deleteConfirm.disabled = true;
        deleteCancel.disabled = true;
        deleteClose.disabled = true;
        deleteConfirm.textContent = "Eliminazione...";
        [...form.elements].forEach((element) => element.disabled = true);
        retryButton.disabled = true;
        renderList();
        showStatus(`Eliminazione del Tag “${tag.name}”...`);
        try {
          const { data, error } = await supabaseClient.from("tags").delete()
            .eq("id", tag.id).select("id");
          if (error) throw error;
          if (!data?.length) throw new Error("Tag non trovato o eliminazione non autorizzata. Aggiorna l'elenco e riprova.");
          catalog = catalog.filter((item) => String(item.id) !== String(tag.id));
          if (String(editingId) === String(tag.id)) resetForm();
          deleting = false;
          closeTagDeleteModal();
          showStatus(`Tag “${tag.name}” eliminato.`);
        } catch (error) {
          deleteError.textContent = `Errore eliminazione Tag: ${error.message}`;
        } finally {
          deleting = false;
          saving = false;
          deleteConfirm.disabled = false;
          deleteCancel.disabled = false;
          deleteClose.disabled = false;
          deleteConfirm.textContent = "Elimina Tag";
          [...form.elements].forEach((element) => element.disabled = false);
          retryButton.disabled = false;
          renderList();
        }
  });
  const refresh = async () => {
    if (saving || refreshing) return;
    refreshing = true;
    retryButton.disabled = true;
    saveButton.disabled = true;
    renderList();
    showStatus("Caricamento Tag...");
    try {
      catalog = await fetchTagsCatalog();
      renderList();
      showStatus("");
    } catch (error) {
      showStatus(`Errore caricamento Tag: ${error.message}`, true);
    } finally {
      refreshing = false;
      retryButton.disabled = false;
      saveButton.disabled = false;
      renderList();
    }
  };
  cancelButton.addEventListener("click", resetForm);
  retryButton.addEventListener("click", refresh);
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (saving || refreshing) return;
    const name = nameInput.value.trim();
    if (!name) {
      showStatus("Inserisci il nome del Tag.", true);
      nameInput.focus();
      return;
    }
    saving = true;
    const selectedColor = color;
    [...form.elements].forEach((element) => element.disabled = true);
    retryButton.disabled = true;
    renderList();
    showStatus("Salvataggio Tag...");
    try {
      // The database's citext UNIQUE constraint is authoritative for duplicates.
      const result = await supabaseClient.from("tags").insert({ name, color: selectedColor }).select("id,name,color").single();
      if (result.error) throw result.error;
      catalog = catalog.filter((tag) => String(tag.id) !== String(result.data.id));
      catalog.push(result.data);
      catalog.sort((a, b) => a.name.localeCompare(b.name, "it"));
      resetForm();
      showStatus("Tag creato.");
    } catch (error) {
      showStatus(error.code === "23505" ? "Esiste già un Tag con questo nome, anche con maiuscole o minuscole diverse." : `Errore salvataggio Tag: ${error.message}`, true);
    } finally {
      saving = false;
      [...form.elements].forEach((element) => element.disabled = false);
      retryButton.disabled = false;
      renderList();
    }
  });
  refresh();
}

async function openMovementModal() {
  if (movementSaving) return;
  const request = ++movementEditRequest;
  const todayParts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Rome", year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(new Date());
  const part = (type) => todayParts.find((item) => item.type === type).value;
  const today = `${part("year")}-${part("month")}-${part("day")}`;
  modalMode = "create";
  editingTxId = null;
  movementAccountId = "FINECO_MAIN";
  movementCreateTxId = crypto.randomUUID();
  loadMovementTags();
  movementModalTitle.textContent = "Nuovo movimento";
  saveMovementPlaceholderButton.textContent = "Salva movimento";
  movementDateInput.value = today;
  movementDescriptionInput.value = "";
  movementAmountInput.value = "";
  movementTypeSwitch.checked = false;
  movementModalError.textContent = "";
  movementCurrentBalance = null;
  currentBalancePreview.textContent = "Carico...";
  nextBalancePreview.textContent = "Carico...";
  movementModal.classList.add("is-open");
  movementModal.setAttribute("aria-hidden", "false");

  try {
    const balance = await getCurrentFinecoBalance();
    if (request !== movementEditRequest || modalMode !== "create") return;
    movementCurrentBalance = balance;
    currentBalancePreview.textContent = formatEuro(balance);
    updateSaldoPreview();
  } catch (error) {
    if (request !== movementEditRequest || modalMode !== "create") return;
    showMovementModalError(`Errore lettura saldo: ${error.message}`);
    currentBalancePreview.textContent = "Errore";
    nextBalancePreview.textContent = "Errore";
  }
}

function openRevolutModal() {
  resetRevolutForm();
  revolutModal.classList.add("is-open");
  revolutModal.setAttribute("aria-hidden", "false");
  fetchLatestRevolutSnapshot();
}

function closeRevolutModal() {
  revolutModal.classList.remove("is-open");
  revolutModal.setAttribute("aria-hidden", "true");
}

function resetRevolutSummary() {
  lastRevolutPersonalElement.textContent = "Non disponibile";
  lastRevolutSharedElement.textContent = "Non disponibile";
  lastRevolutDepositElement.textContent = "Non disponibile";
  lastRevolutUpdatedElement.textContent = "Non disponibile";
}

function resetRevolutForm() {
  revolutPersonalInput.value = "";
  revolutSharedInput.value = "";
  revolutDepositInput.value = "";
  revolutNoteInput.value = "";
}

function formatItalianDateTime(value) {
  if (!value) return "Non disponibile";

  return new Date(value).toLocaleString("it-IT", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function renderRevolutSnapshot(snapshot) {
  if (!snapshot) {
    resetRevolutSummary();
    revolutDepositInput.value = formatAmountInput(0);
    return;
  }

  const revolutPersonal = Number(snapshot.revolut_personal);
  const revolutShared = Number(snapshot.revolut_join);
  const revolutDeposit = Number(snapshot.revolut_deposit ?? 0);

  lastRevolutPersonalElement.textContent = Number.isFinite(revolutPersonal) ? formatEuro(revolutPersonal) : formatEuro(0);
  lastRevolutSharedElement.textContent = Number.isFinite(revolutShared) ? formatEuro(revolutShared) : formatEuro(0);
  lastRevolutDepositElement.textContent = Number.isFinite(revolutDeposit) ? formatEuro(revolutDeposit) : formatEuro(0);
  lastRevolutUpdatedElement.textContent = formatItalianDateTime(snapshot.date ?? snapshot.created_at);
  revolutDepositInput.value = formatAmountInput(Number.isFinite(revolutDeposit) ? revolutDeposit : 0);
}

function getRevolutSupabaseClient() {
  if (!supabaseClient || typeof supabaseClient.from !== "function") {
    console.error("[Revolut] client not found", supabaseClient);
    return null;
  }

  return supabaseClient;
}

async function fetchLatestRevolutSnapshot() {
  const revolutClient = getRevolutSupabaseClient();

  if (!revolutClient) {
    console.error("Credenziali Supabase mancanti.");
    resetRevolutSummary();
    return null;
  }

  try {
    const { data, error } = await revolutClient
      .from("revolut_snapshots")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(1);

    if (error) {
      console.error("Errore lettura snapshot Revolut:", error);
      resetRevolutSummary();
      return null;
    }

    const snapshot = data?.[0] ?? null;
    renderRevolutSnapshot(snapshot);
    return snapshot;
  } catch (error) {
    console.error("Errore lettura snapshot Revolut:", error);
    resetRevolutSummary();
    return null;
  }
}

async function saveRevolutSnapshot() {
  const revolutClient = getRevolutSupabaseClient();

  if (!revolutClient) {
    console.error("Credenziali Supabase mancanti.");
    return;
  }

  const revolutPersonale = parseItalianAmount(revolutPersonalInput.value);
  const revolutCointestato = parseItalianAmount(revolutSharedInput.value);
  const revolutDeposito = parseItalianAmount(revolutDepositInput.value);

  if (!Number.isFinite(revolutPersonale) || !Number.isFinite(revolutCointestato) || !Number.isFinite(revolutDeposito)) {
    console.error("Inserisci valori Revolut validi.");
    return;
  }

  const payload = {
    date: new Date().toISOString().split("T")[0],
    revolut_personal: revolutPersonale,
    revolut_join: revolutCointestato,
    revolut_deposit: revolutDeposito,
    note: revolutNoteInput.value.trim() || null,
  };

  saveRevolutPlaceholderButton.disabled = true;
  saveRevolutPlaceholderButton.textContent = "Salvo...";

  try {
    const { error } = await revolutClient.from("revolut_snapshots").insert(payload);

    if (error) {
      console.error("Errore salvataggio snapshot Revolut:", error);
      return;
    }

    closeRevolutModal();
    await fetchLatestRevolutSnapshot();
  } catch (error) {
    console.error("Errore salvataggio snapshot Revolut:", error);
  } finally {
    saveRevolutPlaceholderButton.disabled = false;
    saveRevolutPlaceholderButton.textContent = "Salva Revolut";
  }
}

function closeMovementModal() {
  if (movementSaving) return;
  movementEditRequest += 1;
  movementTagsSession += 1;
  movementSelectedTagIds.clear();
  movementModal.classList.remove("is-open");
  movementModal.setAttribute("aria-hidden", "true");
}

function formatAmountInput(value) {
  const amount = Math.abs(Number(value));

  if (!Number.isFinite(amount)) {
    return "";
  }

  return new Intl.NumberFormat("it-IT", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    useGrouping: true,
  }).format(amount);
}

function parseItalianAmount(value) {
  const normalizedValue = value.trim().replace(/\s/g, "").replace(/\./g, "").replace(",", ".");
  return Number(normalizedValue);
}

function getSignedMovementAmount() {
  const parsedAmount = parseItalianAmount(movementAmountInput.value);

  if (!Number.isFinite(parsedAmount)) {
    return 0;
  }

  return movementTypeSwitch.checked ? Math.abs(parsedAmount) : -Math.abs(parsedAmount);
}

function updateSaldoPreview() {
  nextBalancePreview.textContent = "Aggiornato al salvataggio";
}

function showMovementModalError(message) {
  movementModalError.textContent = message;
}

function setMovimentiPageMessage(message, type = "success") {
  if (!movimentiPageMessage) return;

  movimentiPageMessage.textContent = message || "";
  movimentiPageMessage.className = `movimenti-page-message ${message ? "is-visible" : ""} ${type ? `is-${type}` : ""}`;
}

function normalizePeriodKey(periodKey) {
  const match = String(periodKey || "").trim().match(/^(\d{4})-(\d{2})$/);

  if (!match) {
    return null;
  }

  const year = Number(match[1]);
  const month = Number(match[2]);

  if (!Number.isFinite(year) || !Number.isFinite(month) || month < 1 || month > 12) {
    return null;
  }

  return {
    period: `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}`,
    year,
    month,
  };
}

function getCurrentPeriodKey() {
  const today = new Date();
  return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}`;
}

function getMonthDateRange(year, month) {
  const startDate = `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}-01`;
  const nextMonth = month === 12 ? 1 : month + 1;
  const nextYear = month === 12 ? year + 1 : year;
  const endDateExclusive = `${String(nextYear).padStart(4, "0")}-${String(nextMonth).padStart(2, "0")}-01`;

  return { startDate, endDateExclusive };
}

async function getFinecoBalanceByMonth(year, month, period) {
  const { startDate, endDateExclusive } = getMonthDateRange(year, month);
  console.log("[patrimony-month] query transactions", {
    table: "transactions",
    period,
    account_id: "FINECO_MAIN",
    startDate,
    endDateExclusive,
    order: ["date desc", "created_at desc", "id desc"],
    limit: 1,
  });

  const { data, error } = await supabaseClient
    .from("transactions")
    .select("id,date,created_at,balance")
    .eq("account_id", "FINECO_MAIN")
    .gte("date", startDate)
    .lt("date", endDateExclusive)
    .order("date", { ascending: false })
    .order("created_at", { ascending: false })
    .order("id", { ascending: false })
    .limit(1);

  if (error) {
    console.error("[patrimony-month] errore Supabase transactions", error);
    throw error;
  }

  const balance = Number(data?.[0]?.balance);
  console.log("[patrimony-month] risultato ultimo balance conto corrente", {
    row: data?.[0] ?? null,
    balance,
  });

  if (!data?.length || !Number.isFinite(balance)) {
    throw new Error(`Nessuna riga transactions per ${period}.`);
  }

  return balance;
}

async function getInvestmentsTotalByMonth(year, month, period) {
  const { startDate, endDateExclusive } = getMonthDateRange(year, month);
  console.log("[patrimony-month] query investments_snapshots", {
    table: "investments_snapshots",
    period,
    startDate,
    endDateExclusive,
    order: ["snapshot_date desc"],
  });

  const { data, error } = await supabaseClient
    .from("investments_snapshots")
    .select("snapshot_date,value")
    .gte("snapshot_date", startDate)
    .lt("snapshot_date", endDateExclusive)
    .order("snapshot_date", { ascending: false });

  if (error) {
    console.error("[patrimony-month] errore Supabase investments_snapshots", error);
    throw error;
  }

  const snapshots = data ?? [];
  const latestDate = snapshots.reduce((latest, snapshot) => {
    const dateIso = normalizeDashboardISODate(snapshot.snapshot_date);
    return dateIso && (!latest || dateIso > latest) ? dateIso : latest;
  }, "");

  if (!latestDate) {
    throw new Error(`Nessuna riga investments_snapshots per ${period}.`);
  }

  let total = 0;
  let found = false;

  snapshots.forEach((snapshot) => {
    if (normalizeDashboardISODate(snapshot.snapshot_date) !== latestDate) return;

    const value = Number(snapshot.value);
    if (!Number.isFinite(value)) return;

    total += value;
    found = true;
  });

  if (!found) {
    throw new Error(`Nessun valore investments_snapshots valido per ${period}.`);
  }

  console.log("[patrimony-month] risultato totale investimenti", {
    latestDate,
    rowsOnLatestDate: snapshots.filter((snapshot) => normalizeDashboardISODate(snapshot.snapshot_date) === latestDate).length,
    total,
  });

  return total;
}

async function upsertPatrimonyHistoryMonth(periodKey, userNote) {
  console.log("[patrimony-month] conferma aggiornamento mese", { periodKey, userNote });
  const normalized = normalizePeriodKey(periodKey);

  if (!normalized) {
    throw new Error("periodKey non valido. Usa formato YYYY-MM.");
  }

  const { period, year, month } = normalized;
  const userNoteText = String(userNote || "").trim();
  console.log("[patrimony-month] period selezionato", period);
  console.log("[patrimony-month] year/month calcolati", { year, month });

  const [ccBalance, portfolioTotal] = await Promise.all([
    getFinecoBalanceByMonth(year, month, period),
    getInvestmentsTotalByMonth(year, month, period),
  ]);
  const patrimonyTotalRaw = ccBalance + portfolioTotal;
  const patrimonyTotal = Math.round((patrimonyTotalRaw + Number.EPSILON) * 100) / 100;
  console.log("[patrimony-month] patrimony_total finale", {
    ccBalance,
    portfolioTotal,
    patrimonyTotalRaw,
    patrimonyTotal,
  });

  if (!Number.isFinite(patrimonyTotal)) {
    throw new Error(`Impossibile calcolare il patrimonio per ${period}: dati insufficienti.`);
  }

  const payload = {
    period,
    year,
    month,
    patrimony_total: patrimonyTotal,
  };

  if (userNoteText) {
    payload.note = userNoteText;
  }

  console.log("[patrimony-month] verifica esistenza riga patrimony_history per period", {
    table: "patrimony_history",
    period,
  });

  const { data: existingRows, error: readError } = await supabaseClient
    .from("patrimony_history")
    .select("id,period,note")
    .eq("period", period)
    .order("id", { ascending: true })
    .limit(1);

  if (readError) {
    console.error("[patrimony-month] errore Supabase select patrimony_history", readError);
    throw readError;
  }

  const existingRow = existingRows?.[0] ?? null;
  console.log("[patrimony-month] risultato verifica patrimony_history", {
    existingRow,
    count: existingRows?.length ?? 0,
  });

  console.log("[patrimony-month] payload insert/update", {
    mode: existingRow ? "update" : "insert",
    id: existingRow?.id ?? null,
    payload,
  });

  const saveResult = existingRow
    ? await supabaseClient.from("patrimony_history").update(payload).eq("id", existingRow.id).select("id,period,year,month,patrimony_total,note")
    : await supabaseClient.from("patrimony_history").insert(payload).select("id,period,year,month,patrimony_total,note");

  console.log("[patrimony-month] risposta Supabase patrimony_history", saveResult);

  if (saveResult.error) {
    console.error("[patrimony-month] errore Supabase salvataggio patrimony_history", saveResult.error);
    throw saveResult.error;
  }

  const savedRow = saveResult.data?.[0] ?? null;
  if (!savedRow) {
    throw new Error(`Salvataggio patrimony_history senza riga restituita per ${period}.`);
  }

  console.log("[patrimony-month] risultato salvato", {
    period,
    updated: Boolean(existingRow),
    savedRow,
  });

  return {
    ok: true,
    period,
    value: patrimonyTotal,
    updated: Boolean(existingRow),
    note: savedRow?.note || existingRow?.note || userNoteText,
    row: savedRow,
  };
}

function setUpdateMonthError(message) {
  if (!updateMonthError) return;

  updateMonthError.textContent = message || "";
}

function setUpdateMonthSubmitting(isSubmitting) {
  if (confirmUpdateMonthButton) {
    confirmUpdateMonthButton.disabled = Boolean(isSubmitting);
    confirmUpdateMonthButton.textContent = isSubmitting ? "Aggiorno..." : "Aggiorna";
  }

  [
    cancelUpdateMonthModalButton,
    closeUpdateMonthModalButton,
    updateMonthInput,
    updateMonthNoteInput,
  ].forEach((element) => {
    if (element) element.disabled = Boolean(isSubmitting);
  });
}

function openUpdateMonthModal() {
  if (!updateMonthModal) return;

  console.log("[patrimony-month] apertura modale");
  setMovimentiPageMessage("");
  setUpdateMonthSubmitting(false);
  setUpdateMonthError("");
  updateMonthInput.value = getCurrentPeriodKey();
  updateMonthNoteInput.value = "";
  updateMonthModal.classList.add("is-open");
  updateMonthModal.setAttribute("aria-hidden", "false");
  updateMonthInput.focus();
}

function closeUpdateMonthModal() {
  if (!updateMonthModal) return;

  updateMonthModal.classList.remove("is-open");
  updateMonthModal.setAttribute("aria-hidden", "true");
  setUpdateMonthSubmitting(false);
  setUpdateMonthError("");
}

async function saveUpdateMonth() {
  if (!supabaseClient) {
    setUpdateMonthError("Credenziali Supabase mancanti.");
    return;
  }

  const normalized = normalizePeriodKey(updateMonthInput.value);

  if (!normalized) {
    setUpdateMonthError("Formato non valido. Usa YYYY-MM.");
    return;
  }

  setUpdateMonthSubmitting(true);
  setUpdateMonthError("");
  setMovimentiPageMessage("");

  try {
    const result = await upsertPatrimonyHistoryMonth(normalized.period, updateMonthNoteInput.value);
    closeUpdateMonthModal();
    setMovimentiPageMessage(`Mese ${result.period} aggiornato`, "success");
    console.log("[patrimony-month] salvataggio completato", result);
  } catch (error) {
    console.error("[patrimony-month] errore aggiornamento mese", error);
    setUpdateMonthError(error.message || "Errore aggiornamento mese");
  } finally {
    if (updateMonthModal.classList.contains("is-open")) {
      setUpdateMonthSubmitting(false);
    }
  }
}

function getMovementFormData() {
  const date = movementDateInput.value;
  const description = movementDescriptionInput.value.trim();
  const rawAmount = movementAmountInput.value;
  const parsedAmount = parseItalianAmount(rawAmount);
  const amount = getSignedMovementAmount();

  if (!date) {
    return { error: "La data è obbligatoria." };
  }

  if (!description) {
    return { error: "La descrizione è obbligatoria." };
  }

  if (!Number.isFinite(parsedAmount) || parsedAmount === 0) {
    return { error: "Inserisci un importo valido e diverso da zero." };
  }

  return {
    value: {
      date,
      description,
      amount,
    },
  };
}

async function getCurrentFinecoBalance(accountId = "FINECO_MAIN") {
  const { data, error } = await supabaseClient.rpc("get_account_balance", {
    p_account_id: accountId,
  });
  if (error) throw error;
  if (data === null || data === undefined || data === "" || !Number.isFinite(Number(data))) {
    throw new Error("Il database non ha restituito un saldo valido.");
  }
  return Number(data);
}

async function ensureMovementCheckpoints() {
  // Once per Rome calendar month in this page session, not after each save.
  const month = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Rome", year: "numeric", month: "2-digit",
  }).format(new Date());
  if (!movementCheckpointsPromise || movementCheckpointsMonth !== month) {
    movementCheckpointsMonth = month;
    movementCheckpointsPromise = supabaseClient.rpc("ensure_balance_checkpoints", {
      p_account_id: "FINECO_MAIN",
    }).then(({ error }) => {
      if (error) throw error;
    }).catch((error) => {
      movementCheckpointsPromise = null;
      throw error;
    });
  }
  return movementCheckpointsPromise;
}

async function saveMovement() {
  if (movementSaving) return;
  if (!movementTagsReady) {
    showMovementModalError("Attendi il caricamento dei Tag. In caso di errore, riapri la modale per riprovare.");
    return;
  }
  if (!supabaseClient) {
    showMovementModalError("Credenziali Supabase mancanti.");
    return;
  }
  const { value, error } = getMovementFormData();
  if (error) {
    showMovementModalError(error);
    return;
  }
  const operation = modalMode === "edit" ? "update" : "insert";
  // Keep the same tx_id on retries: a lost response cannot create a duplicate.
  if (operation === "insert" && !movementCreateTxId) movementCreateTxId = crypto.randomUUID();
  const txId = operation === "update" ? editingTxId : movementCreateTxId;
  setMovementSubmitting(true);
  saveMovementPlaceholderButton.textContent = "Salvo...";
  showMovementModalError("");
  try {
    const { data, error: saveError } = await supabaseClient.rpc("save_transaction", {
      p_operation: operation,
      p_tx_id: txId,
      p_date: value.date,
      p_description: value.description,
      p_amount: value.amount,
      p_account_id: movementAccountId,
      p_in_totals: true,
      p_tag_ids: [...movementSelectedTagIds],
    });
    if (saveError) throw saveError;
    if (!data?.transaction?.tx_id) throw new Error("Risposta di salvataggio non valida.");
    movementTransactionId = data.transaction.id;
    editingTxId = data.transaction.tx_id;
    modalMode = "edit";
    movementOriginalTagIds = new Set(movementSelectedTagIds);
    setMovementSubmitting(false);
    closeMovementModal();
    await refreshMovimentiAfterMutation();
  } catch (saveError) {
    const message = saveError.code === "23505" && operation === "insert"
      ? "Questo movimento potrebbe essere già stato salvato. Chiudi la modale e verifica l'elenco prima di inserirlo nuovamente."
      : saveError.message;
    showMovementModalError(`Errore salvataggio movimento: ${message}`);
  } finally {
    setMovementSubmitting(false);
    saveMovementPlaceholderButton.textContent = modalMode === "edit" ? "Salva modifiche" : "Salva movimento";
  }
}

async function editMovement(txId) {
  if (movementSaving) return;
  const request = ++movementEditRequest;
  const { data, error } = await supabaseClient
    .from("transactions")
    .select("*")
    .eq("tx_id", txId)
    .single();

  if (request !== movementEditRequest || movementSaving) return;

  if (error) {
    alert(`Errore lettura movimento: ${error.message}`);
    return;
  }

  const amount = Number(data.amount);

  modalMode = "edit";
  editingTxId = txId;
  movementAccountId = data.account_id;
  loadMovementTags(data.id);
  movementModalTitle.textContent = "Modifica movimento";
  saveMovementPlaceholderButton.textContent = "Salva modifiche";
  movementModalError.textContent = "";
  movementDateInput.value = data.date ? String(data.date).slice(0, 10) : "";
  movementDescriptionInput.value = data.description ?? "";
  movementAmountInput.value = formatAmountInput(amount);
  movementTypeSwitch.checked = amount > 0;
  movementCurrentBalance = null;
  currentBalancePreview.textContent = "Carico...";
  updateSaldoPreview();
  movementModal.classList.add("is-open");
  movementModal.setAttribute("aria-hidden", "false");
  try {
    const balance = await getCurrentFinecoBalance(data.account_id);
    if (request !== movementEditRequest || editingTxId !== txId) return;
    movementCurrentBalance = balance;
    currentBalancePreview.textContent = formatEuro(balance);
  } catch (balanceError) {
    if (request !== movementEditRequest || editingTxId !== txId) return;
    currentBalancePreview.textContent = "Errore";
    showMovementModalError(`Errore lettura saldo: ${balanceError.message}`);
  }
}

function openDeleteMovementModal(txId) {
  pendingDeleteTxId = txId;
  deleteMovementModalError.textContent = "";
  confirmDeleteMovementButton.disabled = false;
  confirmDeleteMovementButton.textContent = "Elimina";
  deleteMovementModal.classList.add("is-open");
  deleteMovementModal.setAttribute("aria-hidden", "false");
}

function closeDeleteMovementModal() {
  pendingDeleteTxId = null;
  deleteMovementModalError.textContent = "";
  confirmDeleteMovementButton.disabled = false;
  confirmDeleteMovementButton.textContent = "Elimina";
  deleteMovementModal.classList.remove("is-open");
  deleteMovementModal.setAttribute("aria-hidden", "true");
}

async function deleteMovement() {
  if (!pendingDeleteTxId) {
    deleteMovementModalError.textContent = "Movimento non selezionato.";
    return;
  }

  confirmDeleteMovementButton.disabled = true;
  confirmDeleteMovementButton.textContent = "Elimino...";
  deleteMovementModalError.textContent = "";

  try {
    const { error } = await supabaseClient.rpc("delete_transaction", {
      p_tx_id: pendingDeleteTxId,
    });
    if (error) throw error;

    closeDeleteMovementModal();
    await refreshMovimentiAfterMutation();
  } catch (error) {
    deleteMovementModalError.textContent = `Errore eliminazione movimento: ${error.message}`;
  } finally {
    if (deleteMovementModal.classList.contains("is-open")) {
      confirmDeleteMovementButton.disabled = false;
      confirmDeleteMovementButton.textContent = "Elimina";
    }
  }
}

function handleMovimentiTableAction(event) {
  const actionButton = event.target.closest(".action-btn");

  if (!actionButton) {
    return;
  }

  const txId = actionButton.dataset.txId;

  if (!txId) {
    alert("tx_id movimento non disponibile.");
    return;
  }

  if (actionButton.classList.contains("edit")) {
    editMovement(txId);
    return;
  }

  if (actionButton.classList.contains("delete")) {
    openDeleteMovementModal(txId);
  }
}

function initDeleteMovementModal() {
  cancelDeleteMovementButton.addEventListener("click", closeDeleteMovementModal);
  confirmDeleteMovementButton.addEventListener("click", deleteMovement);

  deleteMovementModal.addEventListener("click", (event) => {
    if (event.target === deleteMovementModal) {
      closeDeleteMovementModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && deleteMovementModal.classList.contains("is-open")) {
      closeDeleteMovementModal();
    }
  });
}

function initMovementModal() {
  initMovementTags();
  movementModal.querySelector(".movement-form").addEventListener("submit", (event) => {
    event.preventDefault();
    saveMovement();
  });
  openMovementModalButton.addEventListener("click", openMovementModal);
  closeMovementModalButton.addEventListener("click", closeMovementModal);
  cancelMovementModalButton.addEventListener("click", closeMovementModal);

  movementModal.addEventListener("click", (event) => {
    if (event.target === movementModal) {
      closeMovementModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && movementModal.classList.contains("is-open")) {
      if (movementTagsPanel && !movementTagsPanel.hidden) {
        setMovementTagPanel(movementTagsPanel, movementTagsToggle, false);
        movementTagsToggle.focus();
      } else {
        closeMovementModal();
      }
    }
  });

  saveMovementPlaceholderButton.addEventListener("click", saveMovement);
  movementAmountInput.addEventListener("input", updateSaldoPreview);
  movementTypeSwitch.addEventListener("change", updateSaldoPreview);
  movimentiTableElement.addEventListener("click", handleMovimentiTableAction);
}

function initUpdateMonthModal() {
  [openUpdateMonthToolbarButton, openUpdateMonthModalButton].forEach((button) => {
    if (button) button.addEventListener("click", openUpdateMonthModal);
  });
  closeUpdateMonthModalButton.addEventListener("click", closeUpdateMonthModal);
  cancelUpdateMonthModalButton.addEventListener("click", closeUpdateMonthModal);
  confirmUpdateMonthButton.addEventListener("click", saveUpdateMonth);

  updateMonthModal.addEventListener("click", (event) => {
    if (event.target === updateMonthModal) {
      closeUpdateMonthModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && updateMonthModal.classList.contains("is-open")) {
      closeUpdateMonthModal();
    }
  });
}

function initRevolutModal() {
  openRevolutModalButton.addEventListener("click", openRevolutModal);
  closeRevolutModalButton.addEventListener("click", closeRevolutModal);
  cancelRevolutModalButton.addEventListener("click", closeRevolutModal);
  saveRevolutPlaceholderButton.addEventListener("click", saveRevolutSnapshot);

  revolutModal.addEventListener("click", (event) => {
    if (event.target === revolutModal) {
      closeRevolutModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && revolutModal.classList.contains("is-open")) {
      closeRevolutModal();
    }
  });
}

function getFirstDefined(record, keys, fallback = null) {
  for (const key of keys) {
    if (Object.prototype.hasOwnProperty.call(record, key) && record[key] !== null && record[key] !== undefined) {
      return record[key];
    }
  }

  return fallback;
}

function getTitoliDossierId(dossier) {
  return String(getFirstDefined(dossier, ["account_id", "dossier_id", "id"], ""));
}

function getTitoliDossierLabel(dossier) {
  const fallback = getTitoliDossierId(dossier);
  return String(getFirstDefined(dossier, ["label", "name", "nome", "account_name"], fallback));
}

function getTitoliDossierOrder(dossier) {
  const order = Number(getFirstDefined(dossier, ["order", "ordine", "sort_order"], Number.MAX_SAFE_INTEGER));
  return Number.isFinite(order) ? order : Number.MAX_SAFE_INTEGER;
}

function getTitoliDossierImportEnabled(dossier) {
  const dossierKeys = [
    getTitoliDossierId(dossier),
    getTitoliDossierLabel(dossier),
  ].map((key) => String(key || "").trim().toUpperCase());
  const isFinecoImportDossier = dossierKeys.some((key) => ["JACK ADV+", "JACK MAIN"].includes(key));
  const value = getFirstDefined(dossier, ["import", "can_import", "excel_import"], false);
  if (value === true || value === 1) return true;
  if (value === false || value === 0) return isFinecoImportDossier;

  const text = String(value ?? "").trim().toLowerCase();
  if (["true", "1", "yes", "y", "si", "s"].includes(text)) return true;

  return isFinecoImportDossier;
}

function isTitoliDossierActive(dossier) {
  const visible = getFirstDefined(dossier, ["visible"], true);
  const isClosed = getFirstDefined(dossier, ["is_closed"], false);
  return visible !== false && isClosed !== true;
}

function getTitoliAssetDossierId(asset) {
  return String(getFirstDefined(asset, ["dossier_id", "account_id"], ""));
}

function getTitoliAssetId(asset) {
  return String(getFirstDefined(asset, ["id"], ""));
}

function getTitoliAssetName(asset) {
  const fallback = getTitoliAssetId(asset);
  return String(getFirstDefined(asset, ["asset_name", "name", "nome", "titolo"], fallback));
}

function getTitoliAssetIsin(asset) {
  return String(getFirstDefined(asset, ["isin"], ""));
}

function getTitoliSnapshotDossierId(snapshot) {
  return String(getFirstDefined(snapshot, ["dossier_id", "account_id"], ""));
}

function getTitoliSnapshotAssetId(snapshot) {
  return String(getFirstDefined(snapshot, ["asset_id", "portfolio_asset_id", "id"], ""));
}

function getTitoliSnapshotIsin(snapshot) {
  return String(getFirstDefined(snapshot, ["isin"], ""));
}

function getTitoliSnapshotDate(snapshot) {
  return getFirstDefined(snapshot, ["snapshot_date", "date", "data"], null);
}

function getTitoliSnapshotValue(snapshot) {
  return getFirstDefined(snapshot, ["market_value", "value", "total_value", "total", "valore", "amount"], null);
}

async function fetchAllTitoliPortfolioSnapshots() {
  const pageSize = 500;
  const snapshots = [];
  let from = 0;

  while (true) {
    const to = from + pageSize - 1;
    const { data, error } = await supabaseClient
      .from("portfolio_snapshots")
      .select("*")
      .order("snapshot_date", { ascending: true })
      .order("dossier_id", { ascending: true })
      .order("isin", { ascending: true })
      .range(from, to);

    if (error) throw error;

    const batch = data ?? [];
    snapshots.push(...batch);
    console.debug("[Titoli] portfolio_snapshots batch letto:", {
      from,
      to,
      batchRecords: batch.length,
      totalRecords: snapshots.length,
    });

    if (batch.length < pageSize) break;
    from += pageSize;
  }

  console.debug("[Titoli] portfolio_snapshots record letti dal DB:", snapshots.length);
  return snapshots;
}

function isTitoliAssetActive(asset) {
  const visible = getFirstDefined(asset, ["visible"], false);
  const isClosed = getFirstDefined(asset, ["is_closed"], false);
  return visible === true && isClosed !== true;
}

function setPortfolioCompositionState(message, type = "info") {
  if (!composizioneStateElement) return;

  composizioneStateElement.textContent = message || "";
  composizioneStateElement.className = `dashboard-chart-state ${message ? "is-visible" : ""} ${type ? `is-${type}` : ""}`;
}

function getPortfolioCompositionProfileValue(profile, keys, fallback = "Non classificato") {
  const value = getFirstDefined(profile || {}, keys, fallback);
  const text = String(value ?? "").trim();
  return text || fallback;
}

function parsePortfolioCompositionPercent(value) {
  if (value === true) return 100;
  if (value === false || value === null || value === undefined) return 0;

  const parsed = parseTitoliValue(value);
  if (parsed === null) return 0;
  if (parsed > 0 && parsed <= 1) return parsed * 100;
  return Math.max(0, Math.min(100, parsed));
}

function parsePortfolioCompositionBoolean(value) {
  if (value === true) return true;
  if (value === false || value === null || value === undefined) return false;

  const text = String(value).trim().toLowerCase();
  return ["1", "true", "yes", "y", "si", "s", "protetto", "protected"].includes(text);
}

function getPortfolioCompositionRiskValue(profile) {
  const value = getFirstDefined(profile || {}, [
    "risk",
    "rischio",
    "risk_level",
    "risk_score",
    "srri",
    "sri",
  ], "");
  const label = String(value ?? "").trim();
  const numeric = parseTitoliValue(value);

  return {
    label: label || "Non classificato",
    numeric: Number.isFinite(numeric) ? numeric : null,
  };
}

function getPortfolioCompositionProfile(asset, profile) {
  const risk = getPortfolioCompositionRiskValue(profile);
  const protectedRaw = getFirstDefined(profile || {}, [
    "capital_protected",
    "capitale_protetto",
    "protected_capital",
    "capitale_garantito",
    "liquidita",
    "liquidity",
  ], false);

  return {
    category: getPortfolioCompositionProfileValue(profile, [
      "category",
      "categoria",
      "asset_class",
      "finance_category",
      "macro_category",
    ]),
    instrumentType: getPortfolioCompositionProfileValue(profile, [
      "instrument_type",
      "tipo_strumento",
      "real_type",
      "type",
      "tipo",
    ]),
    riskLabel: risk.label,
    riskNumeric: risk.numeric,
    geography: getPortfolioCompositionProfileValue(profile, [
      "geography",
      "area_geografica",
      "geo_area",
      "region",
      "country_area",
    ]),
    sector: getPortfolioCompositionProfileValue(profile, [
      "sector",
      "settore",
      "industry",
      "comparto",
    ]),
    equityPct: parsePortfolioCompositionPercent(getFirstDefined(profile || {}, [
      "equity_pct",
      "azionario_pct",
      "stock_pct",
      "equity_percentage",
      "percentage_equity",
      "pct_azionario",
    ], 0)),
    bondPct: parsePortfolioCompositionPercent(getFirstDefined(profile || {}, [
      "bond_pct",
      "obbligazionario_pct",
      "fixed_income_pct",
      "bond_percentage",
      "percentage_bond",
      "pct_obbligazionario",
    ], 0)),
    esg: getPortfolioCompositionProfileValue(profile, [
      "esg",
      "esg_rating",
      "sustainability",
      "sostenibilita",
    ], "N/D"),
    capitalProtected: parsePortfolioCompositionBoolean(protectedRaw),
    profileMissing: !profile,
    name: getTitoliAssetName(asset),
    isin: normalizeTitoliId(getTitoliAssetIsin(asset)),
    dossierId: normalizeTitoliId(getTitoliAssetDossierId(asset)),
  };
}

function getPortfolioCompositionAssetKey(asset) {
  const dossierId = normalizeTitoliId(getTitoliAssetDossierId(asset));
  const isin = normalizeTitoliId(getTitoliAssetIsin(asset));
  return `${dossierId}|${isin}`;
}

async function fetchPortfolioCompositionSnapshots(activeAssets) {
  const uniqueIsins = Array.from(new Set(
    (activeAssets || [])
      .map((asset) => normalizeTitoliId(getTitoliAssetIsin(asset)))
      .filter(Boolean),
  ));
  const targetKeys = new Set((activeAssets || []).map(getPortfolioCompositionAssetKey).filter((key) => key !== "|"));
  const snapshots = [];
  const matchedKeys = new Set();
  const pageSize = 500;
  const isinBatchSize = 40;

  if (!uniqueIsins.length) {
    return {
      data: [],
      error: null,
      meta: {
        queriedIsins: 0,
        targetKeys: targetKeys.size,
        matchedKeys: 0,
        batches: 0,
      },
    };
  }

  try {
    for (let index = 0; index < uniqueIsins.length; index += isinBatchSize) {
      const isinBatch = uniqueIsins.slice(index, index + isinBatchSize);
      const batchTargetKeys = new Set(
        (activeAssets || [])
          .filter((asset) => isinBatch.includes(normalizeTitoliId(getTitoliAssetIsin(asset))))
          .map(getPortfolioCompositionAssetKey),
      );
      let from = 0;

      while (true) {
        const to = from + pageSize - 1;
        const { data, error } = await supabaseClient
          .from("portfolio_snapshots")
          .select("snapshot_date,dossier_id,isin,asset_name,market_value")
          .in("isin", isinBatch)
          .order("snapshot_date", { ascending: false })
          .range(from, to);

        if (error) {
          return {
            data: snapshots,
            error,
            meta: {
              queriedIsins: uniqueIsins.length,
              targetKeys: targetKeys.size,
              matchedKeys: matchedKeys.size,
              failedBatch: isinBatch,
              from,
              to,
            },
          };
        }

        const batch = data ?? [];
        snapshots.push(...batch);
        batch.forEach((snapshot) => {
          const key = `${normalizeTitoliId(getTitoliSnapshotDossierId(snapshot))}|${normalizeTitoliId(getTitoliSnapshotIsin(snapshot))}`;
          if (batchTargetKeys.has(key)) matchedKeys.add(key);
        });

        const batchComplete = Array.from(batchTargetKeys).every((key) => matchedKeys.has(key));
        if (batch.length < pageSize || batchComplete) break;
        from += pageSize;
      }
    }

    return {
      data: snapshots,
      error: null,
      meta: {
        queriedIsins: uniqueIsins.length,
        targetKeys: targetKeys.size,
        matchedKeys: matchedKeys.size,
        batches: Math.ceil(uniqueIsins.length / isinBatchSize),
        sampleSnapshot: snapshots[0] || null,
      },
    };
  } catch (error) {
    return {
      data: snapshots,
      error,
      meta: {
        queriedIsins: uniqueIsins.length,
        targetKeys: targetKeys.size,
        matchedKeys: matchedKeys.size,
      },
    };
  }
}

function buildLatestPortfolioSnapshotMap(assets, snapshots) {
  const activeAssetKeys = new Set((assets || []).map(getPortfolioCompositionAssetKey));
  const activeAssetIsins = new Set((assets || []).map((asset) => normalizeTitoliId(getTitoliAssetIsin(asset))).filter(Boolean));
  const latestByKey = new Map();

  (snapshots || []).forEach((snapshot) => {
    const dateIso = normalizeDashboardISODate(getTitoliSnapshotDate(snapshot));
    const value = parseTitoliValue(getTitoliSnapshotValue(snapshot));
    const isin = normalizeTitoliId(getTitoliSnapshotIsin(snapshot));
    const dossierId = normalizeTitoliId(getTitoliSnapshotDossierId(snapshot));
    if (!dateIso || value === null || !isin) return;

    const key = `${dossierId}|${isin}`;
    if (!activeAssetKeys.has(key) && !activeAssetIsins.has(isin)) return;

    const previous = latestByKey.get(key);
    if (!previous || dateIso > previous.dateIso) {
      latestByKey.set(key, { snapshot, dateIso, value });
    }

    const isinPrevious = latestByKey.get(isin);
    if (!isinPrevious || dateIso > isinPrevious.dateIso) {
      latestByKey.set(isin, { snapshot, dateIso, value });
    }
  });

  console.log("[Composizione] latestSnapshotsComputed", {
    latestSnapshotsComputed: latestByKey.size,
    activeAssetKeys: activeAssetKeys.size,
    activeAssetIsins: activeAssetIsins.size,
    sampleSnapshot: snapshots?.[0] || null,
  });

  return latestByKey;
}

function normalizePortfolioCompositionRows(assets, profiles, snapshots) {
  const activeAssets = (assets || []).filter(isTitoliAssetActive).sort(sortTitoliAssets);
  const profileMap = buildAssetProfileMap(profiles);
  const latestSnapshotMap = buildLatestPortfolioSnapshotMap(activeAssets, snapshots);

  const rows = activeAssets.map((asset) => {
    const isin = normalizeTitoliId(getTitoliAssetIsin(asset));
    const profile = profileMap.get(isin) || null;
    const latestSnapshot = latestSnapshotMap.get(getPortfolioCompositionAssetKey(asset)) || latestSnapshotMap.get(isin) || null;
    const normalized = getPortfolioCompositionProfile(asset, profile);

    return {
      ...normalized,
      currentValue: latestSnapshot?.value ?? null,
      snapshotDate: latestSnapshot?.dateIso || "",
      raw: { asset, profile, snapshot: latestSnapshot?.snapshot || null },
    };
  });

  console.log("[Composizione] compositionRowsComputed", {
    compositionRowsComputed: rows.length,
    rowsWithSnapshot: rows.filter((row) => Number.isFinite(row.currentValue)).length,
    rowsWithoutSnapshot: rows.filter((row) => !Number.isFinite(row.currentValue)).length,
    rowsWithProfile: rows.filter((row) => !row.profileMissing).length,
    rowsWithoutProfile: rows.filter((row) => row.profileMissing).length,
    sampleRow: rows[0] || null,
  });

  return rows;
}

function addPortfolioAllocationValue(map, label, value) {
  const normalizedLabel = String(label || "Non classificato").trim() || "Non classificato";
  const amount = Number(value);
  if (!Number.isFinite(amount) || amount <= 0) return;
  map.set(normalizedLabel, (map.get(normalizedLabel) || 0) + amount);
}

function mapToSortedPortfolioAllocation(map, totalValue) {
  return Array.from(map.entries())
    .map(([label, value]) => ({
      label,
      value,
      percent: totalValue > 0 ? (value / totalValue) * 100 : 0,
    }))
    .sort((first, second) => second.value - first.value);
}

function computePortfolioComposition(rows) {
  const valuedRows = (rows || []).filter((row) => Number.isFinite(row.currentValue) && row.currentValue > 0);
  const totalValue = valuedRows.reduce((total, row) => total + row.currentValue, 0);
  const topRows = valuedRows
    .slice()
    .sort((first, second) => second.currentValue - first.currentValue)
    .map((row) => ({
      ...row,
      weightPct: totalValue > 0 ? (row.currentValue / totalValue) * 100 : 0,
    }));
  const weighted = (selector) => {
    if (totalValue <= 0) return 0;
    return valuedRows.reduce((total, row) => total + (selector(row) * row.currentValue), 0) / totalValue;
  };
  const riskRows = valuedRows.filter((row) => Number.isFinite(row.riskNumeric));
  const riskValueTotal = riskRows.reduce((total, row) => total + row.currentValue, 0);
  const averageRisk = riskValueTotal > 0
    ? riskRows.reduce((total, row) => total + (row.riskNumeric * row.currentValue), 0) / riskValueTotal
    : null;

  const geographyMap = new Map();
  const categoryMap = new Map();
  const riskBandMap = new Map();
  const sectorMap = new Map();
  valuedRows.forEach((row) => {
    addPortfolioAllocationValue(geographyMap, row.geography, row.currentValue);
    addPortfolioAllocationValue(categoryMap, row.category, row.currentValue);
    addPortfolioAllocationValue(riskBandMap, getPortfolioCompositionRiskBand(row), row.currentValue);
    addPortfolioAllocationValue(sectorMap, row.sector, row.currentValue);
  });

  const isProtectedOrCash = (row) => {
    const text = `${row.category || ""} ${row.instrumentType || ""}`.toLowerCase();
    return row.capitalProtected || /(liquid|cash|monetario|protected|protett)/.test(text);
  };
  const protectedValue = valuedRows
    .filter(isProtectedOrCash)
    .reduce((total, row) => total + row.currentValue, 0);

  const allocations = {
    geography: mapToSortedPortfolioAllocation(geographyMap, totalValue),
    category: mapToSortedPortfolioAllocation(categoryMap, totalValue),
    risk: mapToSortedPortfolioAllocation(riskBandMap, totalValue),
    sector: mapToSortedPortfolioAllocation(sectorMap, totalValue),
    mix: [
      { label: "Azionario", value: totalValue * (weighted((row) => row.equityPct) / 100), percent: weighted((row) => row.equityPct) },
      { label: "Obbligazionario", value: totalValue * (weighted((row) => row.bondPct) / 100), percent: weighted((row) => row.bondPct) },
      { label: "Capitale protetto", value: protectedValue, percent: totalValue > 0 ? (protectedValue / totalValue) * 100 : 0 },
    ],
  };

  return {
    summary: {
      totalValue,
      assetCount: rows?.length || 0,
      valuedAssetCount: valuedRows.length,
      equityPct: weighted((row) => row.equityPct),
      bondPct: weighted((row) => row.bondPct),
      portfolioProfile: getPortfolioCompositionProfileLabel(weighted((row) => row.equityPct)),
      averageRisk,
      protectedPct: totalValue > 0 ? (protectedValue / totalValue) * 100 : 0,
      missingProfiles: (rows || []).filter((row) => row.profileMissing).length,
      concentrationTop3Pct: topRows.slice(0, 3).reduce((total, row) => total + row.weightPct, 0),
      concentrationTop5Pct: topRows.slice(0, 5).reduce((total, row) => total + row.weightPct, 0),
      topHolding: topRows[0] || null,
      topExposures: topRows.slice(0, 5),
    },
    allocations,
  };
}

function formatPortfolioCompositionPercent(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return "—";

  return `${new Intl.NumberFormat("it-IT", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(number)}%`;
}

function formatPortfolioCompositionRisk(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return "—";

  return new Intl.NumberFormat("it-IT", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(number);
}

function getPortfolioCompositionProfileLabel(equityPct) {
  const number = Number(equityPct);
  if (!Number.isFinite(number)) return "Non definito";
  if (number < 30) return "Prudente";
  if (number <= 60) return "Bilanciato";
  return "Dinamico";
}

function getPortfolioCompositionRiskBand(row) {
  const risk = Number(row?.riskNumeric);
  if (!Number.isFinite(risk)) return "Non classificato";
  if (risk <= 3) return "Basso rischio";
  if (risk <= 6) return "Medio rischio";
  return "Alto rischio";
}

function portfolioCompositionBadgeClass(value, type = "neutral") {
  const text = String(value || "").toLowerCase();
  if (type === "risk") {
    if (/(alto|high|7|6)/.test(text)) return "is-risk-high";
    if (/(medio|medium|4|5)/.test(text)) return "is-risk-medium";
    if (/(basso|low|1|2|3)/.test(text)) return "is-risk-low";
  }
  if (type === "category") {
    if (/(azion|equity|stock)/.test(text)) return "is-equity";
    if (/(obblig|bond|fixed)/.test(text)) return "is-bond";
    if (/(liquid|cash|monetario)/.test(text)) return "is-cash";
  }
  if (type === "positive") return "is-positive";
  if (type === "warning") return "is-warning";
  return "is-neutral";
}

function createPortfolioCompositionBadge(label, className = "is-neutral") {
  const badge = document.createElement("span");
  badge.className = `composizione-badge ${className}`;
  badge.textContent = label || "—";
  return badge;
}

function renderPortfolioCompositionCards(summary) {
  if (!composizioneCardsRoot) return;

  composizioneCardsRoot.textContent = "";
  const cards = [
    {
      title: "Totale portafoglio",
      value: formatEuro(summary.totalValue),
      splits: [{ label: "Titoli valorizzati", value: String(summary.valuedAssetCount) }],
      className: "dashboard-card-portfolio",
    },
    {
      title: "Numero titoli",
      value: String(summary.assetCount),
      splits: [{ label: "In portafoglio", value: `${summary.valuedAssetCount} con valore` }],
      className: "dashboard-card-cc",
    },
    {
      title: "Profilo portafoglio",
      value: summary.portfolioProfile || "Non definito",
      splits: [{ label: "Azionario", value: formatPortfolioCompositionPercent(summary.equityPct) }],
      className: "composizione-card-equity",
    },
    {
      title: "Rischio medio",
      value: formatPortfolioCompositionRisk(summary.averageRisk),
      splits: [{ label: "Calcolo", value: "Media ponderata" }],
      className: "composizione-card-risk",
    },
  ];

  cards.forEach((card) => {
    const article = document.createElement("article");
    article.className = `dashboard-card composizione-summary-card ${card.className}`;
    const splits = (card.splits || [])
      .map((split) => `
        <div class="dashboard-card-split">
          <span>${escapeTitoliHtml(split.label)}</span>
          <strong>${escapeTitoliHtml(split.value)}</strong>
        </div>
      `)
      .join("");
    article.innerHTML = `
      <div class="dashboard-card-header">
        <h2>${escapeTitoliHtml(card.title)}</h2>
      </div>
      <div class="dashboard-card-value">${escapeTitoliHtml(card.value)}</div>
      <div class="dashboard-card-splits">
        ${splits}
      </div>
    `;
    composizioneCardsRoot.appendChild(article);
  });
}

function renderPortfolioAllocation(container, rows, emptyMessage = "Dati non ancora classificati") {
  if (!container) return;

  container.textContent = "";
  const visibleRows = (rows || []).filter((row) => Number.isFinite(row.percent) && row.percent > 0);
  const isSingleUnclassified = visibleRows.length === 1 &&
    visibleRows[0].percent >= 99.9 &&
    /^non classificato$/i.test(String(visibleRows[0].label || "").trim());

  if (!visibleRows.length || isSingleUnclassified) {
    const empty = document.createElement("div");
    empty.className = "composizione-empty";
    empty.textContent = emptyMessage;
    container.appendChild(empty);
    return;
  }

  visibleRows.slice(0, 8).forEach((row, index) => {
    const item = document.createElement("div");
    item.className = "composizione-bar-item";
    item.style.setProperty("--bar-width", `${Math.max(2, Math.min(100, row.percent))}%`);
    item.style.setProperty("--bar-accent", [
      "#2563eb",
      "#16a34a",
      "#d97706",
      "#7c3aed",
      "#0891b2",
      "#be123c",
      "#4f46e5",
      "#0f766e",
    ][index % 8]);
    item.innerHTML = `
      <div class="composizione-bar-header">
        <span>${escapeTitoliHtml(row.label)}</span>
        <strong>${escapeTitoliHtml(formatPortfolioCompositionPercent(row.percent))}</strong>
      </div>
      <div class="composizione-bar-track"><span></span></div>
      <div class="composizione-bar-value">${escapeTitoliHtml(formatEuro(row.value))}</div>
    `;
    container.appendChild(item);
  });
}

function renderPortfolioTopExposures(summary) {
  if (!composizioneTopExposuresRoot) return;

  composizioneTopExposuresRoot.textContent = "";
  if (composizioneFocusSummaryRoot) {
    const topHolding = summary?.topHolding || null;
    composizioneFocusSummaryRoot.innerHTML = topHolding ? `
      <div class="composizione-focus-item composizione-focus-main">
        <span>Titolo principale</span>
        <strong>${escapeTitoliHtml(topHolding.name || topHolding.isin || "—")}</strong>
        <em>${escapeTitoliHtml(formatEuro(topHolding.currentValue))} · ${escapeTitoliHtml(formatPortfolioCompositionPercent(topHolding.weightPct))}</em>
      </div>
      <div class="composizione-focus-item">
        <span>Concentrazione Top 3</span>
        <strong>${escapeTitoliHtml(formatPortfolioCompositionPercent(summary.concentrationTop3Pct))}</strong>
      </div>
      <div class="composizione-focus-item">
        <span>Concentrazione Top 5</span>
        <strong>${escapeTitoliHtml(formatPortfolioCompositionPercent(summary.concentrationTop5Pct))}</strong>
      </div>
    ` : '<div class="composizione-empty">Nessun titolo valorizzato.</div>';
  }

  const topRows = summary?.topExposures || [];

  if (!topRows.length) {
    const empty = document.createElement("div");
    empty.className = "composizione-empty";
    empty.textContent = "Nessun titolo valorizzato.";
    composizioneTopExposuresRoot.appendChild(empty);
    return;
  }

  topRows.forEach((row, index) => {
    const item = document.createElement("div");
    item.className = "composizione-top-row";
    item.style.setProperty("--bar-width", `${Math.max(2, Math.min(100, row.weightPct))}%`);
    item.innerHTML = `
      <div class="composizione-top-rank">${index + 1}</div>
      <div class="composizione-top-main">
        <div class="composizione-top-header">
          <span>${escapeTitoliHtml(row.name || row.isin || "—")}</span>
          <strong>${escapeTitoliHtml(formatPortfolioCompositionPercent(row.weightPct))}</strong>
        </div>
        <div class="composizione-bar-track"><span></span></div>
      </div>
      <div class="composizione-top-value">${escapeTitoliHtml(formatEuro(row.currentValue))}</div>
    `;
    composizioneTopExposuresRoot.appendChild(item);
  });
}

function renderPortfolioAllocations(allocations) {
  renderPortfolioAllocation(composizioneAllocationCategory, allocations?.category);
  renderPortfolioAllocation(composizioneAllocationRisk, allocations?.risk);
  renderPortfolioAllocation(composizioneAllocationMix, allocations?.mix);
}

function appendPortfolioCompositionCell(row, content, className = "") {
  const cell = document.createElement("td");
  if (className) cell.className = className;
  if (content instanceof Node) {
    cell.appendChild(content);
  } else {
    cell.textContent = content ?? "—";
  }
  row.appendChild(cell);
}

function appendPortfolioCompositionNameCell(row, item) {
  const cell = document.createElement("td");
  const wrapper = document.createElement("div");
  const name = document.createElement("span");

  cell.className = "composizione-title-cell";
  wrapper.className = "composizione-title-wrap";
  name.textContent = item.name || "—";
  wrapper.appendChild(name);

  if (item.profileMissing) {
    wrapper.appendChild(createPortfolioCompositionBadge("Profilo mancante", "is-warning"));
  }

  cell.appendChild(wrapper);
  row.appendChild(cell);
}

function createPortfolioCompositionDetailButton(detailRow) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "chart-btn ghost composizione-detail-toggle";
  button.textContent = "Dettagli";
  button.setAttribute("aria-expanded", "false");
  button.addEventListener("click", () => {
    const isOpen = detailRow.classList.toggle("is-open");
    button.setAttribute("aria-expanded", isOpen ? "true" : "false");
    button.textContent = isOpen ? "Chiudi" : "Dettagli";
  });
  return button;
}

function createPortfolioCompositionDetailRow(item, colSpan) {
  const row = document.createElement("tr");
  const cell = document.createElement("td");
  const details = [
    ["ISIN", item.isin || "—"],
    ["Tipo strumento", item.instrumentType || "—"],
    ["Area geografica", item.geography || "—"],
    ["Settore", item.sector || "—"],
    ["ESG", item.esg || "N/D"],
    ["Capitale protetto", item.capitalProtected ? "Sì" : "No"],
    ["% azionario", formatPortfolioCompositionPercent(item.equityPct)],
    ["% obbligazionario", formatPortfolioCompositionPercent(item.bondPct)],
  ];

  row.className = "composizione-detail-row";
  cell.colSpan = colSpan;
  cell.innerHTML = `
    <div class="composizione-detail-grid">
      ${details.map(([label, value]) => `
        <div class="composizione-detail-item">
          <span>${escapeTitoliHtml(label)}</span>
          <strong>${escapeTitoliHtml(value)}</strong>
        </div>
      `).join("")}
    </div>
  `;
  row.appendChild(cell);
  return row;
}

function renderPortfolioCompositionTable(rows, summary) {
  if (!composizioneTableBody) return;

  composizioneTableBody.textContent = "";
  if (composizioneTableSubtitle) {
    composizioneTableSubtitle.textContent = summary
      ? `${summary.assetCount} titoli attivi · ${summary.valuedAssetCount} con ultimo snapshot valido`
      : "—";
  }

  if (!rows?.length) {
    const emptyRow = document.createElement("tr");
    const emptyCell = document.createElement("td");
    emptyCell.colSpan = 5;
    emptyCell.className = "composizione-table-empty";
    emptyCell.textContent = "Nessun titolo attivo e visibile da mostrare.";
    emptyRow.appendChild(emptyCell);
    composizioneTableBody.appendChild(emptyRow);
    return;
  }

  const sortedRows = rows.slice().sort((first, second) => {
    const valueDiff = (Number(second.currentValue) || 0) - (Number(first.currentValue) || 0);
    if (valueDiff !== 0) return valueDiff;
    return String(first.name || "").localeCompare(String(second.name || ""), "it");
  });
  const topKey = summary?.topHolding
    ? `${summary.topHolding.dossierId}|${summary.topHolding.isin}`
    : "";

  sortedRows.forEach((item) => {
    const row = document.createElement("tr");
    const weightPct = summary?.totalValue > 0 && Number.isFinite(item.currentValue)
      ? (item.currentValue / summary.totalValue) * 100
      : NaN;
    const rowKey = `${item.dossierId}|${item.isin}`;
    if (rowKey && rowKey === topKey) row.classList.add("is-main-exposure");

    appendPortfolioCompositionNameCell(row, item);
    appendPortfolioCompositionCell(row, createPortfolioCompositionBadge(item.category, portfolioCompositionBadgeClass(item.category, "category")));
    appendPortfolioCompositionCell(row, createPortfolioCompositionBadge(item.riskLabel, portfolioCompositionBadgeClass(item.riskLabel, "risk")));
    appendPortfolioCompositionCell(row, formatPortfolioCompositionPercent(weightPct), "num composizione-weight-cell");
    appendPortfolioCompositionCell(row, Number.isFinite(item.currentValue) ? formatEuro(item.currentValue) : "—", "num");

    composizioneTableBody.appendChild(row);
  });
}

function renderPortfolioCompositionTechnicalTable(rows, summary) {
  if (!composizioneTechnicalTableBody) return;

  composizioneTechnicalTableBody.textContent = "";
  const sortedRows = (rows || []).slice().sort((first, second) => {
    const valueDiff = (Number(second.currentValue) || 0) - (Number(first.currentValue) || 0);
    if (valueDiff !== 0) return valueDiff;
    return String(first.name || "").localeCompare(String(second.name || ""), "it");
  });

  if (!sortedRows.length) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = 13;
    cell.className = "composizione-table-empty";
    cell.textContent = "Nessun dettaglio tecnico disponibile.";
    row.appendChild(cell);
    composizioneTechnicalTableBody.appendChild(row);
    return;
  }

  sortedRows.forEach((item) => {
    const row = document.createElement("tr");
    const weightPct = summary?.totalValue > 0 && Number.isFinite(item.currentValue)
      ? (item.currentValue / summary.totalValue) * 100
      : NaN;

    appendPortfolioCompositionCell(row, item.name || "—");
    appendPortfolioCompositionCell(row, item.isin || "—");
    appendPortfolioCompositionCell(row, item.category || "—");
    appendPortfolioCompositionCell(row, item.instrumentType || "—");
    appendPortfolioCompositionCell(row, item.riskLabel || "—");
    appendPortfolioCompositionCell(row, item.geography || "—");
    appendPortfolioCompositionCell(row, item.sector || "—");
    appendPortfolioCompositionCell(row, formatPortfolioCompositionPercent(item.equityPct), "num");
    appendPortfolioCompositionCell(row, formatPortfolioCompositionPercent(item.bondPct), "num");
    appendPortfolioCompositionCell(row, item.esg || "N/D");
    appendPortfolioCompositionCell(row, item.capitalProtected ? "Sì" : "No");
    appendPortfolioCompositionCell(row, formatPortfolioCompositionPercent(weightPct), "num");
    appendPortfolioCompositionCell(row, Number.isFinite(item.currentValue) ? formatEuro(item.currentValue) : "—", "num");

    composizioneTechnicalTableBody.appendChild(row);
  });
}

async function loadPortfolioComposition() {
  console.log("[Composizione] loadPortfolioCompositionStarted", {
    loadPortfolioCompositionStarted: true,
    hasSupabaseClient: Boolean(supabaseClient),
  });

  if (!supabaseClient) {
    setPortfolioCompositionState("Credenziali Supabase mancanti.", "error");
    return;
  }

  setPortfolioCompositionState("Caricamento composizione...");

  try {
    const assetsResult = await supabaseClient
      .from("portfolio_assets")
      .select("*")
      .eq("visible", true)
      .eq("is_closed", false)
      .order("asset_name", { ascending: true });

    console.log("[Composizione] assetsQueryResult", {
      assetsQueryResult: {
        count: assetsResult.data?.length || 0,
        error: assetsResult.error?.message || null,
        sample: assetsResult.data?.[0] || null,
        sampleColumns: Object.keys(assetsResult.data?.[0] || {}),
      },
    });

    if (assetsResult.error) {
      setPortfolioCompositionState(`Errore lettura titoli: ${assetsResult.error.message}`, "error");
      return;
    }

    const assets = (assetsResult.data ?? []).filter(isTitoliAssetActive);
    const activeIsins = Array.from(new Set(assets.map((asset) => normalizeTitoliId(getTitoliAssetIsin(asset))).filter(Boolean)));
    const profilesResult = activeIsins.length
      ? await supabaseClient
        .from("portfolio_asset_profiles")
        .select("*")
        .in("isin", activeIsins)
      : { data: [], error: null };

    console.log("[Composizione] profilesQueryResult", {
      profilesQueryResult: {
        count: profilesResult.data?.length || 0,
        error: profilesResult.error?.message || null,
        queriedIsins: activeIsins.length,
        sample: profilesResult.data?.[0] || null,
        sampleColumns: Object.keys(profilesResult.data?.[0] || {}),
      },
    });

    if (profilesResult.error) {
      setPortfolioCompositionState(`Errore lettura profili: ${profilesResult.error.message}`, "error");
      return;
    }

    const snapshotsResult = await fetchPortfolioCompositionSnapshots(assets);
    console.log("[Composizione] snapshotsQueryResult", {
      snapshotsQueryResult: {
        count: snapshotsResult.data?.length || 0,
        error: snapshotsResult.error?.message || null,
        meta: snapshotsResult.meta || null,
        sample: snapshotsResult.data?.[0] || null,
        sampleColumns: Object.keys(snapshotsResult.data?.[0] || {}),
      },
    });

    if (snapshotsResult.error) {
      setPortfolioCompositionState(`Errore lettura snapshot titoli: ${snapshotsResult.error.message || snapshotsResult.error}`, "error");
      return;
    }

    const profiles = profilesResult.data ?? [];
    const snapshots = snapshotsResult.data ?? [];
    const rows = normalizePortfolioCompositionRows(assets, profiles, snapshots);
    const computed = computePortfolioComposition(rows);

    portfolioCompositionState = {
      rows,
      summary: computed.summary,
      allocations: computed.allocations,
    };

    if (!assets.length) {
      renderPortfolioCompositionCards(computed.summary);
      renderPortfolioTopExposures(computed.summary);
      renderPortfolioAllocations(computed.allocations);
      renderPortfolioCompositionTable(rows, computed.summary);
      renderPortfolioCompositionTechnicalTable(rows, computed.summary);
      setPortfolioCompositionState("Nessun titolo attivo e visibile trovato in portfolio_assets.", "info");
      return;
    }

    const assetsWithProfiles = rows.filter((row) => !row.profileMissing).length;
    const assetsWithoutProfiles = rows.filter((row) => row.profileMissing).length;
    console.log("[Composizione]", {
      assetsLoaded: assets.length,
      profilesLoaded: profiles.length,
      snapshotsLoaded: snapshots.length,
      assetsWithProfiles,
      assetsWithoutProfiles,
      allocationsComputed: computed.allocations,
    });

    renderPortfolioCompositionCards(computed.summary);
    renderPortfolioTopExposures(computed.summary);
    renderPortfolioAllocations(computed.allocations);
    renderPortfolioCompositionTable(rows, computed.summary);
    renderPortfolioCompositionTechnicalTable(rows, computed.summary);

    if (!rows.length) {
      setPortfolioCompositionState("Nessun titolo attivo e visibile trovato.", "info");
      return;
    }

    if (!snapshots.length || computed.summary.valuedAssetCount === 0) {
      setPortfolioCompositionState(
        `Trovati ${assets.length} titoli attivi, ma nessuno snapshot valido in portfolio_snapshots per gli ISIN correnti.`,
        "warning",
      );
      return;
    }

    setPortfolioCompositionState("");
  } catch (error) {
    console.error("[Composizione] Errore imprevisto:", error);
    setPortfolioCompositionState(`Errore caricamento composizione: ${error.message || error}`, "error");
  }
}

function sortTitoliDossiers(a, b) {
  const orderDiff = getTitoliDossierOrder(a) - getTitoliDossierOrder(b);
  if (orderDiff !== 0) return orderDiff;
  return getTitoliDossierLabel(a).localeCompare(getTitoliDossierLabel(b), "it");
}

function sortTitoliAssets(a, b) {
  return getTitoliAssetName(a).localeCompare(getTitoliAssetName(b), "it");
}

function renderTitoliInsertState(className, message, withSpinner = false) {
  titoliInsertRoot.textContent = "";

  const stateElement = document.createElement("div");
  stateElement.className = className;

  if (withSpinner) {
    const spinner = document.createElement("span");
    spinner.className = "spinner";
    stateElement.appendChild(spinner);
  }

  const messageElement = document.createElement("span");
  messageElement.textContent = message;
  stateElement.appendChild(messageElement);
  titoliInsertRoot.appendChild(stateElement);
}

function parseTitoliValue(value) {
  const rawValue = String(value ?? "").trim();

  if (!rawValue) {
    return null;
  }

  let compactValue = rawValue
    .replace(/\s/g, "")
    .replace(/[€$£]/g, "")
    .replace(/[^\d,.-]/g, "");

  if (!compactValue || compactValue === "-" || compactValue === "." || compactValue === ",") {
    return null;
  }

  const hasComma = compactValue.includes(",");
  const hasDot = compactValue.includes(".");

  if (hasComma && hasDot) {
    const decimalSeparator = compactValue.lastIndexOf(",") > compactValue.lastIndexOf(".") ? "," : ".";
    const thousandsSeparator = decimalSeparator === "," ? "." : ",";
    compactValue = compactValue.replaceAll(thousandsSeparator, "").replace(decimalSeparator, ".");
  } else if (hasComma) {
    compactValue = normalizeTitoliSingleSeparatorNumber(compactValue, ",");
  } else if (hasDot) {
    compactValue = normalizeTitoliSingleSeparatorNumber(compactValue, ".");
  }

  const parsedValue = Number(compactValue);
  return Number.isFinite(parsedValue) ? parsedValue : null;
}

function normalizeTitoliSingleSeparatorNumber(value, separator) {
  const parts = value.split(separator);

  if (parts.length > 2 && parts.slice(1).every((part) => part.length === 3)) {
    return parts.join("");
  }

  if (parts.length === 2) {
    return separator === "," ? value.replace(",", ".") : value;
  }

  return value;
}

function formatTitoliValue(value) {
  const number = Number(value);

  if (!Number.isFinite(number)) {
    return "";
  }

  return new Intl.NumberFormat("it-IT", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    useGrouping: true,
  }).format(number);
}

function formatTitoliMarketInput(input) {
  const amount = parseTitoliValue(input.value);

  if (!input.value.trim()) {
    input.value = "";
    return;
  }

  input.value = amount === null ? "" : formatTitoliValue(amount);
}

function formatTitoliDateValue(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getStartOfTitoliWeek(date) {
  const weekStart = new Date(date);
  const day = weekStart.getDay();
  const mondayOffset = day === 0 ? -6 : 1 - day;
  weekStart.setDate(weekStart.getDate() + mondayOffset);
  weekStart.setHours(0, 0, 0, 0);
  return weekStart;
}

function renderTitoliWeekPicker() {
  if (!titoliWeekPicker || !titoliSnapshotDateInput) return;

  const weekStart = getStartOfTitoliWeek(titoliSelectedDate);
  const selectedValue = formatTitoliDateValue(titoliSelectedDate);

  titoliSnapshotDateInput.value = selectedValue;
  titoliWeekPicker.textContent = "";

  const previousButton = document.createElement("button");
  const nextButton = document.createElement("button");
  const daysWrapper = document.createElement("div");

  previousButton.className = "titoli-week-arrow";
  previousButton.type = "button";
  previousButton.textContent = "‹";
  previousButton.setAttribute("aria-label", "Settimana precedente");

  nextButton.className = "titoli-week-arrow";
  nextButton.type = "button";
  nextButton.textContent = "›";
  nextButton.setAttribute("aria-label", "Settimana successiva");

  daysWrapper.className = "titoli-week-days";

  for (let index = 0; index < 7; index += 1) {
    const dayDate = new Date(weekStart);
    dayDate.setDate(weekStart.getDate() + index);

    const dayButton = document.createElement("button");
    const dayName = document.createElement("span");
    const dayNumber = document.createElement("strong");
    const dayMonth = document.createElement("span");
    const value = formatTitoliDateValue(dayDate);

    dayButton.className = "titoli-week-day";
    dayButton.type = "button";
    dayButton.dataset.date = value;
    dayButton.setAttribute("aria-pressed", value === selectedValue ? "true" : "false");
    dayButton.classList.toggle("is-selected", value === selectedValue);
    dayName.textContent = dayDate.toLocaleDateString("it-IT", { weekday: "short" });
    dayNumber.textContent = dayDate.toLocaleDateString("it-IT", { day: "2-digit" });
    dayMonth.textContent = dayDate.toLocaleDateString("it-IT", { month: "short" });

    dayButton.appendChild(dayName);
    dayButton.appendChild(dayNumber);
    dayButton.appendChild(dayMonth);
    daysWrapper.appendChild(dayButton);
  }

  previousButton.addEventListener("click", () => {
    titoliSelectedDate.setDate(titoliSelectedDate.getDate() - 7);
    renderTitoliWeekPicker();
  });

  nextButton.addEventListener("click", () => {
    titoliSelectedDate.setDate(titoliSelectedDate.getDate() + 7);
    renderTitoliWeekPicker();
  });

  daysWrapper.addEventListener("click", (event) => {
    const button = event.target.closest(".titoli-week-day");
    if (!button) return;
    titoliSelectedDate = new Date(`${button.dataset.date}T00:00:00`);
    renderTitoliWeekPicker();
  });

  titoliWeekPicker.appendChild(previousButton);
  titoliWeekPicker.appendChild(daysWrapper);
  titoliWeekPicker.appendChild(nextButton);
  updateTitoliGrandTotal();
}

function getTitoliSnapshotTime(snapshot) {
  const snapshotDate = getTitoliSnapshotDate(snapshot);
  const timestamp = snapshotDate ? new Date(snapshotDate).getTime() : 0;
  return Number.isFinite(timestamp) ? timestamp : 0;
}

function getTitoliLookupKey(dossierId, value) {
  return `${String(dossierId)}|${String(value).trim().toUpperCase()}`;
}

function setLatestTitoliSnapshot(map, key, snapshot) {
  if (!key.endsWith("|") && (!map.has(key) || getTitoliSnapshotTime(snapshot) >= getTitoliSnapshotTime(map.get(key)))) {
    map.set(key, snapshot);
  }
}

function buildLatestTitoliSnapshots(snapshots) {
  const byDossierIsin = new Map();
  const byDossierAsset = new Map();

  snapshots.forEach((snapshot) => {
    const dossierId = getTitoliSnapshotDossierId(snapshot);
    const isin = getTitoliSnapshotIsin(snapshot);
    const assetId = getTitoliSnapshotAssetId(snapshot);

    setLatestTitoliSnapshot(byDossierIsin, getTitoliLookupKey(dossierId, isin), snapshot);
    setLatestTitoliSnapshot(byDossierAsset, getTitoliLookupKey(dossierId, assetId), snapshot);
  });

  return { byDossierAsset, byDossierIsin };
}

function buildLatestTitoliSnapshotDates(snapshots) {
  const latestDates = new Map();

  snapshots.forEach((snapshot) => {
    const dossierId = getTitoliSnapshotDossierId(snapshot);
    const snapshotDate = getTitoliSnapshotDate(snapshot);
    const timestamp = snapshotDate ? new Date(snapshotDate).getTime() : NaN;
    if (!dossierId || !snapshotDate || !Number.isFinite(timestamp)) return;

    const current = latestDates.get(dossierId);
    if (!current || timestamp >= current.timestamp) {
      latestDates.set(dossierId, {
        formattedDate: new Date(snapshotDate).toLocaleDateString("it-IT"),
        timestamp,
      });
    }
  });

  return latestDates;
}

function findLatestTitoliSnapshot(asset, dossierId, latestSnapshots) {
  const assetIsin = getTitoliAssetIsin(asset);
  const assetId = getTitoliAssetId(asset);

  return (
    latestSnapshots.byDossierIsin.get(getTitoliLookupKey(dossierId, assetIsin)) ??
    latestSnapshots.byDossierAsset.get(getTitoliLookupKey(dossierId, assetId)) ??
    null
  );
}

function getTitoliCardCurrentTotal(card) {
  return Array.from(card.querySelectorAll(".titoli-market-input"))
    .reduce((total, input) => total + (parseTitoliValue(input.value) ?? 0), 0);
}

function formatTitoliSummaryEuro(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return "-";

  const formatted = new Intl.NumberFormat("it-IT", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    useGrouping: true,
  }).format(number);

  return `${formatted} €`;
}

function updateTitoliGrandTotal() {
  const summaryElement = document.querySelector(".titoli-grand-total");
  const grandTotalElement = summaryElement?.querySelector("[data-titoli-grand-total]");
  const jackTotalElement = summaryElement?.querySelector("[data-titoli-grand-total-jack]");
  const figliTotalElement = summaryElement?.querySelector("[data-titoli-grand-total-figli]");
  const dateElement = summaryElement?.querySelector("[data-titoli-grand-total-date]");
  if (!grandTotalElement) return;

  let grandTotal = 0;
  let jackTotal = 0;
  let figliTotal = 0;

  Array.from(titoliInsertRoot.querySelectorAll(".titoli-dossier-card")).forEach((card) => {
    const cardTotal = getTitoliCardCurrentTotal(card);
    grandTotal += cardTotal;

    if (card.dataset.dossierSummaryGroup === "jack") {
      jackTotal += cardTotal;
    } else if (card.dataset.dossierSummaryGroup === "figli") {
      figliTotal += cardTotal;
    }
  });

  grandTotalElement.textContent = formatTitoliSummaryEuro(grandTotal);
  if (jackTotalElement) jackTotalElement.textContent = formatTitoliSummaryEuro(jackTotal);
  if (figliTotalElement) figliTotalElement.textContent = formatTitoliSummaryEuro(figliTotal);
  if (dateElement) dateElement.textContent = formatTitoliLastReadDate(getTitoliSnapshotDateValue()) || "--";
}

function updateTotals(card) {
  const initialTotal = Number(card.dataset.initialTotal || 0);
  const currentTotal = getTitoliCardCurrentTotal(card);
  const delta = currentTotal - initialTotal;
  const previousTotalElement = card.querySelector(".titoli-total-previous strong");
  const currentTotalElement = card.querySelector(".titoli-total-current strong");
  const deltaElement = card.querySelector(".titoli-total-delta");

  previousTotalElement.textContent = formatEuro(initialTotal);
  currentTotalElement.textContent = formatEuro(currentTotal);
  deltaElement.classList.remove("value-positive", "value-negative", "value-neutral");

  if (delta > 0) {
    deltaElement.textContent = `▲ (+${formatEuro(delta)})`;
    deltaElement.classList.add("value-positive");
  } else if (delta < 0) {
    deltaElement.textContent = `▼ (${formatEuro(delta)})`;
    deltaElement.classList.add("value-negative");
  } else {
    deltaElement.textContent = "";
    deltaElement.classList.add("value-neutral");
  }

  updateTitoliGrandTotal();
}

function updateTitoliDossierTotals(card) {
  updateTotals(card);
}

function getTitoliSnapshotDateValue() {
  return String(titoliSnapshotDateInput?.value || "").trim();
}

function roundMoney(value) {
  return Math.round((Number(value) + Number.EPSILON) * 100) / 100;
}

function formatTitoliLastReadDate(snapshotDate) {
  const date = new Date(`${snapshotDate}T00:00:00`);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("it-IT");
}

function setTitoliCardLastReadDate(card, snapshotDate) {
  const title = card.querySelector(".titoli-dossier-header h2");
  if (!title) return;

  let dateElement = title.querySelector(".titoli-dossier-title-date");
  if (!dateElement) {
    dateElement = document.createElement("span");
    dateElement.className = "titoli-dossier-title-date";
    title.appendChild(dateElement);
  }

  const formattedDate = formatTitoliLastReadDate(snapshotDate);
  dateElement.textContent = formattedDate ? ` (${formattedDate})` : "";
}

function buildTitoliPortfolioRowsForCard(card, snapshotDate) {
  const dossierId = String(card?.dataset?.dossierId || "").trim().toUpperCase();
  const rows = [];
  let total = 0;

  if (!snapshotDate || !dossierId) {
    return { dossierId, rows, total };
  }

  card.querySelectorAll(".titoli-market-input").forEach((input) => {
    const isin = String(input.dataset.assetIsin || "").trim().toUpperCase();
    const assetName = String(input.dataset.assetName || "").trim();
    const marketValue = parseTitoliValue(input.value);

    if (!isin || marketValue === null) return;

    const roundedMarketValue = roundMoney(marketValue);

    rows.push({
      snapshot_date: snapshotDate,
      dossier_id: dossierId,
      isin,
      asset_name: assetName,
      market_value: roundedMarketValue,
      note: "",
    });
    total += roundedMarketValue;
  });

  return { dossierId, rows, total: roundMoney(total) };
}

function isMissingInvestmentConstraintError(error) {
  const message = String(error?.message || "").toLowerCase();
  return (
    error?.code === "42P10" ||
    message.includes("no unique") ||
    message.includes("no exclusion constraint") ||
    message.includes("on conflict")
  );
}

async function saveInvestmentSnapshot(snapshotDate, dossierId, total) {
  const roundedTotal = roundMoney(total);
  const configs = [
    { dossierColumn: "dossier_id", valueColumn: "value" },
    { dossierColumn: "account_id", valueColumn: "value" },
    { dossierColumn: "dossier_id", valueColumn: "total_value" },
    { dossierColumn: "account_id", valueColumn: "total_value" },
    { dossierColumn: "dossier_id", valueColumn: "market_value" },
    { dossierColumn: "account_id", valueColumn: "market_value" },
  ];
  let lastError = null;

  for (const config of configs) {
    const payload = {
      snapshot_date: snapshotDate,
      [config.dossierColumn]: dossierId,
      [config.valueColumn]: roundedTotal,
    };
    const conflictTarget = `snapshot_date,${config.dossierColumn}`;
    const upsertResult = await supabaseClient
      .from("investments_snapshots")
      .upsert(payload, { onConflict: conflictTarget });

    if (!upsertResult.error) {
      console.log("esito investments_snapshots", "upsert", config);
      return { method: "upsert", config };
    }

    lastError = upsertResult.error;

    if (!isMissingInvestmentConstraintError(upsertResult.error)) {
      continue;
    }

    const selectResult = await supabaseClient
      .from("investments_snapshots")
      .select("id")
      .eq("snapshot_date", snapshotDate)
      .eq(config.dossierColumn, dossierId)
      .limit(1);

    if (selectResult.error) {
      lastError = selectResult.error;
      continue;
    }

    const existingId = selectResult.data?.[0]?.id;
    const writeResult = existingId
      ? await supabaseClient.from("investments_snapshots").update(payload).eq("id", existingId)
      : await supabaseClient.from("investments_snapshots").insert(payload);

    if (!writeResult.error) {
      console.log("esito investments_snapshots", existingId ? "update" : "insert", config);
      return { method: existingId ? "update" : "insert", config };
    }

    lastError = writeResult.error;
  }

  throw lastError || new Error("Impossibile salvare investments_snapshots.");
}

async function saveTitoliDossier(card, button) {
  const snapshotDate = getTitoliSnapshotDateValue();
  const { dossierId, rows, total } = buildTitoliPortfolioRowsForCard(card, snapshotDate);

  if (!snapshotDate) {
    alert("Seleziona una data snapshot valida.");
    return;
  }

  if (!dossierId) {
    alert("Dossier non valido: dossier_id mancante.");
    return;
  }

  if (!rows.length) {
    alert("Nessun titolo valido da salvare per questo dossier.");
    return;
  }

  console.log("saving dossier", dossierId);
  console.log("numero righe portfolio inviate", rows.length);
  console.log("totale dossier inviato", total);
  console.log("totale dossier arrotondato inviato", roundMoney(total));

  const originalText = button.textContent;
  button.disabled = true;
  button.textContent = "Salvataggio...";

  try {
    const portfolioResult = await supabaseClient.from("portfolio_snapshots").upsert(rows, {
      onConflict: "snapshot_date,dossier_id,isin",
    });

    console.log("esito portfolio_snapshots", portfolioResult);

    if (portfolioResult.error) {
      throw portfolioResult.error;
    }

    const investmentResult = await saveInvestmentSnapshot(snapshotDate, dossierId, total);
    console.log("esito investments_snapshots", investmentResult);

    card.dataset.initialTotal = String(total);
    updateTotals(card);
    setTitoliCardLastReadDate(card, snapshotDate);

    button.textContent = "Salvato";
    window.setTimeout(() => {
      button.textContent = originalText;
      button.disabled = false;
    }, 1200);
  } catch (error) {
    console.error("Errore salvataggio dossier titoli:", {
      dossierId,
      snapshotDate,
      portfolioRows: rows,
      total,
      error,
    });
    button.textContent = originalText;
    button.disabled = false;
    alert(`Errore salvataggio dossier: ${error.message || error}`);
  }
}

async function saveAllTitoliDossiers(button) {
  const originalText = button.textContent;
  const cards = Array.from(titoliInsertRoot.querySelectorAll(".titoli-dossier-card"));

  button.disabled = true;
  button.textContent = "Salvataggio...";

  try {
    if (!cards.length) {
      alert("Nessun dossier disponibile da salvare.");
      return;
    }

    for (const card of cards) {
      const saveButton = card.querySelector("[data-titoli-save-placeholder]");
      await saveTitoliDossier(card, saveButton || button);
    }

    button.textContent = "Salvato";
  } finally {
    window.setTimeout(() => {
      button.textContent = originalText || "Salva tutto";
      button.disabled = false;
    }, 1200);
  }
}

function createTitoliTotalsBar() {
  const totalsBar = document.createElement("div");
  const previousTotal = document.createElement("div");
  const currentTotal = document.createElement("div");
  const previousValue = document.createElement("strong");
  const currentValue = document.createElement("strong");
  const deltaValue = document.createElement("span");

  totalsBar.className = "titoli-totals-bar";
  previousTotal.className = "titoli-total-previous";
  currentTotal.className = "titoli-total-current";
  deltaValue.className = "titoli-total-delta value-neutral";

  previousTotal.appendChild(previousValue);
  currentTotal.appendChild(currentValue);
  currentTotal.appendChild(deltaValue);
  totalsBar.appendChild(previousTotal);
  totalsBar.appendChild(currentTotal);

  return totalsBar;
}

function createTitoliAssetRow(asset, dossierId, latestSnapshot, card) {
  const assetRow = document.createElement("div");
  const assetInfo = document.createElement("div");
  const assetName = document.createElement("div");
  const marketInput = document.createElement("input");
  const assetId = getTitoliAssetId(asset);
  const assetLabel = getTitoliAssetName(asset);
  const assetIsin = getTitoliAssetIsin(asset);
  const latestValue = latestSnapshot ? parseTitoliValue(getTitoliSnapshotValue(latestSnapshot)) : 0;

  assetRow.className = "titoli-asset-row";
  assetInfo.className = "titoli-asset-info";
  assetName.className = "titoli-asset-name";
  marketInput.className = "titoli-market-input";
  marketInput.type = "text";
  marketInput.inputMode = "decimal";
  marketInput.placeholder = "0,00";
  marketInput.dataset.assetId = assetId;
  marketInput.dataset.assetName = assetLabel;
  marketInput.dataset.assetIsin = assetIsin.trim().toUpperCase();
  marketInput.dataset.dossierId = dossierId;
  marketInput.setAttribute("aria-label", `Valore di mercato ${assetLabel}`);

  if (latestSnapshot && latestValue !== null) {
    marketInput.value = formatTitoliValue(latestValue);
  }

  marketInput.addEventListener("input", () => updateTotals(card));
  marketInput.addEventListener("blur", () => {
    formatTitoliMarketInput(marketInput);
    updateTotals(card);
  });

  assetName.textContent = assetLabel || "Titolo senza nome";

  assetInfo.appendChild(assetName);
  assetRow.appendChild(assetInfo);
  assetRow.appendChild(marketInput);

  return { initialValue: latestSnapshot ? latestValue ?? 0 : 0, row: assetRow };
}

function normalizeImportHeader(value) {
  return String(value ?? "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
}

function findHeaderRow(rows) {
  for (let index = 0; index < rows.length; index += 1) {
    const cells = (rows[index] ?? []).map(normalizeImportHeader);
    const isinIndex = cells.findIndex((cell) => cell === "isin" || cell.includes("isin"));
    const valueIndex = cells.findIndex((cell) => cell === "valore di mercato" || cell.includes("valore di mercato"));

    if (isinIndex >= 0 && valueIndex >= 0) {
      return { headerIndex: index, isinIndex, valueIndex };
    }
  }

  return null;
}

function handleImportFile(file, card) {
  if (!window.XLSX) {
    alert("Import Excel non disponibile: libreria XLSX non caricata.");
    return;
  }

  const reader = new FileReader();

  reader.addEventListener("load", (event) => {
    try {
      const data = new Uint8Array(event.target.result);
      const workbook = window.XLSX.read(data, { type: "array" });
      const firstSheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[firstSheetName];
      const rows = window.XLSX.utils.sheet_to_json(worksheet, { header: 1, defval: "" });
      const headerInfo = findHeaderRow(rows);

      if (!headerInfo) {
        throw new Error("Header non trovato: servono colonne ISIN e Valore di mercato.");
      }

      const { headerIndex, isinIndex, valueIndex } = headerInfo;
      const inputsByIsin = new Map();
      let updatedCount = 0;

      card.querySelectorAll(".titoli-market-input[data-asset-isin]").forEach((input) => {
        const isin = String(input.dataset.assetIsin || "").trim().toUpperCase();
        if (isin) inputsByIsin.set(isin, input);
      });

      for (let rowIndex = headerIndex + 1; rowIndex < rows.length; rowIndex += 1) {
        const row = rows[rowIndex] ?? [];
        const isin = String(row[isinIndex] ?? "").trim().toUpperCase();
        if (!isin) continue;

        const input = inputsByIsin.get(isin);
        if (!input) continue;

        const parsedValue = parseTitoliValue(row[valueIndex]);
        if (parsedValue === null) continue;

        input.value = formatTitoliValue(parsedValue);
        updatedCount += 1;
      }

      updateTotals(card);

      if (updatedCount === 0) {
        alert("Import completato, ma nessun ISIN del file corrisponde ai titoli del dossier.");
      }
    } catch (error) {
      alert(error.message || "Errore durante import Excel.");
    }
  });

  reader.readAsArrayBuffer(file);
}

function bindImportButtons(rootElement) {
  rootElement.querySelectorAll("[data-titoli-import-button]").forEach((button) => {
    if (button.dataset.importBound === "true") return;
    button.dataset.importBound = "true";

    const card = button.closest(".titoli-dossier-card");
    const fileInput = card?.querySelector("[data-titoli-import-input]");
    if (!card || !fileInput) return;

    button.addEventListener("click", () => fileInput.click());
    fileInput.addEventListener("change", () => {
      const file = fileInput.files?.[0];
      if (!file) return;
      handleImportFile(file, card);
      fileInput.value = "";
    });
  });
}

function bindTitoliSavePlaceholders(rootElement) {
  rootElement.querySelectorAll("[data-titoli-save-placeholder]").forEach((button) => {
    if (button.dataset.saveBound === "true") return;
    button.dataset.saveBound = "true";
    button.addEventListener("click", () => {
      if (button.dataset.titoliSavePlaceholder === "all") {
        saveAllTitoliDossiers(button);
        return;
      }

      if (button.dataset.titoliSavePlaceholder !== "all") {
        const card = button.closest(".titoli-dossier-card");
        if (card) {
          saveTitoliDossier(card, button);
          return;
        }
      }

      alert("Salvataggio non ancora implementato");
    });
  });
}

function createTitoliDossierHeader(dossier, dossierIndex, latestSnapshotDates) {
  const header = document.createElement("div");
  const title = document.createElement("h2");
  const actions = document.createElement("div");
  const dossierId = getTitoliDossierId(dossier);
  const latestDate = latestSnapshotDates.get(dossierId)?.formattedDate;

  header.className = "titoli-dossier-header";
  actions.className = "titoli-dossier-actions";
  title.textContent = getTitoliDossierLabel(dossier);

  if (latestDate) {
    const dateElement = document.createElement("span");
    dateElement.className = "titoli-dossier-title-date";
    dateElement.textContent = ` (${latestDate})`;
    title.appendChild(dateElement);
  }

  if (getTitoliDossierImportEnabled(dossier)) {
    const importInput = document.createElement("input");
    const importButton = document.createElement("button");

    importInput.className = "titoli-import-input";
    importInput.type = "file";
    importInput.accept = ".xls,.xlsx";
    importInput.dataset.titoliImportInput = String(dossierIndex);
    importButton.className = "titoli-action-button titoli-import-button";
    importButton.type = "button";
    importButton.textContent = "Import";
    importButton.dataset.titoliImportButton = String(dossierIndex);

    actions.appendChild(importInput);
    actions.appendChild(importButton);
  }

  header.appendChild(title);
  header.appendChild(actions);

  return header;
}

function getTitoliDossierSummaryGroup(dossier) {
  const dossierKeys = [
    getTitoliDossierId(dossier),
    getTitoliDossierLabel(dossier),
  ].map((key) => String(key || "").trim().toUpperCase());

  if (dossierKeys.some((key) => ["JACK ADV+", "JACK MAIN"].includes(key))) return "jack";
  if (dossierKeys.some((key) => ["SIMONE", "ERICA"].includes(key))) return "figli";

  const type = String(getFirstDefined(dossier, ["type", "tipo"], "")).trim().toUpperCase();
  if (type === "ADULT") return "jack";
  if (type === "CHILD") return "figli";

  return "";
}

function createTitoliSummaryIcon(paths) {
  const icon = document.createElement("span");
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");

  icon.className = "titoli-grand-total-icon";
  icon.setAttribute("aria-hidden", "true");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("focusable", "false");

  paths.forEach((pathData) => {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", pathData);
    svg.appendChild(path);
  });

  icon.appendChild(svg);
  return icon;
}

function createTitoliGrandTotalSummary() {
  const summary = document.createElement("article");
  const content = document.createElement("div");
  const dateGroup = document.createElement("div");
  const dateIcon = createTitoliSummaryIcon([
    "M8 2v4",
    "M16 2v4",
    "M3.5 9h17",
    "M5.5 4h13a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z",
  ]);
  const date = document.createElement("span");
  const totalGroup = document.createElement("div");
  const value = document.createElement("strong");
  const jackSplit = document.createElement("div");
  const figliSplit = document.createElement("div");
  const jackIcon = createTitoliSummaryIcon([
    "M20 21a8 8 0 0 0-16 0",
    "M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z",
  ]);
  const figliIcon = createTitoliSummaryIcon([
    "M16 20a6 6 0 0 0-12 0",
    "M10 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z",
    "M22 20a5 5 0 0 0-6-4.9",
    "M16 4.4a3.5 3.5 0 0 1 0 6.8",
  ]);
  const jackLabel = document.createElement("span");
  const figliLabel = document.createElement("span");
  const jackValue = document.createElement("strong");
  const figliValue = document.createElement("strong");

  summary.className = "titoli-grand-total";
  content.className = "titoli-grand-total-content";
  dateGroup.className = "titoli-grand-total-item titoli-grand-total-date-item";
  date.className = "titoli-grand-total-date";
  totalGroup.className = "titoli-grand-total-item titoli-grand-total-main";
  value.className = "titoli-grand-total-value";
  jackSplit.className = "titoli-grand-total-item titoli-grand-total-split";
  figliSplit.className = "titoli-grand-total-item titoli-grand-total-split";
  date.dataset.titoliGrandTotalDate = "true";
  date.textContent = formatTitoliLastReadDate(getTitoliSnapshotDateValue()) || "--";
  value.dataset.titoliGrandTotal = "true";
  value.textContent = formatTitoliSummaryEuro(0);
  jackLabel.textContent = "Jack";
  figliLabel.textContent = "Figli";
  jackValue.dataset.titoliGrandTotalJack = "true";
  figliValue.dataset.titoliGrandTotalFigli = "true";
  jackValue.textContent = formatTitoliSummaryEuro(0);
  figliValue.textContent = formatTitoliSummaryEuro(0);

  dateGroup.appendChild(dateIcon);
  dateGroup.appendChild(date);
  totalGroup.appendChild(value);
  jackSplit.appendChild(jackLabel);
  jackSplit.insertBefore(jackIcon, jackLabel);
  jackSplit.appendChild(jackValue);
  figliSplit.appendChild(figliLabel);
  figliSplit.insertBefore(figliIcon, figliLabel);
  figliSplit.appendChild(figliValue);
  content.appendChild(dateGroup);
  content.appendChild(totalGroup);
  content.appendChild(jackSplit);
  content.appendChild(figliSplit);
  summary.appendChild(content);

  return summary;
}

function renderTitoliInsertCards(dossiers, assets, snapshots) {
  const activeDossiers = dossiers.filter(isTitoliDossierActive).sort(sortTitoliDossiers);
  const activeAssets = assets.filter(isTitoliAssetActive).sort(sortTitoliAssets);
  const latestSnapshots = buildLatestTitoliSnapshots(snapshots);
  const latestSnapshotDates = buildLatestTitoliSnapshotDates(snapshots);
  const assetsByDossier = new Map();
  const cardsByDossier = new Map();

  activeAssets.forEach((asset) => {
    const dossierId = getTitoliAssetDossierId(asset);
    if (!assetsByDossier.has(dossierId)) {
      assetsByDossier.set(dossierId, []);
    }
    assetsByDossier.get(dossierId).push(asset);
  });

  titoliInsertRoot.textContent = "";
  document.querySelector(".titoli-grand-total")?.remove();

  if (!activeDossiers.length) {
    renderTitoliInsertState("empty-state", "Nessun dossier attivo trovato.");
    return;
  }

  const mainLayout = document.createElement("div");
  const leftColumn = document.createElement("div");
  const rightColumn = document.createElement("div");
  const bottomLayout = document.createElement("div");
  const grandTotalSummary = createTitoliGrandTotalSummary();
  const saveAllContainer = document.createElement("div");
  const saveAllButton = document.createElement("button");

  mainLayout.className = "titoli-main-layout";
  leftColumn.className = "titoli-col-left";
  rightColumn.className = "titoli-col-right";
  bottomLayout.className = "titoli-bottom-layout";
  saveAllContainer.className = "titoli-save-all-container";
  saveAllButton.className = "titoli-action-button";
  saveAllButton.type = "button";
  saveAllButton.textContent = "Salva tutto";
  saveAllButton.dataset.titoliSavePlaceholder = "all";

  const leftDossier = activeDossiers.find(dossier => getTitoliDossierId(dossier) === "JACK_ADV_8145340")
    ?? activeDossiers[0];
  const rightDossierIds = ["SIMONE_ADV_487853", "ERICA_ADV_488271", "JACK_MAIN_02830148"];

  activeDossiers.forEach((dossier, dossierIndex) => {
    const dossierId = getTitoliDossierId(dossier);
    const dossierAssets = assetsByDossier.get(dossierId) ?? [];
    const card = document.createElement("article");
    const body = document.createElement("div");
    const list = document.createElement("div");
    const totalsBar = createTitoliTotalsBar();
    const saveRow = document.createElement("div");
    const saveButton = document.createElement("button");
    let initialTotal = 0;

    card.className = "titoli-dossier-card";
    card.dataset.dossierIndex = String(dossierIndex);
    card.dataset.dossierId = dossierId;
    card.dataset.dossierSummaryGroup = getTitoliDossierSummaryGroup(dossier);
    body.className = "titoli-dossier-body";
    body.classList.toggle("two-columns", dossier === leftDossier);
    list.className = "titoli-assets-list";
    saveRow.className = "titoli-save-row";
    saveButton.className = "titoli-action-button";
    saveButton.type = "button";
    saveButton.textContent = "Salva";
    saveButton.dataset.titoliSavePlaceholder = dossierId;

    card.appendChild(createTitoliDossierHeader(dossier, dossierIndex, latestSnapshotDates));

    if (dossierAssets.length) {
      dossierAssets.forEach((asset) => {
        const latestSnapshot = findLatestTitoliSnapshot(asset, dossierId, latestSnapshots);
        const { initialValue, row } = createTitoliAssetRow(asset, dossierId, latestSnapshot, card);
        initialTotal += initialValue;
        list.appendChild(row);
      });
    } else {
      const emptyRow = document.createElement("div");
      emptyRow.className = "titoli-empty-row";
      emptyRow.textContent = "Nessun titolo attivo per questo dossier.";
      list.appendChild(emptyRow);
    }

    card.dataset.initialTotal = String(initialTotal);
    body.appendChild(list);
    body.appendChild(totalsBar);
    saveRow.appendChild(saveButton);
    body.appendChild(saveRow);
    card.appendChild(body);

    if (dossier === leftDossier) {
      leftColumn.appendChild(card);
    } else {
      cardsByDossier.set(dossierId, card);
    }

    updateTotals(card);
  });

  for (const dossierId of rightDossierIds) {
    const card = cardsByDossier.get(dossierId);
    if (!card) continue;
    bottomLayout.appendChild(card);
    cardsByDossier.delete(dossierId);
  }
  for (const card of cardsByDossier.values()) bottomLayout.appendChild(card);

  rightColumn.appendChild(bottomLayout);
  mainLayout.appendChild(leftColumn);
  mainLayout.appendChild(rightColumn);
  titoliWeekPicker?.closest(".titoli-week-card")?.before(grandTotalSummary);
  titoliInsertRoot.appendChild(mainLayout);
  saveAllContainer.appendChild(saveAllButton);
  titoliInsertRoot.appendChild(saveAllContainer);
  updateTitoliGrandTotal();
  bindImportButtons(titoliInsertRoot);
  bindTitoliSavePlaceholders(titoliInsertRoot);
}

async function loadTitoliInsertReadOnly() {
  if (!supabaseClient) {
    renderTitoliInsertState("error-state", "Credenziali Supabase mancanti.");
    return;
  }

  renderTitoliInsertState("loading-state", "Caricamento titoli...", true);

  try {
    const [dossiersResult, assetsResult, snapshotsResult] = await Promise.all([
      supabaseClient.from("dossiers").select("*"),
      supabaseClient.from("portfolio_assets").select("*"),
      fetchAllTitoliPortfolioSnapshots().then((data) => ({ data, error: null })),
    ]);

    if (dossiersResult.error) {
      renderTitoliInsertState("error-state", `Errore lettura dossier: ${dossiersResult.error.message}`);
      return;
    }

    if (assetsResult.error) {
      renderTitoliInsertState("error-state", `Errore lettura titoli: ${assetsResult.error.message}`);
      return;
    }

    if (snapshotsResult.error) {
      renderTitoliInsertState("error-state", `Errore lettura snapshot titoli: ${snapshotsResult.error.message}`);
      return;
    }

    renderTitoliInsertCards(dossiersResult.data ?? [], assetsResult.data ?? [], snapshotsResult.data ?? []);
  } catch (error) {
    renderTitoliInsertState("error-state", `Errore lettura titoli: ${error.message}`);
  }
}

function initTitoliInsertPage() {
  titoliSelectedDate = new Date();
  renderTitoliWeekPicker();
  loadTitoliInsertReadOnly();
}

function setTitoliChartState(message, type = "info") {
  if (!titoliChartStateElement) return;

  titoliChartStateElement.textContent = message || "";
  titoliChartStateElement.className = `dashboard-chart-state ${message ? "is-visible" : ""} ${type ? `is-${type}` : ""}`;
}

function syncTitoliModeButtons() {
  if (!titoliChartToggle) return;

  titoliChartToggle.querySelectorAll("[data-titoli-mode]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.titoliMode === titoliState.mode);
  });
}

function syncTitoliSeriesPanel() {
  if (titoliSeriesPanel) {
    titoliSeriesPanel.classList.toggle("is-hidden", !titoliState.seriesPanelOpen);
    titoliSeriesPanel.setAttribute("aria-hidden", titoliState.seriesPanelOpen ? "false" : "true");
  }

  if (titoliSeriesToggleButton) {
    titoliSeriesToggleButton.classList.toggle("is-active", titoliState.seriesPanelOpen);
    titoliSeriesToggleButton.setAttribute("aria-expanded", titoliState.seriesPanelOpen ? "true" : "false");
  }
}

function syncTitoliPageControls() {
  syncTitoliModeButtons();
  syncTitoliSeriesPanel();

  const availableSeries = getVisibleTitoliSeries().length;
  const minDate = titoliState.chartMeta?.minDate || titoliState.normalized?.minDate || "";
  const maxDate = titoliState.chartMeta?.maxDate || titoliState.normalized?.maxDate || "";
  const rangeLabel = minDate && maxDate ? `${formatTitoliDisplayDate(minDate)} - ${formatTitoliDisplayDate(maxDate)}` : "—";

  if (titoliChartSubtitle) titoliChartSubtitle.textContent = `${availableSeries || 0} serie selezionate · ${rangeLabel}`;
  if (titoliChartRangeElement) {
    const pointCount = titoliState.chartMeta?.pointCount || 0;
    titoliChartRangeElement.textContent = availableSeries ? `${availableSeries} linee · ${pointCount} punti` : "— linee · — punti";
  }
  if (titoliChartPresetSelect) {
    const wantedPreset = titoliState.range.preset || "last3";
    const hasPreset = Array.from(titoliChartPresetSelect.options || []).some((option) => option.value === wantedPreset);
    titoliChartPresetSelect.value = hasPreset ? wantedPreset : "all";
  }
  if (titoliChartFromInput) titoliChartFromInput.value = titoliState.range.start ? titoliState.range.start.slice(0, 7) : "";
  if (titoliChartToInput) titoliChartToInput.value = titoliState.range.end ? titoliState.range.end.slice(0, 7) : "";
  if (titoliSeriesSearchInput) titoliSeriesSearchInput.value = titoliState.seriesSearch || "";
  if (titoliSeriesList && !titoliSeriesList.children.length) {
    titoliSeriesList.innerHTML = '<div class="dossier-series-empty">Nessuna serie caricata.</div>';
  }
}

function normalizeTitoliId(value) {
  return String(value || "").trim().toUpperCase();
}

function getTitoliBasisDate(event) {
  return normalizeDashboardISODate(getFirstDefined(event, ["effective_date", "date", "data"], ""));
}

function getTitoliBasisDossierId(event) {
  return normalizeTitoliId(getFirstDefined(event, ["dossier_id", "account_id", "dossier", "account"], ""));
}

function getTitoliBasisIsin(event) {
  return normalizeTitoliId(getFirstDefined(event, ["isin"], ""));
}

function getTitoliBasisAmount(event) {
  return parseTitoliValue(getFirstDefined(event, ["cost_basis", "amount", "value", "importo", "market_value"], null));
}

function getTitoliSeriesKey(dossierId, isin) {
  return `${normalizeTitoliId(dossierId)}|${normalizeTitoliId(isin)}`;
}

function formatTitoliDisplayDate(value) {
  const normalized = normalizeDashboardISODate(value);
  return normalized ? formatDashboardDate(normalized) : "—";
}

function formatTitoliEuroDisplay(value, signed = false) {
  const number = Number(value);
  if (!Number.isFinite(number)) return "—";

  const formatted = new Intl.NumberFormat("it-IT", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    useGrouping: true,
  }).format(Math.abs(number));

  if (!signed) return `${formatted} €`;
  if (number === 0) return `0,00 €`;
  return `${number > 0 ? "+" : "-"}${formatted} €`;
}

function formatTitoliPercentDisplay(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return "—";

  const formatted = new Intl.NumberFormat("it-IT", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Math.abs(number));

  if (number === 0) return "0,00%";
  return `${number > 0 ? "+" : "-"}${formatted}%`;
}

function getTitoliValueClass(value) {
  const number = Number(value);
  if (!Number.isFinite(number) || number === 0) return "value-neutral";
  return number > 0 ? "value-positive" : "value-negative";
}

function formatTitoliPercentAxis(value) {
  return formatDashboardPctAxis(value);
}

function formatTitoliPercentTooltip(value) {
  return formatDashboardPctValue(value);
}

function escapeTitoliHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getTitoliMonthName(dateIso) {
  const date = parseDashboardISODate(dateIso);
  if (!date) return "";
  const label = date.toLocaleDateString("it-IT", { month: "long", year: "numeric" });
  return label.charAt(0).toUpperCase() + label.slice(1);
}

function buildTitoliBasisMap(basisEvents) {
  const basisMap = new Map();

  (basisEvents || []).forEach((event) => {
    const dateIso = getTitoliBasisDate(event);
    const dossierId = getTitoliBasisDossierId(event);
    const isin = getTitoliBasisIsin(event);
    const amount = getTitoliBasisAmount(event);
    if (!dateIso || !dossierId || !isin || amount === null) return;

    const key = getTitoliSeriesKey(dossierId, isin);
    if (!basisMap.has(key)) basisMap.set(key, []);
    basisMap.get(key).push({ dateIso, amount });
  });

  basisMap.forEach((events) => {
    events.sort((first, second) => first.dateIso.localeCompare(second.dateIso));
  });

  return basisMap;
}

function computeTitoliBasisAtDate(basisMap, seriesKey, snapshotDate, includeSameDay = true) {
  const events = basisMap.get(seriesKey) || [];
  let basis = null;

  events.forEach((event) => {
    if (event.dateIso < snapshotDate || (includeSameDay && event.dateIso === snapshotDate)) {
      basis = event.amount;
    }
  });

  return basis;
}

function normalizeTitoliData({ dossiers, assets, snapshots, basisEvents, basisAvailable, profileMap }) {
  const activeDossiers = (dossiers || [])
    .filter(isTitoliDossierActive)
    .sort(sortTitoliDossiers)
    .map((dossier) => ({
      id: normalizeTitoliId(getTitoliDossierId(dossier)),
      label: getTitoliDossierLabel(dossier),
      order: getTitoliDossierOrder(dossier),
      raw: dossier,
    }))
    .filter((dossier) => dossier.id);

  const dossierById = new Map(activeDossiers.map((dossier) => [dossier.id, dossier]));
  const assetMetaByKey = new Map();

  (assets || []).forEach((asset) => {
    const dossierId = normalizeTitoliId(getTitoliAssetDossierId(asset));
    const isin = normalizeTitoliId(getTitoliAssetIsin(asset));
    if (!dossierId || !isin) return;

    assetMetaByKey.set(getTitoliSeriesKey(dossierId, isin), {
      name: getTitoliAssetName(asset),
      isClosed: getFirstDefined(asset, ["is_closed"], false) === true,
      closedDate: asset.closed_date || "",
      visible: getFirstDefined(asset, ["visible"], true) !== false,
    });
  });

  const basisMap = buildTitoliBasisMap(basisEvents);
  const seriesByKey = new Map();
  let minDate = "";
  let maxDate = "";

  (snapshots || []).forEach((snapshot) => {
    const dateIso = normalizeDashboardISODate(getTitoliSnapshotDate(snapshot));
    const dossierId = normalizeTitoliId(getTitoliSnapshotDossierId(snapshot));
    const isin = normalizeTitoliId(getTitoliSnapshotIsin(snapshot));
    const value = parseTitoliValue(getTitoliSnapshotValue(snapshot));
    if (!dateIso || !dossierId || !isin || value === null) return;
    if (dossierById.size && !dossierById.has(dossierId)) return;

    const key = getTitoliSeriesKey(dossierId, isin);
    const assetMeta = assetMetaByKey.get(key);
    const profile = profileMap?.get(isin) || null;
    const snapshotName = String(getFirstDefined(snapshot, ["asset_name", "name", "titolo"], "") || "").trim();
    const name = snapshotName || assetMeta?.name || isin;

    if (!seriesByKey.has(key)) {
      seriesByKey.set(key, {
        key,
        dossierId,
        dossierLabel: dossierById.get(dossierId)?.label || dossierId,
        isin,
        name,
        rows: [],
        profile,
        visible: assetMeta ? assetMeta.visible : true,
        isClosed: assetMeta?.isClosed === true,
        closedDate: assetMeta?.closedDate || "",
      });
    }

    const series = seriesByKey.get(key);
    if (snapshotName) series.name = snapshotName;
    series.rows.push({ dateIso, value });

    minDate = !minDate || dateIso < minDate ? dateIso : minDate;
    maxDate = !maxDate || dateIso > maxDate ? dateIso : maxDate;
  });

  const allSeries = Array.from(seriesByKey.values())
    .map((series) => {
      series.rows.sort((first, second) => first.dateIso.localeCompare(second.dateIso));
      let previousValue = null;
      let previousBasis = null;

      series.rows = series.rows.map((row) => {
        const outsideHolding = isPortfolioPositionClosedAt(
          { is_closed: series.isClosed, closed_date: series.closedDate },
          row.dateIso,
        );
        const onClosureDate = outsideHolding && row.dateIso === series.closedDate;
        // The closure-day quote is an observation of the holding before the sale.
        const basis = outsideHolding && !onClosureDate
          ? NaN
          : computeTitoliBasisAtDate(basisMap, series.key, row.dateIso, !onClosureDate);
        const deltaBasis = Number.isFinite(basis) ? row.value - basis : NaN;
        const pctBasis = Number.isFinite(basis) && basis > 0 ? (deltaBasis / basis) * 100 : NaN;
        const deltaPrev = Number.isFinite(previousValue) ? row.value - previousValue : NaN;
        const basisChanged = Number.isFinite(previousBasis) && Number.isFinite(basis) && basis !== previousBasis;
        previousValue = row.value;
        previousBasis = basis;

        return {
          ...row,
          outsideHolding,
          onClosureDate,
          costBasis: Number.isFinite(basis) ? basis : NaN,
          deltaBasis,
          pctBasis,
          pct: pctBasis,
          deltaPrev,
          basisChanged,
          profile: series.profile || null,
        };
      });

      return series;
    })
    .sort((first, second) => {
      const dossierDiff = (dossierById.get(first.dossierId)?.order ?? Number.MAX_SAFE_INTEGER) - (dossierById.get(second.dossierId)?.order ?? Number.MAX_SAFE_INTEGER);
      if (dossierDiff !== 0) return dossierDiff;
      return first.name.localeCompare(second.name, "it");
    });

  const seriesByDossier = new Map();
  allSeries.forEach((series) => {
    if (!seriesByDossier.has(series.dossierId)) seriesByDossier.set(series.dossierId, []);
    seriesByDossier.get(series.dossierId).push(series);
  });

  return {
    dossiers: activeDossiers.filter((dossier) => seriesByDossier.has(dossier.id)),
    seriesByDossier,
    allSeries,
    minDate,
    maxDate,
    basisAvailable,
    profileMap: profileMap || new Map(),
    columns: {
      snapshots: ["snapshot_date/date/data", "dossier_id/account_id", "isin", "asset_name", "market_value/value/total_value"],
      assets: ["dossier_id/account_id", "isin", "asset_name/name", "visible", "is_closed"],
      dossiers: ["account_id/dossier_id/id", "label/name", "order/ordine/sort_order"],
      basis: ["effective_date/date/data", "dossier_id/account_id", "isin", "cost_basis/amount/value/importo"],
      profiles: ["isin", "asset_class", "real_type", "finance_category"],
    },
  };
}

function debugTitoliTargetSnapshotLoad(snapshots, normalized) {
  const targetDate = "2026-05-12";
  const targetMonth = "2026-05";
  const targetDossierId = "JACK_ADV_8145340";
  const targetIsin = "LU1863263346";
  const targetKey = getTitoliSeriesKey(targetDossierId, targetIsin);
  const targetRawRows = (snapshots || []).filter((snapshot) => (
    normalizeDashboardISODate(getTitoliSnapshotDate(snapshot)) === targetDate &&
    normalizeTitoliId(getTitoliSnapshotDossierId(snapshot)) === targetDossierId &&
    normalizeTitoliId(getTitoliSnapshotIsin(snapshot)) === targetIsin
  ));
  const targetMonthRawRows = (snapshots || []).filter((snapshot) => (
    normalizeDashboardISODate(getTitoliSnapshotDate(snapshot)).slice(0, 7) === targetMonth &&
    normalizeTitoliId(getTitoliSnapshotDossierId(snapshot)) === targetDossierId &&
    normalizeTitoliId(getTitoliSnapshotIsin(snapshot)) === targetIsin
  ));
  const targetSeries = (normalized?.allSeries || []).find((series) => series.key === targetKey);
  const targetMonthRows = (targetSeries?.rows || []).filter((row) => row.dateIso.slice(0, 7) === targetMonth);

  console.debug("[Titoli] debug filtro dossier/titolo/mese:", {
    dossierId: targetDossierId,
    isin: targetIsin,
    month: targetMonth,
    dbRowsForMonthBeforeNormalize: targetMonthRawRows.length,
    rowsAfterDossierTitleMonthFilter: targetMonthRows.length,
  });
  console.debug("[Titoli] debug riga target portfolio_snapshots:", {
    snapshotDate: targetDate,
    dossierId: targetDossierId,
    isin: targetIsin,
    loadedFromDb: targetRawRows.length > 0,
    rawRows: targetRawRows,
    normalizedRow: (targetSeries?.rows || []).find((row) => row.dateIso === targetDate) || null,
  });
}

function getTitoliLatestYearMonth(series) {
  const latest = (series?.rows || []).at(-1);
  const dateIso = latest?.dateIso || titoliState.normalized?.maxDate || "";
  return {
    year: dateIso ? Number(dateIso.slice(0, 4)) : new Date().getFullYear(),
    month: dateIso ? Number(dateIso.slice(5, 7)) : new Date().getMonth() + 1,
  };
}

function filterTitoliHistoryRows(series, selection) {
  const rowsAsc = series?.rows || [];
  const period = selection.period || "month";
  const year = Number(selection.year);
  const month = Number(selection.month);

  return rowsAsc
    .filter((row) => {
      const rowYear = Number(row.dateIso.slice(0, 4));
      const rowMonth = Number(row.dateIso.slice(5, 7));
      const rowMonthIndex = rowYear * 12 + rowMonth;
      const endMonthIndex = year * 12 + month;

      if (period === "year") return rowYear === year;
      if (period === "last3") return rowMonthIndex <= endMonthIndex && rowMonthIndex > endMonthIndex - 3;
      if (period === "last6") return rowMonthIndex <= endMonthIndex && rowMonthIndex > endMonthIndex - 6;
      if (period === "last12") return rowMonthIndex <= endMonthIndex && rowMonthIndex > endMonthIndex - 12;
      return rowYear === year && rowMonth === month;
    })
    .slice()
    .reverse();
}

function getTitoliChartBounds() {
  const dates = [];
  (titoliState.normalized?.allSeries || []).forEach((series) => {
    (series.rows || []).forEach((row) => {
      if (Number.isFinite(row.pct)) dates.push(row.dateIso);
    });
  });

  dates.sort();
  return dates.length ? { min: dates[0], max: dates.at(-1) } : null;
}

function getTitoliMonthStart(monthValue) {
  return monthValue ? `${monthValue}-01` : "";
}

function getTitoliMonthEnd(monthValue) {
  if (!monthValue) return "";
  const date = parseDashboardISODate(`${monthValue}-01`);
  if (!date) return "";
  return formatTitoliDateValue(new Date(date.getFullYear(), date.getMonth() + 1, 0));
}

function shiftTitoliMonth(dateIso, offset) {
  const date = parseDashboardISODate(dateIso);
  if (!date) return "";
  return formatTitoliDateValue(new Date(date.getFullYear(), date.getMonth() + offset, 1));
}

function setTitoliChartRange(start, end, preset = "custom") {
  titoliState.range = { start: start || "", end: end || "", preset };
  syncTitoliPageControls();
}

function applyTitoliChartPreset(preset = "last3") {
  const bounds = getTitoliChartBounds();
  if (!bounds) {
    titoliState.range.preset = preset;
    syncTitoliPageControls();
    refreshTitoliChart();
    return;
  }

  let start = bounds.min;
  const end = bounds.max;

  if (preset === "last3") start = shiftTitoliMonth(end, -2);
  else if (preset === "last6") start = shiftTitoliMonth(end, -5);
  else if (preset === "last12") start = shiftTitoliMonth(end, -11);
  else if (preset === "all") start = bounds.min;

  setTitoliChartRange(start, end, preset);
  refreshTitoliChart();
}

function getTitoliChartRange() {
  const bounds = getTitoliChartBounds();
  if (!bounds) return { start: "", end: "" };

  return {
    start: titoliState.range.start || bounds.min,
    end: titoliState.range.end || bounds.max,
  };
}

function getVisibleTitoliSeries() {
  const allSeries = titoliState.normalized?.allSeries || [];
  return allSeries.filter((series) => titoliState.seriesVisibility[series.key] !== false);
}

function syncTitoliSeriesVisibility() {
  const next = {};
  (titoliState.normalized?.allSeries || []).forEach((series) => {
    next[series.key] = titoliState.seriesVisibility[series.key] !== false;
  });
  titoliState.seriesVisibility = next;
}

function buildTitoliChartPoints(series) {
  const { start, end } = getTitoliChartRange();
  const filteredRows = (series.rows || [])
    .filter((row) => (!row.outsideHolding || row.onClosureDate) && Number.isFinite(row.pct))
    .filter((row) => (!start || row.dateIso >= start) && (!end || row.dateIso <= end));

  if (titoliState.mode === "year") {
    const byYear = new Map();
    filteredRows.forEach((row) => {
      const year = row.dateIso.slice(0, 4);
      const current = byYear.get(year);
      if (!current || row.dateIso > current.dateIso) byYear.set(year, row);
    });
    return Array.from(byYear.entries())
      .sort((first, second) => first[0].localeCompare(second[0]))
      .map(([year, row]) => ({ ...row, labelKey: year }));
  }

  return filteredRows.map((row) => ({ ...row, labelKey: row.dateIso }));
}

function buildTitoliChartModel() {
  const labelsSet = new Set();
  const seriesModels = [];
  const visibleSeries = getVisibleTitoliSeries();
  let minDate = "";
  let maxDate = "";
  let pointCount = 0;

  visibleSeries.forEach((series) => {
    const points = buildTitoliChartPoints(series);
    if (!points.length) return;

    const pointByLabel = new Map();
    points.forEach((point) => {
      labelsSet.add(point.labelKey);
      pointByLabel.set(point.labelKey, point);
      pointCount += 1;
      minDate = !minDate || point.dateIso < minDate ? point.dateIso : minDate;
      maxDate = !maxDate || point.dateIso > maxDate ? point.dateIso : maxDate;
    });

    seriesModels.push({
      key: series.key,
      name: series.name || series.isin,
      dossierLabel: series.dossierLabel,
      pointByLabel,
    });
  });

  const labels = Array.from(labelsSet).sort((first, second) => first.localeCompare(second));
  const chartSeries = seriesModels.map((series) => ({
    key: series.key,
    name: series.name,
    dossierLabel: series.dossierLabel,
    values: labels.map((label) => {
      const point = series.pointByLabel.get(label);
      return point ? point.pct : null;
    }),
    meta: labels.map((label) => series.pointByLabel.get(label) || null),
    pointRadii: labels.map((label) => series.pointByLabel.get(label)?.onClosureDate ? 4 : 0),
    lineWidth: 2,
    spanGaps: false,
  }));

  return { labels, series: chartSeries, minDate, maxDate, pointCount };
}

function clearTitoliChart() {
  if (titoliChart) {
    titoliChart.destroy();
    titoliChart = null;
  }

  if (titoliChartCanvas) {
    const context = titoliChartCanvas.getContext("2d");
    if (context) context.clearRect(0, 0, titoliChartCanvas.width, titoliChartCanvas.height);
  }
}

function refreshTitoliChart() {
  if (!titoliChartCanvas) return;

  const model = buildTitoliChartModel();
  titoliState.chartMeta = {
    minDate: model.minDate,
    maxDate: model.maxDate,
    pointCount: model.pointCount,
  };

  syncTitoliPageControls();

  if (!model.labels.length || !model.series.length || !model.series.some((series) => series.values.some((value) => Number.isFinite(value)))) {
    clearTitoliChart();
    setTitoliChartState("Nessuna serie graficabile per il periodo selezionato.", "empty");
    return;
  }

  const allValues = model.series.flatMap((series) => series.values).filter((value) => Number.isFinite(value));
  const yRange = computeDossierChartRange(allValues);
  const singleSeries = model.series.length === 1;
  clearTitoliChart();
  setTitoliChartState("");

  titoliChart = new DashboardMiniLookerChart({
    canvas: titoliChartCanvas,
    legendEl: null,
    labels: model.labels,
    series: model.series.map((series) => ({
      ...series,
      fillColor: singleSeries ? "rgba(79,125,243,0.18)" : "transparent",
    })),
    yFormat: formatTitoliPercentTooltip,
    yAxisFormat: formatTitoliPercentAxis,
    yTickStep: yRange?.step || calcDashboardPctStep(allValues),
    yTickMax: 6,
    yMin: yRange?.min ?? null,
    yMax: yRange?.max ?? null,
    xLabelFormat: (label) => titoliState.mode === "year" ? String(label) : formatDashboardMonthYearFromISOShort(label),
    xTooltipFormat: (label) => titoliState.mode === "year" ? `Anno ${label}` : formatDashboardDateLongFromISO(label),
    tooltipExtra: (index, context) => {
      const meta = context?.series?.meta?.[index] || null;
      if (!meta) return [];
      return [
        ...(meta.onClosureDate ? ["Rilevazione del titolo nel giorno di chiusura"] : []),
        `Dossier: ${context.series.dossierLabel || "—"}`,
        `Valore rilevato: ${formatTitoliEuroDisplay(meta.value)}`,
        `Carico: ${formatTitoliEuroDisplay(meta.costBasis)}`,
      ];
    },
    tooltipMode: "nearestSeries",
    fill: singleSeries,
    pointRadius: 0,
    pointHoverRadius: 4,
    yZeroLine: { value: 0, color: "rgba(55,65,81,0.35)", width: 1, dash: [4, 4] },
    xLabelWidth: 80,
  });

  titoliChartCanvas.classList.remove("chart-fade");
  void titoliChartCanvas.offsetWidth;
  titoliChartCanvas.classList.add("chart-fade");
}

function createTitoliProfileBadge(value, extraClass = "") {
  const badge = document.createElement("span");
  const label = String(value || "").trim();
  badge.className = `titoli-profile-badge titoli-profile-badge-neutral${extraClass ? ` ${extraClass}` : ""}`;
  badge.textContent = label || "—";
  return badge;
}

function getTitoliProfileType(profile) {
  return String(profile?.asset_class || profile?.real_type || profile?.finance_category || "").trim();
}

function getTitoliProfileTypeBadgeClass(value) {
  const type = String(value || "").trim().toLowerCase();
  if (!type) return "titoli-profile-badge-type-other";
  if (type.includes("etf")) return "titoli-profile-badge-type-etf";
  if (type.includes("fondo") || type.includes("fund")) return "titoli-profile-badge-type-fund";
  if (type.includes("obblig") || type.includes("bond")) return "titoli-profile-badge-type-bond";
  if (type.includes("azion") || type.includes("equity") || type.includes("stock")) return "titoli-profile-badge-type-equity";
  return "titoli-profile-badge-type-other";
}

function createTitoliProfileTypeBadge(profile) {
  const type = getTitoliProfileType(profile);
  return createTitoliProfileBadge(type, getTitoliProfileTypeBadgeClass(type));
}

function renderTitoliHistoryTable(tbody, rows) {
  if (!tbody) return;
  tbody.textContent = "";

  if (!rows.length) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = 7;
    cell.className = "titoli-history-empty";
    cell.textContent = "Nessun dato disponibile.";
    row.appendChild(cell);
    tbody.appendChild(row);
    return;
  }

  let lastMonth = "";
  rows.forEach((item) => {
    const monthKey = item.dateIso.slice(0, 7);
    if (monthKey !== lastMonth) {
      const dividerRow = document.createElement("tr");
      const dividerCell = document.createElement("td");
      dividerRow.className = "dossier-month-divider-row";
      dividerCell.colSpan = 7;
      dividerCell.textContent = getTitoliMonthName(item.dateIso);
      dividerRow.appendChild(dividerCell);
      tbody.appendChild(dividerRow);
      lastMonth = monthKey;
    }

    const row = document.createElement("tr");
    row.classList.toggle("dossier-basis-change-row", item.basisChanged);
    const profile = item.profile || {};
    const cells = [
      { value: [
        formatTitoliDisplayDate(item.dateIso),
        item.onClosureDate ? "(giorno di chiusura)" : item.outsideHolding ? "(dopo la chiusura)" : "",
      ].filter(Boolean).join(" ") },
      { element: createTitoliProfileTypeBadge(profile) },
      { value: formatTitoliEuroDisplay(item.costBasis), numeric: true },
      { value: formatTitoliEuroDisplay(item.value), numeric: true },
      { value: formatTitoliEuroDisplay(item.deltaBasis, true), numeric: true, className: getTitoliValueClass(item.deltaBasis) },
      { value: formatTitoliPercentDisplay(item.pctBasis), numeric: true, className: getTitoliValueClass(item.pctBasis) },
      { value: formatTitoliEuroDisplay(item.deltaPrev, true), numeric: true, className: getTitoliValueClass(item.deltaPrev) },
    ];

    cells.forEach((cellInfo) => {
      const cell = document.createElement("td");
      if (cellInfo.numeric) cell.classList.add("num");
      if (cellInfo.className) cell.classList.add(cellInfo.className);
      if (cellInfo.element) {
        cell.appendChild(cellInfo.element);
      } else {
        cell.textContent = cellInfo.value;
      }
      row.appendChild(cell);
    });

    tbody.appendChild(row);
  });
}

function renderTitoliHistoryCard(card, dossier, seriesList) {
  if (!card) return;

  const safeSeriesList = seriesList || [];
  const defaultSeries = safeSeriesList[0] || null;
  const currentSelection = titoliState.historySelections[dossier.id] || {};
  const selectedSeries = safeSeriesList.find((series) => series.key === currentSelection.seriesKey) || defaultSeries;
  const latest = getTitoliLatestYearMonth(selectedSeries);
  const selection = {
    seriesKey: selectedSeries?.key || "",
    period: currentSelection.period || "month",
    year: Number(currentSelection.year) || latest.year,
    month: Number(currentSelection.month) || latest.month,
  };
  titoliState.historySelections[dossier.id] = selection;

  card.dataset.dossierId = dossier.id;
  const safeDossierLabel = escapeTitoliHtml(dossier.label);
  card.innerHTML = `
    <div class="titoli-history-title"></div>
    <div class="titoli-history-toolbar">
      <div class="titoli-history-filters">
        <select class="chart-input" data-titoli-history-period aria-label="Periodo ${safeDossierLabel}">
          <option value="month">Mese</option>
          <option value="last3">Ultimi 3 mesi</option>
          <option value="last6">Ultimi 6 mesi</option>
          <option value="last12">Ultimi 12 mesi</option>
          <option value="year">Anno intero</option>
        </select>
        <select class="chart-input" data-titoli-history-year aria-label="Anno ${safeDossierLabel}"></select>
        <select class="chart-input" data-titoli-history-month aria-label="Mese ${safeDossierLabel}"></select>
      </div>
      <select class="chart-input titoli-history-title-select" data-titoli-history-series aria-label="Titolo ${safeDossierLabel}"></select>
    </div>
    <div class="dossier-table-wrap titoli-history-table-wrap">
      <table class="transactions-table dossier-table titoli-history-table">
        <thead>
          <tr>
            <th>Data</th>
            <th>Tipo</th>
            <th class="num">Carico</th>
            <th class="num">Totale</th>
            <th class="num">Δ vs Carico</th>
            <th class="num">% vs Carico</th>
            <th class="num">Δ vs Prec</th>
          </tr>
        </thead>
        <tbody></tbody>
      </table>
    </div>
  `;

  const titleElement = card.querySelector(".titoli-history-title");
  const periodSelect = card.querySelector("[data-titoli-history-period]");
  const yearSelect = card.querySelector("[data-titoli-history-year]");
  const monthSelect = card.querySelector("[data-titoli-history-month]");
  const seriesSelect = card.querySelector("[data-titoli-history-series]");
  const tbody = card.querySelector("tbody");

  if (titleElement) titleElement.textContent = dossier.label;

  if (seriesSelect) {
    seriesSelect.innerHTML = safeSeriesList.length
      ? safeSeriesList.map((series) => `<option value="${escapeTitoliHtml(series.key)}">${escapeTitoliHtml(series.name || series.isin)}</option>`).join("")
      : '<option value="">Titolo</option>';
    seriesSelect.value = selection.seriesKey;
  }

  const years = Array.from(new Set((selectedSeries?.rows || []).map((row) => Number(row.dateIso.slice(0, 4)))))
    .filter((year) => Number.isFinite(year))
    .sort((first, second) => second - first);
  if (yearSelect) {
    const finalYears = years.length ? years : [selection.year];
    yearSelect.innerHTML = finalYears.map((year) => `<option value="${year}">${year}</option>`).join("");
    yearSelect.value = String(selection.year);
  }

  const monthNames = ["Gennaio", "Febbraio", "Marzo", "Aprile", "Maggio", "Giugno", "Luglio", "Agosto", "Settembre", "Ottobre", "Novembre", "Dicembre"];
  if (monthSelect) {
    monthSelect.innerHTML = monthNames.map((name, index) => `<option value="${index + 1}">${name}</option>`).join("");
    monthSelect.value = String(selection.month);
    monthSelect.disabled = selection.period === "year";
  }

  if (periodSelect) periodSelect.value = selection.period;
  renderTitoliHistoryTable(tbody, selectedSeries ? filterTitoliHistoryRows(selectedSeries, selection) : []);

  const rerender = () => renderTitoliHistoryCards();
  if (seriesSelect) {
    seriesSelect.addEventListener("change", () => {
      const nextSeries = safeSeriesList.find((series) => series.key === seriesSelect.value) || defaultSeries;
      const latestNext = getTitoliLatestYearMonth(nextSeries);
      titoliState.historySelections[dossier.id] = {
        ...selection,
        seriesKey: seriesSelect.value,
        year: latestNext.year,
        month: latestNext.month,
      };
      rerender();
    });
  }
  if (periodSelect) {
    periodSelect.addEventListener("change", () => {
      titoliState.historySelections[dossier.id] = { ...selection, period: periodSelect.value || "month" };
      rerender();
    });
  }
  if (yearSelect) {
    yearSelect.addEventListener("change", () => {
      titoliState.historySelections[dossier.id] = { ...selection, year: Number(yearSelect.value) || selection.year };
      rerender();
    });
  }
  if (monthSelect) {
    monthSelect.addEventListener("change", () => {
      titoliState.historySelections[dossier.id] = { ...selection, month: Number(monthSelect.value) || selection.month };
      rerender();
    });
  }
}

function renderTitoliEmptyHistoryCard(card, label = "Titoli") {
  if (!card) return;
  const title = card.querySelector(".titoli-history-title");
  const tbody = card.querySelector("tbody");
  if (title) title.textContent = label;
  renderTitoliHistoryTable(tbody, []);
}

function renderTitoliHistoryCards() {
  const cards = Array.from(titoliPageRoot?.querySelectorAll(".titoli-history-card") || []);
  const dossiers = titoliState.normalized?.dossiers || [];

  cards.forEach((card, index) => {
    const dossier = dossiers[index];
    if (!dossier) {
      renderTitoliEmptyHistoryCard(card, card.querySelector(".titoli-history-title")?.textContent || "Titoli");
      return;
    }

    renderTitoliHistoryCard(card, dossier, titoliState.normalized.seriesByDossier.get(dossier.id) || []);
  });
}

function renderTitoliSeriesPanelList() {
  if (!titoliSeriesList) return;
  const query = String(titoliState.seriesSearch || "").trim().toLowerCase();
  const series = (titoliState.normalized?.allSeries || []).filter((item) => {
    if (item.visible === false) return false;
    if (!query) return true;
    return `${item.name} ${item.isin} ${item.dossierLabel}`.toLowerCase().includes(query);
  });

  if (!series.length) {
    titoliSeriesList.innerHTML = '<div class="dossier-series-empty">Nessuna serie trovata.</div>';
    return;
  }

  titoliSeriesList.innerHTML = series.map((item) => `
    <div class="dossier-series-row${item.isClosed ? " is-closed" : ""}">
      <label class="dossier-series-option">
        <input type="checkbox" data-titoli-series-check="${escapeTitoliHtml(item.key)}" ${titoliState.seriesVisibility[item.key] !== false ? "checked" : ""}>
        <span class="dossier-series-name">${escapeTitoliHtml(item.name || item.isin)}${item.isClosed ? " (CHIUSO)" : ""}</span>
      </label>
      <span class="titoli-series-dossier">${escapeTitoliHtml(item.dossierLabel)}</span>
      <button type="button" class="dossier-series-solo" data-titoli-series-solo="${escapeTitoliHtml(item.key)}">SOLO</button>
    </div>
  `).join("");
}

function renderTitoliData() {
  syncTitoliSeriesVisibility();
  applyTitoliChartPreset(titoliState.range.preset || "last3");
  syncTitoliPageControls();
  renderTitoliSeriesPanelList();
  renderTitoliHistoryCards();
  const seriesCount = getVisibleTitoliSeries().length;
  if (titoliSeriesToggleButton) titoliSeriesToggleButton.textContent = `Serie (${seriesCount || 0})`;
}

async function loadTitoliData() {
  if (!supabaseClient) {
    setTitoliChartState("Credenziali Supabase mancanti.", "error");
    return;
  }

  setTitoliChartState("Caricamento titoli...");

  try {
    const [dossiersResult, assetsResult, snapshotsResult, profiles] = await Promise.all([
      supabaseClient.from("dossiers").select("*"),
      supabaseClient.from("portfolio_assets").select("*"),
      fetchAllTitoliPortfolioSnapshots().then((data) => ({ data, error: null })),
      loadPortfolioAssetProfiles(),
    ]);

    if (dossiersResult.error) throw dossiersResult.error;
    if (assetsResult.error) throw assetsResult.error;
    if (snapshotsResult.error) throw snapshotsResult.error;

    let basisEvents = [];
    let basisAvailable = false;
    const basisResult = await supabaseClient.from("portfolio_basis_events").select("*");
    if (basisResult.error) {
      console.warn("[Titoli] portfolio_basis_events non disponibile, continuo senza carichi:", basisResult.error);
    } else {
      basisEvents = basisResult.data ?? [];
      basisAvailable = true;
    }

    titoliState.raw = {
      dossiers: dossiersResult.data ?? [],
      assets: assetsResult.data ?? [],
      snapshots: snapshotsResult.data ?? [],
      basisEvents,
      profiles,
    };
    const profileMap = buildAssetProfileMap(profiles);
    titoliState.normalized = normalizeTitoliData({
      ...titoliState.raw,
      basisAvailable,
      profileMap,
    });
    debugTitoliTargetSnapshotLoad(titoliState.raw.snapshots, titoliState.normalized);

    console.log("[Titoli] colonne usate:", titoliState.normalized.columns);
    console.log("[Titoli] dati letti:", {
      dossiers: titoliState.raw.dossiers.length,
      assets: titoliState.raw.assets.length,
      snapshots: titoliState.raw.snapshots.length,
      basisEvents: titoliState.raw.basisEvents.length,
      basisAvailable,
    });
    logAssetProfilesDebug("titoli.html", titoliState.raw.assets, profiles);

    renderTitoliData();
  } catch (error) {
    console.error("[Titoli] errore fetch dati:", error);
    setTitoliChartState(`Errore caricamento titoli: ${error.message || error}`, "error");
    if (titoliHistoryStateElement) titoliHistoryStateElement.textContent = "Errore caricamento titoli.";
  }
}

function initTitoliPage() {
  console.log("[Titoli] UI pronta");
  setTitoliChartState("Dati non ancora caricati.", "empty");
  if (titoliHistoryStateElement) titoliHistoryStateElement.textContent = "Dati non ancora caricati.";
  syncTitoliPageControls();

  if (titoliChartPresetSelect) {
    titoliChartPresetSelect.addEventListener("change", () => {
      applyTitoliChartPreset(titoliChartPresetSelect.value || "last3");
      console.log("[Titoli] preset selezionato:", titoliState.range.preset);
    });
  }

  if (titoliChartToggle) {
    titoliChartToggle.addEventListener("click", (event) => {
      const button = event.target.closest("[data-titoli-mode]");
      if (!button) return;
      titoliState.mode = button.dataset.titoliMode === "year" ? "year" : "month";
      console.log("[Titoli] granularita selezionata:", titoliState.mode);
      syncTitoliModeButtons();
      refreshTitoliChart();
    });
  }

  if (titoliChartApplyButton) {
    titoliChartApplyButton.addEventListener("click", () => {
      const start = getTitoliMonthStart(String(titoliChartFromInput?.value || "").trim());
      const end = getTitoliMonthEnd(String(titoliChartToInput?.value || "").trim());
      if (start && end && start > end) {
        console.warn("[Titoli] range custom non valido:", { start, end });
        return;
      }
      setTitoliChartRange(start, end, "custom");
      console.log("[Titoli] range custom:", titoliState.range);
      refreshTitoliChart();
    });
  }

  if (titoliChartCancelButton) {
    titoliChartCancelButton.addEventListener("click", () => {
      applyTitoliChartPreset("last3");
      console.log("[Titoli] range annullato");
    });
  }

  if (titoliSeriesToggleButton) {
    titoliSeriesToggleButton.addEventListener("click", () => {
      titoliState.seriesPanelOpen = !titoliState.seriesPanelOpen;
      syncTitoliSeriesPanel();
    });
  }

  if (titoliSeriesCloseButton) {
    titoliSeriesCloseButton.addEventListener("click", () => {
      titoliState.seriesPanelOpen = false;
      syncTitoliSeriesPanel();
    });
  }

  if (titoliSeriesSearchInput) {
    titoliSeriesSearchInput.addEventListener("input", () => {
      titoliState.seriesSearch = String(titoliSeriesSearchInput.value || "").trim();
      console.log("[Titoli] ricerca serie:", titoliState.seriesSearch);
      renderTitoliSeriesPanelList();
    });
  }

  if (titoliSeriesList) {
    titoliSeriesList.addEventListener("click", (event) => {
      const soloButton = event.target.closest("[data-titoli-series-solo]");
      if (!soloButton) return;

      const soloKey = String(soloButton.dataset.titoliSeriesSolo || "");
      if (!soloKey) return;

      (titoliState.normalized?.allSeries || []).forEach((series) => {
        titoliState.seriesVisibility[series.key] = series.key === soloKey;
      });
      renderTitoliSeriesPanelList();
      refreshTitoliChart();
      if (titoliSeriesToggleButton) titoliSeriesToggleButton.textContent = `Serie (${getVisibleTitoliSeries().length})`;
    });

    titoliSeriesList.addEventListener("change", (event) => {
      const input = event.target.closest("[data-titoli-series-check]");
      if (!input) return;
      const seriesKey = input.dataset.titoliSeriesCheck;
      titoliState.seriesVisibility[seriesKey] = input.checked;
      renderTitoliSeriesPanelList();
      refreshTitoliChart();
      if (titoliSeriesToggleButton) titoliSeriesToggleButton.textContent = `Serie (${getVisibleTitoliSeries().length})`;
    });
  }

  if (titoliSeriesAllButton) {
    titoliSeriesAllButton.addEventListener("click", () => {
      (titoliState.normalized?.allSeries || []).forEach((series) => {
        titoliState.seriesVisibility[series.key] = true;
      });
      renderTitoliSeriesPanelList();
      refreshTitoliChart();
      if (titoliSeriesToggleButton) titoliSeriesToggleButton.textContent = `Serie (${getVisibleTitoliSeries().length})`;
    });
  }

  if (titoliSeriesNoneButton) {
    titoliSeriesNoneButton.addEventListener("click", () => {
      (titoliState.normalized?.allSeries || []).forEach((series) => {
        titoliState.seriesVisibility[series.key] = false;
      });
      renderTitoliSeriesPanelList();
      refreshTitoliChart();
      if (titoliSeriesToggleButton) titoliSeriesToggleButton.textContent = `Serie (${getVisibleTitoliSeries().length})`;
    });
  }

  loadTitoliData();
}

function initDossierPage() {
  console.log("[Dossier] UI pronta");
  loadDossierChartPreferences();
  initDossierChartControls();
  initDossierDetailControls();
  initDossierTotalsControls();
  fetchDossierBaseData();
}

function initDossierChartControls() {
  if (dossierChartPreset) {
    dossierChartPreset.addEventListener("change", () => {
      applyDossierChartPreset(dossierChartPreset.value || "last3");
      persistDossierChartPreferences();
      refreshDossierChart();
    });
  }

  if (dossierChartApplyButton) {
    dossierChartApplyButton.addEventListener("click", () => {
      const start = String(dossierChartFromInput?.value || "").trim();
      const end = String(dossierChartToInput?.value || "").trim();

      if (!isValidDossierChartPeriod(start) || !isValidDossierChartPeriod(end)) {
        console.warn("[Dossier][chart range] Range custom non valido:", { start, end });
        return;
      }

      if (start > end) {
        console.warn("[Dossier][chart range] Range custom non applicato: Da maggiore di A", { start, end });
        return;
      }

      setDossierChartRange(start, end, "custom");
      persistDossierChartPreferences();
      refreshDossierChart();
    });
  }

  if (dossierChartCancelButton) {
    dossierChartCancelButton.addEventListener("click", syncDossierChartRangeInputs);
  }

  if (dossierChartToggle) {
    dossierChartToggle.addEventListener("click", (event) => {
      const button = event.target.closest("[data-dossier-mode]");
      if (!button) return;

      dossierChartState.mode = button.dataset.dossierMode === "year" ? "year" : "month";
      syncDossierChartControls();
      persistDossierChartPreferences();
      refreshDossierChart();
    });
  }

  if (dossierSeriesToggleButton) {
    dossierSeriesToggleButton.addEventListener("click", (event) => {
      event.stopPropagation();
      setDossierSeriesPanelOpen(!dossierChartState.seriesPanelOpen);
    });
  }

  if (dossierSeriesSearchInput) {
    dossierSeriesSearchInput.addEventListener("input", () => {
      dossierChartState.seriesSearch = String(dossierSeriesSearchInput.value || "").trim().toLowerCase();
      renderDossierSeriesList();
    });
  }

  if (dossierSeriesAllButton) {
    dossierSeriesAllButton.addEventListener("click", () => {
      getDossierChartCatalog().forEach((item) => {
        dossierChartState.seriesVisibility[item.id] = true;
      });
      persistDossierChartPreferences();
      renderDossierSeriesList();
      refreshDossierChart();
    });
  }

  if (dossierSeriesNoneButton) {
    dossierSeriesNoneButton.addEventListener("click", () => {
      getDossierChartCatalog().forEach((item) => {
        dossierChartState.seriesVisibility[item.id] = false;
      });
      persistDossierChartPreferences();
      renderDossierSeriesList();
      refreshDossierChart();
    });
  }

  if (dossierSeriesList) {
    dossierSeriesList.addEventListener("click", (event) => {
      const soloButton = event.target.closest("[data-dossier-series-solo]");
      if (soloButton) {
        const soloId = String(soloButton.dataset.dossierSeriesSolo || "");
        if (!soloId) return;

        getDossierChartCatalog().forEach((item) => {
          dossierChartState.seriesVisibility[item.id] = item.id === soloId;
        });
        persistDossierChartPreferences();
        renderDossierSeriesList();
        refreshDossierChart();
        return;
      }
    });

    dossierSeriesList.addEventListener("change", (event) => {
      const checkbox = event.target.closest("[data-dossier-series-check]");
      if (!checkbox) return;

      const id = String(checkbox.dataset.dossierSeriesCheck || "");
      if (!id) return;

      dossierChartState.seriesVisibility[id] = checkbox.checked;
      persistDossierChartPreferences();
      updateDossierSeriesButton();
      renderDossierSeriesList();
      refreshDossierChart();
    });
  }

  document.addEventListener("click", (event) => {
    if (!dossierChartState.seriesPanelOpen || !dossierSeriesPanel || !dossierSeriesToggleButton) return;
    const target = event.target;
    if (dossierSeriesPanel.contains(target) || dossierSeriesToggleButton.contains(target)) return;
    setDossierSeriesPanelOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && dossierChartState.seriesPanelOpen) {
      setDossierSeriesPanelOpen(false);
    }
  });

  setDossierSeriesPanelOpen(false);
}

function initDossierDetailControls() {
  [
    dossierDetailPeriodSelect,
    dossierDetailYearSelect,
    dossierDetailMonthSelect,
    dossierDetailDossierSelect,
  ].forEach((control) => {
    if (!control) return;
    control.addEventListener("change", renderDossierDetailTable);
  });
}

function initDossierTotalsControls() {
  [
    dossierTotalsPeriodSelect,
    dossierTotalsYearSelect,
    dossierTotalsMonthSelect,
  ].forEach((control) => {
    if (!control) return;
    control.addEventListener("change", renderDossierTotalsTable);
  });
}

function populateDossierSelect() {
  if (!dossierDetailDossierSelect) return;

  const visibleDossiers = (dossierPageState.dossiers || [])
    .filter((dossier) => dossier.visible !== false)
    .slice()
    .sort((first, second) => {
      const firstOrder = Number(first.order);
      const secondOrder = Number(second.order);
      const orderDiff = (Number.isFinite(firstOrder) ? firstOrder : Number.MAX_SAFE_INTEGER) -
        (Number.isFinite(secondOrder) ? secondOrder : Number.MAX_SAFE_INTEGER);

      if (orderDiff !== 0) return orderDiff;
      return String(first.label || "").localeCompare(String(second.label || ""), "it");
    });

  dossierDetailDossierSelect.textContent = "";

  visibleDossiers.forEach((dossier) => {
    const option = document.createElement("option");
    const label = String(dossier.label || dossier.account_id || "").trim();

    option.value = String(dossier.account_id || "");
    option.textContent = dossier.is_closed === true ? `${label} (CHIUSO)` : label;
    dossierDetailDossierSelect.appendChild(option);
  });

  console.log("[Dossier] dossier visibili caricati:", visibleDossiers);
}

function getDossierSnapshotYears() {
  const years = new Set();

  (dossierPageState.snapshots || []).forEach((snapshot) => {
    const year = String(snapshot.snapshot_date || "").slice(0, 4);
    if (/^\d{4}$/.test(year)) years.add(year);
  });

  return Array.from(years).sort((first, second) => Number(second) - Number(first));
}

function getDossierDefaultMonth(year) {
  const months = new Set();

  (dossierPageState.snapshots || []).forEach((snapshot) => {
    const date = String(snapshot.snapshot_date || "");
    if (date.slice(0, 4) !== String(year)) return;

    const month = date.slice(5, 7);
    if (/^\d{2}$/.test(month)) months.add(month);
  });

  return Array.from(months).sort().at(-1) || "";
}

function populateDossierYearSelect(selectElement, years, defaultYear) {
  if (!selectElement) return;

  selectElement.textContent = "";

  years.forEach((year) => {
    const option = document.createElement("option");
    option.value = year;
    option.textContent = year;
    selectElement.appendChild(option);
  });

  if (defaultYear) selectElement.value = defaultYear;
}

function populateDossierMonthSelect(selectElement, defaultMonth) {
  if (!selectElement) return;

  const monthLabels = [
    "Gennaio",
    "Febbraio",
    "Marzo",
    "Aprile",
    "Maggio",
    "Giugno",
    "Luglio",
    "Agosto",
    "Settembre",
    "Ottobre",
    "Novembre",
    "Dicembre",
  ];

  selectElement.textContent = "";

  monthLabels.forEach((label, index) => {
    const option = document.createElement("option");
    option.value = String(index + 1).padStart(2, "0");
    option.textContent = label;
    selectElement.appendChild(option);
  });

  if (defaultMonth) selectElement.value = defaultMonth;
}

function populateDossierControls() {
  populateDossierSelect();

  const years = getDossierSnapshotYears();
  const defaultYear = years[0] || "";
  const defaultMonth = defaultYear ? getDossierDefaultMonth(defaultYear) : "";

  populateDossierYearSelect(dossierDetailYearSelect, years, defaultYear);
  populateDossierYearSelect(dossierTotalsYearSelect, years, defaultYear);
  populateDossierMonthSelect(dossierDetailMonthSelect, defaultMonth);
  populateDossierMonthSelect(dossierTotalsMonthSelect, defaultMonth);

  console.log("[Dossier] anni trovati:", years);
  console.log("[Dossier] mese default scelto:", defaultMonth || "—");
}

function loadDossierChartPreferences() {
  try {
    const mode = localStorage.getItem("dossier_chart_mode");
    if (mode === "month" || mode === "year") dossierChartState.mode = mode;

    const rangeRaw = localStorage.getItem("dossier_chart_range");
    if (rangeRaw) {
      const parsed = JSON.parse(rangeRaw);
      if (parsed?.from && parsed?.to) {
        dossierChartState.range = {
          start: parsed.from,
          end: parsed.to,
          preset: parsed.preset || "last3",
        };
      }
    }

    const customRangeRaw = localStorage.getItem("dossier_chart_custom_range");
    if (!rangeRaw && customRangeRaw) {
      const parsed = JSON.parse(customRangeRaw);
      if (parsed?.from && parsed?.to) {
        dossierChartState.range = {
          start: parsed.from,
          end: parsed.to,
          preset: "custom",
        };
      }
    }

    const seriesRaw = localStorage.getItem("dossier_chart_series_visibility");
    if (seriesRaw) {
      const parsed = JSON.parse(seriesRaw);
      if (parsed && typeof parsed === "object") {
        dossierChartState.seriesVisibility = parsed;
      }
    }
  } catch (error) {
    console.warn("[Dossier] Impossibile leggere preferenze grafico:", error);
  }
}

function persistDossierChartPreferences() {
  try {
    localStorage.setItem("dossier_chart_mode", dossierChartState.mode || "month");
    localStorage.setItem("dossier_chart_range", JSON.stringify({
      from: dossierChartState.range?.start || "",
      to: dossierChartState.range?.end || "",
      preset: dossierChartState.range?.preset || "last3",
    }));
    if (dossierChartState.range?.preset === "custom") {
      localStorage.setItem("dossier_chart_custom_range", JSON.stringify({
        from: dossierChartState.range?.start || "",
        to: dossierChartState.range?.end || "",
      }));
    }
    localStorage.setItem("dossier_chart_series_visibility", JSON.stringify(dossierChartState.seriesVisibility || {}));
  } catch (error) {
    console.warn("[Dossier] Impossibile salvare preferenze grafico:", error);
  }
}

function setDossierChartState(message, type = "info") {
  if (!dossierChartStateElement) return;

  dossierChartStateElement.textContent = message || "";
  dossierChartStateElement.className = `dashboard-chart-state ${message ? "is-visible" : ""} ${type ? `is-${type}` : ""}`;
}

function getDossierChartCatalog() {
  return (dossierPageState.dossiers || [])
    .filter((dossier) => dossier.visible !== false)
    .map((dossier) => ({
      id: String(dossier.account_id || "").trim().toUpperCase(),
      name: String(dossier.label || dossier.account_id || "").trim(),
      isClosed: dossier.is_closed === true,
      order: Number.isFinite(Number(dossier.order)) ? Number(dossier.order) : 999,
    }))
    .filter((item) => item.id)
    .sort((first, second) => {
      const closedDiff = Number(first.isClosed) - Number(second.isClosed);
      if (closedDiff !== 0) return closedDiff;
      const orderDiff = first.order - second.order;
      if (orderDiff !== 0) return orderDiff;
      return first.name.localeCompare(second.name, "it");
    });
}

function syncDossierChartSeriesVisibility() {
  const catalog = getDossierChartCatalog();
  const knownIds = new Set(catalog.map((item) => item.id));

  catalog.forEach((item) => {
    if (typeof dossierChartState.seriesVisibility[item.id] !== "boolean") {
      dossierChartState.seriesVisibility[item.id] = true;
    }
  });

  Object.keys(dossierChartState.seriesVisibility || {}).forEach((id) => {
    if (!knownIds.has(id)) delete dossierChartState.seriesVisibility[id];
  });
}

function getVisibleDossierChartSeriesIds() {
  return getDossierChartCatalog()
    .filter((item) => dossierChartState.seriesVisibility[item.id] !== false)
    .map((item) => item.id);
}

function updateDossierSeriesButton() {
  if (!dossierSeriesToggleButton) return;

  const count = getVisibleDossierChartSeriesIds().length;
  dossierSeriesToggleButton.textContent = `Serie (${count})`;
}

function setDossierSeriesPanelOpen(isOpen) {
  dossierChartState.seriesPanelOpen = Boolean(isOpen);

  if (dossierSeriesPanel) {
    dossierSeriesPanel.classList.toggle("is-hidden", !dossierChartState.seriesPanelOpen);
    dossierSeriesPanel.classList.toggle("is-open", dossierChartState.seriesPanelOpen);
    dossierSeriesPanel.setAttribute("aria-hidden", dossierChartState.seriesPanelOpen ? "false" : "true");
  }

  if (dossierSeriesToggleButton) {
    dossierSeriesToggleButton.classList.toggle("is-active", dossierChartState.seriesPanelOpen);
    dossierSeriesToggleButton.setAttribute("aria-expanded", dossierChartState.seriesPanelOpen ? "true" : "false");
  }
}

function renderDossierSeriesList() {
  if (!dossierSeriesList) return;

  updateDossierSeriesButton();

  const query = String(dossierChartState.seriesSearch || "").trim().toLowerCase();
  const catalog = getDossierChartCatalog().filter((item) => {
    if (!query) return true;
    return item.name.toLowerCase().includes(query) || item.id.toLowerCase().includes(query);
  });

  dossierSeriesList.textContent = "";

  if (!catalog.length) {
    const empty = document.createElement("div");
    empty.className = "dossier-series-empty";
    empty.textContent = "Nessuna serie trovata.";
    dossierSeriesList.appendChild(empty);
    return;
  }

  catalog.forEach((item) => {
    const row = document.createElement("div");
    const label = document.createElement("label");
    const input = document.createElement("input");
    const name = document.createElement("span");
    const soloButton = document.createElement("button");

    row.className = "dossier-series-row";
    row.classList.toggle("is-closed", item.isClosed);
    label.className = "dossier-series-option";
    input.type = "checkbox";
    input.checked = dossierChartState.seriesVisibility[item.id] !== false;
    input.dataset.dossierSeriesCheck = item.id;
    name.className = "dossier-series-name";
    name.textContent = item.isClosed ? `${item.name} (CHIUSO)` : item.name;
    soloButton.type = "button";
    soloButton.className = "dossier-series-solo";
    soloButton.dataset.dossierSeriesSolo = item.id;
    soloButton.textContent = "Solo";

    label.appendChild(input);
    label.appendChild(name);
    row.appendChild(label);
    row.appendChild(soloButton);
    dossierSeriesList.appendChild(row);
  });
}

function syncDossierChartControls() {
  if (dossierChartPreset) dossierChartPreset.value = dossierChartState.range.preset || "last3";
  if (dossierChartToggle) {
    dossierChartToggle.querySelectorAll("[data-dossier-mode]").forEach((button) => {
      button.classList.toggle("is-active", button.dataset.dossierMode === dossierChartState.mode);
    });
  }
  if (dossierSeriesSearchInput) dossierSeriesSearchInput.value = dossierChartState.seriesSearch || "";
  syncDossierChartRangeInputs();
}

function getDossierChartBounds() {
  const periods = dossierPageState.chartSnapshots
    .map((snapshot) => parseDossierSnapshotDate(snapshot.snapshot_date).slice(0, 7))
    .filter(Boolean)
    .sort();

  if (!periods.length) return null;
  return {
    min: periods[0],
    max: periods[periods.length - 1],
  };
}

function applyDossierChartPreset(preset = "last3") {
  const bounds = getDossierChartBounds();
  if (!bounds) return;

  let start = bounds.min;
  let end = bounds.max;
  const today = new Date();
  const currentPeriod = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}`;

  if (preset === "last3") {
    start = shiftDashboardPeriod(currentPeriod, -2);
    end = currentPeriod;
  } else if (preset === "last6") {
    start = shiftDashboardPeriod(currentPeriod, -5);
    end = currentPeriod;
  } else if (preset === "last12") {
    start = shiftDashboardPeriod(currentPeriod, -11);
    end = currentPeriod;
  }

  setDossierChartRange(start, end, preset);
}

function isValidDossierChartPeriod(period) {
  return /^\d{4}-\d{2}$/.test(String(period || ""));
}

function setDossierChartRange(start, end, preset = "custom") {
  const normalizedStart = String(start || "").trim();
  const normalizedEnd = String(end || "").trim();

  if (!normalizedStart || !normalizedEnd) return;

  dossierChartState.range = {
    start: normalizedStart,
    end: normalizedEnd,
    preset: preset || "custom",
  };
  syncDossierChartControls();
}

function syncDossierChartRangeInputs() {
  if (dossierChartFromInput) dossierChartFromInput.value = dossierChartState.range?.start || "";
  if (dossierChartToInput) dossierChartToInput.value = dossierChartState.range?.end || "";
}

function normalizeDossierChartPointDate(value) {
  return parseDossierSnapshotDate(value);
}

function buildDossierChartGlobalLabels(accountIds) {
  const allowedAccounts = new Set(accountIds);
  const labels = new Set();

  dossierPageState.chartSnapshots.forEach((snapshot) => {
    const accountId = String(snapshot.account_id || "").trim().toUpperCase();
    const snapshotDate = normalizeDossierChartPointDate(snapshot.snapshot_date);
    if (allowedAccounts.has(accountId) && snapshotDate) labels.add(snapshotDate);
  });

  return Array.from(labels).sort((first, second) => first.localeCompare(second));
}

function buildDossierChartPointsForAccount(accountId, globalLabels) {
  const normalizedAccountId = String(accountId || "").trim().toUpperCase();
  const valueByDate = {};
  const basisList = [];

  dossierPageState.chartSnapshots.forEach((snapshot) => {
    const snapshotAccountId = String(snapshot.account_id || "").trim().toUpperCase();
    const snapshotDate = normalizeDossierChartPointDate(snapshot.snapshot_date);
    const value = readInvestmentMarketValue(snapshot.value);
    if (snapshotAccountId !== normalizedAccountId || !snapshotDate) return;
    valueByDate[snapshotDate] = (valueByDate[snapshotDate] ?? 0) + value;
  });

  (dossierPageState.basisEvents || []).forEach((event) => {
    const eventAccountId = String(event.account_id || "").trim().toUpperCase();
    const effectiveDate = normalizeDossierChartPointDate(event.effective_date);
    const costBasis = Number(event.cost_basis);
    if (eventAccountId !== normalizedAccountId || !effectiveDate || !Number.isFinite(costBasis)) return;
    basisList.push({ effectiveDate, costBasis });
  });

  basisList.sort((first, second) => first.effectiveDate.localeCompare(second.effectiveDate));

  let basisIndex = 0;
  let latestBasis = null;
  const capitalChangeDates = new Set(basisList.map((item) => item.effectiveDate));

  return (globalLabels || []).map((dateIso) => {
    while (basisIndex < basisList.length && basisList[basisIndex].effectiveDate <= dateIso) {
      latestBasis = basisList[basisIndex].costBasis;
      basisIndex += 1;
    }

    const totalValue = Number.isFinite(valueByDate[dateIso]) ? valueByDate[dateIso] : null;
    const totalCostBasis = Number.isFinite(latestBasis) ? latestBasis : null;
    const value = totalValue !== null && totalCostBasis > 0
      ? (totalValue / totalCostBasis - 1) * 100
      : null;
    const previousBasis = getPreviousDossierChartBasis(basisList, dateIso);
    const capitalDelta = totalCostBasis !== null
      ? totalCostBasis - (Number.isFinite(previousBasis) ? previousBasis : 0)
      : 0;

    return {
      dateIso,
      period: dateIso.slice(0, 7),
      value,
      totalValue,
      totalCostBasis,
      hasSnapshot: Object.hasOwn(valueByDate, dateIso),
      isCapitalChange: capitalChangeDates.has(dateIso),
      capitalDelta,
    };
  });
}

function getPreviousDossierChartBasis(basisList, dateIso) {
  let previous = NaN;

  (basisList || []).forEach((item) => {
    if (item.effectiveDate < dateIso) previous = item.costBasis;
  });

  return previous;
}

function buildDossierYearlyChartPoints(points) {
  const byYear = new Map();

  (points || []).forEach((point) => {
    const period = String(point.period || "");
    const year = Number(period.slice(0, 4));
    const month = Number(period.slice(5, 7));
    if (!Number.isFinite(year) || !Number.isFinite(month) || !point.hasSnapshot) return;

    const existing = byYear.get(year);
    if (!existing || point.dateIso > existing.dateIso) {
      byYear.set(year, { ...point, year, month });
    }
  });

  return Array.from(byYear.values()).sort((first, second) => first.year - second.year);
}

function filterDossierChartPoints(points) {
  const { start, end } = dossierChartState.range;
  return (points || []).filter((point) => {
    const period = String(point.period || "");
    return period && (!start || period >= start) && (!end || period <= end);
  });
}

function computeDossierChartRange(values) {
  const finiteValues = (values || []).filter((value) => Number.isFinite(value));
  if (!finiteValues.length) return null;

  const minValue = Math.min(...finiteValues);
  const maxValue = Math.max(...finiteValues);
  const range = maxValue - minValue;
  const pad = range === 0 ? 1 : range * 0.1;
  let yMin = minValue - pad;
  let yMax = maxValue + pad;

  if (minValue > -5) yMin = Math.max(yMin, minValue - 2);
  if (yMax <= yMin) yMax = yMin + 1;

  const rawStep = (yMax - yMin) / 6;
  const exp = 10 ** Math.floor(Math.log10(rawStep || 1));
  const frac = rawStep / exp;
  const niceFrac = frac <= 1 ? 1 : frac <= 2 ? 2 : frac <= 5 ? 5 : 10;
  const step = niceFrac * exp;

  yMin = Math.floor(yMin / step) * step;
  yMax = Math.ceil(yMax / step) * step;
  if (yMax <= yMin) yMax = yMin + step;

  return { min: yMin, max: yMax, step };
}

function setDossierChartMeta(labels) {
  if (!labels.length) {
    if (dossierChartRangeElement) dossierChartRangeElement.textContent = "—";
    if (dossierChartSubtitle) dossierChartSubtitle.textContent = "—";
    return;
  }

  const first = labels[0];
  const last = labels[labels.length - 1];

  if (dossierChartState.mode === "year") {
    if (dossierChartRangeElement) dossierChartRangeElement.textContent = `${first} → ${last} · ${labels.length} punti`;
    if (dossierChartSubtitle) dossierChartSubtitle.textContent = `${first} → ${last} · Anno`;
    return;
  }

  if (dossierChartRangeElement) {
    dossierChartRangeElement.textContent = `${formatDashboardChartMonth(first.slice(0, 7))} → ${formatDashboardChartMonth(last.slice(0, 7))} · ${labels.length} punti`;
  }
  if (dossierChartSubtitle) {
    dossierChartSubtitle.textContent = `${formatDashboardChartMonthYear(first.slice(0, 7))} → ${formatDashboardChartMonthYear(last.slice(0, 7))} · Mese`;
  }
}

function clearDossierChart() {
  if (dossierChart) {
    dossierChart.destroy();
    dossierChart = null;
  }

  if (dossierChartLegend) dossierChartLegend.innerHTML = "";
  if (dossierChartCanvas) {
    const context = dossierChartCanvas.getContext("2d");
    if (context) context.clearRect(0, 0, dossierChartCanvas.width, dossierChartCanvas.height);
  }
}

function initializeDossierChartData() {
  syncDossierChartSeriesVisibility();
  renderDossierSeriesList();
  if (!dossierChartState.range.start || !dossierChartState.range.end) {
    applyDossierChartPreset(dossierChartState.range.preset || "last3");
  } else {
    syncDossierChartControls();
  }
  refreshDossierChart();
}

function refreshDossierChart() {
  if (!dossierChartCanvas) return;

  const catalog = getDossierChartCatalog();
  const accountIds = catalog.map((item) => item.id);

  if (!accountIds.length) {
    setDossierChartState("Nessuna serie disponibile.", "empty");
    clearDossierChart();
    return;
  }

  const globalLabels = buildDossierChartGlobalLabels(accountIds);
  const visibleIds = new Set(getVisibleDossierChartSeriesIds());
  const seriesPointsById = {};

  catalog.forEach((item) => {
    seriesPointsById[item.id] = filterDossierChartPoints(buildDossierChartPointsForAccount(item.id, globalLabels));
  });

  const visibleCatalog = catalog.filter((item) => visibleIds.has(item.id));

  if (!visibleCatalog.length) {
    setDossierChartState("Nessuna serie selezionata.", "empty");
    setDossierChartMeta([]);
    clearDossierChart();
    return;
  }

  const labelsSet = new Set();
  visibleCatalog.forEach((item) => {
    const points = dossierChartState.mode === "year"
      ? buildDossierYearlyChartPoints(seriesPointsById[item.id])
      : seriesPointsById[item.id];
    points.forEach((point) => {
      if (Number.isFinite(point.value)) labelsSet.add(dossierChartState.mode === "year" ? String(point.year) : point.dateIso);
    });
  });

  const labels = Array.from(labelsSet).sort((first, second) => first.localeCompare(second));

  if (!labels.length) {
    setDossierChartState("Nessun dato disponibile per il periodo selezionato.", "empty");
    setDossierChartMeta([]);
    clearDossierChart();
    return;
  }

  const tooltipMetaById = {};
  const palette = ["#4F7DF3", "#2FA36B", "#E38B2C", "#7C3AED", "#DC2626", "#0F766E", "#9333EA"];
  const chartSeries = visibleCatalog.map((item, index) => {
    const points = dossierChartState.mode === "year"
      ? buildDossierYearlyChartPoints(seriesPointsById[item.id])
      : seriesPointsById[item.id];
    const byLabel = new Map(points.map((point) => [dossierChartState.mode === "year" ? String(point.year) : point.dateIso, point]));
    const values = labels.map((label) => {
      const point = byLabel.get(label);
      return point && Number.isFinite(point.value) ? point.value : null;
    });
    const markers = labels.map((label) => byLabel.get(label)?.isCapitalChange === true);

    tooltipMetaById[item.id] = labels.map((label) => byLabel.get(label) || null);

    return {
      key: item.id,
      name: item.name || item.id,
      isClosed: item.isClosed === true,
      values,
      color: palette[index % palette.length],
      fillColor: "transparent",
      lineWidth: 2,
      spanGaps: false,
      pointColors: markers.map((marker) => marker ? "#E38B2C" : null),
      pointRadii: markers.map((marker) => marker ? 4 : 0),
    };
  });

  const allValues = chartSeries.flatMap((series) => series.values).filter((value) => Number.isFinite(value));
  const yRange = computeDossierChartRange(allValues);
  const singleSeries = chartSeries.length === 1;

  setDossierChartState("");
  setDossierChartMeta(labels);
  clearDossierChart();

  dossierChart = new DashboardMiniLookerChart({
    canvas: dossierChartCanvas,
    legendEl: dossierChartLegend,
    labels,
    series: chartSeries.map((series) => ({
      ...series,
      fillColor: singleSeries ? "rgba(79,125,243,0.18)" : "transparent",
    })),
    yFormat: formatDashboardPctValue,
    yAxisFormat: formatDashboardPctAxis,
    yTickStep: yRange?.step || null,
    yTickMax: 6,
    yMin: yRange?.min ?? null,
    yMax: yRange?.max ?? null,
    xLabelFormat: (label) => dossierChartState.mode === "year" ? label : formatDashboardMonthYearFromISOShort(label),
    xTooltipFormat: (label) => dossierChartState.mode === "year" ? `Anno ${label}` : formatDashboardDateLongFromISO(label),
    tooltipMode: "nearestSeries",
    tooltipExtra: (index, context) => {
      const seriesKey = String(context?.series?.key || "");
      const meta = tooltipMetaById[seriesKey]?.[index] || null;
      const total = meta?.totalValue;
      const basis = meta?.totalCostBasis;
      const lines = [
        `Valore: ${Number.isFinite(total) ? formatEuro(total) : "—"}`,
        `Carico: ${Number.isFinite(basis) ? formatEuro(basis) : "—"}`,
      ];
      const delta = Number(meta?.capitalDelta);
      if (meta?.isCapitalChange === true && Number.isFinite(delta)) {
        lines.push(`Variazione capitale: ${formatDossierSignedEuro(delta)}`);
      }
      return lines;
    },
    fill: singleSeries,
    pointRadius: 0,
    pointHoverRadius: 4,
    yZeroLine: { value: 0, color: "rgba(55,65,81,0.35)", width: 1, dash: [4, 4] },
    xLabelWidth: 80,
    legendFilter: (series) => series?.isClosed !== true,
  });

  dossierChartCanvas.classList.remove("chart-fade");
  void dossierChartCanvas.offsetWidth;
  dossierChartCanvas.classList.add("chart-fade");

  console.log("[Dossier][chart debug]", {
    seriesCount: chartSeries.length,
    visibleSeries: chartSeries.map((series) => series.key),
    range: dossierChartState.range,
    mode: dossierChartState.mode,
    pointsPerSeries: Object.fromEntries(chartSeries.map((series) => [series.key, series.values.filter((value) => Number.isFinite(value)).length])),
    capitalMarkers: Object.fromEntries(chartSeries.map((series) => [
      series.key,
      (tooltipMetaById[series.key] || []).filter((point) => point?.isCapitalChange === true).map((point) => point.dateIso),
    ])),
  });
}

function setDossierDetailState(message, type = "info") {
  if (!dossierDetailStateElement) return;

  dossierDetailStateElement.textContent = message || "";
  dossierDetailStateElement.className = `dashboard-chart-state ${message ? "is-visible" : ""} ${type ? `is-${type}` : ""}`;
}

function setDossierTotalsState(message, type = "info") {
  if (!dossierTotalsStateElement) return;

  dossierTotalsStateElement.textContent = message || "";
  dossierTotalsStateElement.className = `dashboard-chart-state ${message ? "is-visible" : ""} ${type ? `is-${type}` : ""}`;
}

function parseDossierSnapshotDate(value) {
  const text = String(value || "").slice(0, 10);
  return /^\d{4}-\d{2}-\d{2}$/.test(text) ? text : "";
}

function getDossierMonthIndex(year, month) {
  const numericYear = Number(year);
  const numericMonth = Number(month);

  if (!Number.isFinite(numericYear) || !Number.isFinite(numericMonth)) return NaN;
  return numericYear * 12 + numericMonth - 1;
}

function getDossierSelectedRange() {
  const period = String(dossierDetailPeriodSelect?.value || "month");
  const year = String(dossierDetailYearSelect?.value || "");
  const month = String(dossierDetailMonthSelect?.value || "");
  const numericYear = Number(year);
  const numericMonth = Number(month);
  const endMonthIndex = getDossierMonthIndex(year, month);

  if (!year) return null;

  if (period === "year") {
    return {
      startDate: `${year}-01-01`,
      endDate: `${String(numericYear + 1).padStart(4, "0")}-01-01`,
    };
  }

  if (!Number.isFinite(endMonthIndex) || !Number.isFinite(numericYear) || !Number.isFinite(numericMonth)) return null;

  const windowSizeByPeriod = {
    month: 1,
    last3: 3,
    last6: 6,
    last12: 12,
  };
  const windowSize = windowSizeByPeriod[period] || 1;
  const startDate = new Date(numericYear, numericMonth - windowSize, 1);
  const endDate = new Date(numericYear, numericMonth, 1);

  return {
    startDate: formatTitoliDateValue(startDate),
    endDate: formatTitoliDateValue(endDate),
  };
}

function getDossierTotalsSelectedRange() {
  const period = String(dossierTotalsPeriodSelect?.value || "month");
  const year = String(dossierTotalsYearSelect?.value || "");
  const month = String(dossierTotalsMonthSelect?.value || "");
  const numericYear = Number(year);
  const numericMonth = Number(month);
  const endMonthIndex = getDossierMonthIndex(year, month);

  if (!year) return null;

  if (period === "year") {
    return {
      startDate: `${year}-01-01`,
      endDate: `${String(numericYear + 1).padStart(4, "0")}-01-01`,
    };
  }

  if (!Number.isFinite(endMonthIndex) || !Number.isFinite(numericYear) || !Number.isFinite(numericMonth)) return null;

  const windowSizeByPeriod = {
    month: 1,
    last3: 3,
    last6: 6,
    last12: 12,
  };
  const windowSize = windowSizeByPeriod[period] || 1;
  const startDate = new Date(numericYear, numericMonth - windowSize, 1);
  const endDate = new Date(numericYear, numericMonth, 1);

  return {
    startDate: formatTitoliDateValue(startDate),
    endDate: formatTitoliDateValue(endDate),
  };
}

function isDossierSnapshotInRange(snapshotDate, range) {
  if (!snapshotDate || !range) return false;
  return snapshotDate >= range.startDate && snapshotDate < range.endDate;
}

function getLatestDossierBasis(accountId, snapshotDate) {
  let latestEvent = null;
  const normalizedAccountId = String(accountId || "").trim().toUpperCase();

  (dossierPageState.basisEvents || []).forEach((event) => {
    const eventAccountId = String(event.account_id || "").trim().toUpperCase();
    const effectiveDate = parseDossierSnapshotDate(event.effective_date);
    const costBasis = Number(event.cost_basis);

    if (eventAccountId !== normalizedAccountId || !effectiveDate || effectiveDate > snapshotDate || !Number.isFinite(costBasis)) {
      return;
    }

    if (!latestEvent || effectiveDate >= latestEvent.effectiveDate) {
      latestEvent = { effectiveDate, costBasis };
    }
  });

  return latestEvent ? latestEvent.costBasis : NaN;
}

function formatDossierPercent(value) {
  if (!Number.isFinite(value)) return "—";
  const sign = value > 0 ? "+" : value < 0 ? "-" : "";
  const formatted = new Intl.NumberFormat("it-IT", {
    style: "percent",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Math.abs(value));
  return `${sign}${formatted}`;
}

function formatDossierSignedEuro(value) {
  if (!Number.isFinite(value)) return "—";
  if (value === 0) return formatEuro(0);

  const sign = value > 0 ? "+" : "-";
  return `${sign}${formatEuro(Math.abs(value))}`;
}

function formatDossierMonthDivider(snapshotDate) {
  const date = parseDashboardISODate(snapshotDate);
  if (!date) return "";

  const months = [
    "Gennaio",
    "Febbraio",
    "Marzo",
    "Aprile",
    "Maggio",
    "Giugno",
    "Luglio",
    "Agosto",
    "Settembre",
    "Ottobre",
    "Novembre",
    "Dicembre",
  ];

  return `${months[date.getMonth()]} ${date.getFullYear()}`;
}

function appendDossierMonthDivider(label) {
  if (!dossierDetailTableBody || !label) return;

  const row = document.createElement("tr");
  const cell = document.createElement("td");

  row.className = "dossier-month-divider-row";
  cell.colSpan = 6;
  cell.textContent = label;
  row.appendChild(cell);
  dossierDetailTableBody.appendChild(row);
}

function appendDossierTotalsMonthDivider(label) {
  if (!dossierTotalsTableBody || !label) return;

  const row = document.createElement("tr");
  const cell = document.createElement("td");

  row.className = "dossier-month-divider-row";
  cell.colSpan = 6;
  cell.textContent = label;
  row.appendChild(cell);
  dossierTotalsTableBody.appendChild(row);
}

function appendDossierAmountCell(row, value, formatter = formatEuro, colorize = false) {
  const cell = document.createElement("td");

  cell.classList.add("num");
  cell.textContent = Number.isFinite(value) ? formatter(value) : "—";
  if (colorize && Number.isFinite(value)) {
    cell.classList.add(getValueClass(value));
  }
  row.appendChild(cell);
}

function buildDossierDetailRows() {
  const accountId = String(dossierDetailDossierSelect?.value || "").trim().toUpperCase();
  const range = getDossierSelectedRange();

  if (!accountId || !range) return [];

  const snapshots = (dossierPageState.snapshots || [])
    .map((snapshot) => ({
      snapshotDate: parseDossierSnapshotDate(snapshot.snapshot_date),
      accountId: String(snapshot.account_id || "").trim().toUpperCase(),
      total: readInvestmentMarketValue(snapshot.value),
    }))
    .filter((snapshot) => snapshot.accountId === accountId)
    .filter((snapshot) => snapshot.snapshotDate)
    .filter((snapshot) => snapshot.snapshotDate < range.endDate)
    .sort((first, second) => first.snapshotDate.localeCompare(second.snapshotDate));

  let previousTotal = NaN;
  let previousBasis = null;
  const rows = [];

  snapshots.forEach((snapshot) => {
    const basis = getLatestDossierBasis(accountId, snapshot.snapshotDate);
    const basisValue = Number.isFinite(basis) ? basis : null;

    if (snapshot.snapshotDate < range.startDate) {
      previousTotal = snapshot.total;
      previousBasis = basisValue;
      return;
    }

    if (!isDossierSnapshotInRange(snapshot.snapshotDate, range)) return;

    const deltaVsBasis = Number.isFinite(basis) ? snapshot.total - basis : NaN;
    const pctVsBasis = Number.isFinite(basis) && basis !== 0 ? deltaVsBasis / basis : NaN;
    const netCurrent = Number.isFinite(basis) && basis > 0 ? snapshot.total - basis : NaN;
    const netPrevious = Number.isFinite(previousTotal) && Number.isFinite(previousBasis) && previousBasis > 0
      ? previousTotal - previousBasis
      : NaN;
    let deltaVsPrevious = NaN;

    if (Number.isFinite(previousTotal)) {
      deltaVsPrevious = Number.isFinite(netCurrent) && Number.isFinite(netPrevious)
        ? netCurrent - netPrevious
        : snapshot.total - previousTotal;
    }

    rows.push({
      ...snapshot,
      basis,
      deltaVsBasis,
      pctVsBasis,
      deltaVsPrevious,
      previousTotalUsed: Number.isFinite(previousTotal) ? previousTotal : null,
      basisChanged: false,
    });

    previousTotal = snapshot.total;
    previousBasis = basisValue;
  });

  let previousBasisForFlag = null;
  rows.forEach((row) => {
    const basisValue = Number.isFinite(row.basis) ? row.basis : null;
    row.basisChanged = Number.isFinite(previousBasisForFlag) && Number.isFinite(basisValue) && basisValue !== previousBasisForFlag;
    previousBasisForFlag = basisValue;
  });

  return rows;
}

function renderDossierDetailTable() {
  if (!dossierDetailTableBody) return;

  try {
    dossierDetailTableBody.textContent = "";

    const rows = buildDossierDetailRows();

    if (!rows.length) {
      setDossierDetailState("Nessun dato disponibile per il filtro selezionato.", "empty");
      return;
    }

    setDossierDetailState("");
    let lastMonthKey = "";

    rows
      .slice()
      .sort((first, second) => second.snapshotDate.localeCompare(first.snapshotDate))
      .forEach((item) => {
        const row = document.createElement("tr");
        const dateCell = document.createElement("td");
        const monthKey = String(item.snapshotDate || "").slice(0, 7);

        if (monthKey && monthKey !== lastMonthKey) {
          appendDossierMonthDivider(formatDossierMonthDivider(item.snapshotDate));
          lastMonthKey = monthKey;
        }
        row.classList.toggle("dossier-basis-change-row", item.basisChanged);
        dateCell.textContent = formatDate(item.snapshotDate);
        row.appendChild(dateCell);

        appendDossierAmountCell(row, item.basis);
        appendDossierAmountCell(row, item.total);
        appendDossierAmountCell(row, item.deltaVsBasis, formatDossierSignedEuro, true);
        appendDossierAmountCell(row, item.pctVsBasis, formatDossierPercent, true);
        appendDossierAmountCell(row, item.deltaVsPrevious, formatDossierSignedEuro, true);

        console.log("[Dossier][table debug]", {
          snapshot_date: item.snapshotDate,
          value: item.total,
          basis: Number.isFinite(item.basis) ? item.basis : null,
          previousValueUsed: item.previousTotalUsed,
          deltaPrev: Number.isFinite(item.deltaVsPrevious) ? item.deltaVsPrevious : null,
        });

        dossierDetailTableBody.appendChild(row);
      });
  } catch (error) {
    console.error("[Dossier] Errore rendering tabella Dossier:", error);
    if (dossierDetailTableBody) dossierDetailTableBody.textContent = "";
    setDossierDetailState(`Errore tabella Dossier: ${error.message || error}`, "error");
  }
}

function getDossierTotalsAccountIds() {
  const accountIds = new Set();

  (dossierPageState.snapshots || []).forEach((snapshot) => {
    const accountId = String(snapshot.account_id || "").trim().toUpperCase();
    if (accountId) accountIds.add(accountId);
  });

  return Array.from(accountIds);
}

function buildDossierBasisMap(accountIds, rangeEndDate) {
  const allowedAccounts = new Set(accountIds);
  const basisByAccount = {};

  accountIds.forEach((accountId) => {
    basisByAccount[accountId] = [];
  });

  (dossierPageState.basisEvents || []).forEach((event) => {
    const accountId = String(event.account_id || "").trim().toUpperCase();
    const effectiveDate = parseDossierSnapshotDate(event.effective_date);
    const costBasis = Number(event.cost_basis);

    if (!allowedAccounts.has(accountId) || !effectiveDate || effectiveDate >= rangeEndDate || !Number.isFinite(costBasis)) {
      return;
    }

    basisByAccount[accountId].push({
      effectiveDate,
      costBasis,
    });
  });

  accountIds.forEach((accountId) => {
    basisByAccount[accountId].sort((first, second) => first.effectiveDate.localeCompare(second.effectiveDate));
  });

  return basisByAccount;
}

function buildDossierSnapshotsByDate(accountIds, rangeEndDate) {
  const allowedAccounts = new Set(accountIds);
  const snapshotsByDate = {};

  (dossierPageState.snapshots || []).forEach((snapshot) => {
    const accountId = String(snapshot.account_id || "").trim().toUpperCase();
    const snapshotDate = parseDossierSnapshotDate(snapshot.snapshot_date);
    const value = readInvestmentMarketValue(snapshot.value);

    if (!allowedAccounts.has(accountId) || !snapshotDate || snapshotDate >= rangeEndDate) {
      return;
    }

    if (!Array.isArray(snapshotsByDate[snapshotDate])) {
      snapshotsByDate[snapshotDate] = [];
    }

    snapshotsByDate[snapshotDate].push({ accountId, value });
  });

  return snapshotsByDate;
}

function buildDossierTotalsRows() {
  const range = getDossierTotalsSelectedRange();
  if (!range) return [];

  const accountIds = getDossierTotalsAccountIds();
  if (!accountIds.length) return [];

  const snapshotsByDate = buildDossierSnapshotsByDate(accountIds, range.endDate);
  const timeline = Object.keys(snapshotsByDate).sort((first, second) => first.localeCompare(second));
  if (!timeline.length) return [];

  const basisByAccount = buildDossierBasisMap(accountIds, range.endDate);
  const basisIndexByAccount = {};
  const lastBasisByAccount = {};

  accountIds.forEach((accountId) => {
    basisIndexByAccount[accountId] = 0;
    lastBasisByAccount[accountId] = null;
  });

  let previousTotalValue = null;
  let previousTotalBasis = null;
  const rows = [];

  timeline.forEach((snapshotDate) => {
    let totalValue = 0;
    let valueCount = 0;
    let totalBasis = 0;
    let basisCount = 0;
    const basisSeenAccounts = new Set();
    const daySnapshots = snapshotsByDate[snapshotDate] || [];

    daySnapshots.forEach((snapshot) => {
      const accountId = snapshot.accountId;
      const basisList = basisByAccount[accountId] || [];
      let basisIndex = basisIndexByAccount[accountId] || 0;

      while (basisIndex < basisList.length && basisList[basisIndex].effectiveDate <= snapshotDate) {
        lastBasisByAccount[accountId] = basisList[basisIndex].costBasis;
        basisIndex += 1;
      }

      basisIndexByAccount[accountId] = basisIndex;
      totalValue += snapshot.value;
      valueCount += 1;

      if (!basisSeenAccounts.has(accountId) && Number.isFinite(lastBasisByAccount[accountId])) {
        totalBasis += lastBasisByAccount[accountId];
        basisCount += 1;
        basisSeenAccounts.add(accountId);
      }
    });

    const rowTotalValue = valueCount && Number.isFinite(totalValue) ? totalValue : null;
    const rowTotalBasis = basisCount ? totalBasis : null;

    if (snapshotDate < range.startDate) {
      if (Number.isFinite(rowTotalValue)) {
        previousTotalValue = rowTotalValue;
        previousTotalBasis = Number.isFinite(rowTotalBasis) ? rowTotalBasis : null;
      }
      return;
    }

    if (!isDossierSnapshotInRange(snapshotDate, range)) return;

    const hasBasis = Number.isFinite(rowTotalBasis) && rowTotalBasis > 0;
    const deltaVsBasis = hasBasis && Number.isFinite(rowTotalValue) ? rowTotalValue - rowTotalBasis : NaN;
    const pctVsBasis = hasBasis && Number.isFinite(deltaVsBasis) ? deltaVsBasis / rowTotalBasis : NaN;
    const netCurrent = Number.isFinite(rowTotalValue) && Number.isFinite(rowTotalBasis) && rowTotalBasis > 0
      ? rowTotalValue - rowTotalBasis
      : NaN;
    const netPrevious = Number.isFinite(previousTotalValue) && Number.isFinite(previousTotalBasis) && previousTotalBasis > 0
      ? previousTotalValue - previousTotalBasis
      : NaN;
    let deltaVsPrevious = NaN;

    if (Number.isFinite(previousTotalValue) && Number.isFinite(rowTotalValue)) {
      deltaVsPrevious = Number.isFinite(netCurrent) && Number.isFinite(netPrevious)
        ? netCurrent - netPrevious
        : rowTotalValue - previousTotalValue;
    }

    rows.push({
      snapshotDate,
      total: Number.isFinite(rowTotalValue) ? rowTotalValue : NaN,
      basis: Number.isFinite(rowTotalBasis) ? rowTotalBasis : NaN,
      deltaVsBasis,
      pctVsBasis,
      deltaVsPrevious,
      previousTotalUsed: Number.isFinite(previousTotalValue) ? previousTotalValue : null,
      basisChanged: false,
    });

    if (Number.isFinite(rowTotalValue)) {
      previousTotalValue = rowTotalValue;
      previousTotalBasis = Number.isFinite(rowTotalBasis) ? rowTotalBasis : null;
    }
  });

  let previousBasisForFlag = null;
  rows.forEach((row) => {
    const basisValue = Number.isFinite(row.basis) ? row.basis : null;
    row.basisChanged = Number.isFinite(previousBasisForFlag) && Number.isFinite(basisValue) && basisValue !== previousBasisForFlag;
    previousBasisForFlag = basisValue;
  });

  return rows;
}

function renderDossierTotalsTable() {
  if (!dossierTotalsTableBody) return;

  try {
    dossierTotalsTableBody.textContent = "";

    const rows = buildDossierTotalsRows();

    if (!rows.length) {
      setDossierTotalsState("Nessun dato disponibile per il filtro selezionato.", "empty");
      return;
    }

    setDossierTotalsState("");
    let lastMonthKey = "";

    rows
      .slice()
      .sort((first, second) => second.snapshotDate.localeCompare(first.snapshotDate))
      .forEach((item) => {
        const row = document.createElement("tr");
        const dateCell = document.createElement("td");
        const monthKey = String(item.snapshotDate || "").slice(0, 7);

        if (monthKey && monthKey !== lastMonthKey) {
          appendDossierTotalsMonthDivider(formatDossierMonthDivider(item.snapshotDate));
          lastMonthKey = monthKey;
        }

        row.classList.toggle("dossier-basis-change-row", item.basisChanged);
        dateCell.textContent = formatDate(item.snapshotDate);
        row.appendChild(dateCell);

        appendDossierAmountCell(row, item.basis);
        appendDossierAmountCell(row, item.total);
        appendDossierAmountCell(row, item.deltaVsBasis, formatDossierSignedEuro, true);
        appendDossierAmountCell(row, item.pctVsBasis, formatDossierPercent, true);
        appendDossierAmountCell(row, item.deltaVsPrevious, formatDossierSignedEuro, true);

        console.log("[Dossier][totals debug]", {
          date: item.snapshotDate,
          totalValue: item.total,
          totalBasis: Number.isFinite(item.basis) ? item.basis : null,
          previousTotalValue: item.previousTotalUsed,
          deltaPrev: Number.isFinite(item.deltaVsPrevious) ? item.deltaVsPrevious : null,
        });

        dossierTotalsTableBody.appendChild(row);
      });
  } catch (error) {
    console.error("[Dossier] Errore rendering tabella Totali:", error);
    if (dossierTotalsTableBody) dossierTotalsTableBody.textContent = "";
    setDossierTotalsState(`Errore tabella Totali: ${error.message || error}`, "error");
  }
}

async function fetchDossierBaseData() {
  if (!supabaseClient) {
    console.error("[Dossier] Credenziali Supabase mancanti.");
    return;
  }

  try {
    const [dossiersResult, chartSnapshots, basisEvents] = await Promise.all([
      supabaseClient
        .from("dossiers")
        .select("account_id,label,is_closed,order,visible"),
      fetchAllInvestmentsSnapshots(),
      fetchDashboardPagedRows(
        "investments_basis_events",
        "effective_date,account_id,cost_basis",
        (query) => query
          .order("effective_date", { ascending: true })
          .order("id", { ascending: true }),
      ),
    ]);

    if (dossiersResult.error) throw dossiersResult.error;

    dossierPageState = {
      dossiers: dossiersResult.data ?? [],
      chartSnapshots,
      snapshots: [],
      basisEvents,
    };
    initializeDossierChartData();

    const [snapshots, assetsResult, profiles] = await Promise.all([
      fetchClosureAwareInvestmentSnapshots(chartSnapshots),
      supabaseClient.from("portfolio_assets").select("isin"),
      loadPortfolioAssetProfiles(),
    ]);
    dossierPageState.snapshots = snapshots;
    if (assetsResult.error) console.error("[Dossier] Errore lettura portfolio_assets:", assetsResult.error);

    console.log("[Dossier] dossiers:", dossiersResult.data ?? []);
    console.log("[Dossier] snapshots:", snapshots);
    console.log("[Dossier] basis events:", basisEvents);
    logAssetProfilesDebug("dossier.html", assetsResult.error ? [] : assetsResult.data ?? [], profiles);
    populateDossierControls();
    renderDossierDetailTable();
    renderDossierTotalsTable();
  } catch (error) {
    console.error("[Dossier] Errore fetch dati base:", error);
  }
}

function setAdminState(element, message, type) {
  if (!element) return;

  element.textContent = message || "";
  element.className = `dashboard-chart-state ${message ? "is-visible" : ""} ${type ? `is-${type}` : ""}`;
}

function appendAdminTableCell(row, value, className = "") {
  const cell = document.createElement("td");
  cell.textContent = value === null || value === undefined || value === "" ? "—" : String(value);
  if (className) cell.className = className;
  row.appendChild(cell);
}

function appendAdminTableElementCell(row, element, className = "") {
  const cell = document.createElement("td");
  if (className) cell.className = className;
  cell.appendChild(element);
  row.appendChild(cell);
}

function openAdminModal(modal) {
  if (!modal) return;

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
}

function closeAdminModal(modal) {
  if (!modal) return;

  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
}

function closeAdminAlertModal() {
  closeAdminModal(adminAlertModal);
}

function showAdminAlertModal(title, message) {
  if (!adminAlertModal || !adminAlertTitle || !adminAlertMessage) {
    console.warn("[Admin] Modale alert non disponibile:", { title, message });
    return;
  }

  adminAlertTitle.textContent = title || "Attenzione";
  adminAlertMessage.textContent = message || "";
  openAdminModal(adminAlertModal);
  adminAlertOkButton?.focus();
}

function initAdminAlertModal() {
  if (adminAlertModalInitialized) return;

  adminAlertModalInitialized = true;
  adminAlertCloseButton?.addEventListener("click", closeAdminAlertModal);
  adminAlertOkButton?.addEventListener("click", closeAdminAlertModal);
  adminAlertModal?.addEventListener("click", (event) => {
    if (event.target === adminAlertModal) {
      closeAdminAlertModal();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && adminAlertModal?.classList.contains("is-open")) {
      closeAdminAlertModal();
    }
  });
}

function formatAdminBoolean(value) {
  return value === true ? "Si" : "No";
}

function getAdminDossierRowKey(dossier) {
  return String(dossier?.id ?? dossier?.account_id ?? "");
}

function updateAdminDossierDeleteButton() {
  if (!adminDossierDeleteButton) return;

  adminDossierDeleteButton.disabled = !adminDossiersState.selectedDossier;
}

function parseAdminDossierOrder(value) {
  if (value === null || value === undefined) return null;
  if (typeof value === "string" && value.trim() === "") return null;

  const order = Number(value);
  return Number.isFinite(order) ? order : null;
}

function getNextAdminDossierOrder(debug = false) {
  const orders = (adminDossiersState.dossiers || [])
    .map((dossier) => parseAdminDossierOrder(dossier?.order))
    .filter((order) => order !== null);
  const maxOrder = orders.length ? Math.max(...orders) : null;
  const nextOrder = maxOrder === null ? 1 : maxOrder + 1;

  if (debug) {
    console.log("[Admin Dossiers] orders disponibili:", orders);
    console.log("[Admin Dossiers] maxOrder:", maxOrder);
    console.log("[Admin Dossiers] nextOrder:", nextOrder);
  }

  return nextOrder;
}

function sortAdminDossiers(dossiers) {
  return [...(dossiers || [])].sort((first, second) => {
    const firstOrder = parseAdminDossierOrder(first?.order);
    const secondOrder = parseAdminDossierOrder(second?.order);

    if (firstOrder !== null && secondOrder !== null && firstOrder !== secondOrder) {
      return firstOrder - secondOrder;
    }

    if (firstOrder !== null && secondOrder === null) return -1;
    if (firstOrder === null && secondOrder !== null) return 1;

    const firstLabel = String(first?.label || "");
    const secondLabel = String(second?.label || "");
    return firstLabel.localeCompare(secondLabel, "it", { sensitivity: "base" });
  });
}

function renderAdminDossiersTable() {
  if (!adminDossiersTableBody) return;

  adminDossiersTableBody.textContent = "";
  const sortedDossiers = sortAdminDossiers(adminDossiersState.dossiers);

  if (!sortedDossiers.length) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");

    cell.colSpan = 6;
    cell.textContent = "Nessun dossier trovato.";
    row.appendChild(cell);
    adminDossiersTableBody.appendChild(row);
    return;
  }

  sortedDossiers.forEach((dossier) => {
    const row = document.createElement("tr");
    const rowKey = getAdminDossierRowKey(dossier);

    row.dataset.dossierId = rowKey;
    row.classList.toggle("is-selected", rowKey === adminDossiersState.selectedId);

    appendAdminTableCell(row, dossier.order);
    appendAdminTableCell(row, dossier.account_id);
    appendAdminTableCell(row, dossier.label);
    appendAdminTableCell(row, dossier.type);
    appendAdminTableElementCell(row, formatAdminBooleanStatus("visible", dossier.visible));
    appendAdminTableElementCell(row, formatAdminBooleanStatus("closed", dossier.is_closed));

    row.addEventListener("click", () => {
      adminDossiersState.selectedId = rowKey;
      adminDossiersState.selectedDossier = dossier;
      populateAdminDossierForm(dossier);
      updateAdminDossierDeleteButton();
      renderAdminDossiersTable();
    });

    adminDossiersTableBody.appendChild(row);
  });
}

function populateAdminDossierForm(dossier) {
  if (
    !adminDossierIdInput ||
    !adminDossierAccountIdInput ||
    !adminDossierLabelInput ||
    !adminDossierTypeInput ||
    !adminDossierVisibleInput ||
    !adminDossierIsClosedInput ||
    !adminDossierOrderInput
  ) {
    return;
  }

  adminDossierIdInput.value = dossier?.id ?? "";
  adminDossierAccountIdInput.value = dossier?.account_id ?? "";
  adminDossierLabelInput.value = dossier?.label ?? "";
  adminDossierTypeInput.value = dossier?.type === "CHILD" ? "CHILD" : "ADULT";
  adminDossierVisibleInput.checked = dossier?.visible === true;
  adminDossierIsClosedInput.checked = dossier?.is_closed === true;
  adminDossierOrderInput.value = dossier?.order ?? "";
}

function resetAdminDossierForm(debugOrder = false) {
  adminDossiersState.selectedId = "";
  adminDossiersState.selectedDossier = null;
  populateAdminDossierForm({
    id: "",
    account_id: "",
    label: "",
    type: "ADULT",
    visible: true,
    is_closed: false,
    order: getNextAdminDossierOrder(debugOrder),
  });
  updateAdminDossierDeleteButton();
  renderAdminDossiersTable();
}

function sortDatabaseSchemaRows(rows) {
  return [...(rows || [])].sort((first, second) => {
    const tableCompare = String(first?.table_name || "").localeCompare(String(second?.table_name || ""), "it", { sensitivity: "base" });
    if (tableCompare !== 0) return tableCompare;

    return Number(first?.ordinal_position || 0) - Number(second?.ordinal_position || 0);
  });
}

function getDatabaseSchemaTables(rows) {
  return Array.from(new Set((rows || [])
    .map((row) => String(row?.table_name || "").trim())
    .filter(Boolean)))
    .sort((first, second) => first.localeCompare(second, "it", { sensitivity: "base" }));
}

function formatDatabaseSchemaNullable(value) {
  return String(value || "").toUpperCase() === "YES" ? "Yes" : "No";
}

function createDatabaseSchemaBadge(text, className) {
  const badge = document.createElement("span");
  badge.className = className;
  badge.textContent = text || "—";
  return badge;
}

function escapeDatabaseSchemaMarkdownCell(value) {
  return String(value === null || value === undefined || value === "" ? "—" : value)
    .replace(/\r?\n/g, " ")
    .replace(/\|/g, "\\|")
    .trim();
}

function buildDatabaseSchemaMarkdown() {
  const rows = sortDatabaseSchemaRows(adminDbSchemaState.rows);
  const tableNames = getDatabaseSchemaTables(rows);
  const lines = ["# Database Schema", ""];

  tableNames.forEach((tableName, index) => {
    const tableRows = rows.filter((row) => String(row?.table_name || "") === tableName);

    if (index > 0) lines.push("");
    lines.push(`## ${tableName}`);
    lines.push("| Position | Column | Type | Nullable | Default |");
    lines.push("|---:|---|---|---|---|");

    tableRows.forEach((row) => {
      lines.push([
        `| ${escapeDatabaseSchemaMarkdownCell(row.ordinal_position)}`,
        escapeDatabaseSchemaMarkdownCell(row.column_name),
        escapeDatabaseSchemaMarkdownCell(row.data_type),
        escapeDatabaseSchemaMarkdownCell(String(row.is_nullable || "").toUpperCase() === "YES" ? "YES" : "NO"),
        `${escapeDatabaseSchemaMarkdownCell(row.column_default)} |`,
      ].join(" | "));
    });
  });

  return lines.join("\n");
}

async function copyDatabaseSchemaToClipboard() {
  if (!adminDbSchemaState.rows.length) {
    showAdminAlertModal("Attenzione", "Schema database non ancora caricato.");
    return;
  }

  if (!navigator.clipboard?.writeText) {
    showAdminAlertModal("Attenzione", "Copia negli appunti non disponibile in questo browser.");
    return;
  }

  const defaultLabel = "Copia schema";

  try {
    await navigator.clipboard.writeText(buildDatabaseSchemaMarkdown());

    if (adminDbSchemaCopyButton) {
      adminDbSchemaCopyButton.textContent = "Copiato!";
      adminDbSchemaCopyButton.disabled = true;
      window.setTimeout(() => {
        adminDbSchemaCopyButton.textContent = defaultLabel;
        adminDbSchemaCopyButton.disabled = false;
      }, 1600);
    }
  } catch (error) {
    showAdminAlertModal("Attenzione", `Errore copia schema: ${error.message || error}`);
  }
}

function populateDatabaseSchemaFilters() {
  if (!adminDbSchemaTableFilter) return;

  const currentValue = adminDbSchemaTableFilter.value;
  const tableNames = getDatabaseSchemaTables(adminDbSchemaState.rows);

  adminDbSchemaTableFilter.textContent = "";

  const allOption = document.createElement("option");
  allOption.value = "";
  allOption.textContent = "Tutte le tabelle";
  adminDbSchemaTableFilter.appendChild(allOption);

  tableNames.forEach((tableName) => {
    const option = document.createElement("option");
    option.value = tableName;
    option.textContent = tableName;
    adminDbSchemaTableFilter.appendChild(option);
  });

  adminDbSchemaTableFilter.value = tableNames.includes(currentValue) ? currentValue : "";
  adminDbSchemaState.selectedTable = adminDbSchemaTableFilter.value;
}

function applyDatabaseSchemaFilters() {
  const selectedTable = adminDbSchemaTableFilter?.value || "";
  const searchTerm = (adminDbSchemaSearchInput?.value || "").trim().toLowerCase();

  adminDbSchemaState.selectedTable = selectedTable;
  adminDbSchemaState.searchTerm = searchTerm;
  adminDbSchemaState.filteredRows = sortDatabaseSchemaRows(adminDbSchemaState.rows).filter((row) => {
    if (selectedTable && String(row?.table_name || "") !== selectedTable) {
      return false;
    }

    if (!searchTerm) return true;

    return [
      row?.column_name,
      row?.table_name,
      row?.data_type,
    ].some((value) => String(value || "").toLowerCase().includes(searchTerm));
  });

  renderDatabaseSchemaTable();
}

function renderDatabaseSchemaTable() {
  if (!adminDbSchemaTableBody) return;

  const rows = adminDbSchemaState.filteredRows || [];
  adminDbSchemaTableBody.textContent = "";

  if (!rows.length) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");

    cell.colSpan = 6;
    cell.textContent = adminDbSchemaState.rows.length ? "Nessuna colonna trovata con i filtri attivi." : "Nessuna colonna trovata.";
    row.appendChild(cell);
    adminDbSchemaTableBody.appendChild(row);
    return;
  }

  rows.forEach((schemaColumn) => {
    const row = document.createElement("tr");
    const typeBadge = createDatabaseSchemaBadge(schemaColumn.data_type, "admin-db-schema-type-badge");
    const nullableBadge = createDatabaseSchemaBadge(
      formatDatabaseSchemaNullable(schemaColumn.is_nullable),
      `admin-db-schema-nullable is-${String(schemaColumn.is_nullable || "").toLowerCase() === "yes" ? "yes" : "no"}`,
    );

    appendAdminTableCell(row, schemaColumn.table_name);
    appendAdminTableCell(row, schemaColumn.ordinal_position, "num");
    appendAdminTableCell(row, schemaColumn.column_name);
    appendAdminTableElementCell(row, typeBadge);
    appendAdminTableElementCell(row, nullableBadge);
    appendAdminTableCell(row, schemaColumn.column_default, "admin-db-schema-default");

    adminDbSchemaTableBody.appendChild(row);
  });
}

async function loadDatabaseSchema() {
  if (!supabaseClient) {
    setAdminState(adminDbSchemaStateElement, "Credenziali Supabase mancanti.", "error");
    return;
  }

  setAdminState(adminDbSchemaStateElement, "Caricamento schema...");

  try {
    const { data, error } = await supabaseClient
      .from("app_schema_columns")
      .select("table_name,ordinal_position,column_name,data_type,is_nullable,column_default")
      .order("table_name", { ascending: true })
      .order("ordinal_position", { ascending: true });

    if (error) {
      setAdminState(adminDbSchemaStateElement, `Errore lettura schema: ${error.message}`, "error");
      return;
    }

    adminDbSchemaState.rows = sortDatabaseSchemaRows(data);
    setAdminState(adminDbSchemaStateElement, "");
    populateDatabaseSchemaFilters();
    applyDatabaseSchemaFilters();
  } catch (error) {
    setAdminState(adminDbSchemaStateElement, `Errore lettura schema: ${error.message || error}`, "error");
  }
}

function collectAdminDossierFormData() {
  const orderRaw = adminDossierOrderInput?.value.trim() || "";
  const orderValue = Number(orderRaw);

  return {
    id: adminDossierIdInput?.value.trim() || null,
    account_id: adminDossierAccountIdInput?.value.trim() || "",
    label: adminDossierLabelInput?.value.trim() || "",
    type: adminDossierTypeInput?.value.trim() || "",
    visible: adminDossierVisibleInput?.checked === true,
    is_closed: adminDossierIsClosedInput?.checked === true,
    order: orderRaw === "" ? null : orderValue,
  };
}

function getAdminDossierFormData() {
  return collectAdminDossierFormData();
}

function validateAdminDossierFormData(formData) {
  if (!formData.account_id) return "Account ID obbligatorio.";
  if (!formData.label) return "Label obbligatoria.";
  if (!["ADULT", "CHILD"].includes(formData.type)) return "Type deve essere ADULT o CHILD.";
  if (!Number.isInteger(formData.order)) return "Order deve essere un numero intero.";
  if (typeof formData.visible !== "boolean") return "Visible deve essere boolean.";
  if (typeof formData.is_closed !== "boolean") return "Closed deve essere boolean.";

  return "";
}

function buildAdminDossierPayload(formData) {
  return {
    account_id: formData.account_id,
    label: formData.label,
    type: formData.type,
    visible: formData.visible,
    is_closed: formData.is_closed,
    order: formData.order,
  };
}

async function loadAdminDossiers(options = {}) {
  const resetWhenNoSelection = options.resetWhenNoSelection !== false;

  if (!supabaseClient) {
    setAdminState(adminDossiersStateElement, "Credenziali Supabase mancanti.", "error");
    return;
  }

  setAdminState(adminDossiersStateElement, "Caricamento dossiers...");

  try {
    const { data, error } = await supabaseClient
      .from("dossiers")
      .select("id,account_id,label,type,visible,is_closed,order")
      .order("order", { ascending: true, nullsFirst: false })
      .order("label", { ascending: true });

    if (error) {
      setAdminState(adminDossiersStateElement, `Errore lettura dossiers: ${error.message}`, "error");
      return;
    }

    adminDossiersState.dossiers = sortAdminDossiers(data);
    setAdminState(adminDossiersStateElement, "");
    renderAdminDossiersTable();
    if (resetWhenNoSelection && !adminDossiersState.selectedDossier) {
      resetAdminDossierForm();
    }
  } catch (error) {
    setAdminState(adminDossiersStateElement, `Errore lettura dossiers: ${error.message || error}`, "error");
  }
}

async function reloadAdminDossiersAfterSave(savedId) {
  adminDossiersState.selectedId = savedId ? String(savedId) : "";
  adminDossiersState.selectedDossier = null;

  await loadAdminDossiers({ resetWhenNoSelection: false });

  const savedDossier = (adminDossiersState.dossiers || [])
    .find((dossier) => String(dossier.id ?? "") === String(savedId ?? ""));

  if (savedDossier) {
    adminDossiersState.selectedId = getAdminDossierRowKey(savedDossier);
    adminDossiersState.selectedDossier = savedDossier;
    populateAdminDossierForm(savedDossier);
    updateAdminDossierDeleteButton();
    renderAdminDossiersTable();
  } else {
    resetAdminDossierForm();
  }
}

async function saveAdminDossier() {
  if (!supabaseClient) {
    showAdminAlertModal("Attenzione", "Credenziali Supabase mancanti.");
    return;
  }

  const formData = collectAdminDossierFormData();
  const validationMessage = validateAdminDossierFormData(formData);

  if (validationMessage) {
    showAdminAlertModal("Attenzione", validationMessage);
    return;
  }

  const payload = buildAdminDossierPayload(formData);

  try {
    const query = formData.id
      ? supabaseClient
        .from("dossiers")
        .update(payload)
        .eq("id", formData.id)
        .select("id,account_id,label,type,visible,is_closed,order")
        .single()
      : supabaseClient
        .from("dossiers")
        .insert(payload)
        .select("id,account_id,label,type,visible,is_closed,order")
        .single();

    const { data, error } = await query;

    if (error) {
      console.error("[Admin Dossiers] Errore salvataggio dossier:", {
        mode: formData.id ? "update" : "insert",
        formData,
        payload,
        error,
      });
      showAdminAlertModal("Attenzione", `Errore salvataggio dossier: ${error.message || error}`);
      return;
    }

    console.log("[Admin Dossiers] Dossier salvato:", data);
    await reloadAdminDossiersAfterSave(data?.id ?? formData.id);
  } catch (error) {
    console.error("[Admin Dossiers] Errore imprevisto salvataggio dossier:", {
      formData,
      payload,
      error,
    });
    showAdminAlertModal("Attenzione", `Errore salvataggio dossier: ${error.message || error}`);
  }
}

function openAdminDossierDeleteModal() {
  if (!adminDossiersState.selectedDossier) return;

  openAdminModal(adminDossierDeleteModal);
}

function closeAdminDossierDeleteModal() {
  closeAdminModal(adminDossierDeleteModal);
}

async function deleteAdminDossier() {
  const selectedId = adminDossierIdInput?.value.trim() || adminDossiersState.selectedDossier?.id || "";

  if (!selectedId) {
    showAdminAlertModal("Attenzione", "Nessun dossier selezionato da eliminare.");
    return;
  }

  if (!supabaseClient) {
    showAdminAlertModal("Attenzione", "Credenziali Supabase mancanti.");
    return;
  }

  if (adminDossierConfirmDeleteButton) {
    adminDossierConfirmDeleteButton.disabled = true;
    adminDossierConfirmDeleteButton.textContent = "Elimino...";
  }

  try {
    const { error } = await supabaseClient
      .from("dossiers")
      .delete()
      .eq("id", selectedId);

    if (error) {
      console.error("[Admin Dossiers] Errore eliminazione dossier:", {
        id: selectedId,
        record: adminDossiersState.selectedDossier,
        error,
      });
      showAdminAlertModal("Attenzione", `Errore eliminazione dossier: ${error.message || error}`);
      return;
    }

    closeAdminDossierDeleteModal();
    adminDossiersState.selectedId = "";
    adminDossiersState.selectedDossier = null;
    await loadAdminDossiers({ resetWhenNoSelection: false });
    resetAdminDossierForm();
  } catch (error) {
    console.error("[Admin Dossiers] Errore imprevisto eliminazione dossier:", {
      id: selectedId,
      record: adminDossiersState.selectedDossier,
      error,
    });
    showAdminAlertModal("Attenzione", `Errore eliminazione dossier: ${error.message || error}`);
  } finally {
    if (adminDossierConfirmDeleteButton) {
      adminDossierConfirmDeleteButton.disabled = false;
      adminDossierConfirmDeleteButton.textContent = "Elimina";
    }
  }
}

function parseAdminItalianNumber(value) {
  const raw = String(value ?? "").trim();
  if (!raw) return null;

  const normalized = raw.includes(",")
    ? raw.replace(/\./g, "").replace(",", ".")
    : raw;
  const costBasis = Number(normalized);

  return Number.isFinite(costBasis) ? costBasis : null;
}

function formatAdminItalianNumberInput(value) {
  if (value === null || value === undefined || value === "") return "";

  const costBasis = Number(value);
  if (!Number.isFinite(costBasis)) return "";

  return costBasis.toLocaleString("it-IT", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function getAdminInvestmentsBasisEventRowKey(event) {
  return String(event?.id ?? "");
}

function getAdminInvestmentsBasisDossierLabel(accountId) {
  const dossier = (adminInvestmentsBasisEventsState.dossiers || [])
    .find((item) => String(item.account_id || "") === String(accountId || ""));

  return dossier?.label || accountId || "—";
}

function sortAdminInvestmentsBasisDossiers(dossiers) {
  return [...(dossiers || [])]
    .filter((dossier) => dossier?.is_closed !== true)
    .sort((first, second) => {
      const firstOrder = Number(first?.order);
      const secondOrder = Number(second?.order);

      if (Number.isFinite(firstOrder) && Number.isFinite(secondOrder) && firstOrder !== secondOrder) {
        return firstOrder - secondOrder;
      }

      if (Number.isFinite(firstOrder) && !Number.isFinite(secondOrder)) return -1;
      if (!Number.isFinite(firstOrder) && Number.isFinite(secondOrder)) return 1;

      return String(first?.label || "").localeCompare(String(second?.label || ""), "it", { sensitivity: "base" });
    });
}

function sortAdminInvestmentsBasisEvents(events) {
  return [...(events || [])].sort((first, second) => {
    const firstDate = String(first?.effective_date || "");
    const secondDate = String(second?.effective_date || "");

    if (firstDate !== secondDate) {
      return secondDate.localeCompare(firstDate);
    }

    return String(second?.id || "").localeCompare(String(first?.id || ""));
  });
}

function renderAdminInvestmentsBasisAccountOptions() {
  if (!adminInvestmentsBasisEventAccountSelect) return;

  const currentValue = adminInvestmentsBasisEventAccountSelect.value;
  adminInvestmentsBasisEventAccountSelect.textContent = "";

  const emptyOption = document.createElement("option");
  emptyOption.value = "";
  emptyOption.textContent = "Seleziona dossier";
  adminInvestmentsBasisEventAccountSelect.appendChild(emptyOption);

  adminInvestmentsBasisEventsState.dossiers.forEach((dossier) => {
    const option = document.createElement("option");
    option.value = String(dossier.account_id || "");
    option.textContent = String(dossier.label || dossier.account_id || "");
    adminInvestmentsBasisEventAccountSelect.appendChild(option);
  });

  if (currentValue && adminInvestmentsBasisEventsState.dossiers.some((dossier) => String(dossier.account_id || "") === currentValue)) {
    adminInvestmentsBasisEventAccountSelect.value = currentValue;
  }
}

function updateAdminInvestmentsBasisEventDeleteButton() {
  if (!adminInvestmentsBasisEventDeleteButton) return;

  adminInvestmentsBasisEventDeleteButton.disabled = !adminInvestmentsBasisEventsState.selectedEvent;
}

function renderAdminInvestmentsBasisEventsTable() {
  if (!adminInvestmentsBasisEventsTableBody) return;

  const sortedEvents = sortAdminInvestmentsBasisEvents(adminInvestmentsBasisEventsState.events);
  adminInvestmentsBasisEventsTableBody.textContent = "";

  if (!sortedEvents.length) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");

    cell.colSpan = 3;
    cell.textContent = "Nessun evento trovato.";
    row.appendChild(cell);
    adminInvestmentsBasisEventsTableBody.appendChild(row);
    return;
  }

  sortedEvents.forEach((basisEvent) => {
    const row = document.createElement("tr");
    const rowKey = getAdminInvestmentsBasisEventRowKey(basisEvent);

    row.dataset.eventId = rowKey;
    row.classList.toggle("is-selected", rowKey === adminInvestmentsBasisEventsState.selectedId);

    appendAdminTableCell(row, formatDashboardDate(basisEvent.effective_date));
    appendAdminTableCell(row, basisEvent.account_id);
    appendAdminTableCell(row, formatEuro(basisEvent.cost_basis), "num");

    row.addEventListener("click", () => {
      adminInvestmentsBasisEventsState.selectedId = rowKey;
      adminInvestmentsBasisEventsState.selectedEvent = basisEvent;
      populateAdminInvestmentsBasisEventForm(basisEvent);
      updateAdminInvestmentsBasisEventDeleteButton();
      renderAdminInvestmentsBasisEventsTable();
    });

    adminInvestmentsBasisEventsTableBody.appendChild(row);
  });
}

function populateAdminInvestmentsBasisEventForm(basisEvent) {
  if (
    !adminInvestmentsBasisEventIdInput ||
    !adminInvestmentsBasisEventEffectiveDateInput ||
    !adminInvestmentsBasisEventAccountSelect ||
    !adminInvestmentsBasisEventCostBasisInput
  ) {
    return;
  }

  adminInvestmentsBasisEventIdInput.value = basisEvent?.id ?? "";
  adminInvestmentsBasisEventEffectiveDateInput.value = basisEvent?.effective_date ?? "";
  adminInvestmentsBasisEventAccountSelect.value = basisEvent?.account_id ?? "";
  adminInvestmentsBasisEventCostBasisInput.value = formatAdminItalianNumberInput(basisEvent?.cost_basis);
}

function resetAdminInvestmentsBasisEventForm() {
  adminInvestmentsBasisEventsState.selectedId = "";
  adminInvestmentsBasisEventsState.selectedEvent = null;
  populateAdminInvestmentsBasisEventForm({
    id: "",
    effective_date: "",
    account_id: "",
    cost_basis: "",
  });
  updateAdminInvestmentsBasisEventDeleteButton();
  renderAdminInvestmentsBasisEventsTable();
}

function collectAdminInvestmentsBasisEventFormData() {
  return {
    id: adminInvestmentsBasisEventIdInput?.value.trim() || null,
    effective_date: adminInvestmentsBasisEventEffectiveDateInput?.value.trim() || "",
    account_id: adminInvestmentsBasisEventAccountSelect?.value.trim() || "",
    cost_basis: parseAdminItalianNumber(adminInvestmentsBasisEventCostBasisInput?.value),
  };
}

function validateAdminInvestmentsBasisEventFormData(formData) {
  if (!formData.effective_date) return "Effective Date obbligatoria.";
  if (!formData.account_id) return "Account ID obbligatorio.";
  if (!Number.isFinite(formData.cost_basis)) return "Cost Basis obbligatorio e numerico.";

  return "";
}

function buildAdminInvestmentsBasisEventPayload(formData) {
  return {
    effective_date: formData.effective_date,
    account_id: formData.account_id,
    cost_basis: formData.cost_basis,
  };
}

async function loadAdminInvestmentsBasisEvents(options = {}) {
  const resetWhenNoSelection = options.resetWhenNoSelection !== false;

  if (!supabaseClient) {
    setAdminState(adminInvestmentsBasisEventsStateElement, "Credenziali Supabase mancanti.", "error");
    return;
  }

  setAdminState(adminInvestmentsBasisEventsStateElement, "Caricamento eventi...");

  try {
    const [eventsResult, dossiersResult] = await Promise.all([
      supabaseClient
        .from("investments_basis_events")
        .select("id,effective_date,account_id,cost_basis")
        .order("effective_date", { ascending: false })
        .order("id", { ascending: false }),
      supabaseClient
        .from("dossiers")
        .select("account_id,label,order,is_closed")
        .order("order", { ascending: true, nullsFirst: false })
        .order("label", { ascending: true }),
    ]);

    if (eventsResult.error || dossiersResult.error) {
      console.error("[Admin Investments Basis] Errore caricamento dati:", {
        eventsError: eventsResult.error,
        dossiersError: dossiersResult.error,
      });
      setAdminState(
        adminInvestmentsBasisEventsStateElement,
        `Errore caricamento dati: ${(eventsResult.error || dossiersResult.error)?.message}`,
        "error",
      );
      return;
    }

    adminInvestmentsBasisEventsState.events = sortAdminInvestmentsBasisEvents(eventsResult.data);
    adminInvestmentsBasisEventsState.dossiers = sortAdminInvestmentsBasisDossiers(dossiersResult.data);
    setAdminState(adminInvestmentsBasisEventsStateElement, "");
    renderAdminInvestmentsBasisAccountOptions();
    renderAdminInvestmentsBasisEventsTable();

    if (resetWhenNoSelection && !adminInvestmentsBasisEventsState.selectedEvent) {
      resetAdminInvestmentsBasisEventForm();
    }
  } catch (error) {
    console.error("[Admin Investments Basis] Errore imprevisto caricamento dati:", error);
    setAdminState(adminInvestmentsBasisEventsStateElement, `Errore caricamento dati: ${error.message || error}`, "error");
  }
}

async function reloadAdminInvestmentsBasisEventsAfterSave(savedId) {
  adminInvestmentsBasisEventsState.selectedId = savedId ? String(savedId) : "";
  adminInvestmentsBasisEventsState.selectedEvent = null;

  await loadAdminInvestmentsBasisEvents({ resetWhenNoSelection: false });

  const savedEvent = (adminInvestmentsBasisEventsState.events || [])
    .find((basisEvent) => String(basisEvent.id ?? "") === String(savedId ?? ""));

  if (savedEvent) {
    adminInvestmentsBasisEventsState.selectedId = getAdminInvestmentsBasisEventRowKey(savedEvent);
    adminInvestmentsBasisEventsState.selectedEvent = savedEvent;
    populateAdminInvestmentsBasisEventForm(savedEvent);
    updateAdminInvestmentsBasisEventDeleteButton();
    renderAdminInvestmentsBasisEventsTable();
  } else {
    resetAdminInvestmentsBasisEventForm();
  }
}

async function saveAdminInvestmentsBasisEvent() {
  if (!supabaseClient) {
    showAdminAlertModal("Attenzione", "Credenziali Supabase mancanti.");
    return;
  }

  const formData = collectAdminInvestmentsBasisEventFormData();
  const validationMessage = validateAdminInvestmentsBasisEventFormData(formData);

  if (validationMessage) {
    showAdminAlertModal("Attenzione", validationMessage);
    return;
  }

  const payload = buildAdminInvestmentsBasisEventPayload(formData);

  try {
    const query = formData.id
      ? supabaseClient
        .from("investments_basis_events")
        .update(payload)
        .eq("id", formData.id)
        .select("id,effective_date,account_id,cost_basis")
        .single()
      : supabaseClient
        .from("investments_basis_events")
        .insert(payload)
        .select("id,effective_date,account_id,cost_basis")
        .single();

    const { data, error } = await query;

    if (error) {
      console.error("[Admin Investments Basis] Errore salvataggio evento:", {
        mode: formData.id ? "update" : "insert",
        formData,
        payload,
        error,
      });
      showAdminAlertModal("Attenzione", `Errore salvataggio evento: ${error.message || error}`);
      return;
    }

    await reloadAdminInvestmentsBasisEventsAfterSave(data?.id ?? formData.id);
  } catch (error) {
    console.error("[Admin Investments Basis] Errore imprevisto salvataggio evento:", {
      formData,
      payload,
      error,
    });
    showAdminAlertModal("Attenzione", `Errore salvataggio evento: ${error.message || error}`);
  }
}

function openAdminInvestmentsBasisEventDeleteModal() {
  if (!adminInvestmentsBasisEventsState.selectedEvent) return;

  openAdminModal(adminInvestmentsBasisEventDeleteModal);
}

function closeAdminInvestmentsBasisEventDeleteModal() {
  closeAdminModal(adminInvestmentsBasisEventDeleteModal);
}

async function deleteAdminInvestmentsBasisEvent() {
  const selectedId = adminInvestmentsBasisEventIdInput?.value.trim() || adminInvestmentsBasisEventsState.selectedEvent?.id || "";

  if (!selectedId) {
    showAdminAlertModal("Attenzione", "Nessun evento selezionato da eliminare.");
    return;
  }

  if (!supabaseClient) {
    showAdminAlertModal("Attenzione", "Credenziali Supabase mancanti.");
    return;
  }

  if (adminInvestmentsBasisEventConfirmDeleteButton) {
    adminInvestmentsBasisEventConfirmDeleteButton.disabled = true;
    adminInvestmentsBasisEventConfirmDeleteButton.textContent = "Elimino...";
  }

  try {
    const { error } = await supabaseClient
      .from("investments_basis_events")
      .delete()
      .eq("id", selectedId);

    if (error) {
      console.error("[Admin Investments Basis] Errore eliminazione evento:", {
        id: selectedId,
        record: adminInvestmentsBasisEventsState.selectedEvent,
        error,
      });
      showAdminAlertModal("Attenzione", `Errore eliminazione evento: ${error.message || error}`);
      return;
    }

    closeAdminInvestmentsBasisEventDeleteModal();
    adminInvestmentsBasisEventsState.selectedId = "";
    adminInvestmentsBasisEventsState.selectedEvent = null;
    await loadAdminInvestmentsBasisEvents({ resetWhenNoSelection: false });
    resetAdminInvestmentsBasisEventForm();
  } catch (error) {
    console.error("[Admin Investments Basis] Errore imprevisto eliminazione evento:", {
      id: selectedId,
      record: adminInvestmentsBasisEventsState.selectedEvent,
      error,
    });
    showAdminAlertModal("Attenzione", `Errore eliminazione evento: ${error.message || error}`);
  } finally {
    if (adminInvestmentsBasisEventConfirmDeleteButton) {
      adminInvestmentsBasisEventConfirmDeleteButton.disabled = false;
      adminInvestmentsBasisEventConfirmDeleteButton.textContent = "Elimina";
    }
  }
}

function getAdminPortfolioAssetRowKey(asset) {
  return String(asset?.id ?? "");
}

function sortAdminPortfolioAssets(assets) {
  return [...(assets || [])].sort((first, second) => {
    const createdAtCompare = String(second?.created_at || "").localeCompare(String(first?.created_at || ""));
    if (createdAtCompare !== 0) return createdAtCompare;

    return String(first?.asset_name || "").localeCompare(String(second?.asset_name || ""), "it", { sensitivity: "base" });
  });
}

function sortAdminPortfolioAssetDossiers(dossiers) {
  return [...(dossiers || [])]
    .filter((dossier) => dossier?.is_closed !== true)
    .sort((first, second) => {
      const firstOrder = Number(first?.order);
      const secondOrder = Number(second?.order);

      if (Number.isFinite(firstOrder) && Number.isFinite(secondOrder) && firstOrder !== secondOrder) {
        return firstOrder - secondOrder;
      }

      if (Number.isFinite(firstOrder) && !Number.isFinite(secondOrder)) return -1;
      if (!Number.isFinite(firstOrder) && Number.isFinite(secondOrder)) return 1;

      return String(first?.label || "").localeCompare(String(second?.label || ""), "it", { sensitivity: "base" });
    });
}

function getAdminPortfolioAssetDossierLabel(dossierId) {
  const dossier = (adminPortfolioAssetsState.dossiers || [])
    .find((item) => String(item.account_id || "") === String(dossierId || ""));

  return dossier?.label || dossierId || "—";
}

function renderAdminPortfolioAssetDossierOptions() {
  if (!adminPortfolioAssetDossierSelect) return;

  const currentValue = adminPortfolioAssetDossierSelect.value;
  adminPortfolioAssetDossierSelect.textContent = "";

  const emptyOption = document.createElement("option");
  emptyOption.value = "";
  emptyOption.textContent = "Seleziona dossier";
  adminPortfolioAssetDossierSelect.appendChild(emptyOption);

  adminPortfolioAssetsState.dossiers.forEach((dossier) => {
    const option = document.createElement("option");
    option.value = String(dossier.account_id || "");
    option.textContent = String(dossier.label || dossier.account_id || "");
    adminPortfolioAssetDossierSelect.appendChild(option);
  });

  if (currentValue && adminPortfolioAssetsState.dossiers.some((dossier) => String(dossier.account_id || "") === currentValue)) {
    adminPortfolioAssetDossierSelect.value = currentValue;
  }
}

function updateAdminPortfolioAssetDeleteButton() {
  if (!adminPortfolioAssetDeleteButton) return;

  adminPortfolioAssetDeleteButton.disabled = !adminPortfolioAssetsState.selectedAsset;
}

function formatAdminBooleanStatus(type, value) {
  const badge = document.createElement("span");
  const isActive = value === true;

  badge.className = `admin-boolean-status is-${type}-${isActive ? "true" : "false"}`;
  badge.textContent = type === "visible"
    ? (isActive ? "Visibile" : "Nascosto")
    : (isActive ? "Chiuso" : "Attivo");

  return badge;
}

function renderAdminPortfolioAssetsTable() {
  if (!adminPortfolioAssetsTableBody) return;

  const sortedAssets = sortAdminPortfolioAssets(adminPortfolioAssetsState.assets);
  adminPortfolioAssetsTableBody.textContent = "";

  if (!sortedAssets.length) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");

    cell.colSpan = 5;
    cell.textContent = "Nessun asset trovato.";
    row.appendChild(cell);
    adminPortfolioAssetsTableBody.appendChild(row);
    return;
  }

  sortedAssets.forEach((asset) => {
    const row = document.createElement("tr");
    const rowKey = getAdminPortfolioAssetRowKey(asset);

    row.dataset.assetId = rowKey;
    row.classList.toggle("is-selected", rowKey === adminPortfolioAssetsState.selectedId);

    appendAdminTableCell(row, asset.asset_name);
    appendAdminTableCell(row, asset.isin);
    appendAdminTableCell(row, getAdminPortfolioAssetDossierLabel(asset.dossier_id));
    appendAdminTableElementCell(row, formatAdminBooleanStatus("visible", asset.visible));
    appendAdminTableElementCell(row, formatAdminBooleanStatus("closed", asset.is_closed));

    row.addEventListener("click", () => {
      adminPortfolioAssetsState.selectedId = rowKey;
      adminPortfolioAssetsState.selectedAsset = asset;
      populateAdminPortfolioAssetForm(asset);
      updateAdminPortfolioAssetDeleteButton();
      renderAdminPortfolioAssetsTable();
    });

    adminPortfolioAssetsTableBody.appendChild(row);
  });
}

function populateAdminPortfolioAssetForm(asset) {
  if (
    !adminPortfolioAssetIdInput ||
    !adminPortfolioAssetNameInput ||
    !adminPortfolioAssetIsinInput ||
    !adminPortfolioAssetDossierSelect ||
    !adminPortfolioAssetVisibleInput ||
    !adminPortfolioAssetIsClosedInput ||
    !adminPortfolioAssetClosedDateInput
  ) {
    return;
  }

  adminPortfolioAssetIdInput.value = asset?.id ?? "";
  adminPortfolioAssetNameInput.value = asset?.asset_name ?? "";
  adminPortfolioAssetIsinInput.value = asset?.isin ?? "";
  adminPortfolioAssetDossierSelect.value = asset?.dossier_id ?? "";
  adminPortfolioAssetVisibleInput.checked = asset?.visible === true;
  adminPortfolioAssetIsClosedInput.checked = asset?.is_closed === true;
  adminPortfolioAssetClosedDateInput.value = asset?.closed_date ?? "";
  syncAdminPortfolioAssetClosedDate();
}

function syncAdminPortfolioAssetClosedDate() {
  if (!adminPortfolioAssetClosedDateInput) return;

  const closed = adminPortfolioAssetIsClosedInput?.checked === true;
  adminPortfolioAssetClosedDateInput.disabled = !closed;
  if (!closed) adminPortfolioAssetClosedDateInput.value = "";
}

function resetAdminPortfolioAssetForm() {
  adminPortfolioAssetsState.selectedId = "";
  adminPortfolioAssetsState.selectedAsset = null;
  populateAdminPortfolioAssetForm({
    id: "",
    asset_name: "",
    isin: "",
    dossier_id: "",
    visible: true,
    is_closed: false,
  });
  updateAdminPortfolioAssetDeleteButton();
  renderAdminPortfolioAssetsTable();
}

function collectAdminPortfolioAssetFormData() {
  return {
    id: adminPortfolioAssetIdInput?.value.trim() || null,
    asset_name: adminPortfolioAssetNameInput?.value.trim() || "",
    isin: adminPortfolioAssetIsinInput?.value.trim() || "",
    dossier_id: adminPortfolioAssetDossierSelect?.value.trim() || "",
    visible: adminPortfolioAssetVisibleInput?.checked === true,
    is_closed: adminPortfolioAssetIsClosedInput?.checked === true,
    closed_date: adminPortfolioAssetClosedDateInput?.value || null,
  };
}

function validateAdminPortfolioAssetFormData(formData) {
  if (!formData.asset_name) return "Asset Name obbligatorio.";
  if (!formData.isin) return "ISIN obbligatorio.";
  if (!formData.dossier_id) return "Dossier obbligatorio.";
  if (formData.is_closed) {
    const date = formData.closed_date || "";
    const timestamp = Date.parse(`${date}T00:00:00Z`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(timestamp) ||
        new Date(timestamp).toISOString().slice(0, 10) !== date) {
      return "Inserisci una data di chiusura valida per il titolo chiuso.";
    }
  }

  return "";
}

function buildAdminPortfolioAssetPayload(formData) {
  return {
    asset_name: formData.asset_name,
    isin: formData.isin,
    dossier_id: formData.dossier_id,
    visible: formData.visible,
    is_closed: formData.is_closed,
    closed_date: formData.is_closed ? formData.closed_date : null,
  };
}

async function loadAdminPortfolioAssets(options = {}) {
  const resetWhenNoSelection = options.resetWhenNoSelection !== false;

  if (!supabaseClient) {
    setAdminState(adminPortfolioAssetsStateElement, "Credenziali Supabase mancanti.", "error");
    return;
  }

  setAdminState(adminPortfolioAssetsStateElement, "Caricamento assets...");

  try {
    const [assetsResult, dossiersResult] = await Promise.all([
      supabaseClient
        .from("portfolio_assets")
        .select("id,created_at,asset_name,isin,dossier_id,is_closed,visible,closed_date")
        .order("created_at", { ascending: false })
        .order("asset_name", { ascending: true }),
      supabaseClient
        .from("dossiers")
        .select("account_id,label,order,is_closed")
        .eq("is_closed", false)
        .order("order", { ascending: true, nullsFirst: false })
        .order("label", { ascending: true }),
    ]);

    if (assetsResult.error || dossiersResult.error) {
      console.error("[Admin Portfolio Assets] Errore caricamento dati:", {
        assetsError: assetsResult.error,
        dossiersError: dossiersResult.error,
      });
      setAdminState(
        adminPortfolioAssetsStateElement,
        `Errore caricamento dati: ${(assetsResult.error || dossiersResult.error)?.message}`,
        "error",
      );
      return;
    }

    adminPortfolioAssetsState.assets = sortAdminPortfolioAssets(assetsResult.data);
    adminPortfolioAssetsState.dossiers = sortAdminPortfolioAssetDossiers(dossiersResult.data);
    setAdminState(adminPortfolioAssetsStateElement, "");
    renderAdminPortfolioAssetDossierOptions();
    renderAdminPortfolioAssetsTable();

    if (resetWhenNoSelection && !adminPortfolioAssetsState.selectedAsset) {
      resetAdminPortfolioAssetForm();
    }
  } catch (error) {
    console.error("[Admin Portfolio Assets] Errore imprevisto caricamento dati:", error);
    setAdminState(adminPortfolioAssetsStateElement, `Errore caricamento dati: ${error.message || error}`, "error");
  }
}

async function reloadAdminPortfolioAssetsAfterSave(savedId) {
  adminPortfolioAssetsState.selectedId = savedId ? String(savedId) : "";
  adminPortfolioAssetsState.selectedAsset = null;

  await loadAdminPortfolioAssets({ resetWhenNoSelection: false });

  const savedAsset = (adminPortfolioAssetsState.assets || [])
    .find((asset) => String(asset.id ?? "") === String(savedId ?? ""));

  if (savedAsset) {
    adminPortfolioAssetsState.selectedId = getAdminPortfolioAssetRowKey(savedAsset);
    adminPortfolioAssetsState.selectedAsset = savedAsset;
    populateAdminPortfolioAssetForm(savedAsset);
    updateAdminPortfolioAssetDeleteButton();
    renderAdminPortfolioAssetsTable();
  } else {
    resetAdminPortfolioAssetForm();
  }
}

async function saveAdminPortfolioAsset() {
  if (!supabaseClient) {
    showAdminAlertModal("Attenzione", "Credenziali Supabase mancanti.");
    return;
  }

  const formData = collectAdminPortfolioAssetFormData();
  const validationMessage = validateAdminPortfolioAssetFormData(formData);

  if (validationMessage) {
    showAdminAlertModal("Attenzione", validationMessage);
    return;
  }

  const selectedAsset = adminPortfolioAssetsState.selectedAsset;
  if (!formData.is_closed && selectedAsset?.closed_date &&
      String(selectedAsset.id) === formData.id &&
      !window.confirm("Riaprire il titolo? La data di chiusura verrà rimossa e non sarà più disponibile per i calcoli storici.")) {
    adminPortfolioAssetIsClosedInput.checked = selectedAsset.is_closed === true;
    adminPortfolioAssetClosedDateInput.value = selectedAsset.closed_date;
    syncAdminPortfolioAssetClosedDate();
    return;
  }

  const payload = buildAdminPortfolioAssetPayload(formData);
  const selectColumns = "id,created_at,asset_name,isin,dossier_id,is_closed,visible,closed_date";

  try {
    const query = formData.id
      ? supabaseClient
        .from("portfolio_assets")
        .update(payload)
        .eq("id", formData.id)
        .select(selectColumns)
        .single()
      : supabaseClient
        .from("portfolio_assets")
        .insert(payload)
        .select(selectColumns)
        .single();

    const { data, error } = await query;

    if (error) {
      console.error("[Admin Portfolio Assets] Errore salvataggio asset:", {
        mode: formData.id ? "update" : "insert",
        formData,
        payload,
        error,
      });
      showAdminAlertModal("Attenzione", `Errore salvataggio asset: ${error.message || error}`);
      return;
    }

    await reloadAdminPortfolioAssetsAfterSave(data?.id ?? formData.id);
  } catch (error) {
    console.error("[Admin Portfolio Assets] Errore imprevisto salvataggio asset:", {
      formData,
      payload,
      error,
    });
    showAdminAlertModal("Attenzione", `Errore salvataggio asset: ${error.message || error}`);
  }
}

function openAdminPortfolioAssetDeleteModal() {
  if (!adminPortfolioAssetsState.selectedAsset) return;

  openAdminModal(adminPortfolioAssetDeleteModal);
}

function closeAdminPortfolioAssetDeleteModal() {
  closeAdminModal(adminPortfolioAssetDeleteModal);
}

async function deleteAdminPortfolioAsset() {
  const selectedId = adminPortfolioAssetIdInput?.value.trim() || adminPortfolioAssetsState.selectedAsset?.id || "";

  if (!selectedId) {
    showAdminAlertModal("Attenzione", "Nessun asset selezionato da eliminare.");
    return;
  }

  if (!supabaseClient) {
    showAdminAlertModal("Attenzione", "Credenziali Supabase mancanti.");
    return;
  }

  if (adminPortfolioAssetConfirmDeleteButton) {
    adminPortfolioAssetConfirmDeleteButton.disabled = true;
    adminPortfolioAssetConfirmDeleteButton.textContent = "Elimino...";
  }

  try {
    const { error } = await supabaseClient
      .from("portfolio_assets")
      .delete()
      .eq("id", selectedId);

    if (error) {
      console.error("[Admin Portfolio Assets] Errore eliminazione asset:", {
        id: selectedId,
        record: adminPortfolioAssetsState.selectedAsset,
        error,
      });
      showAdminAlertModal("Attenzione", `Errore eliminazione asset: ${error.message || error}`);
      return;
    }

    closeAdminPortfolioAssetDeleteModal();
    adminPortfolioAssetsState.selectedId = "";
    adminPortfolioAssetsState.selectedAsset = null;
    await loadAdminPortfolioAssets({ resetWhenNoSelection: false });
    resetAdminPortfolioAssetForm();
  } catch (error) {
    console.error("[Admin Portfolio Assets] Errore imprevisto eliminazione asset:", {
      id: selectedId,
      record: adminPortfolioAssetsState.selectedAsset,
      error,
    });
    showAdminAlertModal("Attenzione", `Errore eliminazione asset: ${error.message || error}`);
  } finally {
    if (adminPortfolioAssetConfirmDeleteButton) {
      adminPortfolioAssetConfirmDeleteButton.disabled = false;
      adminPortfolioAssetConfirmDeleteButton.textContent = "Elimina";
    }
  }
}

function getAdminPortfolioBasisEventRowKey(basisEvent) {
  return String(basisEvent?.id ?? "");
}

function sortAdminPortfolioBasisEvents(events) {
  return [...(events || [])].sort((first, second) => {
    const firstDate = String(first?.effective_date || "");
    const secondDate = String(second?.effective_date || "");

    if (firstDate !== secondDate) {
      return secondDate.localeCompare(firstDate);
    }

    const firstCreatedAt = String(first?.created_at || "");
    const secondCreatedAt = String(second?.created_at || "");
    return secondCreatedAt.localeCompare(firstCreatedAt);
  });
}

function sortAdminPortfolioBasisAssets(assets) {
  return [...(assets || [])].sort((first, second) => (
    String(first?.asset_name || "").localeCompare(String(second?.asset_name || ""), "it", { sensitivity: "base" })
  ));
}

function getAdminPortfolioBasisDossierLabel(dossierId) {
  const dossier = (adminPortfolioBasisEventsState.dossiers || [])
    .find((item) => String(item.account_id || "") === String(dossierId || ""));

  return dossier?.label || dossierId || "—";
}

function getAdminPortfolioBasisFilteredAssets() {
  const dossierId = adminPortfolioBasisEventDossierSelect?.value.trim() || "";
  const assets = adminPortfolioBasisEventsState.assets || [];

  if (!dossierId) return assets;

  return assets.filter((asset) => String(asset?.dossier_id || "") === dossierId);
}

function renderAdminPortfolioBasisDossierOptions() {
  if (!adminPortfolioBasisEventDossierSelect) return;

  const currentValue = adminPortfolioBasisEventDossierSelect.value;
  adminPortfolioBasisEventDossierSelect.textContent = "";

  const emptyOption = document.createElement("option");
  emptyOption.value = "";
  emptyOption.textContent = "Seleziona dossier";
  adminPortfolioBasisEventDossierSelect.appendChild(emptyOption);

  adminPortfolioBasisEventsState.dossiers.forEach((dossier) => {
    const option = document.createElement("option");
    option.value = String(dossier.account_id || "");
    option.textContent = String(dossier.label || dossier.account_id || "");
    adminPortfolioBasisEventDossierSelect.appendChild(option);
  });

  if (currentValue && adminPortfolioBasisEventsState.dossiers.some((dossier) => String(dossier.account_id || "") === currentValue)) {
    adminPortfolioBasisEventDossierSelect.value = currentValue;
  }
}

function renderAdminPortfolioBasisAssetOptions(selectedIsin = "") {
  if (!adminPortfolioBasisEventAssetSelect) return;

  const currentValue = selectedIsin || adminPortfolioBasisEventAssetSelect.value;
  const filteredAssets = getAdminPortfolioBasisFilteredAssets();
  adminPortfolioBasisEventAssetSelect.textContent = "";

  const emptyOption = document.createElement("option");
  emptyOption.value = "";
  emptyOption.textContent = "Seleziona asset";
  adminPortfolioBasisEventAssetSelect.appendChild(emptyOption);

  filteredAssets.forEach((asset) => {
    const isin = String(asset?.isin || "");
    const assetName = String(asset?.asset_name || "");
    const option = document.createElement("option");

    option.value = isin;
    option.textContent = `${assetName || "Asset"} - ${isin || "ISIN"}`;
    option.dataset.assetName = assetName;
    adminPortfolioBasisEventAssetSelect.appendChild(option);
  });

  if (currentValue && filteredAssets.some((asset) => String(asset?.isin || "") === currentValue)) {
    adminPortfolioBasisEventAssetSelect.value = currentValue;
  }
}

function applyAdminPortfolioBasisSelectedAsset() {
  if (!adminPortfolioBasisEventAssetSelect) return;

  const selectedOption = adminPortfolioBasisEventAssetSelect.selectedOptions?.[0];

  if (!selectedOption?.value) return;

  if (adminPortfolioBasisEventIsinInput) {
    adminPortfolioBasisEventIsinInput.value = selectedOption.value;
  }

  if (adminPortfolioBasisEventAssetNameInput) {
    adminPortfolioBasisEventAssetNameInput.value = selectedOption.dataset.assetName || "";
  }
}

function updateAdminPortfolioBasisEventDeleteButton() {
  if (!adminPortfolioBasisEventDeleteButton) return;

  adminPortfolioBasisEventDeleteButton.disabled = !adminPortfolioBasisEventsState.selectedEvent;
}

function renderAdminPortfolioBasisEventsTable() {
  if (!adminPortfolioBasisEventsTableBody) return;

  const sortedEvents = sortAdminPortfolioBasisEvents(adminPortfolioBasisEventsState.events);
  adminPortfolioBasisEventsTableBody.textContent = "";

  if (!sortedEvents.length) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");

    cell.colSpan = 6;
    cell.textContent = "Nessun evento trovato.";
    row.appendChild(cell);
    adminPortfolioBasisEventsTableBody.appendChild(row);
    return;
  }

  sortedEvents.forEach((basisEvent) => {
    const row = document.createElement("tr");
    const rowKey = getAdminPortfolioBasisEventRowKey(basisEvent);

    row.dataset.eventId = rowKey;
    row.classList.toggle("is-selected", rowKey === adminPortfolioBasisEventsState.selectedId);

    appendAdminTableCell(row, formatDashboardDate(basisEvent.effective_date));
    appendAdminTableCell(row, getAdminPortfolioBasisDossierLabel(basisEvent.dossier_id));
    appendAdminTableCell(row, basisEvent.isin);
    appendAdminTableCell(row, basisEvent.asset_name);
    appendAdminTableCell(row, formatEuro(basisEvent.cost_basis), "num");
    appendAdminTableCell(row, basisEvent.note);

    row.addEventListener("click", () => {
      adminPortfolioBasisEventsState.selectedId = rowKey;
      adminPortfolioBasisEventsState.selectedEvent = basisEvent;
      populateAdminPortfolioBasisEventForm(basisEvent);
      updateAdminPortfolioBasisEventDeleteButton();
      renderAdminPortfolioBasisEventsTable();
    });

    adminPortfolioBasisEventsTableBody.appendChild(row);
  });
}

function populateAdminPortfolioBasisEventForm(basisEvent) {
  if (
    !adminPortfolioBasisEventIdInput ||
    !adminPortfolioBasisEventEffectiveDateInput ||
    !adminPortfolioBasisEventDossierSelect ||
    !adminPortfolioBasisEventIsinInput ||
    !adminPortfolioBasisEventAssetNameInput ||
    !adminPortfolioBasisEventCostBasisInput ||
    !adminPortfolioBasisEventNoteInput
  ) {
    return;
  }

  adminPortfolioBasisEventIdInput.value = basisEvent?.id ?? "";
  adminPortfolioBasisEventEffectiveDateInput.value = basisEvent?.effective_date ?? "";
  adminPortfolioBasisEventDossierSelect.value = basisEvent?.dossier_id ?? "";
  renderAdminPortfolioBasisAssetOptions(basisEvent?.isin ?? "");
  adminPortfolioBasisEventIsinInput.value = basisEvent?.isin ?? "";
  adminPortfolioBasisEventAssetNameInput.value = basisEvent?.asset_name ?? "";
  adminPortfolioBasisEventCostBasisInput.value = formatAdminItalianNumberInput(basisEvent?.cost_basis);
  adminPortfolioBasisEventNoteInput.value = basisEvent?.note ?? "";
}

function resetAdminPortfolioBasisEventForm() {
  adminPortfolioBasisEventsState.selectedId = "";
  adminPortfolioBasisEventsState.selectedEvent = null;
  populateAdminPortfolioBasisEventForm({
    id: "",
    effective_date: "",
    dossier_id: "",
    isin: "",
    asset_name: "",
    cost_basis: "",
    note: "",
  });
  updateAdminPortfolioBasisEventDeleteButton();
  renderAdminPortfolioBasisEventsTable();
}

function collectAdminPortfolioBasisEventFormData() {
  return {
    id: adminPortfolioBasisEventIdInput?.value.trim() || null,
    effective_date: adminPortfolioBasisEventEffectiveDateInput?.value.trim() || "",
    dossier_id: adminPortfolioBasisEventDossierSelect?.value.trim() || "",
    isin: adminPortfolioBasisEventIsinInput?.value.trim() || "",
    asset_name: adminPortfolioBasisEventAssetNameInput?.value.trim() || "",
    cost_basis: parseAdminItalianNumber(adminPortfolioBasisEventCostBasisInput?.value),
    note: adminPortfolioBasisEventNoteInput?.value.trim() || null,
  };
}

function validateAdminPortfolioBasisEventFormData(formData) {
  if (!formData.effective_date) return "Effective Date obbligatoria.";
  if (!formData.dossier_id) return "Dossier obbligatorio.";
  if (!formData.isin) return "ISIN obbligatorio.";
  if (!formData.asset_name) return "Asset Name obbligatorio.";
  if (!Number.isFinite(formData.cost_basis)) return "Cost Basis obbligatorio e numerico.";

  return "";
}

function buildAdminPortfolioBasisEventPayload(formData) {
  return {
    effective_date: formData.effective_date,
    dossier_id: formData.dossier_id,
    isin: formData.isin,
    asset_name: formData.asset_name,
    cost_basis: formData.cost_basis,
    note: formData.note,
  };
}

async function loadAdminPortfolioBasisEvents(options = {}) {
  const resetWhenNoSelection = options.resetWhenNoSelection !== false;

  if (!supabaseClient) {
    setAdminState(adminPortfolioBasisEventsStateElement, "Credenziali Supabase mancanti.", "error");
    return;
  }

  setAdminState(adminPortfolioBasisEventsStateElement, "Caricamento eventi...");

  try {
    const [eventsResult, dossiersResult, assetsResult] = await Promise.all([
      supabaseClient
        .from("portfolio_basis_events")
        .select("id,created_at,effective_date,dossier_id,isin,asset_name,cost_basis,note")
        .order("effective_date", { ascending: false })
        .order("created_at", { ascending: false }),
      supabaseClient
        .from("dossiers")
        .select("account_id,label,order,is_closed")
        .eq("is_closed", false)
        .order("order", { ascending: true, nullsFirst: false })
        .order("label", { ascending: true }),
      supabaseClient
        .from("portfolio_assets")
        .select("dossier_id,isin,asset_name,visible,is_closed")
        .eq("visible", true)
        .eq("is_closed", false)
        .order("asset_name", { ascending: true }),
    ]);

    if (eventsResult.error || dossiersResult.error || assetsResult.error) {
      console.error("[Admin Portfolio Basis] Errore caricamento dati:", {
        eventsError: eventsResult.error,
        dossiersError: dossiersResult.error,
        assetsError: assetsResult.error,
      });
      setAdminState(
        adminPortfolioBasisEventsStateElement,
        `Errore caricamento dati: ${(eventsResult.error || dossiersResult.error || assetsResult.error)?.message}`,
        "error",
      );
      return;
    }

    adminPortfolioBasisEventsState.events = sortAdminPortfolioBasisEvents(eventsResult.data);
    adminPortfolioBasisEventsState.dossiers = sortAdminPortfolioAssetDossiers(dossiersResult.data);
    adminPortfolioBasisEventsState.assets = sortAdminPortfolioBasisAssets(assetsResult.data);
    setAdminState(adminPortfolioBasisEventsStateElement, "");
    renderAdminPortfolioBasisDossierOptions();
    renderAdminPortfolioBasisAssetOptions();
    renderAdminPortfolioBasisEventsTable();

    if (resetWhenNoSelection && !adminPortfolioBasisEventsState.selectedEvent) {
      resetAdminPortfolioBasisEventForm();
    }
  } catch (error) {
    console.error("[Admin Portfolio Basis] Errore imprevisto caricamento dati:", error);
    setAdminState(adminPortfolioBasisEventsStateElement, `Errore caricamento dati: ${error.message || error}`, "error");
  }
}

async function reloadAdminPortfolioBasisEventsAfterSave(savedId) {
  adminPortfolioBasisEventsState.selectedId = savedId ? String(savedId) : "";
  adminPortfolioBasisEventsState.selectedEvent = null;

  await loadAdminPortfolioBasisEvents({ resetWhenNoSelection: false });

  const savedEvent = (adminPortfolioBasisEventsState.events || [])
    .find((basisEvent) => String(basisEvent.id ?? "") === String(savedId ?? ""));

  if (savedEvent) {
    adminPortfolioBasisEventsState.selectedId = getAdminPortfolioBasisEventRowKey(savedEvent);
    adminPortfolioBasisEventsState.selectedEvent = savedEvent;
    populateAdminPortfolioBasisEventForm(savedEvent);
    updateAdminPortfolioBasisEventDeleteButton();
    renderAdminPortfolioBasisEventsTable();
  } else {
    resetAdminPortfolioBasisEventForm();
  }
}

async function saveAdminPortfolioBasisEvent() {
  if (!supabaseClient) {
    showAdminAlertModal("Attenzione", "Credenziali Supabase mancanti.");
    return;
  }

  const formData = collectAdminPortfolioBasisEventFormData();
  const validationMessage = validateAdminPortfolioBasisEventFormData(formData);

  if (validationMessage) {
    showAdminAlertModal("Attenzione", validationMessage);
    return;
  }

  const payload = buildAdminPortfolioBasisEventPayload(formData);
  const selectColumns = "id,created_at,effective_date,dossier_id,isin,asset_name,cost_basis,note";

  try {
    const query = formData.id
      ? supabaseClient
        .from("portfolio_basis_events")
        .update(payload)
        .eq("id", formData.id)
        .select(selectColumns)
        .single()
      : supabaseClient
        .from("portfolio_basis_events")
        .insert(payload)
        .select(selectColumns)
        .single();

    const { data, error } = await query;

    if (error) {
      console.error("[Admin Portfolio Basis] Errore salvataggio evento:", {
        mode: formData.id ? "update" : "insert",
        formData,
        payload,
        error,
      });
      showAdminAlertModal("Attenzione", `Errore salvataggio evento: ${error.message || error}`);
      return;
    }

    await reloadAdminPortfolioBasisEventsAfterSave(data?.id ?? formData.id);
  } catch (error) {
    console.error("[Admin Portfolio Basis] Errore imprevisto salvataggio evento:", {
      formData,
      payload,
      error,
    });
    showAdminAlertModal("Attenzione", `Errore salvataggio evento: ${error.message || error}`);
  }
}

function openAdminPortfolioBasisEventDeleteModal() {
  if (!adminPortfolioBasisEventsState.selectedEvent) return;

  openAdminModal(adminPortfolioBasisEventDeleteModal);
}

function closeAdminPortfolioBasisEventDeleteModal() {
  closeAdminModal(adminPortfolioBasisEventDeleteModal);
}

async function deleteAdminPortfolioBasisEvent() {
  const selectedId = adminPortfolioBasisEventIdInput?.value.trim() || adminPortfolioBasisEventsState.selectedEvent?.id || "";

  if (!selectedId) {
    showAdminAlertModal("Attenzione", "Nessun evento selezionato da eliminare.");
    return;
  }

  if (!supabaseClient) {
    showAdminAlertModal("Attenzione", "Credenziali Supabase mancanti.");
    return;
  }

  if (adminPortfolioBasisEventConfirmDeleteButton) {
    adminPortfolioBasisEventConfirmDeleteButton.disabled = true;
    adminPortfolioBasisEventConfirmDeleteButton.textContent = "Elimino...";
  }

  try {
    const { error } = await supabaseClient
      .from("portfolio_basis_events")
      .delete()
      .eq("id", selectedId);

    if (error) {
      console.error("[Admin Portfolio Basis] Errore eliminazione evento:", {
        id: selectedId,
        record: adminPortfolioBasisEventsState.selectedEvent,
        error,
      });
      showAdminAlertModal("Attenzione", `Errore eliminazione evento: ${error.message || error}`);
      return;
    }

    closeAdminPortfolioBasisEventDeleteModal();
    adminPortfolioBasisEventsState.selectedId = "";
    adminPortfolioBasisEventsState.selectedEvent = null;
    await loadAdminPortfolioBasisEvents({ resetWhenNoSelection: false });
    resetAdminPortfolioBasisEventForm();
  } catch (error) {
    console.error("[Admin Portfolio Basis] Errore imprevisto eliminazione evento:", {
      id: selectedId,
      record: adminPortfolioBasisEventsState.selectedEvent,
      error,
    });
    showAdminAlertModal("Attenzione", `Errore eliminazione evento: ${error.message || error}`);
  } finally {
    if (adminPortfolioBasisEventConfirmDeleteButton) {
      adminPortfolioBasisEventConfirmDeleteButton.disabled = false;
      adminPortfolioBasisEventConfirmDeleteButton.textContent = "Elimina";
    }
  }
}

function initAdminDossiersPage() {
  if (!adminDossierForm || !adminDossiersTableBody) return;

  initAdminAlertModal();
  adminDossierNewButton?.addEventListener("click", () => resetAdminDossierForm(true));
  adminDossierDeleteButton?.addEventListener("click", openAdminDossierDeleteModal);
  adminDossierCancelDeleteButton?.addEventListener("click", closeAdminDossierDeleteModal);
  adminDossierConfirmDeleteButton?.addEventListener("click", deleteAdminDossier);
  adminDossierDeleteModal?.addEventListener("click", (event) => {
    if (event.target === adminDossierDeleteModal) {
      closeAdminDossierDeleteModal();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && adminDossierDeleteModal?.classList.contains("is-open")) {
      closeAdminDossierDeleteModal();
    }
  });
  adminDossierForm.addEventListener("submit", (event) => {
    event.preventDefault();
    saveAdminDossier();
  });

  resetAdminDossierForm();
  loadAdminDossiers();
}

function initAdminInvestmentsBasisEventsPage() {
  if (!adminInvestmentsBasisEventForm || !adminInvestmentsBasisEventsTableBody) return;

  initAdminAlertModal();
  adminInvestmentsBasisEventNewButton?.addEventListener("click", resetAdminInvestmentsBasisEventForm);
  adminInvestmentsBasisEventDeleteButton?.addEventListener("click", openAdminInvestmentsBasisEventDeleteModal);
  adminInvestmentsBasisEventCancelDeleteButton?.addEventListener("click", closeAdminInvestmentsBasisEventDeleteModal);
  adminInvestmentsBasisEventConfirmDeleteButton?.addEventListener("click", deleteAdminInvestmentsBasisEvent);
  adminInvestmentsBasisEventDeleteModal?.addEventListener("click", (event) => {
    if (event.target === adminInvestmentsBasisEventDeleteModal) {
      closeAdminInvestmentsBasisEventDeleteModal();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && adminInvestmentsBasisEventDeleteModal?.classList.contains("is-open")) {
      closeAdminInvestmentsBasisEventDeleteModal();
    }
  });
  adminInvestmentsBasisEventForm.addEventListener("submit", (event) => {
    event.preventDefault();
    saveAdminInvestmentsBasisEvent();
  });

  resetAdminInvestmentsBasisEventForm();
  loadAdminInvestmentsBasisEvents();
}

function initAdminPortfolioAssetsPage() {
  if (!adminPortfolioAssetForm || !adminPortfolioAssetsTableBody) return;

  initAdminAlertModal();
  adminPortfolioAssetIsClosedInput?.addEventListener("change", syncAdminPortfolioAssetClosedDate);
  adminPortfolioAssetNewButton?.addEventListener("click", resetAdminPortfolioAssetForm);
  adminPortfolioAssetDeleteButton?.addEventListener("click", openAdminPortfolioAssetDeleteModal);
  adminPortfolioAssetCancelDeleteButton?.addEventListener("click", closeAdminPortfolioAssetDeleteModal);
  adminPortfolioAssetConfirmDeleteButton?.addEventListener("click", deleteAdminPortfolioAsset);
  adminPortfolioAssetDeleteModal?.addEventListener("click", (event) => {
    if (event.target === adminPortfolioAssetDeleteModal) {
      closeAdminPortfolioAssetDeleteModal();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && adminPortfolioAssetDeleteModal?.classList.contains("is-open")) {
      closeAdminPortfolioAssetDeleteModal();
    }
  });
  adminPortfolioAssetForm.addEventListener("submit", (event) => {
    event.preventDefault();
    saveAdminPortfolioAsset();
  });

  resetAdminPortfolioAssetForm();
  loadAdminPortfolioAssets();
}

function initAdminPortfolioBasisEventsPage() {
  if (!adminPortfolioBasisEventForm || !adminPortfolioBasisEventsTableBody) return;

  initAdminAlertModal();
  adminPortfolioBasisEventNewButton?.addEventListener("click", resetAdminPortfolioBasisEventForm);
  adminPortfolioBasisEventDeleteButton?.addEventListener("click", openAdminPortfolioBasisEventDeleteModal);
  adminPortfolioBasisEventCancelDeleteButton?.addEventListener("click", closeAdminPortfolioBasisEventDeleteModal);
  adminPortfolioBasisEventConfirmDeleteButton?.addEventListener("click", deleteAdminPortfolioBasisEvent);
  adminPortfolioBasisEventDeleteModal?.addEventListener("click", (event) => {
    if (event.target === adminPortfolioBasisEventDeleteModal) {
      closeAdminPortfolioBasisEventDeleteModal();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && adminPortfolioBasisEventDeleteModal?.classList.contains("is-open")) {
      closeAdminPortfolioBasisEventDeleteModal();
    }
  });
  adminPortfolioBasisEventDossierSelect?.addEventListener("change", () => {
    renderAdminPortfolioBasisAssetOptions();
  });
  adminPortfolioBasisEventAssetSelect?.addEventListener("change", applyAdminPortfolioBasisSelectedAsset);
  adminPortfolioBasisEventForm.addEventListener("submit", (event) => {
    event.preventDefault();
    saveAdminPortfolioBasisEvent();
  });

  resetAdminPortfolioBasisEventForm();
  loadAdminPortfolioBasisEvents();
}

function initAdminDbSchemaPage() {
  if (!adminDbSchemaTableBody) return;

  initAdminAlertModal();
  adminDbSchemaTableFilter?.addEventListener("change", applyDatabaseSchemaFilters);
  adminDbSchemaSearchInput?.addEventListener("input", applyDatabaseSchemaFilters);
  adminDbSchemaCopyButton?.addEventListener("click", copyDatabaseSchemaToClipboard);

  loadDatabaseSchema();
}


async function loadMovimenti() {
  const viewRequestId = enterMovimentiMonthlyMode();
  if (!supabaseClient) {
    renderMovimentiState("error-state", "Credenziali Supabase mancanti.");
    setSummaryError();
    return;
  }

  const { startDate, endDateExclusive } = getMovimentiDateRange();
  applyMovimentiFilterButton.disabled = true;
  if (movimentiPrevMonthButton) movimentiPrevMonthButton.disabled = true;
  if (movimentiNextMonthButton) movimentiNextMonthButton.disabled = true;
  applyMovimentiFilterButton.textContent = "Carico...";
  renderMovimentiState("loading-state", "Caricamento movimenti...", true);
  const summariesPromise = loadMovimentiSummaries();

  try {
    await ensureMovementCheckpoints();
    const { data, error } = await supabaseClient
      .from("transactions")
      .select("*,transaction_tags(tag_id,tags(id,name,color))")
      .gte("date", startDate)
      .lt("date", endDateExclusive)
      .order("date", { ascending: false })
      .order("created_at", { ascending: false })
      .order("id", { ascending: false })
      .limit(100);

    if (viewRequestId !== movimentiSearchState.requestId || movimentiSearchState.mode !== "monthly") return;
    if (error) {
      renderMovimentiState("error-state", `Errore lettura movimenti: ${error.message}`);
      return;
    }

    renderMovimentiTable(data);
  } catch (error) {
    if (viewRequestId === movimentiSearchState.requestId && movimentiSearchState.mode === "monthly") {
      renderMovimentiState("error-state", `Errore lettura movimenti: ${error.message}`);
    }
  } finally {
    await summariesPromise;
    applyMovimentiFilterButton.disabled = false;
    if (movimentiPrevMonthButton) movimentiPrevMonthButton.disabled = false;
    if (movimentiNextMonthButton) movimentiNextMonthButton.disabled = false;
    applyMovimentiFilterButton.textContent = "Applica";
    if (viewRequestId === movimentiSearchState.requestId && movimentiSearchState.mode === "monthly") {
      movimentiTableElement.setAttribute("aria-busy", "false");
    }
  }
}

function buildTransactionSearchFilters(form, selectedTagIds, emptyTagsAsNull = false, excludedTagIds = []) {
  const fields = form.elements;
  const field = (name) => fields.namedItem(name);
  const amount = (name) => field(name).value === "" ? null : Number(field(name).value);
  const tagIds = [...selectedTagIds].sort();
  const movementType = field("movement_type")?.value
    || (field("income").checked && field("expense").checked ? "all" : field("income").checked ? "income" : "expense");
  return {
    p_tag_ids: tagIds.length || !emptyTagsAsNull ? tagIds : null,
    p_exclude_tag_ids: excludedTagIds.size || excludedTagIds.length ? [...excludedTagIds].sort() : null,
    p_date_from: field("date_from").value || null,
    p_date_to: field("date_to").value || null,
    p_description: field("description").value.trim() || null,
    p_amount_from: amount("amount_from"), p_amount_to: amount("amount_to"),
    p_movement_type: movementType,
    p_in_totals: null,
    p_tag_presence: field("tag_presence")?.value || "all",
    p_sort: field("sort").value,
  };
}

function validateTransactionSearchFilters(filters) {
  if (filters.p_date_from && filters.p_date_to && filters.p_date_from > filters.p_date_to) {
    return "Data da deve essere precedente o uguale a Data a.";
  }
  for (const value of [filters.p_amount_from, filters.p_amount_to]) {
    if (value !== null && (!Number.isFinite(value) || value < 0)) return "Gli importi devono essere numeri finiti positivi o zero.";
  }
  if (filters.p_amount_from !== null && filters.p_amount_to !== null && filters.p_amount_from > filters.p_amount_to) {
    return "Importo da deve essere minore o uguale a Importo a.";
  }
  if (filters.p_tag_ids?.length && filters.p_tag_presence === "without_tags") return "Tag specifici e Senza Tag sono incompatibili.";
  return "";
}

async function fetchTransactionSearchPage(filters, page, pageSize = 50) {
  const { data, error } = await supabaseClient.rpc("search_transactions", {
    ...filters, p_page: page, p_page_size: pageSize,
  });
  if (error) throw error;
  if (!data?.summary || !Array.isArray(data.items) || !data.pagination) throw new Error("Risposta di ricerca non valida.");
  return data;
}

// Integrated search owns only the view mode and filter snapshots, never mutations.
const movimentiSearchState = {
  mode: "monthly", appliedFilters: null, pagination: null, summary: null,
  requestId: 0, busy: false, form: null, selector: null, excludeSelector: null,
  pageSize: 50,
};

function renderMovimentiSearchSummary() {
  const card = document.getElementById("movimenti-search-summary");
  if (!card) return;
  const { mode, summary } = movimentiSearchState;
  card.hidden = mode !== "search" || !summary;
  if (card.hidden) return;
  const count = new Intl.NumberFormat("it-IT").format(summary.count);
  document.getElementById("movimenti-search-summary-count").textContent = `${count} ${Number(summary.count) === 1 ? "movimento" : "movimenti"}`;
  for (const key of ["income", "expense", "net"]) {
    setSummaryAmount(document.getElementById(`movimenti-search-summary-${key}`), summary[key]);
  }
}

function updateMovimentiSearchPagination() {
  const state = movimentiSearchState;
  const controls = document.getElementById("movimenti-search-controls");
  if (controls) controls.hidden = state.mode !== "search";
  const pagination = state.pagination;
  for (const suffix of ["-top", ""]) {
    const wrapper = document.getElementById(`movimenti-search-pagination${suffix}`);
    if (!wrapper) continue;
    wrapper.hidden = state.mode !== "search" || state.pageSize === "all" || !pagination || pagination.total_pages <= 1;
    document.getElementById(`movimenti-search-page-label${suffix}`).textContent = pagination
      ? `Pagina ${pagination.page} / ${pagination.total_pages}` : "";
    document.getElementById(`movimenti-search-previous${suffix}`).disabled = state.busy || !pagination?.has_previous;
    document.getElementById(`movimenti-search-next${suffix}`).disabled = state.busy || !pagination?.has_next;
  }
}

function enterMovimentiMonthlyMode() {
  const state = movimentiSearchState;
  state.mode = "monthly";
  state.busy = false;
  state.pagination = null;
  state.summary = null;
  state.appliedFilters = null;
  renderMovimentiSearchSummary();
  if (state.form) document.getElementById("movimenti-search-submit").disabled = false;
  movimentiTableElement?.setAttribute("aria-busy", "true");
  updateMovimentiSearchPagination();
  return ++state.requestId;
}

async function refreshMovimentiAfterMutation() {
  const state = movimentiSearchState;
  if (state.mode !== "search") {
    await loadMovimenti();
    return;
  }
  const filters = { ...state.appliedFilters, p_tag_ids: state.appliedFilters.p_tag_ids ? [...state.appliedFilters.p_tag_ids] : null };
  await runMovimentiSearch(filters, state.pagination?.page || 1, { refreshAfterMutation: true });
}

async function runMovimentiSearch(filters, page = 1, { refreshAfterMutation = false } = {}) {
  const state = movimentiSearchState;
  const pageSize = state.pageSize || 50;
  if (pageSize === "all") page = 1;
  // Paging preserves the completed summary; a new search waits for its own summary.
  const retainedSummary = !refreshAfterMutation && state.mode === "search" && filters === state.appliedFilters ? state.summary : null;
  const snapshot = { ...filters, p_tag_ids: filters.p_tag_ids ? [...filters.p_tag_ids] : null,
    p_exclude_tag_ids: filters.p_exclude_tag_ids ? [...filters.p_exclude_tag_ids] : null };
  const requestId = ++state.requestId;
  state.mode = "search";
  state.busy = true;
  state.appliedFilters = snapshot;
  state.pagination = null;
  state.summary = retainedSummary;
  renderMovimentiSearchSummary();
  document.getElementById("movimenti-search-submit").disabled = true;
  movimentiTableElement.setAttribute("aria-busy", "true");
  updateMovimentiSearchPagination();
  renderMovimentiState("loading-state", "Ricerca movimenti...", true);
  try {
    let data = await fetchTransactionSearchPage(snapshot, page, pageSize === "all" ? 200 : pageSize);
    if (requestId !== state.requestId || state.mode !== "search") return;
    if (pageSize === "all") {
      const items = [...data.items];
      for (let nextPage = 2; nextPage <= data.pagination.total_pages; nextPage++) {
        const next = await fetchTransactionSearchPage(snapshot, nextPage, 200);
        if (requestId !== state.requestId || state.mode !== "search") return;
        if (next.pagination.total_pages !== data.pagination.total_pages
          || ["count", "income", "expense", "net"].some((key) => Number(next.summary[key]) !== Number(data.summary[key]))) {
          throw new Error("I risultati sono cambiati durante il caricamento. Ripeti la ricerca.");
        }
        items.push(...next.items);
      }
      const ids = new Set(items.map((item) => String(item.tx_id ?? item.id)));
      if (items.length !== Number(data.summary.count) || ids.size !== items.length) {
        throw new Error("Risultati incompleti o duplicati durante il caricamento. Ripeti la ricerca.");
      }
      data = { ...data, items, pagination: { ...data.pagination, page: 1, has_previous: false, has_next: false } };
    }
    if (refreshAfterMutation && data.pagination.total_pages > 0 && page > data.pagination.total_pages) {
      data = await fetchTransactionSearchPage(snapshot, data.pagination.total_pages, pageSize);
      if (requestId !== state.requestId || state.mode !== "search") return;
    }
    if (refreshAfterMutation && data.pagination.total_pages === 0) {
      data.pagination = { ...data.pagination, page: 1 };
    }
    if (data.items.some((item) => !Object.prototype.hasOwnProperty.call(item, "balance"))) {
      throw new Error("La RPC non restituisce ancora balance: aggiornare search_transactions con la migration dedicata");
    }
    state.summary = retainedSummary || data.summary;
    renderMovimentiSearchSummary();
    state.pagination = data.pagination;
    if (!data.items.length) renderMovimentiState("empty-state", "Nessun movimento trovato.");
    else renderMovimentiTable(data.items);
  } catch (error) {
    if (requestId !== state.requestId || state.mode !== "search") return;
    renderMovimentiState("error-state", `Errore ricerca movimenti: ${error.message || error}. Premi Cerca per riprovare.`);
  } finally {
    if (requestId === state.requestId && state.mode === "search") {
      state.busy = false;
      document.getElementById("movimenti-search-submit").disabled = false;
      movimentiTableElement.setAttribute("aria-busy", "false");
      updateMovimentiSearchPagination();
    }
  }
}

function resetMovimentiSearchFilters() {
  const state = movimentiSearchState;
  state.pageSize = 50;
  document.getElementById("movimenti-search-page-size").value = "50";
  state.form.reset();
  state.selector.selectedIds.clear();
  state.excludeSelector?.selectedIds.clear();
  for (const [selector, prefix] of [[state.selector, "movimenti-search-tags"], [state.excludeSelector, "movimenti-search-exclude-tags"]]) {
    if (!selector) continue;
    selector.selectedIds.clear();
    selector.search.value = "";
    renderMovementTagSelector(selector);
    setMovementTagPanel(document.getElementById(`${prefix}-panel`), document.getElementById(`${prefix}-toggle`), false);
  }
  state.form.elements.namedItem("date_from").setCustomValidity("");
  loadMovimenti();
}

function initMovimentiSearchControls(form, selector, excludeSelector = null) {
  const state = movimentiSearchState;
  state.form = form;
  state.selector = selector;
  state.excludeSelector = excludeSelector;
  const pageSizeSelect = document.getElementById("movimenti-search-page-size");
  state.pageSize = 50;
  pageSizeSelect.value = "50";
  pageSizeSelect.addEventListener("change", () => {
    const value = pageSizeSelect.value;
    state.pageSize = value === "all" ? "all" : Number(value);
    if (state.mode === "search" && state.appliedFilters) {
      runMovimentiSearch({ ...state.appliedFilters }, 1);
    }
  });
  const dateFrom = form.elements.namedItem("date_from");
  form.addEventListener("input", () => dateFrom.setCustomValidity(""));
  form.addEventListener("change", () => dateFrom.setCustomValidity(""));
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (state.busy) return;
    const filters = buildTransactionSearchFilters(form, selector.selectedIds, true, excludeSelector?.selectedIds);
    const validationError = validateTransactionSearchFilters(filters);
    dateFrom.setCustomValidity(validationError);
    if (!validationError) runMovimentiSearch(filters);
    else dateFrom.reportValidity();
  });
  form.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && event.target.matches("input, select") && !event.isComposing) {
      event.preventDefault();
      dateFrom.setCustomValidity("");
      form.requestSubmit();
    }
  });
  document.getElementById("movimenti-search-reset").addEventListener("click", resetMovimentiSearchFilters);
  const changePage = (delta) => {
    if (state.mode === "search" && state.pageSize !== "all" && !state.busy && state.pagination && state.appliedFilters) {
      runMovimentiSearch(state.appliedFilters, state.pagination.page + delta);
    }
  };
  for (const suffix of ["-top", ""]) {
    document.getElementById(`movimenti-search-previous${suffix}`).addEventListener("click", () => changePage(-1));
    document.getElementById(`movimenti-search-next${suffix}`).addEventListener("click", () => changePage(1));
  }
}

initAuthGate();
