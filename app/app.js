// TrueDeal — renders the deal grid and wires up search, filters and sort.
// Deals live in deals.js (DEALS), each with: product, store, url, sale,
// usual, usualKind ("list" or "street"), discount, saving, category,
// verdict ("new-low" | "strong" | "routine" | "inflated"), evidence,
// checked (UTC string), source (where the price was read).

(function () {
  "use strict";

  var VERDICT_LABEL = {
    "new-low": "NEW LOW",
    "strong": "STRONG",
    "routine": "ROUTINE",
    "inflated": "INFLATED"
  };

  var grid = document.getElementById("dealGrid");
  var searchBox = document.getElementById("searchBox");
  var sortSelect = document.getElementById("sortSelect");
  var categorySelect = document.getElementById("categorySelect");
  var storeSelect = document.getElementById("storeSelect");
  var discountSelect = document.getElementById("discountSelect");
  var verdictSelect = document.getElementById("verdictSelect");
  var resetBtn = document.getElementById("resetBtn");
  var resultCount = document.getElementById("resultCount");
  var summaryBar = document.getElementById("summaryBar");
  var metaLine = document.getElementById("metaLine");

  function money(n) {
    return "$" + n.toFixed(2).replace(/\.00$/, "");
  }

  function fillSelect(select, values) {
    values.forEach(function (v) {
      var o = document.createElement("option");
      o.value = v;
      o.textContent = v;
      select.appendChild(o);
    });
  }

  function unique(values) {
    return values.filter(function (v, i, a) { return a.indexOf(v) === i; }).sort();
  }

  function renderSummary(deals) {
    var newLows = deals.filter(function (d) { return d.verdict === "new-low"; }).length;
    var totalSaving = deals.reduce(function (s, d) { return s + d.saving; }, 0);
    var avgDiscount = deals.length
      ? Math.round(deals.reduce(function (s, d) { return s + d.discount; }, 0) / deals.length)
      : 0;
    summaryBar.innerHTML = "";
    var stats = [
      { num: deals.length, lbl: "verified deals", cls: "hot" },
      { num: newLows, lbl: "new all-time lows", cls: "good" },
      { num: "$" + Math.round(totalSaving).toLocaleString("en-US"), lbl: "total savings if you bought one of each", cls: "" },
      { num: avgDiscount + "%", lbl: "average discount", cls: "" }
    ];
    stats.forEach(function (st) {
      var div = document.createElement("div");
      div.className = "stat " + st.cls;
      div.innerHTML = '<div class="num"></div><div class="lbl"></div>';
      div.querySelector(".num").textContent = st.num;
      div.querySelector(".lbl").textContent = st.lbl;
      summaryBar.appendChild(div);
    });
    metaLine.textContent = deals.length + " deals · all prices checked 28–29 Nov 2026 (UTC) · every card shows when and where its price was read";
  }

  function cardFor(d) {
    var card = document.createElement("article");
    card.className = "card";
    var usualNote = d.usualKind === "street" ? " (usual street price)" : " (list price)";
    card.innerHTML =
      '<p class="cat"></p>' +
      '<h2></h2>' +
      '<p class="store"></p>' +
      '<div class="price-row"><span class="sale"></span><span class="usual"></span><span class="off"></span></div>' +
      '<p class="save-line"></p>' +
      '<p><span class="badge"></span></p>' +
      '<p class="evidence"></p>' +
      '<p class="checked"></p>' +
      '<a class="shop" target="_blank" rel="noopener">View at store &rarr;</a>';
    card.querySelector(".cat").textContent = d.category;
    card.querySelector("h2").textContent = d.product;
    card.querySelector(".store").textContent = d.store;
    card.querySelector(".sale").textContent = money(d.sale);
    card.querySelector(".usual").textContent = money(d.usual) + usualNote;
    card.querySelector(".off").textContent = d.discount + "% off";
    card.querySelector(".save-line").textContent = "You save " + money(d.saving) + " vs the usual price";
    var badge = card.querySelector(".badge");
    badge.textContent = VERDICT_LABEL[d.verdict] || d.verdict;
    badge.classList.add("badge-" + d.verdict);
    card.querySelector(".evidence").textContent = d.evidence;
    card.querySelector(".checked").textContent = "Checked " + d.checked + " · price read at " + d.source;
    var link = card.querySelector(".shop");
    link.href = d.url;
    link.textContent = "View at " + d.store + " \u2192";
    return card;
  }

  function applyFilters() {
    var q = searchBox.value.trim().toLowerCase();
    var cat = categorySelect.value;
    var store = storeSelect.value;
    var minOff = parseInt(discountSelect.value, 10) || 0;
    var verdict = verdictSelect.value;
    var list = DEALS.filter(function (d) {
      if (q && (d.product + " " + d.store + " " + d.category).toLowerCase().indexOf(q) === -1) return false;
      if (cat && d.category !== cat) return false;
      if (store && d.store !== store) return false;
      if (d.discount < minOff) return false;
      if (verdict && d.verdict !== verdict) return false;
      return true;
    });
    var sort = sortSelect.value;
    list.sort(function (a, b) {
      if (sort === "discount") return b.discount - a.discount || b.saving - a.saving;
      if (sort === "saving") return b.saving - a.saving;
      if (sort === "price") return a.sale - b.sale;
      if (sort === "name") return a.product.localeCompare(b.product);
      return 0;
    });
    grid.innerHTML = "";
    if (!list.length) {
      var empty = document.createElement("div");
      empty.className = "empty";
      empty.textContent = "No deals match those filters. Loosen the search or reset the filters.";
      grid.appendChild(empty);
    } else {
      list.forEach(function (d) { grid.appendChild(cardFor(d)); });
    }
    resultCount.textContent = "Showing " + list.length + " of " + DEALS.length + " deals";
  }

  function resetAll() {
    searchBox.value = "";
    sortSelect.value = "discount";
    categorySelect.value = "";
    storeSelect.value = "";
    discountSelect.value = "0";
    verdictSelect.value = "";
    applyFilters();
  }

  // Shareable filtered views: ?q=&category=&store=&discount=&verdict=&sort=
  // lets a link open the finder already filtered, e.g. ?verdict=new-low.
  function applyParams() {
    var p = new URLSearchParams(window.location.search);
    if (p.get("q")) searchBox.value = p.get("q");
    if (p.get("category")) categorySelect.value = p.get("category");
    if (p.get("store")) storeSelect.value = p.get("store");
    if (p.get("discount")) discountSelect.value = p.get("discount");
    if (p.get("verdict")) verdictSelect.value = p.get("verdict");
    if (p.get("sort")) sortSelect.value = p.get("sort");
  }

  fillSelect(categorySelect, unique(DEALS.map(function (d) { return d.category; })));
  fillSelect(storeSelect, unique(DEALS.map(function (d) { return d.store; })));
  [searchBox, sortSelect, categorySelect, storeSelect, discountSelect, verdictSelect]
    .forEach(function (el) { el.addEventListener("input", applyFilters); el.addEventListener("change", applyFilters); });
  resetBtn.addEventListener("click", resetAll);
  renderSummary(DEALS);
  applyParams();
  applyFilters();
})();
