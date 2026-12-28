// Home ("What are you cooking today?"), search and filters, what I have at home, and My recipes.
import { notes,
  $, app, esc, IC, t, getLang, S, FOODS, norm, ST, saveST, allRecipes, byId, name, fitsMe, dietOK, avoidedIngs, score, todayNum, hash,
  isFav, toggleFav, rates, cooked, pantry, ownList, tile, LOGO, nf, fmtTime, fmtClock, openSheet, closeSheet, toast, go, MEALS, CUISINES, L2, onSheetClose, foodInDiet, feat, macroHTML, COURSE_IC, DIET_IC, PROP_IC, CUISINE_IC, AISLE_IC, PAN, ART, COURSE_ART, headHTML, emptyPan, libPhoto, render, TAB, goTab
, PLAN } from "./core.js";
import { seasonHTML } from "./season.js";
import { AISLES, STAPLES } from "./foods.js";
import { shopCount } from "./shop.js";
import { splat } from "./feel.js";

export function navHTML(on) {
  const n = shopCount();
  const it = (k, href, ic) => `<a href="${href}" data-tab="${k}" class="${on === k ? "on" : ""}" ${on === k ? 'aria-current="page"' : ""}>${ic}<span>${t("nav_" + k)}</span>${k === "shop" && n ? `<i class="badge">${n > 99 ? "99+" : n}</i>` : ""}</a>`;
  const plan = feat("plan");
  return `<nav class="nav${plan ? " n5" : ""}" aria-label="${t("menu")}">${it("home", "#/", IC.pan)}${it("mine", "#/mine", IC.heart)}${plan ? it("plan", "#/plan", IC.cal) : ""}${it("shop", "#/shop", IC.cart)}${it("settings", "#/settings", IC.gear)}</nav>`;
}

/* ---------- state of the home screen (kept while the app is open) ---------- */
export const H = { q: "", taste: "", when: "", chip: "foryou", F: emptyF(), sort: "foryou", showAll: false, limit: 40 };
export function resetHome() { Object.assign(H, { q: "", taste: "", when: "", chip: "foryou", F: emptyF(), sort: "foryou", showAll: false, limit: 40 }); }
// The bar works the same in every tab. From another tab: back to where you left this one. A tap on the tab you're in:
// from a recipe or a sub-page to its first screen, and there it starts over (search cleared, favourites, this week) at the top.
const startOver = { home: resetHome, mine: () => { mineTab = "fav"; }, plan: () => { PLAN.wk = 0; } };
document.addEventListener("click", e => {
  const a = e.target.closest?.(".nav a[data-tab]"); if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
  e.preventDefault(); const k = a.dataset.tab;
  if (k !== TAB.cur) return goTab(k);
  if ((location.hash || "#/") !== TAB.root[k]) return go(TAB.root[k]);
  startOver[k]?.(); document.activeElement?.blur?.(); scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); render();
});
function emptyF() { return { meal: [], cuisine: [], time: 0, diff: 0, props: [], inc: [], exc: [], kcal: 0 }; }
const fCount = F => F.meal.length + F.cuisine.length + (F.time ? 1 : 0) + (F.diff ? 1 : 0) + F.props.length + F.inc.length + F.exc.length + (F.kcal ? 1 : 0);
const CHIP_IC = { foryou: "sparkle", quick: "clock", pantry: "box", breakfast: "cup", soup: "bowl", main: "plate", salad: "salad", sweet: "cake", snack: "snack", fav: "heart" };
const CHIPS = ["foryou", "quick", "pantry", "breakfast", "soup", "main", "salad", "sweet", "snack", "fav"];
export const PROPS = ["vegan", "veg", "gf", "df", "hp", "light", "lowcarb", "budget", "mealprep", "onepot", "kids", "nocook"];
const propOK = (r, p) => p === "vegan" || p === "veg" || p === "lowcarb" ? r.fits[p] : r.tags.includes(p);

// Search: every word must be found. Czech words lose their last letters so "cizrnou" finds "cizrna".
export function matchQ(r, q) {
  const ws = norm(q).split(/\s+/).filter(Boolean);
  return ws.every(w => r.hay.includes(w) || (w.length > 4 && r.hay.includes(w.slice(0, w.length - 2))));
}
// How much of a recipe I can cook from what's at home (spices and staples count as there).
export function coverage(r, have = new Set(pantry())) {
  const need = r.ings.filter(g => !g.opt && g.f && FOODS[g.f]?.kind !== "water");
  const miss = need.filter(g => !have.has(g.f) && !["spice", "basic"].includes(FOODS[g.f].kind));
  return { n: need.length, miss, pct: need.length ? 1 - miss.length / need.length : 0 };
}

