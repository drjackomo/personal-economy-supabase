/* Cash uses only cash_transactions; initialize after the shared auth gate. */
const CASH_OWNERS = { jack: "Jack", erica: "Erica", simone: "Simone" };

function cashPayload(fields) {
  const raw = fields.amount.value.trim();
  // Accept Italian decimals, optionally with thousands separators, or dot decimals.
  const italian = /^(?:\d+|\d{1,3}(?:\.\d{3})+),\d{1,2}$/;
  const plain = /^\d+(?:\.\d{1,2})?$/;
  if (!italian.test(raw) && !plain.test(raw)) throw new Error("Inserisci un importo positivo con al massimo due decimali (es. 100,50).");
  const amount = Number(italian.test(raw) ? raw.replaceAll(".", "").replace(",", ".") : raw);
  if (!(amount > 0) || amount > 9999999999.99) throw new Error("L’importo deve essere maggiore di zero e non superare 9.999.999.999,99 €.");
  const description = fields.description.value.trim();
  const date = fields.date.value;
  if (!description || !/^\d{4}-\d{2}-\d{2}$/.test(date) || new Date(`${date}T12:00:00`).toISOString().slice(0, 10) !== date) throw new Error("Inserisci una data valida e una descrizione.");
  if (!Object.hasOwn(CASH_OWNERS, fields.owner.value)) throw new Error("Seleziona intestatario e tipo di movimento validi.");
  return { date, description, owner: fields.owner.value, amount: fields.direction.checked ? amount : -amount };
}

function cashTotals(rows) {
  const totals = Object.fromEntries([...Object.keys(CASH_OWNERS), "totale"].map(owner => [owner, { income: 0, expense: 0, net: 0 }]));
  for (const row of rows) {
    const cents = Math.round(Number(row.amount) * 100);
    for (const owner of [row.owner, "totale"]) {
      totals[owner][cents > 0 ? "income" : "expense"] += cents;
      totals[owner].net += cents;
    }
  }
  return totals;
}

async function fetchCashRows(client) {
  const rows = [];
  // Continue until empty, even if the server caps each response below our batch size.
  while (true) {
    const { data, error } = await client.from("cash_transactions").select("id,date,description,owner,amount")
      .order("date", { ascending: false }).order("id", { ascending: false }).range(rows.length, rows.length + 999);
    if (error) throw error;
    if (!data?.length) return rows;
    rows.push(...data);
  }
}

function cashPage(rows, owner, size, page) {
  const filtered = owner === "all" ? rows : rows.filter(row => row.owner === owner);
  const limit = size === "all" ? Math.max(1, filtered.length) : Number(size);
  const pages = Math.max(1, Math.ceil(filtered.length / limit));
  page = Math.max(1, Math.min(page, pages));
  return { rows: filtered.slice((page - 1) * limit, page * limit), page, pages, count: filtered.length };
}

