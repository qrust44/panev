// The shopping list. It keeps the recipes (and their servings) and your own items; the rows are worked out
// from them each time, so the same ingredient from two recipes is one row and changing servings just works.
import { $, app, esc, uid, IC, t, getLang, S, FOODS, norm, ST, byId, name, pantry, toast, openSheet, closeSheet, L2, nf, feat, go, goBack, AISLE_IC, headHTML, emptyPan } from "./core.js";
import { splat } from "./feel.js";
import { AISLES } from "./foods.js";
import { qty } from "./units.js";
import { grams } from "./recipes.js";
import { matchFood } from "./match.js";

// Only well-formed parts are used, so a damaged or hand-edited backup can't break the list (or the app).
const obj = v => v && typeof v === "object" && !Array.isArray(v) ? v : {};
export function shopData() {
  const d = obj(S.get("shop", {}));
  return { ...d,
    rs: (Array.isArray(d.rs) ? d.rs : []).filter(r => r && typeof r.id === "string" && +r.serv > 0).map(r => ({ id: r.id, serv: Math.min(+r.serv, 400), ...(Array.isArray(r.skip) && r.skip.length ? { skip: r.skip.filter(k => typeof k === "string").slice(0, 80) } : {}) })),
    items: (Array.isArray(d.items) ? d.items : []).filter(i => i && i.id != null && typeof i.name === "string").map(i => ({ id: String(i.id), name: i.name })),
    checked: obj(d.checked), hidden: obj(d.hidden) };
}
const save = d => S.set("shop", d);

// skip: ingredients of this recipe you won't buy (you have them, or you'll buy something else), by key;
// extra: what you'll buy instead, as your own items. Both are what you chose last for this recipe.
export function addToShop(id, serv, skip = null, extra = []) {
  const d = shopData(), prev = JSON.parse(JSON.stringify(d));
  let x = d.rs.find(r => r.id === id);
  if (x) x.serv += serv; else d.rs.push(x = { id, serv });
  if (skip) { if (skip.length) x.skip = skip; else delete x.skip; }
  for (const name of extra) if (name && !d.items.some(i => norm(i.name) === norm(name))) d.items.push({ id: uid(), name: String(name).slice(0, 120) });
  // Its ingredients come back even if the same ones were ticked off and cleared before.
  const r = byId(id);
  if (r) for (const g of r.ings) { const key = g.f || "n:" + norm(g.name); delete d.hidden[key]; delete d.checked[key]; }
  save(d);
  return () => save(prev);
}

// A free-text item goes to the right aisle when it's something we know ("mleko" finds Milk).
// Your own items go to the right aisle too ("2 cibule" with the vegetables), see js/match.js.
function guessFood(txt) {
  const f = matchFood(txt);
  return f && !f.sousto ? f : null;
}

// The key a recipe's ingredient has on the list (the same food from two recipes is one row).
export const shopKey = g => FOODS[g.f] ? g.f : "n:" + norm(g.name);

export function shopRows() {
  const d = shopData(), have = new Set(pantry()), lang = getLang(), sys = ST.units;
  const map = new Map();
  for (const { id, serv, skip } of d.rs) {
    const r = byId(id); if (!r) continue;
    const k = serv / r.s, no = new Set(skip || []);
    for (const g of r.ings) {
      if (g.opt) continue;
      const f = FOODS[g.f];
      if (f?.kind === "water") continue;
      const key = f ? f.id : "n:" + norm(g.name);
      if (no.has(key)) continue;
      if (!map.has(key)) map.set(key, { key, f: f?.id || null, label: f ? L2([f.cs, f.en]) : g.name, parts: [], from: new Set(), aisle: f?.aisle || FOODS[g.auto]?.aisle || "other" });
      const row = map.get(key);
      row.parts.push({ q: g.q == null ? null : g.q * k, u: g.u, g: f && g.q != null ? grams(g) * k : 0 });
      row.from.add(name(r));
    }
  }
  const rows = [];
  for (const row of map.values()) {
    if (d.hidden[row.key]) continue;
    const units = new Set(row.parts.map(p => p.u));
    let amount = "";
    const real = row.parts.filter(p => p.q != null);
    if (real.length) {
      if (units.size === 1 || (real.length && new Set(real.map(p => p.u)).size === 1)) { const u = real[0].u; amount = qty({ f: row.f, q: real.reduce((a, p) => a + p.q, 0), u }, 1, lang, sys); }
      else { const f = FOODS[row.f]; amount = qty({ f: row.f, q: real.reduce((a, p) => a + p.g, 0), u: f?.unit === "ml" ? "ml" : "g" }, 1, lang, sys); }
    } else amount = qty({ f: row.f, q: null, u: "tt" }, 1, lang, sys);
    rows.push({ key: row.key, label: row.label, amount, from: [...row.from], aisle: row.aisle, have: !!row.f && have.has(row.f), done: !!d.checked[row.key] });
  }
  for (const it of d.items) {
    const f = guessFood(it.name);
    rows.push({ key: "c:" + it.id, label: it.name, amount: "", from: [], aisle: f?.aisle || "other", have: false, done: !!d.checked["c:" + it.id], own: it.id });
  }
  return rows;
}
export const shopCount = () => shopRows().filter(r => !r.done && !r.have).length;