// Quick categories in search (Settings → Features → "Quick categories in search").
// Sweet: desserts and baking, and anything else with a sweetener or fruit and nothing savoury in it
// (no meat, fish, onion, garlic, savoury vegetables or cheese, stock or sauces), with sugars giving at least 8 % of the calories.
// Carrot cake and courgette bread are sweet; bread, focaccia and pão de queijo are not.
const SWEETS = new Set(["sugar", "powdered_sugar", "brown_sugar", "vanilla_sugar", "vanilla", "honey", "maple_syrup", "cocoa", "chocolate", "jam", "meringue", "condensed_milk", "dates", "raisins", "berries", "vanilla_ice_cream", "apple", "banana", "orange", "strawberries", "blueberries", "raspberries", "mango", "pineapple", "kiwi", "pear", "plums", "apricots", "grapes", "watermelon", "cherries", "matcha", "hibiscus", "black_tea", "green_tea", "coffee"]);
const NOT_SAVOURY = new Set(["lard", "carrot", "zucchini", "pumpkin", "beetroot", "sweet_potato", "spinach", "kale", "avocado", "lemon", "lime", "mint", "ginger", "cinnamon", "nutmeg", "cloves", "star_anise", "gingerbread_spice", "salt", "cardamom", "saffron", "allspice"]);
const SAVOURY_AISLES = new Set(["meat", "fish"]);
const SAVOURY = new Set(["onion", "red_onion", "spring_onion", "garlic", "tomato", "cherry_tomato", "bell_pepper", "chilli", "potato", "waxy_potato", "parmesan", "cheddar", "edam", "emmental", "feta", "pecorino", "bryndza", "mozzarella", "paneer", "chicken_stock", "beef_stock", "soy_sauce", "fish_sauce", "miso", "mustard", "ketchup", "mayonnaise", "olives", "capers", "pepper", "paprika", "cumin", "curry_powder", "garam_masala", "oregano", "thyme", "herbs", "bay_leaf", "pickles", "tuna_can", "anchovy"]);
export const isSweet = r => {
  if (r.m === "dessert") return true;
  const ids = r.ings.filter(g => !g.opt).map(g => g.f).filter(Boolean);
  const savoury = ids.some(f => !NOT_SAVOURY.has(f) && !SWEETS.has(f) && (SAVOURY.has(f) || SAVOURY_AISLES.has(FOODS[f]?.aisle) || FOODS[f]?.aisle === "veg"));
  if (savoury) return false;
  // A pinch of sugar in bread dough doesn't make it sweet: sugars must give at least 8 % of the calories.
  return ids.some(f => SWEETS.has(f)) && r.per.kcal > 0 && r.per.sug * 4 / r.per.kcal >= 0.08;
};
const WHEN = {
  breakfast: r => r.m === "breakfast",
  lunch: r => r.m === "soup" || r.m === "main",
  dinner: r => (r.m === "main" || r.m === "salad" || r.m === "soup") && r.t <= 45,
  other: r => ["snack", "side", "dessert", "baking", "drink"].includes(r.m)
};
let foldCats = false;
const catsOn = () => feat("searchCats") && (H.taste || H.when);
function catsHTML() {
  if (!feat("searchCats")) return "";
  const QI = { sweet: "cake", savoury: "salt", breakfast: "sunrise", lunch: "sun", dinner: "moon", other: "snack" };
  const b = (k, v, l) => `<button class="chip" data-cat="${k}" data-v="${v}" aria-pressed="${H[k] === v}">${IC[QI[v]]}<span>${t(l)}</span></button>`;
  // Open only while you're searching; tapping anywhere else folds it away. What you picked stays as one small line.
  const sel = [H.taste && ["taste", "qc_" + H.taste], H.when && ["when", "qc_" + H.when]].filter(Boolean);
  return `<div class="qcats ${H.catsOpen ? "open" : ""}" id="qcats" role="group" aria-label="${t("qcT")}">
    <div class="qrow taste">${b("taste", "sweet", "qc_sweet")}${b("taste", "savoury", "qc_savoury")}</div>
    <div class="qrow when">${["breakfast", "lunch", "dinner", "other"].map(v => b("when", v, "qc_" + v)).join("")}</div></div>
    ${sel.length ? `<div class="qsel">${sel.map(([k, l]) => `<button class="chip ${k}" aria-pressed="true" data-catx="${k}" aria-label="${t(l)} ×">${IC[QI[l.slice(3)]]}${t(l)} ${IC.x}</button>`).join("")}</div>` : ""}`;
}

function results() {
  const all = allRecipes(), F = H.F, have = new Set(pantry());
  let list = all;
  if (H.q.trim()) list = list.filter(r => matchQ(r, H.q));
  if (feat("searchCats")) {
    if (H.taste) list = list.filter(r => isSweet(r) === (H.taste === "sweet"));
    if (H.when) list = list.filter(WHEN[H.when]);
  }
  const c = H.chip;
  if (c === "quick") list = list.filter(r => r.t <= 30);
  else if (c === "fav") list = list.filter(r => isFav(r.id));
  else if (c === "sweet") list = list.filter(r => r.m === "dessert" || r.m === "baking");
  else if (c === "snack") list = list.filter(r => ["snack", "side", "drink"].includes(r.m));
  else if (MEALS.includes(c)) list = list.filter(r => r.m === c);
  else if (c === "pantry") list = list.filter(r => coverage(r, have).pct >= 0.5);
  if (F.meal.length) list = list.filter(r => F.meal.includes(r.m));
  if (F.cuisine.length) list = list.filter(r => F.cuisine.includes(r.c));
  if (F.time) list = list.filter(r => r.t <= F.time);
  if (F.diff) list = list.filter(r => r.d <= F.diff);
  if (F.kcal) list = list.filter(r => r.per.kcal <= F.kcal);
  for (const p of F.props) list = list.filter(r => propOK(r, p));
  for (const f of F.inc) list = list.filter(r => r.ings.some(g => g.f === f));
  for (const f of F.exc) list = list.filter(r => !r.ings.some(g => g.f === f && !g.opt));
  const before = list.length;
  if (!H.showAll && c !== "fav") list = list.filter(r => fitsMe(r));
  const hidden = before - list.length;
  const day = todayNum(), R = rates();
  const sorters = {
    foryou: (a, b) => score(b, day) - score(a, day),
    fast: (a, b) => a.t - b.t,
    kcal: (a, b) => a.per.kcal - b.per.kcal,
    protein: (a, b) => b.per.p - a.per.p,
    rated: (a, b) => (R[b.id] || 0) - (R[a.id] || 0) || score(b, day) - score(a, day),
    az: (a, b) => name(a).localeCompare(name(b), getLang()),
    fewest: (a, b) => a.ings.length - b.ings.length
  };
  list = [...list];
  if (c === "pantry") list.sort((a, b) => coverage(b, have).pct - coverage(a, have).pct || (sorters[H.sort] || sorters.foryou)(a, b));
  else list.sort(sorters[H.sort] || sorters.foryou);
  return { list, hidden };
}

