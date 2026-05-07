/* ===========================================================
   HEARTHLINE — APP LOGIC
   =========================================================== */

// ---------- STATE ----------
const STATE = {
  rankings: [],        // ordered list of feature ids, top = most important
  nonneg: new Set(),   // non-negotiable ids
  styles: new Set(),   // picked style image ids
  budget: {
    downPayment: 40000, income: 110000, debt: 600, rate: 6.75,
    comfortableMin: 0, comfortableMax: 0, ceiling: 0
  },
  shapes: [],          // array of leaflet layers user drew
  results: []
};

const SCREENS = ["welcome","rank","nonneg","style","budget","map","results"];
let mapInstance = null;
let drawnItems = null;

// ---------- NAV ----------
function goTo(screenId) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  const target = document.querySelector(`[data-screen="${screenId}"]`);
  if (!target) return;
  target.classList.add("active");
  window.scrollTo({ top: 0, behavior: "instant" });

  const idx = SCREENS.indexOf(screenId);
  document.getElementById("step-indicator").textContent =
    String(idx).padStart(2, "0") + " / " + String(SCREENS.length - 1).padStart(2, "0");
  document.getElementById("rail-fill").style.width = ((idx) / (SCREENS.length - 1) * 100) + "%";

  // Lazy-init heavy stuff
  if (screenId === "map" && !mapInstance) initMap();
  if (screenId === "map" && mapInstance) setTimeout(() => mapInstance.invalidateSize(), 100);
  if (screenId === "results") computeResults();
}

document.addEventListener("click", e => {
  const target = e.target.closest("[data-go]");
  if (target) goTo(target.dataset.go);
});

// ---------- 01 · RANK (drag-and-drop) ----------
function renderRankList() {
  STATE.rankings = FEATURES.map(f => f.id);
  const list = document.getElementById("rank-list");
  list.innerHTML = "";

  STATE.rankings.forEach((id, i) => {
    const f = FEATURES.find(x => x.id === id);
    const li = document.createElement("li");
    li.className = "rank-item";
    li.draggable = true;
    li.dataset.id = id;
    li.innerHTML = `
      <div class="rank-pos">${String(i + 1).padStart(2, "0")}</div>
      <div class="rank-handle">⋮⋮</div>
      <div class="rank-content">
        <div class="rank-label">${f.label}</div>
        <div class="rank-desc">${f.desc}</div>
      </div>
      <div class="rank-weight">Weight ${weightFor(i)}×</div>
    `;
    list.appendChild(li);
  });
  attachDragHandlers();
}

function weightFor(index) {
  // Linear decay: top item = 12, bottom = 1
  return (FEATURES.length - index).toFixed(0);
}

function attachDragHandlers() {
  let dragged = null;
  document.querySelectorAll(".rank-item").forEach(item => {
    item.addEventListener("dragstart", e => {
      dragged = item;
      item.classList.add("dragging");
      e.dataTransfer.effectAllowed = "move";
    });
    item.addEventListener("dragend", () => {
      item.classList.remove("dragging");
      document.querySelectorAll(".rank-item").forEach(x => x.classList.remove("drag-over"));
    });
    item.addEventListener("dragover", e => {
      e.preventDefault();
      if (item !== dragged) item.classList.add("drag-over");
    });
    item.addEventListener("dragleave", () => item.classList.remove("drag-over"));
    item.addEventListener("drop", e => {
      e.preventDefault();
      if (item === dragged) return;
      const list = document.getElementById("rank-list");
      const items = [...list.children];
      const fromIdx = items.indexOf(dragged);
      const toIdx = items.indexOf(item);
      if (fromIdx < toIdx) {
        list.insertBefore(dragged, item.nextSibling);
      } else {
        list.insertBefore(dragged, item);
      }
      // Update STATE & re-render numbers/weights
      STATE.rankings = [...list.children].map(c => c.dataset.id);
      [...list.children].forEach((c, i) => {
        c.querySelector(".rank-pos").textContent = String(i + 1).padStart(2, "0");
        c.querySelector(".rank-weight").textContent = `Weight ${weightFor(i)}×`;
      });
    });
  });
}