export function shopText() {
  const rows = shopRows().filter(r => !r.done), lines = [t("shopTitle") + " (Panev)", ""];
  for (const a of [...AISLES, "none"]) {
    const g = rows.filter(r => r.aisle === a && !r.have); if (!g.length) continue;
    lines.push(t("aisle_" + a)); for (const r of g) lines.push(`• ${r.label}${r.amount ? " – " + r.amount : ""}`); lines.push("");
  }
  const h = rows.filter(r => r.have);
  if (h.length) { lines.push(t("shopHave")); for (const r of h) lines.push(`• ${r.label}${r.amount ? " – " + r.amount : ""}`); }
  return lines.join("\n").trim();
}

let haveOpen = false;
export function renderShop(navHTML) {
  const d = shopData(), rows = shopRows();
  const open = rows.filter(r => !r.have), have = rows.filter(r => r.have);
  const groups = AISLES.map(a => [a, open.filter(r => r.aisle === a)]).filter(([, g]) => g.length);
  const rowHTML = r => `<li class="srow ${r.done ? "done" : ""}"><button class="chk" data-chk="${esc(r.key)}" role="checkbox" aria-checked="${r.done}" aria-label="${esc(r.label)}">${IC.check}</button>
    <span class="nm"><b>${esc(r.label)}</b>${r.from.length ? `<small>${esc(r.from.join(", "))}</small>` : ""}</span><span class="am">${esc(r.amount)}</span>${r.own ? `<button class="icon sm" data-delc="${r.own}" aria-label="${t("del")}">${IC.x}</button>` : ""}</li>`;
  const doneN = rows.filter(r => r.done).length;
  app.innerHTML = `<div class="page shop">
    ${headHTML(t("shopTitle"), IC.cart, rows.length ? `<button class="icon" id="sh-share" aria-label="${t("share")}">${IC.share}</button>` : "", "", "bag")}
    ${open.length ? `<div class="sprog pin" style="--p:${open.filter(r => r.done).length / open.length}"><i></i><span>${t("shopProg", { n: open.filter(r => r.done).length, m: open.length })}</span></div>` : ""}
    ${d.rs.length ? `<div class="srec">${d.rs.map(x => { const r = byId(x.id); return r ? `<div class="srch"><a href="#/r/${esc(r.id)}">${esc(name(r))}</a><div class="step sm"><button data-sv="${esc(r.id)}" data-d="-1" aria-label="−">${IC.minus}</button><span>${nf(x.serv, 1)} <small>${t("servShort")}</small></span><button data-sv="${esc(r.id)}" data-d="1" aria-label="+">${IC.plus}</button></div><button class="icon sm" data-rmr="${esc(r.id)}" aria-label="${t("remove")}">${IC.x}</button></div>` : ""; }).join("")}</div>` : ""}
    <div class="addrow"><input id="sh-in" type="text" maxlength="120" placeholder="${t("shopAddPh")}" aria-label="${t("shopAddPh")}" enterkeyhint="done"><button class="btn small" id="sh-add">${IC.plus}<span class="sr">${t("add")}</span></button></div>
    ${!rows.length ? `<div class="empty">${emptyPan(IC.cart, "bag")}<b>${t("shopEmptyT")}</b><p>${t("shopEmptyS")}</p><a class="btn small" href="#/">${t("browse")}</a></div>` : ""}
    ${groups.map(([a, g]) => `<section class="sgrp"><h2>${IC[AISLE_IC[a]] || ""}${t("aisle_" + a)}</h2><ul>${g.map(rowHTML).join("")}</ul></section>`).join("")}
    ${have.length ? `<section class="sgrp have"><button class="hhead" id="sh-have" aria-expanded="${haveOpen}"><span>${t("shopHave")} <small>(${have.length})</small></span>${IC.down}</button><p class="small">${t("shopHaveS")}</p>${haveOpen ? `<ul>${have.map(rowHTML).join("")}</ul>` : ""}</section>` : ""}
    ${rows.length ? `<div class="sacts">${doneN ? `<button class="btn ghost small" id="sh-clr">${t("shopClearDone")} (${doneN})</button>` : ""}<button class="btn ghost small" id="sh-wipe">${t("shopWipe")}</button></div>` : ""}
  </div>${navHTML("shop")}`;
  const rer = () => renderShop(navHTML);
  app.querySelectorAll("[data-chk]").forEach(b => b.onclick = () => { const s = shopData(); if (s.checked[b.dataset.chk]) delete s.checked[b.dataset.chk]; else s.checked[b.dataset.chk] = 1; save(s); rer(); if (s.checked[b.dataset.chk]) splat([...app.querySelectorAll("[data-chk]")].find(x => x.dataset.chk === b.dataset.chk)); });
  app.querySelectorAll("[data-delc]").forEach(b => b.onclick = () => { const s = shopData(); s.items = s.items.filter(i => i.id !== b.dataset.delc); delete s.checked["c:" + b.dataset.delc]; save(s); rer(); });
  app.querySelectorAll("[data-sv]").forEach(b => b.onclick = () => { const s = shopData(), x = s.rs.find(r => r.id === b.dataset.sv); if (!x) return; x.serv = Math.max(1, Math.min(40, x.serv + +b.dataset.d)); save(s); rer(); });
  app.querySelectorAll("[data-rmr]").forEach(b => b.onclick = () => { const s = shopData(), prev = JSON.parse(JSON.stringify(s)); s.rs = s.rs.filter(r => r.id !== b.dataset.rmr); save(s); rer(); toast(t("shopRemoved"), () => { save(prev); rer(); }); });
  const inp = $("#sh-in");
  const add = () => { const v = inp.value.trim().slice(0, 120); if (!v) { inp.focus(); return; } const s = shopData(); s.items.push({ id: uid(), name: v }); save(s); rer(); $("#sh-in")?.focus(); };
  $("#sh-add").onclick = add; inp.onkeydown = e => { if (e.key === "Enter") add(); };
  const hv = $("#sh-have"); if (hv) hv.onclick = () => { haveOpen = !haveOpen; rer(); };
  const clr = $("#sh-clr"); if (clr) clr.onclick = () => {
    const s = shopData(), prev = JSON.parse(JSON.stringify(s)), done = new Set(Object.keys(s.checked));
    s.items = s.items.filter(i => !done.has("c:" + i.id));
    // Ticked recipe rows are hidden until that ingredient is added again with a recipe.
    for (const k of done) { if (!k.startsWith("c:")) s.hidden[k] = 1; delete s.checked[k]; }
    save(s); rer(); toast(t("shopCleared"), () => { save(prev); rer(); });
  };
  $("#sh-wipe") && ($("#sh-wipe").onclick = () => { const prev = shopData(); save({ rs: [], items: [], checked: {}, hidden: {} }); rer(); toast(t("shopWiped"), () => { save(prev); rer(); }); });
  const sh = $("#sh-share"); if (sh) sh.onclick = () => feat("listShare") || feat("print") ? openListShare() : shareText(shopText(), t("shopTitle"));
}