export const metaLine = r => {
  const bits = [fmtTime(r.t), `${nf(r.per.kcal)} kcal`];
  if (r.fits.vegan) bits.push(t("p_vegan")); else if (r.fits.veg) bits.push(t("p_veg"));
  const rt = rates()[r.id]; if (rt) bits.push("★ " + rt);
  return bits.join(" · ");
};
// The same line for the lists, with the diet as a small pictogram next to its word.
const metaHTML = r => { const d = r.fits.vegan ? "vegan" : r.fits.veg ? "veg" : null, m = esc(metaLine(r));
  return d ? m.replace(esc(t("p_" + d)), `<span class="dg">${IC[DIET_IC[d]]}${esc(t("p_" + d))}</span>`) : m; };
export function rowHTML(r, extra = "") {
  const fav = isFav(r.id);
  return `<li class="rrow"><a href="#/r/${esc(r.id)}">${tile(r)}<span class="rt"><b>${esc(name(r))}</b><small>${extra || metaHTML(r)}</small>${macroHTML(r)}</span></a>
    <button class="fav ${fav ? "on" : ""}" data-fav="${esc(r.id)}" aria-pressed="${fav}" aria-label="${t(fav ? "favOff" : "favOn")}">${fav ? IC.heartOn : IC.heart}</button></li>`;
}
export function bindFavs(root, after) {
  root.querySelectorAll("[data-fav]").forEach(b => b.onclick = e => {
    e.preventDefault(); const on = toggleFav(b.dataset.fav);
    b.classList.toggle("on", on); b.classList.toggle("pop", on); b.setAttribute("aria-pressed", on); b.innerHTML = on ? IC.heartOn : IC.heart; b.setAttribute("aria-label", t(on ? "favOff" : "favOn"));
    if (on) splat(b); toast(t(on ? "favAdded" : "favRemoved")); after?.();
  });
}

// Recipe of the day: the same all day, from what fits you, never the one from yesterday.
export function recipeOfDay() {
  const pool = allRecipes().filter(r => !r.own && !r.ppl && fitsMe(r) && ["main", "soup", "salad", "breakfast"].includes(r.m));
  const use = pool.length ? pool : allRecipes().filter(r => !r.own && !r.ppl);
  const pick = d => { const sc = use.map(r => [r, score(r, d) + (hash(r.id + "d" + d) % 1000) / 180]); sc.sort((a, b) => b[1] - a[1]); return sc.slice(0, 12); };
  const today = todayNum(), top = pick(today), y = pick(today - 1)[0]?.[0];
  const cands = top.filter(([r]) => r !== y);
  return (cands[hash("rod" + today) % Math.max(1, cands.length)] || top[0])?.[0] || null;
}

function cookingBar() {
  const c = S.get("cook", null); if (!c) return "";
  const r = byId(c.id); if (!r) return "";
  const now = Date.now();
  const run = Object.values(c.timers || {}).filter(x => x.run).map(x => (x.end - now) / 1000).sort((a, b) => a - b)[0];
  return `<div class="cookwrap"><a class="cookbar" href="#/cook">${run != null ? `<span class="tm" data-live="${c.timers ? Object.values(c.timers).filter(x => x.run).map(x => x.end).sort()[0] : ""}">${fmtClock(run)}</span>` : `<span class="tm ic">${IC.pan}</span>`}<span class="tx"><b>${t("cookingNow")}: ${esc(name(r))}</b><small>${t("stepOf", { n: c.step + 1, m: r.steps.length })}</small></span>${IC.right}</a><button class="cookend" id="cook-end" aria-label="${t("ckEnd")}">${IC.x}</button></div>`;
}

