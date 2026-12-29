async function loadInvestmentAnalysis(fetchRows) {
  const status = document.getElementById("analysis-status");
  try {
    const [assets, dossiers, profiles, quotes, costs, cashMovements] = await Promise.all([
      fetchRows("portfolio_assets", "id,asset_name,isin,dossier_id,visible,is_closed,closed_date", query => query.eq("visible",true).order("id")),
      fetchRows("dossiers", "id,account_id,label", query => query.order("id")),
      fetchRows("portfolio_asset_profiles", "isin,capital_protection", query => query.order("isin")),
      fetchRows("portfolio_snapshots", "id,dossier_id,isin,snapshot_date,market_value", query => query.order("snapshot_date").order("id")),
      fetchRows("portfolio_basis_events", "id,dossier_id,isin,effective_date,cost_basis", query => query.order("effective_date").order("id")),
      fetchRows("portfolio_cash_movements", "id,asset_id,movement_type,credit_date,net_amount,quantity,realized_pl", query => query.order("credit_date").order("id")),
    ]);
    const {source,movements,latest} = prepareInvestmentAnalysis(assets,dossiers,profiles,quotes,costs,cashMovements);
    if (!source.length && !movements.length) {
      status.textContent = "Nessun investimento disponibile.";
      return;
    }
    renderInvestmentAnalysis(source,movements);
    status.textContent = latest
      ? "Ultima rilevazione " + latest.split("-").reverse().join("/") + " · " + source.length + " posizioni aperte"
      : "Nessuna rilevazione per le posizioni aperte.";
    document.getElementById("analysis-content").hidden = false;
  } catch (error) {
    console.error("Errore Analisi investimenti",error);
    status.textContent = "Impossibile caricare l’analisi investimenti. Ricarica la pagina per riprovare.";
  }
}

function prepareInvestmentAnalysis(assets,dossiers,profiles,quotes,costs,cashMovements) {
  const key = row => JSON.stringify([String(row.dossier_id).toUpperCase(),String(row.isin).toUpperCase()]);
  const group = (items,toValue) => {
    const result = new Map();
    for (const row of items) {
      const list = result.get(key(row)) ?? [];
      list.push(toValue(row));
      result.set(key(row),list);
    }
    return result;
  };
  const isAmount = value => value != null && value !== "" && Number.isFinite(Number(value));
  const snapshots = group(quotes.filter(row => isAmount(row.market_value)),
    row => ({date:row.snapshot_date,value:Number(row.market_value)}));
  const events = group(costs.filter(row => isAmount(row.cost_basis)),
    row => ({date:row.effective_date,basis:Number(row.cost_basis)}));
  const labels = new Map(dossiers.map(row => [String(row.account_id).toUpperCase(),row.label]));
  const protection = new Map(profiles.map(row => [String(row.isin).toUpperCase(),row.capital_protection]));
  const byId = new Map(assets.map(asset => [String(asset.id),asset]));
  const today = new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Rome"}).format(new Date());
  const source = assets.filter(asset => !asset.is_closed && !asset.closed_date).flatMap(asset => {
    const history = snapshots.get(key(asset)) ?? [];
    const current = history.findLast(row => row.date <= today);
    if (!current) return [];
    const observations = {current};
    for (const months of [1,3,6,12]) {
      const [year,month,day] = current.date.split("-").map(Number);
      const cutoff = new Date(Date.UTC(year,month-1-months,1));
      const lastDay = new Date(Date.UTC(cutoff.getUTCFullYear(),cutoff.getUTCMonth()+1,0)).getUTCDate();
      cutoff.setUTCDate(Math.min(day,lastDay));
      const date = cutoff.toISOString().slice(0,10);
      observations["m"+months] = history.findLast(row => row.date <= date);
    }
    return [{
      id:String(asset.id), name:asset.asset_name, isin:asset.isin,
      label:labels.get(String(asset.dossier_id).toUpperCase()) || asset.dossier_id,
      protected:protection.get(String(asset.isin).toUpperCase()) ?? null,
      snapshots:observations, events:events.get(key(asset)) ?? [],
    }];
  });
  const movements = cashMovements.filter(row => row.credit_date && row.credit_date <= today &&
    isAmount(row.net_amount) && byId.has(String(row.asset_id))).map(row => {
    const asset = byId.get(String(row.asset_id));
    return {...row,asset_id:String(row.asset_id),asset_name:asset.asset_name,isin:asset.isin,
      closed_date:asset.closed_date};
  });
  const latest = source.map(row => row.snapshots.current.date).sort().at(-1);
  return {source,movements,latest};
}