// ---------- 02 · NON-NEGOTIABLES ----------
function renderNonneg() {
  const grid = document.getElementById("check-grid");
  grid.innerHTML = "";
  NONNEG.forEach(n => {
    const card = document.createElement("div");
    card.className = "check-card";
    card.dataset.id = n.id;
    card.innerHTML = `
      <div class="check-box"></div>
      <div class="check-label">${n.label}</div>
    `;
    card.addEventListener("click", () => {
      card.classList.toggle("checked");
      if (card.classList.contains("checked")) STATE.nonneg.add(n.id);
      else STATE.nonneg.delete(n.id);
    });
    grid.appendChild(card);
  });
}

// ---------- 03 · STYLE GRID ----------
function renderStyles() {
  const grid = document.getElementById("style-grid");
  grid.innerHTML = "";
  // Shuffle for variety each session
  const shuffled = [...STYLES].sort(() => Math.random() - 0.5);
  shuffled.forEach(s => {
    const card = document.createElement("div");
    card.className = "style-card";
    card.dataset.id = s.id;
    card.innerHTML = `
      <img src="${s.img}" alt="${s.name}" loading="lazy" onerror="this.style.background='var(--bone-deep)'; this.removeAttribute('src');">
      <div class="style-pick"></div>
      <div class="style-meta">
        <div class="style-room">${s.room}</div>
        <div class="style-name">${s.name}</div>
      </div>
    `;
    card.addEventListener("click", () => {
      card.classList.toggle("picked");
      if (card.classList.contains("picked")) STATE.styles.add(s.id);
      else STATE.styles.delete(s.id);
      updateStyleCount();
    });
    grid.appendChild(card);
  });
  document.getElementById("style-total").textContent = STYLES.length;
  updateStyleCount();
}
function updateStyleCount() {
  document.getElementById("style-count").textContent = STATE.styles.size;
}

// ---------- 04 · BUDGET ----------
function fmtCurrency(n, short = false) {
  if (short && n >= 1000) return "$" + Math.round(n / 1000) + "K";
  return "$" + Math.round(n).toLocaleString();
}

function calcBudget() {
  const dp = +document.getElementById("dp").value;
  const income = +document.getElementById("inc").value;
  const debt = +document.getElementById("debt").value;
  const rate = +document.getElementById("rate").value;

  document.getElementById("dp-value").textContent = fmtCurrency(dp);
  document.getElementById("inc-value").textContent = fmtCurrency(income);
  document.getElementById("debt-value").textContent = fmtCurrency(debt);
  document.getElementById("rate-value").textContent = rate.toFixed(3) + "%";

  const monthlyIncome = income / 12;
  // 28% front-end DTI for "comfortable", 36% back-end (incl. debt) for "ceiling"
  const comfortableHousing = monthlyIncome * 0.28;
  const ceilingHousing = monthlyIncome * 0.36 - debt;

  // Estimated taxes + insurance ≈ 1.6% of price annually (Missouri-ish)
  // P&I uses standard amortization formula
  const r = rate / 100 / 12;
  const n = 360; // 30-year fixed
  const piFactor = (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);

  // Solve for max price: housing = P&I + (price * 0.016 / 12)
  // P&I = (price - dp) * piFactor
  // housing = (price - dp) * piFactor + price * 0.016 / 12
  // housing = price * (piFactor + 0.016/12) - dp * piFactor
  // price = (housing + dp * piFactor) / (piFactor + 0.016/12)

  const ti = 0.016 / 12;
  const comfortableMin = (monthlyIncome * 0.22 + dp * piFactor) / (piFactor + ti);
  const comfortableMax = (comfortableHousing + dp * piFactor) / (piFactor + ti);
  const ceiling = (ceilingHousing + dp * piFactor) / (piFactor + ti);

  STATE.budget = {
    downPayment: dp, income, debt, rate,
    comfortableMin, comfortableMax, ceiling
  };

  document.getElementById("comf-range").textContent =
    fmtCurrency(comfortableMin, true) + " – " + fmtCurrency(comfortableMax, true);
  document.getElementById("max-range").textContent = fmtCurrency(ceiling, true);

  const loan = ceiling - dp;
  const piMo = loan * piFactor;
  const tiMo = ceiling * ti;
  document.getElementById("loan-amt").textContent = fmtCurrency(loan, true);
  document.getElementById("pi-mo").textContent = fmtCurrency(piMo);
  document.getElementById("ti-mo").textContent = fmtCurrency(tiMo);
  document.getElementById("total-mo").textContent = fmtCurrency(piMo + tiMo);
}