let liveT = 0;
export function renderHome(nav) {
  clearInterval(liveT);
  const browse = !H.q.trim() && H.chip === "foryou" && !fCount(H.F) && !catsOn();
  const { list, hidden } = results();
  const rod = browse ? recipeOfDay() : null;
  const fc = fCount(H.F);
  const mine = allRecipes().filter(r => H.showAll || fitsMe(r));
  const chipHas = { quick: r => r.t <= 30, breakfast: r => r.m === "breakfast", soup: r => r.m === "soup", main: r => r.m === "main", salad: r => r.m === "salad", sweet: r => r.m === "dessert" || r.m === "baking", snack: r => ["snack", "side", "drink"].includes(r.m) };
  const chipHTML = CHIPS.filter(k => k === H.chip || !chipHas[k] || mine.some(chipHas[k])).map(k => `<button class="chip" data-chip="${k}" aria-pressed="${H.chip === k}"><i class="cd">${IC[CHIP_IC[k]]}</i><span>${t("chip_" + k)}</span></button>`).join("");
  let body = "";
  if (browse) {
    const fit = list;
    const quick = fit.filter(r => r.t <= 20 && r.m !== "drink" && !r.ppl).slice(0, 10), classic = fit.filter(r => r.tags.includes("classic") && !r.ppl).slice(0, 10);
    const ppl = fit.filter(r => r.ppl).sort((a, b) => b.ppl.ts - a.ppl.ts).slice(0, 12);
    const card = r => `<a class="hcard" href="#/r/${esc(r.id)}">${tile(r, "big")}<b>${esc(name(r))}</b><small>${fmtTime(r.t)} · ${nf(r.per.kcal)} kcal</small>${macroHTML(r)}</a>`;
    body = `${rod ? `<a class="rod${libPhoto(rod) ? " haspic" : ""}" href="#/r/${esc(rod.id)}">${libPhoto(rod) ? `<span class="rodpic" aria-hidden="true"><img src="${libPhoto(rod).big}" alt="" decoding="async" onerror="this.parentNode.remove()"></span>` : ""}${ART(COURSE_ART[rod.m] || "pan", IC[COURSE_IC[rod.m]] || "")}
        <span class="k">${IC.sparkle}${t("rodT")}</span><b>${esc(name(rod))}</b><span class="m"><span>${IC.clock}${fmtTime(rod.t)}</span><span>${IC.users}${rod.s}</span><span>${IC.flame}${t("diff_" + rod.d)}</span></span><span class="go">${t("rodOpen")} ${IC.right}</span></a>` : ""}
      ${feat("season") ? seasonHTML(fit, card) : ""}
      ${quick.length > 2 ? `<section class="rowsec"><h2>${IC.clock}${t("secQuick")}</h2><div class="hscroll">${quick.map(card).join("")}</div></section>` : ""}
      ${classic.length > 2 ? `<section class="rowsec"><h2>${IC.star}${t("secClassic")}</h2><div class="hscroll">${classic.map(card).join("")}</div></section>` : ""}
      ${ppl.length ? `<section class="rowsec"><h2>${IC.users}${t("secPpl")}</h2><p class="small rowsub">${t("secPplS")}</p><div class="hscroll">${ppl.map(card).join("")}</div></section>` : ""}
      <section><div class="lhead"><h2>${t("secForYou")}</h2>${sortBtn()}</div>
      ${listHTML(list)}</section>`;
  } else {
    const have = new Set(pantry());
    const extra = H.chip === "pantry" ? r => { const c = coverage(r, have); return c.miss.length ? esc(t("missing") + ": " + c.miss.slice(0, 3).map(g => L2([FOODS[g.f].cs, FOODS[g.f].en]).toLowerCase()).join(", ") + (c.miss.length > 3 ? "…" : "")) : `<em class="ok">${t("haveAll")}</em>`; } : null;
    // From what I have: what you can cook straight away first, then what needs one more thing, then the rest.
    if (H.chip === "pantry" && list.length) {
      const grp = [[], [], []];
      for (const r of list) grp[Math.min(2, coverage(r, have).miss.length)].push(r);
      const mine = pantry().filter(id => FOODS[id] && !STAPLES.includes(id)).slice(0, 10).map(id => L2([FOODS[id].cs, FOODS[id].en]).toLowerCase());
      const sec = (k, l, more) => l.length ? `<section class="pgrp pg${k}"><div class="lhead"><h2>${t("pantryG" + k)} <small>${l.length}</small></h2>${k ? "" : sortBtn()}</div>${more ? listHTML(l, extra) : `<ul class="rlist">${l.slice(0, 40).map(r => rowHTML(r, extra(r))).join("")}</ul>`}</section>` : "";
      body = `<div class="pantryhint"><span>${t("pantryHint", { n: pantry().length })}${mine.length ? `<small class="pmine">${esc(mine.join(", "))}${pantry().length > mine.length ? "…" : ""}</small>` : ""}</span><button class="btn small ghost" id="pantry">${t("pantryEdit")}</button></div>
        ${grp[0].length ? "" : `<p class="small pnone">${t("pantryNoneNow")}</p>`}${sec(0, grp[0])}${sec(1, grp[1])}${sec(2, grp[2], true)}`;
    } else body = `${H.chip === "pantry" ? `<div class="pantryhint"><span>${t("pantryHint", { n: pantry().length })}</span><button class="btn small ghost" id="pantry">${t("pantryEdit")}</button></div>` : ""}
      <section><div class="lhead"><h2>${t("found", { n: list.length })}</h2>${sortBtn()}</div>${listHTML(list, extra)}</section>`;
  }
  const hiddenNote = hidden && !H.showAll && H.chip !== "fav" ? `<div class="hidnote"><span>${t("hiddenN", { n: hidden })}</span><button class="link" id="showall">${t("showAnyway")}</button></div>` : H.showAll ? `<div class="hidnote"><span>${t("showingAll")}</span><button class="link" id="showall">${t("showFit")}</button></div>` : "";
  app.innerHTML = `<div class="page home">
    <div class="hhero"><header class="top"><a class="brand" href="#/" aria-label="panev">${LOGO("dark")}</a><button class="icon" id="prefs" aria-label="${t("prefsT")}">${IC.sliders}</button></header>
    ${PAN()}<h1 class="hi">${t("homeH")}</h1>
    <label class="search">${IC.search}<input id="q" type="search" value="${esc(H.q)}" placeholder="${t("searchPh")}" aria-label="${t("search")}" autocomplete="off" enterkeyhint="search">${H.q ? `<button class="icon sm" id="qx" aria-label="${t("clear")}">${IC.x}</button>` : ""}</label></div>
    ${cookingBar()}
    ${catsHTML()}
    <div class="chips" role="group" aria-label="${t("quickFilters")}"><button class="chip filt ${fc ? "has" : ""}" id="filters"><i class="cd">${IC.sliders}</i><span>${t("filters")}</span>${fc ? ` <i class="fn">${fc}</i>` : ""}</button>${chipHTML}</div>
    ${hiddenNote}
    ${body}
  </div>${nav("home")}`;
  bindHome(nav);
  const ce = $("#cook-end"); if (ce) ce.onclick = async () => { (await import("./cook.js")).stopCooking(); renderHome(nav); };
  // The running timer on the "cooking now" bar keeps ticking.
  const live = app.querySelector("[data-live]");
  if (live && live.dataset.live) liveT = setInterval(() => { if (!live.isConnected) return clearInterval(liveT); live.textContent = fmtClock((+live.dataset.live - Date.now()) / 1000); }, 1000);
}
function sortBtn() { return `<button class="sortb" id="sort">${IC.sort}<span>${t("sort_" + H.sort)}</span></button>`; }
function listHTML(list, extra) {
  if (!list.length) return `<div class="empty">${emptyPan(IC.search, "cloche")}<b>${t("noneT")}</b><p>${t("noneS")}</p>${fCount(H.F) || H.q || H.chip !== "foryou" ? `<button class="btn small ghost" id="reset">${t("resetAll")}</button>` : ""}</div>`;
  const shown = list.slice(0, H.limit);
  return `<ul class="rlist">${shown.map(r => rowHTML(r, extra?.(r))).join("")}</ul>${list.length > H.limit ? `<button class="btn ghost" id="more">${t("showMore", { n: list.length - H.limit })}</button>` : ""}`;
}
function bindHome(nav) {
  const re = () => renderHome(nav);
  const q = $("#q");
  let qt = 0;
  q.oninput = () => { clearTimeout(qt); qt = setTimeout(() => { if (!q.isConnected) return; H.q = q.value; H.limit = 40; const pos = q.selectionStart; re(); const n = $("#q"); n.focus(); try { n.setSelectionRange(pos, pos); } catch (_) {} }, 180); };
  q.onkeydown = e => { if (e.key === "Enter") q.blur(); };
  q.addEventListener("focus", () => { H.catsOpen = true; $("#qcats")?.classList.add("open"); });
  app.querySelectorAll("[data-cat]").forEach(b => b.onclick = () => { const k = b.dataset.cat, v = b.dataset.v; H[k] = H[k] === v ? "" : v; H.limit = 40; H.catsOpen = true; re(); });
  app.querySelectorAll("[data-catx]").forEach(b => b.onclick = () => { H[b.dataset.catx] = ""; H.limit = 40; re(); });
  if (!foldCats) { foldCats = true; document.addEventListener("pointerdown", e => {
    if (!H.catsOpen || e.target.closest?.("#q, #qcats, .qsel, #qx")) return;
    const fold = () => { H.catsOpen = false; $("#qcats")?.classList.remove("open"); };
    // With a mouse only once the button is up: folding moves the list, and the click would miss the recipe under it.
    if (e.pointerType === "mouse") addEventListener("pointerup", () => setTimeout(fold), { once: true, capture: true }); else fold();
  }, true); }
  $("#qx") && ($("#qx").onclick = () => { H.q = ""; re(); });
  app.querySelectorAll("[data-chip]").forEach(b => b.onclick = () => {
    const k = b.dataset.chip;
    H.chip = H.chip === k && k !== "foryou" ? "foryou" : k; H.limit = 40;
    if (H.chip === "pantry" && !S.get("pantry", null)) return openPantry(re);
    re();
    // Keep the tapped chip in view.
    app.querySelector(`[data-chip="${H.chip}"]`)?.scrollIntoView({ block: "nearest", inline: "center" });
  });
  $("#filters").onclick = () => openFilters(re);
  $("#prefs").onclick = () => go("settings/prefs");
  $("#sort") && ($("#sort").onclick = () => openSort(re));
  $("#more") && ($("#more").onclick = () => { H.limit += 40; re(); });
  $("#reset") && ($("#reset").onclick = () => { H.q = ""; H.taste = ""; H.when = ""; H.chip = "foryou"; H.F = emptyF(); re(); });
  $("#showall") && ($("#showall").onclick = () => { H.showAll = !H.showAll; re(); });
  $("#pantry") && ($("#pantry").onclick = () => openPantry(re));
  bindFavs(app);
}