/* ---------- sending the list: text, a link or QR code that opens it in Panev, or print ---------- */
// The link carries only the rows still to buy, as [name, amount], packed into the part after #, which never reaches a server.
const listRows = () => shopRows().filter(r => !r.done && !r.have).map(r => [r.label.slice(0, 80), r.amount.slice(0, 30)]).slice(0, 150);
async function listLink() {
  const { encode } = await import("./share.js");
  return "https://panev.hrot.org/#/list/" + await encode({ panev: "list", v: 1, rows: listRows() });
}
function openListShare() {
  const sh = openSheet(t("shopShareT"), `<div class="menu shmenu">
    <button class="mrow" id="ls-text">${IC.copy}<span><b>${t("fText")}</b><small>${t("shopShareTextS")}</small></span></button>
    ${feat("listShare") ? `<button class="mrow" id="ls-link">${IC.share}<span><b>${t("fLink")}</b><small>${t("shopShareLinkS")}</small></span></button>
    <button class="mrow" id="ls-qr">${IC.qr}<span><b>${t("shopShareQr")}</b><small>${t("shopShareQrS")}</small></span></button>` : ""}
    ${feat("print") ? `<button class="mrow" id="ls-print">${IC.print}<span><b>${t("printList")}</b><small>${t("printListS")}</small></span></button>` : ""}</div><div id="ls-qrbox"></div>`);
  sh.querySelector("#ls-text").onclick = () => shareText(shopText(), t("shopTitle"));
  const lk = sh.querySelector("#ls-link"); if (lk) lk.onclick = async () => {
    const url = await listLink();
    try { if (navigator.share) { await navigator.share({ title: t("shopTitle"), url }); return; } } catch (e) { if (e?.name === "AbortError") return; }
    try { await navigator.clipboard.writeText(url); toast(t("linkCopied")); } catch (_) { openSheet(t("fLink"), `<textarea class="ta" rows="6" readonly>${esc(url)}</textarea>`); }
  };
  const qr = sh.querySelector("#ls-qr"); if (qr) qr.onclick = async () => {
    const url = await listLink(), box = sh.querySelector("#ls-qrbox");
    const draw = () => {
      let q; try { q = window.qrcode(0, "L"); q.addData(url); q.make(); } catch (_) { box.innerHTML = `<p class="msg warn">${t("qrTooLong")}</p>`; return; }
      box.innerHTML = `<div class="qrbox sm"><canvas id="ls-cv" width="520" height="520" role="img" aria-label="${t("shopShareQr")}"></canvas></div><p class="small center">${t("qrScan")}</p>`;
      const cv = box.querySelector("#ls-cv"), g = cv.getContext("2d"), m = q.getModuleCount(), cell = Math.floor((cv.width - 32) / m), off = Math.floor((cv.width - cell * m) / 2);
      g.fillStyle = "#FFFFFF"; g.fillRect(0, 0, cv.width, cv.height); g.fillStyle = "#1F1A17";
      for (let r = 0; r < m; r++) for (let c = 0; c < m; c++) if (q.isDark(r, c)) g.fillRect(off + c * cell, off + r * cell, cell, cell);
      box.scrollIntoView({ block: "nearest" });
    };
    if (window.qrcode) draw();
    else { const s = document.createElement("script"); s.src = "vendor/qrcode.js"; s.onload = draw; s.onerror = () => toast(t("copyFail")); document.head.appendChild(s); }
  };
  const pr = sh.querySelector("#ls-print"); if (pr) pr.onclick = async () => { closeSheet(true); printList(); };
}
export async function printList() {
  const { printHTML } = await import("./share.js");
  const rows = shopRows().filter(r => !r.done && !r.have);
  const html = AISLES.map(a => [a, rows.filter(r => r.aisle === a)]).filter(([, g]) => g.length)
    .map(([a, g]) => `<h2>${t("aisle_" + a)}</h2><ul class="cl">${g.map(r => `<li><i></i><span>${esc(r.label)}</span>${r.amount ? `<b>${esc(r.amount)}</b>` : ""}</li>`).join("")}</ul>`).join("");
  printHTML(`<h1>${t("shopTitle")}</h1><p class="pm">${esc(new Date().toLocaleDateString(getLang() === "cs" ? "cs-CZ" : "en-GB"))}</p>${html}`, "list");
}