["dp","inc","debt","rate"].forEach(id => {
  document.getElementById(id).addEventListener("input", calcBudget);
});

// ---------- 05 · MAP ----------
function initMap() {
  mapInstance = L.map("map", { zoomControl: true })
    .setView([38.6270, -90.3] /* central STL */, 11);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; OpenStreetMap',
    maxZoom: 19
  }).addTo(mapInstance);

  drawnItems = new L.FeatureGroup();
  mapInstance.addLayer(drawnItems);

  const drawControl = new L.Control.Draw({
    position: "topleft",
    draw: {
      polyline: false,
      marker: false,
      circlemarker: false,
      polygon: {
        shapeOptions: { color: "#b85431", weight: 2, fillOpacity: 0.12 },
        allowIntersection: false,
        showArea: true
      },
      rectangle: { shapeOptions: { color: "#b85431", weight: 2, fillOpacity: 0.12 } },
      circle:    { shapeOptions: { color: "#b85431", weight: 2, fillOpacity: 0.12 } }
    },
    edit: { featureGroup: drawnItems, remove: true }
  });
  mapInstance.addControl(drawControl);

  mapInstance.on(L.Draw.Event.CREATED, e => {
    drawnItems.addLayer(e.layer);
    updateMapOverlay();
  });
  mapInstance.on(L.Draw.Event.DELETED, updateMapOverlay);
  mapInstance.on(L.Draw.Event.EDITED, updateMapOverlay);

  document.getElementById("clear-shapes").addEventListener("click", () => {
    drawnItems.clearLayers();
    updateMapOverlay();
  });
}

function updateMapOverlay() {
  const layers = drawnItems.getLayers();
  document.getElementById("shape-count").textContent = layers.length;
  // Approx area in sq mi
  let totalSqMeters = 0;
  layers.forEach(layer => {
    if (layer instanceof L.Circle) {
      const r = layer.getRadius();
      totalSqMeters += Math.PI * r * r;
    } else if (layer.getLatLngs) {
      const latlngs = layer.getLatLngs()[0];
      totalSqMeters += L.GeometryUtil ? L.GeometryUtil.geodesicArea(latlngs) : approxArea(latlngs);
    }
  });
  const sqMi = totalSqMeters / 2_589_988;
  document.getElementById("area-val").textContent =
    layers.length === 0 ? "— sq mi" : sqMi.toFixed(2) + " sq mi";
}

// Fallback area calc (shoelace on lat/lng converted to meters at given lat)
function approxArea(latlngs) {
  if (latlngs.length < 3) return 0;
  const R = 6371000;
  let area = 0;
  for (let i = 0; i < latlngs.length; i++) {
    const a = latlngs[i];
    const b = latlngs[(i + 1) % latlngs.length];
    const x1 = a.lng * Math.PI / 180 * R * Math.cos(a.lat * Math.PI / 180);
    const y1 = a.lat * Math.PI / 180 * R;
    const x2 = b.lng * Math.PI / 180 * R * Math.cos(b.lat * Math.PI / 180);
    const y2 = b.lat * Math.PI / 180 * R;
    area += (x1 * y2 - x2 * y1);
  }
  return Math.abs(area) / 2;
}

function pointInShapes(lat, lng) {
  if (!drawnItems || drawnItems.getLayers().length === 0) return true; // no shapes = no filter
  const point = L.latLng(lat, lng);
  for (const layer of drawnItems.getLayers()) {
    if (layer instanceof L.Circle) {
      if (layer.getLatLng().distanceTo(point) <= layer.getRadius()) return true;
    } else if (layer.getBounds && layer instanceof L.Rectangle) {
      if (layer.getBounds().contains(point)) return true;
    } else if (layer.getLatLngs) {
      // Polygon point-in-polygon ray cast
      const ring = layer.getLatLngs()[0].map(p => [p.lng, p.lat]);
      if (rayCast([lng, lat], ring)) return true;
    }
  }
  return false;
}

function rayCast(pt, vs) {
  let inside = false;
  for (let i = 0, j = vs.length - 1; i < vs.length; j = i++) {
    const xi = vs[i][0], yi = vs[i][1];
    const xj = vs[j][0], yj = vs[j][1];
    const intersect = ((yi > pt[1]) !== (yj > pt[1])) &&
      (pt[0] < (xj - xi) * (pt[1] - yi) / (yj - yi) + xi);
    if (intersect) inside = !inside;
  }
  return inside;
}