function renderInvestmentAnalysis(source,movements) {
  const periods = {m1:"1 mese",m3:"3 mesi",m6:"6 mesi",m12:"12 mesi"};
  const columns = {
    name:"Titolo", basis:"Carico attuale", current:"Valore attuale",
    profit:"Oggi", ...periods, protected:"Protetto"
  };
  const filters = {"Tutti": () => true, "Protetti": row => row.protected === true,
    "Non protetti": row => row.protected === false};
  const cents = amount => amount == null ? null : Math.round(amount * 100);
  const rows = source.map(({id, name, isin, label, protected: protection, snapshots, events}) => {
    const current = cents(snapshots.current.value);
    const basis = cents(events.findLast(event => event.date <= snapshots.current.date)?.basis ?? null);
    const dividends = movements.filter(movement => movement.asset_id === id && movement.movement_type === "dividend" &&
      movement.credit_date <= snapshots.current.date);
    const dividendSum = (start, includeStart = false) => dividends.reduce((sum,movement) =>
      (movement.credit_date > start || (includeStart && movement.credit_date === start))
        ? sum + cents(Number(movement.net_amount)) : sum, 0);
    const totalDividends = dividendSum(events[0]?.date ?? "",true);
    const historical = Object.fromEntries(Object.keys(periods).map(key => {
      const snapshot = snapshots[key];
      if (!snapshot) return [key, null];
      const event = events.findLast(event => event.date <= snapshot.date);
      if (!event) return [key, null];
      const base = cents(event.basis);
      const income = dividends.reduce((sum,movement) =>
        movement.credit_date >= events[0].date && movement.credit_date <= snapshot.date
          ? sum + cents(Number(movement.net_amount)) : sum, 0);
      return [key, {amount:cents(snapshot.value) - base + income, base, income}];
    }));
    const returns = Object.fromEntries(Object.keys(periods).map(key => {
      const start = snapshots[key];
      if (!start) return [key, null];
      const opening = cents(start.value);
      if (opening <= 0 || !historical[key]) return [key,null];
      const flows = events.slice(1).reduce((sum, event, index) =>
        event.date > start.date && event.date <= snapshots.current.date
          ? sum + cents(event.basis) - cents(events[index].basis) : sum, 0);
      const income = dividendSum(start.date);
      return [key, {amount:current - opening - flows + income, base:opening, income}];
    }));
    return {name, isin, label, snapshots, protected:protection, current, basis, totalDividends, historical,
      profit:basis === null ? null : {amount:current - basis + totalDividends, base:basis, income:totalDividends}, ...returns};
  });
  const currencyFormat = {style:"currency",currency:"EUR",useGrouping:"always"};
  const euro = new Intl.NumberFormat("it-IT",{...currencyFormat,style:"decimal",
    minimumFractionDigits:2,maximumFractionDigits:2});

  function formatEuro(amount) {
    return (amount < 0 ? "-" : "") + "€\u00a0" + euro.format(Math.abs(amount));
  }
  const percent = new Intl.NumberFormat("it-IT",{style:"percent",minimumFractionDigits:2,
    maximumFractionDigits:2});
  const collator = new Intl.Collator("it",{numeric:true});
  let view = "basis";
  let activeFilter = "Tutti";
  let sortKey = "name";
  let direction = 1;

  function element(tag, label) {
    const node = document.createElement(tag);
    node.textContent = label;
    return node;
  }

  function displayedValue(row, key) {
    return Object.hasOwn(periods,key) && view === "basis" ? row.historical[key] : row[key];
  }

  function sortValue(row, key) {
    const value = displayedValue(row,key);
    return value && typeof value === "object" ? value.amount : value;
  }

  function compareRows(a, b) {
    const left = sortValue(a, sortKey);
    const right = sortValue(b, sortKey);
    if (left == null || right == null) return Number(left == null) - Number(right == null);
    const order = typeof left === "string" ? collator.compare(left,right) : Number(left) - Number(right);
    return direction * order || collator.compare(a.name,b.name);
  }

  function metricCell(metric, detail) {
    const cell = element("td", metric ? "" : "—");
    if (metric) {
      const formatResult = amount => formatEuro(amount / 100) +
        " (" + (metric.base > 0 ? percent.format(amount / metric.base) : "—") + ")";
      const result = (tag, amount) => {
        const line = element(tag, formatResult(amount));
        line.className = "metric-result " + (amount > 0 ? "gain" : amount < 0 ? "loss" : "");
        return line;
      };
      cell.append(result("div", metric.amount - metric.income));
      if (metric.income !== 0) cell.append(result("small", metric.amount));
    }
    if (detail) cell.append(element("small",detail));
    return cell;
  }

  function moneyCell(amount, detail) {
    const cell = element("td",amount === null ? "—" : formatEuro(amount / 100));
    if (detail) cell.append(element("small",detail));
    return cell;
  }

  function appendPosition(row) {
    const line = document.createElement("tr");
    const title = element("th","");
    title.scope = "row";
    const name = element("span",row.name);
    name.className = "title-name";
    title.append(name);
    title.append(element("small",row.isin + " · " + row.label));
    if (row.totalDividends) {
      const badge = element("small","Dividendi " + formatEuro(row.totalDividends / 100));
      badge.className = "dividend";
      title.append(badge);
    }
    line.append(title, moneyCell(row.basis),
      moneyCell(row.current), metricCell(row.profit),
      ...Object.keys(periods).map(key => {
        const metric = displayedValue(row,key);
        const cell = metricCell(metric);
        if (metric?.income) cell.title = "Dividendi inclusi: " + formatEuro(metric.income / 100);
        return cell;
      }),
      element("td",row.protected == null ? "—" : row.protected ? "Sì" : "No"));
    return line;
  }

  function sumMetrics(metrics) {
    return metrics.reduce((sum, metric) =>
      ({amount:sum.amount + metric.amount,base:sum.base + metric.base,income:sum.income + metric.income}),
      {amount:0,base:0,income:0});
  }

  function aggregate(visible, key) {
    const eligible = visible.filter(row => displayedValue(row,key));
    const metrics = eligible.map(row => displayedValue(row,key));
    const total = metrics.length ? sumMetrics(metrics) : null;
    return metricCell(total,key === "profit" ? "" : metrics.length + " / " + visible.length + " pos.");
  }

  const headerCells = Object.entries(columns).map(([key,label]) => {
    const th = document.createElement("th");
    th.scope = "col";
    const button = element("button",label);
    button.type = "button";
    button.onclick = () => {
      direction = sortKey === key ? -direction : 1;
      sortKey = key;
      render();
    };
    th.append(button);
    return {key,label,th,button};
  });
  document.getElementById("head").append(...headerCells.map(item => item.th));
  const filterButtons = Object.entries(filters).map(([name,matches]) => {
    const button = element("button",name + " (" + rows.filter(matches).length + ")");
    button.type = "button";
    button.onclick = () => { activeFilter = name; render(); };
    return {name,button};
  });
  document.getElementById("filters").append(...filterButtons.map(item => item.button));

  const views = [
    {key:"basis",label:"Rispetto al carico",description:"Risultato a ciascuna data rispetto al carico in vigore. Include i dividendi netti incassati fino a quella data."},
    {key:"period",label:"Variazione del periodo",description:"Risultato da ciascuna rilevazione storica all’ultima rilevazione. Tiene conto delle variazioni di carico e dei dividendi netti incassati nel periodo."}
  ].map(item => {
    const button = element("button",item.label);
    button.type = "button";
    button.onclick = () => { view = item.key; render(); };
    document.getElementById("views").append(button);
    return {...item,button};
  });

  const formatDate = date => date.split("-").reverse().join("/");
  function render() {
    const visible = rows.filter(filters[activeFilter]).sort(compareRows);
    for (const item of views) item.button.setAttribute("aria-pressed",String(item.key === view));
    document.getElementById("description").textContent = views.find(item => item.key === view).description;
    for (const {name,button} of filterButtons) button.setAttribute("aria-pressed",String(name === activeFilter));
    for (const {key,label,th,button} of headerCells) {
      if (key === sortKey) th.setAttribute("aria-sort",direction === 1 ? "ascending" : "descending");
      else th.removeAttribute("aria-sort");
      button.textContent = label + (key === sortKey ? direction === 1 ? " ↑" : " ↓" : " ↕");
      const snapshotKey = key === "profit" ? "current" : key;
      if (snapshotKey === "current" || Object.hasOwn(periods,key)) {
        const dates = [...new Set(visible.filter(row => row.snapshots[snapshotKey] &&
          (snapshotKey === "current" || displayedValue(row,key))).map(row => row.snapshots[snapshotKey].date))].sort();
        if (dates.length) button.append(element("small",dates.map(formatDate).join(" · ")));
      }

    }
    document.getElementById("positions").replaceChildren(...visible.map(appendPosition));
    const sum = key => visible.reduce((total,row) => total + row[key],0);
    const title = element("th","TOTALE (" + visible.length + ")");
    title.scope = "row";
    const basis = visible.some(row => row.basis === null) ? null : sum("basis");
    document.getElementById("totals").replaceChildren(title,
      moneyCell(basis),
      moneyCell(sum("current")), aggregate(visible,"profit"),
      ...Object.keys(periods).map(key => aggregate(visible,key)),element("td","—"));
  }
  render();
  const closedCards = movements.filter(movement => movement.closed_date).map(movement => {
    const article = document.createElement("article");
    const sale = movement.movement_type === "sale";
    article.append(
      element("h3",movement.asset_name + " · Chiuso"),
      element("small",movement.isin + " · Chiusura " + formatDate(movement.closed_date)),
      element("p",(sale ? "Vendita di " + Number(movement.quantity) + " quote" : "Dividendo netto") +
        " · " + formatEuro(Number(movement.net_amount))),
      element("small","Accredito " + formatDate(movement.credit_date))
    );
    if (sale && movement.realized_pl != null) {
      article.append(element("p","P/L realizzato " + formatEuro(Number(movement.realized_pl))));
    }
    return article;
  });
  document.getElementById("closed-movements").append(...closedCards);
}