// A shared list opened from a link: shown first, then added to your own list as your items.
export async function renderListImport(code) {
  let rows = null;
  try {
    const { decode } = await import("./share.js"), o = await decode(code);
    if (o && o.panev === "list" && Array.isArray(o.rows)) rows = o.rows.filter(x => Array.isArray(x) && typeof x[0] === "string" && x[0].trim()).slice(0, 150).map(x => [x[0].slice(0, 80), String(x[1] ?? "").slice(0, 30)]);
  } catch (_) {}
  if (!rows?.length) {
    app.innerHTML = `<div class="page"><header class="top"><button class="icon" id="back" aria-label="${t("back")}">${IC.back}</button></header><div class="empty">${emptyPan(IC.cart, "bag")}<b>${t("listBad")}</b><a class="btn small" href="#/shop">${t("nav_shop")}</a></div></div>`;
    $("#back").onclick = () => goBack(""); return;
  }
  app.innerHTML = `<div class="page imp"><header class="top"><button class="icon" id="back" aria-label="${t("back")}">${IC.back}</button><span class="sp"></span></header>
    <p class="k">${t("listImpT")}</p><h1>${t("shopTitle")}</h1><p class="meta"><span>${t("listImpN", { n: rows.length })}</span></p>
    <div class="acts"><button class="btn pap" id="li-add">${IC.plus}${t("listImpAdd")}</button></div>
    <ul class="ings plain">${rows.map(([l, a]) => `<li><span class="nm">${esc(l)}</span><span class="am">${esc(a)}</span></li>`).join("")}</ul></div>`;
  $("#back").onclick = () => goBack("");
  $("#li-add").onclick = () => {
    const d = shopData(), have = new Set(d.items.map(i => norm(i.name)));
    for (const [l, a] of rows) { const nm = (a ? `${l} – ${a}` : l).slice(0, 120); if (!have.has(norm(nm))) d.items.push({ id: uid(), name: nm }); }
    save(d); toast(t("listImpDone", { n: rows.length })); go("shop", true);
  };
}

export async function shareText(text, title) {
  try { if (navigator.share) { await navigator.share({ title, text }); return; } } catch (e) { if (e?.name === "AbortError") return; }
  try { await navigator.clipboard.writeText(text); toast(t("copiedList")); }
  catch (_) { openSheet(title, `<textarea class="ta" rows="14" readonly>${esc(text)}</textarea>`); }
}
export { nf };