function openSort(re) {
  const opts = ["foryou", "fast", "kcal", "protein", "rated", "fewest", "az"];
  const sh = openSheet(t("sortT"), `<div class="opts" role="radiogroup">${opts.map(o => `<button class="opt" role="radio" aria-checked="${H.sort === o}" data-s="${o}"><b>${t("sort_" + o)}</b><i class="tick"></i></button>`).join("")}</div>`);
  sh.querySelectorAll("[data-s]").forEach(b => b.onclick = () => { H.sort = b.dataset.s; closeSheet(); re(); });
}

/* ---------- filters ---------- */
function foodPicker(id, ph) {
  return `<div class="fpick"><label class="search sm">${IC.search}<input id="${id}" type="search" placeholder="${ph}" autocomplete="off"></label><div class="sugg" id="${id}-s"></div></div>`;
}
// Suggests ingredients as you type; pick one with a tap.
export function bindFoodPicker(root, id, onPick, exclude = () => []) {
  const inp = root.querySelector("#" + id), box = root.querySelector("#" + id + "-s");
  const draw = () => {
    const n = norm(inp.value.trim());
    if (n.length < 2) { box.innerHTML = ""; return; }
    const ex = new Set(exclude());
    const hits = Object.values(FOODS).filter(f => f.kind !== "water" && !ex.has(f.id) && (norm(f.cs).includes(n) || norm(f.en).includes(n))).slice(0, 8);
    box.innerHTML = hits.length ? hits.map(f => `<button class="pill" data-pk="${f.id}">${IC.plus}${esc(L2([f.cs, f.en]))}</button>`).join("") : `<span class="small">${t("noFood")}</span>`;
    box.querySelectorAll("[data-pk]").forEach(b => b.onclick = () => { onPick(b.dataset.pk); inp.value = ""; box.innerHTML = ""; });
  };
  inp.oninput = draw;
}
function openFilters(re) {
  const F = structuredClone(H.F);
  const sh = openSheet(t("filters"), `<div id="fbody"></div>`, `<div class="row2"><button class="btn ghost" id="f-reset">${t("reset")}</button><button class="btn" id="f-ok"></button></div>`);
  const count = () => { const saved = H.F; H.F = F; const n = results().list.length; H.F = saved; sh.querySelector("#f-ok").textContent = t("showN", { n }); };
  // Only offer what changes something: no "vegetarian" for a vegetarian, no "soups" for a fruitarian.
  const base = allRecipes().filter(r => H.showAll || fitsMe(r));
  const test = { meal: (r, v) => r.m === v, cuisine: (r, v) => r.c === v, props: (r, v) => propOK(r, v) };
  const useful = (key, v) => !test[key] || F[key].includes(v) || (base.some(r => test[key](r, v)) && !(key === "props" && base.every(r => test[key](r, v))));
  const pills = (key, vals, lab) => `<div class="pills">${vals.filter(v => useful(key, v)).map(v => `<button class="pill" data-k="${key}" data-v="${v}" aria-pressed="${F[key].includes(v)}">${lab(v)}</button>`).join("")}</div>`;
  const one = (key, vals, lab) => `<div class="pills">${vals.map(v => `<button class="pill" data-one="${key}" data-v="${v}" aria-pressed="${F[key] === v}">${lab(v)}</button>`).join("")}</div>`;
  const foodChips = key => F[key].map(f => `<button class="pill on" data-rmf="${key}" data-v="${f}" aria-label="${t("remove")}">${esc(L2([FOODS[f].cs, FOODS[f].en]))} ${IC.x}</button>`).join("");
  const draw = () => {
    sh.querySelector("#fbody").innerHTML = `
      <div class="fgrp"><h3>${t("fMeal")}</h3>${pills("meal", MEALS, v => (IC[COURSE_IC[v]] || "") + t("meal_" + v))}</div>
      <div class="fgrp"><h3>${t("fTime")}</h3>${one("time", [0, 15, 30, 45, 60, 90], v => v ? t("upTo", { n: v }) : t("any"))}</div>
      <div class="fgrp"><h3>${t("fProps")}</h3>${pills("props", PROPS, v => (IC[DIET_IC[v] || PROP_IC[v]] || "") + t("p_" + v))}</div>
      <div class="fgrp"><h3>${t("fCuisine")}</h3>${pills("cuisine", CUISINES, v => IC[CUISINE_IC[v]] + t("c_" + v))}</div>
      <div class="fgrp"><h3>${t("fDiff")}</h3>${one("diff", [0, 1, 2], v => v ? t("diffMax_" + v) : t("any"))}</div>
      <div class="fgrp"><h3>${t("fKcal")}</h3>${one("kcal", [0, 400, 550, 700], v => v ? t("kcalUpTo", { n: v }) : t("any"))}</div>
      <div class="fgrp"><h3>${t("fInc")}</h3><div class="pills">${foodChips("inc")}</div>${foodPicker("f-inc", t("fIncPh"))}</div>
      <div class="fgrp"><h3>${t("fExc")}</h3><div class="pills">${foodChips("exc")}</div>${foodPicker("f-exc", t("fExcPh"))}</div>`;
    const b = sh.querySelector("#fbody");
    b.querySelectorAll("[data-k]").forEach(x => x.onclick = () => { const a = F[x.dataset.k], v = x.dataset.v; const i = a.indexOf(v); if (i >= 0) a.splice(i, 1); else a.push(v); x.setAttribute("aria-pressed", i < 0); count(); });
    b.querySelectorAll("[data-one]").forEach(x => x.onclick = () => { F[x.dataset.one] = +x.dataset.v; b.querySelectorAll(`[data-one="${x.dataset.one}"]`).forEach(y => y.setAttribute("aria-pressed", y === x)); count(); });
    b.querySelectorAll("[data-rmf]").forEach(x => x.onclick = () => { F[x.dataset.rmf] = F[x.dataset.rmf].filter(f => f !== x.dataset.v); draw(); });
    const off = () => H.showAll ? [] : Object.values(FOODS).filter(f => !foodInDiet(f)).map(f => f.id);
    bindFoodPicker(b, "f-inc", id => { if (!F.inc.includes(id)) F.inc.push(id); draw(); }, () => [...F.inc, ...off()]);
    bindFoodPicker(b, "f-exc", id => { if (!F.exc.includes(id)) F.exc.push(id); draw(); }, () => [...F.exc, ...off()]);
    count();
  };
  draw();
  sh.querySelector("#f-reset").onclick = () => { Object.assign(F, emptyF()); draw(); };
  sh.querySelector("#f-ok").onclick = () => { H.F = F; H.limit = 40; closeSheet(); re(); };
}