function initContantiPage(client) {
  const $ = id => document.getElementById(id);
  let rows = [], ready = false, page = 1, busy = false, editing = null, deleting = null, activeModal = null, returnFocus = null;
  const form = $("cash-form");
  const fields = form.elements;
  const status = (message, error = false) => {
    $("cash-status").textContent = message;
    $("cash-status").className = `movimenti-page-message is-visible${error ? " is-error" : ""}`;
  };
  const setBusy = value => {
    busy = value;
    document.querySelectorAll('#contanti-page button, #cash-modal button, #cash-delete-modal button').forEach(button => button.disabled = value);
    if (!value) {
      $("cash-new").disabled = !ready;
      if (ready) render();
    }
  };
  const render = () => {
    const totals = cashTotals(rows);
    for (const [owner, total] of Object.entries(totals)) {
      for (const [key, cents] of Object.entries(total)) {
        const node = $(`cash-${owner}-${key}`);
        node.textContent = formatEuro(cents / 100);
        node.className = `${key === "net" ? "summary-value " : ""}${getValueClass(cents)}`;
      }
    }
    const result = cashPage(rows, $("cash-owner-filter").value, $("cash-page-size").value, page);
    page = result.page;
    for (const suffix of ["", "-bottom"]) {
      $(`cash-page-label${suffix}`).textContent = `Pagina ${page} / ${result.pages}`;
      $(`cash-previous${suffix}`).disabled = busy || page <= 1;
      $(`cash-next${suffix}`).disabled = busy || page >= result.pages;
    }
    const body = $("cash-rows"); body.replaceChildren();
    if (!result.rows.length) {
      const cell = document.createElement("td"); cell.colSpan = 5; cell.textContent = "Nessun movimento contanti.";
      const row = document.createElement("tr"); row.append(cell); body.append(row);
    }
    for (const item of result.rows) {
      const row = document.createElement("tr");
      const date = item.date.split("-").reverse().join("/");
      for (const text of [date, item.description, CASH_OWNERS[item.owner], formatEuro(item.amount)]) {
        const cell = document.createElement("td"); cell.textContent = text; row.append(cell);
      }
      row.children[1].className = "cash-description";
      const chip = document.createElement("span"); chip.className = "movement-tag-chip cash-owner-chip"; chip.dataset.owner = item.owner; chip.textContent = CASH_OWNERS[item.owner];
      row.children[2].replaceChildren(chip);
      row.children[3].className = `amount-cell ${Number(item.amount) > 0 ? "amount-positive" : "amount-negative"}`;
      const actions = document.createElement("td");
      const wrapper = document.createElement("div"); wrapper.className = "movement-actions";
      for (const [action, icon, label] of [["edit", "edit", "Modifica"], ["delete", "trash-2", "Elimina"]]) {
        const button = document.createElement("button"); button.type = "button"; button.className = `action-btn ${action}`;
        button.setAttribute("aria-label", `${label} movimento: ${item.description}`); button.disabled = busy;
        button.innerHTML = `<i data-feather="${icon}" aria-hidden="true"></i>`;
        button.addEventListener("click", () => action === "edit" ? openEditor(item) : openDelete(item)); wrapper.append(button);
      }
      actions.append(wrapper); row.append(actions); body.append(row);
    }
    window.feather?.replace();
  };
  const close = () => {
    if (busy || !activeModal) return;
    activeModal.classList.remove("is-open"); activeModal.setAttribute("aria-hidden", "true");
    activeModal = null; document.body.style.overflow = "";
    if (returnFocus?.isConnected) returnFocus.focus(); else $("cash-new").focus();
  };
  const open = (id) => {
    returnFocus = document.activeElement; activeModal = $(id);
    activeModal.classList.add("is-open"); activeModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };
  const openEditor = (item = null) => {
    if (busy) return;
    editing = item; form.reset(); $("cash-form-error").textContent = "";
    $("cash-modal-title").textContent = item ? "Modifica movimento" : "Nuovo movimento";
    const now = new Date();
    fields.date.value = item?.date ?? `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    fields.description.value = item?.description ?? ""; fields.owner.value = item?.owner ?? "jack";
    fields.direction.checked = Number(item?.amount) > 0;
    fields.amount.value = item ? Math.abs(Number(item.amount)).toFixed(2).replace(".", ",") : "";
    open("cash-modal"); fields.date.focus();
  };
  const openDelete = item => {
    if (busy) return;
    deleting = item; $("cash-delete-error").textContent = "";
    $("cash-delete-description").textContent = `${item.description} · ${CASH_OWNERS[item.owner]} · ${formatEuro(item.amount)}`;
    open("cash-delete-modal"); activeModal.querySelector("[data-cash-close]").focus();
  };
  const load = async () => {
    setBusy(true); $("cash-retry").hidden = true; status("Caricamento contanti...");
    try { rows = await fetchCashRows(client); ready = true; status(""); }
    catch (error) { status(`Impossibile caricare i contanti: ${error.message}`, true); $("cash-retry").hidden = false; }
    finally { setBusy(false); }
  };
  const mutate = async (operation, errorId) => {
    if (busy) return;
    $(errorId).textContent = ""; setBusy(true);
    try {
      const { data, error } = await operation();
      if (error) throw error;
      if (!data?.length) throw new Error("Movimento non disponibile o autorizzazione mancante. Ricarica la pagina e riprova.");
      if (errorId === "cash-delete-error") rows = rows.filter(row => String(row.id) !== String(deleting.id));
      else {
        rows = rows.filter(row => String(row.id) !== String(data[0].id)); rows.push(data[0]);
        rows.sort((a, b) => b.date.localeCompare(a.date) || (BigInt(a.id) > BigInt(b.id) ? -1 : BigInt(a.id) < BigInt(b.id) ? 1 : 0));
      }
      setBusy(false); close();
    } catch (error) { $(errorId).textContent = `Operazione non riuscita: ${error.message}`; }
    finally { setBusy(false); }
  };
  form.addEventListener("submit", event => {
    event.preventDefault(); if (busy) return;
    let payload;
    try { payload = cashPayload(fields); } catch (error) { $("cash-form-error").textContent = error.message; return; }
    mutate(() => {
      const query = client.from("cash_transactions");
      return (editing ? query.update(payload).eq("id", editing.id) : query.insert(payload)).select("id,date,description,owner,amount");
    }, "cash-form-error");
  });
  $("cash-delete-confirm").addEventListener("click", () => mutate(() => client.from("cash_transactions").delete().eq("id", deleting.id).select("id"), "cash-delete-error"));
  $("cash-new").addEventListener("click", () => openEditor());
  $("cash-retry").addEventListener("click", load);
  for (const id of ["cash-owner-filter", "cash-page-size"]) $(id).addEventListener("change", () => { page = 1; render(); });
  for (const suffix of ["", "-bottom"]) {
    $(`cash-previous${suffix}`).addEventListener("click", () => { if (!busy) { page--; render(); } });
    $(`cash-next${suffix}`).addEventListener("click", () => { if (!busy) { page++; render(); } });
  }
  document.querySelectorAll("[data-cash-close]").forEach(button => button.addEventListener("click", close));
  for (const id of ["cash-modal", "cash-delete-modal"]) $(id).addEventListener("click", event => { if (event.target === $(id)) close(); });
  document.addEventListener("keydown", event => {
    if (!activeModal) return;
    if (event.key === "Escape") close();
    if (event.key === "Tab") {
      const controls = [...activeModal.querySelectorAll("button:not(:disabled), input:not(:disabled), select:not(:disabled)")];
      const first = controls[0], last = controls.at(-1);
      if (!first) { event.preventDefault(); return; }
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
  load();
}