// ---------- SCORING ----------
function determineUserStyle() {
  if (STATE.styles.size === 0) {
    return { key: "warm_modern", profile: STYLE_PROFILES.warm_modern, vector: STYLE_PROFILES.warm_modern.weights };
  }
  // Average the tag vectors of all picked styles
  const picked = STYLES.filter(s => STATE.styles.has(s.id));
  const dims = ["modern","traditional","warm","minimal","dark","light","ornate"];
  const vec = {};
  dims.forEach(d => {
    vec[d] = picked.reduce((sum, p) => sum + (p.tags[d] || 0), 0) / picked.length;
  });
  // Find closest profile
  let best = null, bestDist = Infinity;
  Object.entries(STYLE_PROFILES).forEach(([key, prof]) => {
    let d = 0;
    dims.forEach(dim => { d += Math.pow((prof.weights[dim] || 0) - vec[dim], 2); });
    if (d < bestDist) { bestDist = d; best = { key, profile: prof }; }
  });
  return { ...best, vector: vec };
}

function scoreListing(listing, userStyle) {
  // 1. Non-negotiable filter
  for (const id of STATE.nonneg) {
    if (!listing.nonneg[id]) return null; // disqualified
  }
  // 2. Budget filter
  if (listing.price > STATE.budget.ceiling) return null;
  // 3. Map filter
  if (!pointInShapes(listing.lat, listing.lng)) return null;

  // 4. Score components
  // 4a. Feature match (weighted by user ranking)
  let featScore = 0, featMax = 0;
  STATE.rankings.forEach((id, idx) => {
    const w = FEATURES.length - idx; // 12 for top, 1 for bottom
    featMax += w;
    featScore += w * (listing.features[id] || 0);
  });
  const featPct = featMax > 0 ? featScore / featMax : 0;

  // 4b. Style match (cosine-ish similarity)
  let styleSim = 0, magA = 0, magB = 0;
  Object.keys(userStyle.vector).forEach(k => {
    const a = userStyle.vector[k] || 0;
    const b = listing.styleProfile[k] || 0;
    styleSim += a * b;
    magA += a * a;
    magB += b * b;
  });
  const styleScore = (magA > 0 && magB > 0) ? styleSim / (Math.sqrt(magA) * Math.sqrt(magB)) : 0.5;

  // 4c. Budget fit — bonus for being well under ceiling (in comfort zone)
  let budgetScore = 1;
  if (listing.price > STATE.budget.comfortableMax) {
    // Linearly decay from 1 → 0.6 between comfortableMax and ceiling
    const range = STATE.budget.ceiling - STATE.budget.comfortableMax;
    const over = listing.price - STATE.budget.comfortableMax;
    budgetScore = 1 - (over / range) * 0.4;
  } else if (listing.price < STATE.budget.comfortableMin) {
    budgetScore = 0.85; // slight penalty for being too cheap (might mean issues)
  }

  // 5. Weighted total: features 50%, style 30%, budget 20%
  const total = featPct * 0.5 + styleScore * 0.3 + budgetScore * 0.2;

  return {
    listing,
    total,
    featPct, styleScore, budgetScore,
    pct: Math.round(total * 100)
  };
}

function computeResults() {
  const userStyle = determineUserStyle();
  const scored = LISTINGS.map(l => scoreListing(l, userStyle)).filter(x => x !== null);
  scored.sort((a, b) => b.total - a.total);
  STATE.results = scored.slice(0, 25);
  renderResults(userStyle);
}