/* ---------- what I have at home ---------- */
// Common things people keep, by aisle, so ticking them off is quick.
const PANTRY_COMMON = ["egg", "milk", "butter", "cream", "sour_cream", "yogurt", "greek_yogurt", "quark", "parmesan", "edam", "mozzarella", "feta", "onion", "red_onion", "garlic", "carrot", "potato", "tomato", "cherry_tomato", "bell_pepper", "cucumber", "zucchini", "spinach", "broccoli", "mushrooms", "lemon", "lime", "apple", "banana", "avocado", "ginger", "parsley", "chicken_breast", "chicken_thigh", "beef_mince", "bacon", "ham", "salmon", "tuna_can", "rice", "pasta", "oats", "flour", "couscous", "noodles", "red_lentils", "chickpeas", "kidney_beans", "canned_tomato", "passata", "tomato_paste", "coconut_milk", "tofu", "bread", "tortilla", "soy_sauce", "honey", "mustard", "mayonnaise", "veg_stock", "chicken_stock", "peanut_butter", "walnuts", "almonds", "sugar", "oil", "olive_oil", "salt", "pepper", "paprika", "cumin", "curry_powder", "cinnamon", "herbs", "oregano", "chilli_flakes", "vinegar", "baking_powder", "cocoa", "chocolate"];
export function openPantry(after) {
  const set = new Set(pantry());
  const sh = openSheet(t("pantryT"), `<p class="sub" style="margin:-4px 0 0">${t("pantryS")}</p><div id="pbody"></div>`, `<button class="btn" id="p-ok">${t("done")}</button>`);
  const draw = () => {
    const extra = [...set].filter(id => !PANTRY_COMMON.includes(id) && FOODS[id]);
    // Only what fits how you eat (plus anything you've already ticked).
    const by = AISLES.map(a => [a, [...PANTRY_COMMON.filter(id => FOODS[id] && (foodInDiet(FOODS[id]) || set.has(id))), ...extra].filter(id => FOODS[id]?.aisle === a)]).filter(([, l]) => l.length);
    sh.querySelector("#pbody").innerHTML = `${by.map(([a, l]) => `<div class="fgrp"><h3>${IC[AISLE_IC[a]] || ""}${t("aisle_" + a)}</h3><div class="pills">${l.map(id => `<button class="pill" data-pt="${id}" aria-pressed="${set.has(id)}">${esc(L2([FOODS[id].cs, FOODS[id].en]))}</button>`).join("")}</div></div>`).join("")}
      <div class="fgrp"><h3>${t("pantryMore")}</h3>${foodPicker("p-add", t("fIncPh"))}</div>
      <div class="row2"><button class="link" id="p-none">${t("pantryNone")}</button><button class="link" id="p-basic">${t("pantryBasic")}</button></div>`;
    const b = sh.querySelector("#pbody");
    b.querySelectorAll("[data-pt]").forEach(x => x.onclick = () => { const id = x.dataset.pt; if (set.has(id)) set.delete(id); else set.add(id); x.setAttribute("aria-pressed", set.has(id)); });
    bindFoodPicker(b, "p-add", id => { set.add(id); draw(); }, () => [...set, ...Object.values(FOODS).filter(f => !foodInDiet(f)).map(f => f.id)]);
    b.querySelector("#p-none").onclick = () => { set.clear(); draw(); };
    b.querySelector("#p-basic").onclick = () => { set.clear(); STAPLES.forEach(s => set.add(s)); draw(); };
  };
  draw();
  const saveIt = () => S.set("pantry", [...set]);
  onSheetClose(saveIt);
  sh.querySelector("#p-ok").onclick = () => { closeSheet(); after?.(); };
}

/* ---------- My recipes: favourites, with a note (and cooked), your own ---------- */
let mineTab = "fav";
const ntOpen = new Set(); // long notes opened in the list
// Favourites by course: mains apart from soups, desserts and the rest, each under its own heading. Chips on top
// switch a course off (remembered in favHide) so only what you want is listed. One course only: a plain list.
const COURSE_ORDER = ["main", "soup", "breakfast", "salad", "side", "snack", "dessert", "baking", "drink"];
function favGroups(list) {
  const by = {}; for (const r of list) (by[COURSE_ORDER.includes(r.m) ? r.m : "main"] ||= []).push(r);
  const ks = COURSE_ORDER.filter(k => by[k]);
  if (!feat("favGroups") || ks.length < 2) return `<ul class="rlist">${list.map(r => rowHTML(r)).join("")}</ul>`;
  const hide = new Set(S.get("favHide", []) || []), shown = ks.filter(k => !hide.has(k));
  return `<div class="fgchips" role="group" aria-label="${t("favShow")}">${ks.map(k => `<button class="chip" data-fg="${k}" aria-pressed="${!hide.has(k)}">${IC[COURSE_IC[k]] || ""}${t("mg_" + k)} <i>${by[k].length}</i></button>`).join("")}</div>
    ${shown.length ? shown.map(k => `<section class="fgrp"><h2 class="fvh">${IC[COURSE_IC[k]] || ""}${t("mg_" + k)}</h2><ul class="rlist">${by[k].map(r => rowHTML(r)).join("")}</ul></section>`).join("") : `<p class="small center">${t("favAllHidden")}</p>`}`;
}
export function renderMine(nav) {
  const R = rates(), C = cooked();
  const favList = (S.get("favs", []) || []).map(byId).filter(Boolean);
  const own = ownList();
  // With a note first (the newest on top), then what you cooked or rated but wrote nothing about.
  const N = notes(), noted = Object.keys(N).reverse().map(byId).filter(Boolean);
  const done = [...new Set([...Object.entries(C).sort((a, b) => b[1].at(-1).localeCompare(a[1].at(-1))).map(x => x[0]), ...Object.keys(R)])].filter(id => !N[id] && (C[id] || R[id] > 0)).map(byId).filter(Boolean);
  const marks = r => [R[r.id] > 0 ? "★ " + esc(R[r.id]) : "", C[r.id] ? esc(t("cookedN", { n: C[r.id].length }) + " · " + new Date(C[r.id].at(-1) + "T12:00").toLocaleDateString(getLang() === "cs" ? "cs-CZ" : "en-GB", { day: "numeric", month: "short" })) : ""].filter(Boolean).join(" · ");
  let list = "";
  if (mineTab === "fav") list = favList.length ? favGroups(favList) : `<div class="empty">${emptyPan(IC.heart)}<b>${t("favEmptyT")}</b><p>${t("favEmptyS")}</p></div>`;
  if (mineTab === "own") list = `<div class="row2"><a class="btn" href="#/edit/new">${IC.plus}${t("newRecipe")}</a><a class="btn ghost" href="#/edit/pick">${IC.check}${t("fromIngs")}</a></div>${feat("paste") ? `<button class="btn ghost small" id="paste-t">${IC.paste}${t("pasteBtn")}</button>` : ""}<button class="link" id="imp-file">${t("impFile")}</button>${own.length ? `<ul class="rlist">${own.map(r => rowHTML(r)).join("")}</ul>` : `<div class="empty">${emptyPan(IC.edit, "bowl")}<b>${t("ownEmptyT")}</b><p>${t("ownEmptyS")}</p></div>`}`;
  if (mineTab === "noted") list = noted.length || done.length ? `${noted.length ? `<ul class="rlist">${noted.map(r => rowHTML(r, `<span class="ntx${ntOpen.has(r.id) ? " all" : ""}">${esc(N[r.id])}</span>${marks(r)}`).replace("</li>", `<button class="ntmore" data-nt="${esc(r.id)}" hidden></button></li>`)).join("")}</ul>` : `<p class="small center">${t("notedNone")}</p>`}
    ${done.length ? `<section class="fgrp"><h2 class="fvh">${IC.flame}${t("cookedT")}</h2><ul class="rlist">${done.map(r => rowHTML(r, marks(r))).join("")}</ul></section>` : ""}` : `<div class="empty">${emptyPan(IC.note, "pot")}<b>${t("notedEmptyT")}</b><p>${t("notedEmptyS")}</p></div>`;
  app.innerHTML = `<div class="page mine">${headHTML(t("nav_mine"), IC.heart, "", "", "book")}
    <div class="seg wide" role="tablist">${["fav", "noted", "own"].map(k => `<button role="tab" data-mt="${k}" aria-selected="${mineTab === k}">${IC[{ fav: "heart", own: "edit", noted: "note" }[k]]}${t("mine_" + k)}</button>`).join("")}</div>
    ${list}</div>${nav("mine")}`;
  app.querySelectorAll("[data-mt]").forEach(b => b.onclick = () => { mineTab = b.dataset.mt; renderMine(nav); });
  bindFavs(app, () => { if (mineTab === "fav") renderMine(nav); });
  // A long note shows its first three lines and a button for the rest; a note that fits has no button.
  const nts = [...app.querySelectorAll("[data-nt]")], ntFit = () => nts.forEach(b => {
    if (!b.isConnected) return;
    const x = b.parentElement.querySelector(".ntx"), open = ntOpen.has(b.dataset.nt); x.classList.remove("all");
    b.hidden = x.scrollHeight <= x.clientHeight + 2; x.classList.toggle("all", open);
    b.setAttribute("aria-expanded", open); b.textContent = t(open ? "noteLess" : "noteMore");
  });
  nts.forEach(b => b.onclick = () => { const k = b.dataset.nt; if (ntOpen.has(k)) ntOpen.delete(k); else ntOpen.add(k); ntFit(); });
  if (nts.length) { ntFit(); document.fonts?.ready.then(ntFit); }
  // Courses in favourites: a tap hides or shows that course (remembered), a long list stays easy to scan.
  app.querySelectorAll("[data-fg]").forEach(b => b.onclick = () => { const k = b.dataset.fg, h = new Set(S.get("favHide", []) || []); if (h.has(k)) h.delete(k); else h.add(k); S.set("favHide", [...h]); renderMine(nav); });
  const imf = $("#imp-file"); if (imf) imf.onclick = async () => (await import("./share.js")).pickFile();
  const pt = $("#paste-t"); if (pt) pt.onclick = async () => (await import("./paste.js")).openPaste();
}
export const setMineTab = k => { mineTab = k; };