function renderResults(userStyle) {
  // Style verdict
  const verdictEl = document.getElementById("style-verdict");
  const dims = ["modern","traditional","warm","minimal","dark","light","ornate"];
  verdictEl.innerHTML = `
    <div>
      <div class="verdict-label">Your style reads as</div>
      <div class="verdict-name">${userStyle.profile.name}</div>
      <div class="verdict-desc">${userStyle.profile.desc}</div>
    </div>
    <div class="verdict-bars">
      ${dims.map(d => {
        const v = Math.round((userStyle.vector[d] || 0) * 100);
        return `
          <div class="verdict-bar-row">
            <div class="verdict-bar-label">${d}</div>
            <div class="verdict-bar-track">
              <div class="verdict-bar-fill" style="width:${v}%"></div>
            </div>
            <div class="verdict-bar-pct">${v}</div>
          </div>`;
      }).join("")}
    </div>
  `;

  // Summary stats
  const total = STATE.results.length;
  const avgPct = total > 0 ? Math.round(STATE.results.reduce((s, r) => s + r.pct, 0) / total) : 0;
  const avgPrice = total > 0 ? STATE.results.reduce((s, r) => s + r.listing.price, 0) / total : 0;
  const topScore = total > 0 ? STATE.results[0].pct : 0;
  const totalSearched = LISTINGS.length;
  document.getElementById("results-summary").innerHTML = `
    <div class="summary-stat">
      <div class="summary-stat-label">Top match</div>
      <div class="summary-stat-val">${topScore}%</div>
    </div>
    <div class="summary-stat">
      <div class="summary-stat-label">Avg. fit</div>
      <div class="summary-stat-val">${avgPct}%</div>
    </div>
    <div class="summary-stat">
      <div class="summary-stat-label">Median price</div>
      <div class="summary-stat-val">${total > 0 ? fmtCurrency(avgPrice, true) : "—"}</div>
    </div>
    <div class="summary-stat">
      <div class="summary-stat-label">Searched</div>
      <div class="summary-stat-val">${totalSearched}</div>
    </div>
    <div class="summary-stat">
      <div class="summary-stat-label">Qualified</div>
      <div class="summary-stat-val">${total}</div>
    </div>
  `;

  // Result cards
  const list = document.getElementById("results-list");
  if (total === 0) {
    list.innerHTML = `
      <div style="background:var(--paper); padding:48px; text-align:center; font-family:var(--serif); font-style:italic; color:var(--ink-faded);">
        No listings cleared all your filters. Try loosening a non-negotiable, expanding your map area, or raising your ceiling.
      </div>`;
    return;
  }

  list.innerHTML = STATE.results.map((r, i) => {
    const l = r.listing;
    // Generate winning/losing tags
    const wins = [];
    const losses = [];
    STATE.rankings.slice(0, 5).forEach(id => {
      const f = FEATURES.find(x => x.id === id);
      if (l.features[id] >= 1) wins.push(f.label);
      else if (l.features[id] === 0) losses.push(f.label);
    });
    return `
      <div class="result-card">
        <div class="result-rank">${String(i + 1).padStart(2, "0")}</div>
        <div class="result-image" style="background-image:url('${l.photo}')"></div>
        <div class="result-info">
          <div class="result-addr">${l.address}</div>
          <div class="result-meta">
            <span><strong>${l.beds}</strong> bd</span>
            <span><strong>${l.baths}</strong> ba</span>
            <span><strong>${l.sqft.toLocaleString()}</strong> sqft</span>
            <span>Built <strong>${l.year}</strong></span>
            <span>${l.neighborhood}</span>
          </div>
          <div class="result-tags">
            ${wins.slice(0, 3).map(w => `<span class="result-tag win">✓ ${w}</span>`).join("")}
            ${losses.slice(0, 1).map(w => `<span class="result-tag lose">✗ ${w}</span>`).join("")}
          </div>
        </div>
        <div class="result-score">
          <div class="result-pct">${r.pct}<span style="font-size:18px;color:var(--ink-faded);">%</span></div>
          <div class="result-price">${fmtCurrency(l.price)}</div>
          <div class="result-bar"><div class="result-bar-fill" style="width:${r.pct}%"></div></div>
        </div>
      </div>
    `;
  }).join("");
}

// ---------- EXPORT ----------
document.getElementById("export-btn").addEventListener("click", () => {
  const data = {
    generated: new Date().toISOString(),
    rankings: STATE.rankings,
    nonNegotiables: [...STATE.nonneg],
    pickedStyles: [...STATE.styles],
    budget: STATE.budget,
    results: STATE.results.map(r => ({
      rank: STATE.results.indexOf(r) + 1,
      pct: r.pct,
      address: r.listing.address,
      neighborhood: r.listing.neighborhood,
      price: r.listing.price,
      beds: r.listing.beds,
      baths: r.listing.baths,
      sqft: r.listing.sqft,
      year: r.listing.year
    }))
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `hearthline-results-${Date.now()}.json`;
  a.click();
  URL.revokeObjectURL(url);
});

// ---------- INIT ----------
renderRankList();
renderNonneg();
renderStyles();
calcBudget();
goTo("welcome");
