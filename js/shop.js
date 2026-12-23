// The shopping list. It keeps the recipes (and their servings) and your own items; the rows are worked out
// from them each time, so the same ingredient from two recipes is one row and changing servings just works.
import { $, app, esc, uid, IC, t, getLang, S, FOODS, norm, ST, byId, name, pantry, toast, openSheet, closeSheet, L2, nf } from "./core.js";
import { AISLES } from "./foods.js";
import { qty } from "./units.js";
import { grams } from "./recipes.js";

// Only well-formed parts are used, so a damaged or hand-edited backup can't break the list (or the app).
const obj = v => v && typeof v === "object" && !Array.isArray(v) ? v : {};
export function shopData() {
  const d = obj(S.get("shop", {}));
  return { ...d,
    rs: (Array.isArray(d.rs) ? d.rs : []).filter(r => r && typeof r.id === "string" && +r.serv > 0).map(r => ({ id: r.id, serv: Math.min(+r.serv, 400) })),
    items: (Array.isArray(d.items) ? d.items : []).filter(i => i && i.id != null && typeof i.name === "string").map(i => ({ id: String(i.id), name: i.name })),
    checked: obj(d.checked), hidden: obj(d.hidden) };
}
const save = d => S.set("shop", d);

export function addToShop(id, serv) {
  const d = shopData(), prev = JSON.parse(JSON.stringify(d));
  const x = d.rs.find(r => r.id === id);
  if (x) x.serv += serv; else d.rs.push({ id, serv });
  // Its ingredients come back even if the same ones were ticked off and cleared before.
  const r = byId(id);
  if (r) for (const g of r.ings) { const key = g.f || "n:" + norm(g.name); delete d.hidden[key]; delete d.checked[key]; }
  save(d);
  return () => save(prev);
}

// A free-text item goes to the right aisle when it's something we know ("mleko" finds Milk).
function guessFood(txt) {
  const n = norm(txt).trim();
  if (n.length < 3) return null;
  return Object.values(FOODS).find(f => norm(f.cs) === n || norm(f.en) === n) || Object.values(FOODS).find(f => norm(f.cs).startsWith(n) || norm(f.en).startsWith(n)) || null;
}

export function shopRows() {
  const d = shopData(), have = new Set(pantry()), lang = getLang(), sys = ST.units;
  const map = new Map();
  for (const { id, serv } of d.rs) {
    const r = byId(id); if (!r) continue;
    const k = serv / r.s;
    for (const g of r.ings) {
      if (g.opt) continue;
      const f = FOODS[g.f];
      if (f?.kind === "water") continue;
      const key = f ? f.id : "n:" + norm(g.name);
      if (!map.has(key)) map.set(key, { key, f: f?.id || null, label: f ? L2([f.cs, f.en]) : g.name, parts: [], from: new Set(), aisle: f?.aisle || "other" });
      const row = map.get(key);
      row.parts.push({ q: g.q == null ? null : g.q * k, u: g.u, g: f ? grams(g, serv) * (g.q == null ? 0 : 1) : 0 });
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
    <header class="top"><h1>${t("shopTitle")}</h1>${rows.length ? `<button class="icon" id="sh-share" aria-label="${t("share")}">${IC.share}</button>` : ""}</header>
    ${d.rs.length ? `<div class="srec">${d.rs.map(x => { const r = byId(x.id); return r ? `<div class="srch"><a href="#/r/${esc(r.id)}">${esc(name(r))}</a><div class="step sm"><button data-sv="${esc(r.id)}" data-d="-1" aria-label="−">${IC.minus}</button><span>${x.serv} <small>${t("servShort")}</small></span><button data-sv="${esc(r.id)}" data-d="1" aria-label="+">${IC.plus}</button></div><button class="icon sm" data-rmr="${esc(r.id)}" aria-label="${t("remove")}">${IC.x}</button></div>` : ""; }).join("")}</div>` : ""}
    <div class="addrow"><input id="sh-in" type="text" maxlength="120" placeholder="${t("shopAddPh")}" aria-label="${t("shopAddPh")}" enterkeyhint="done"><button class="btn small" id="sh-add">${IC.plus}<span class="sr">${t("add")}</span></button></div>
    ${!rows.length ? `<div class="empty">${IC.cart}<b>${t("shopEmptyT")}</b><p>${t("shopEmptyS")}</p><a class="btn small" href="#/">${t("browse")}</a></div>` : ""}
    ${groups.map(([a, g]) => `<section class="sgrp"><h3>${t("aisle_" + a)}</h3><ul>${g.map(rowHTML).join("")}</ul></section>`).join("")}
    ${have.length ? `<section class="sgrp have"><button class="hhead" id="sh-have" aria-expanded="${haveOpen}"><span>${t("shopHave")} <small>(${have.length})</small></span>${IC.down}</button><p class="small">${t("shopHaveS")}</p>${haveOpen ? `<ul>${have.map(rowHTML).join("")}</ul>` : ""}</section>` : ""}
    ${rows.length ? `<div class="sacts">${doneN ? `<button class="btn ghost small" id="sh-clr">${t("shopClearDone")} (${doneN})</button>` : ""}<button class="btn ghost small" id="sh-wipe">${t("shopWipe")}</button></div>` : ""}
  </div>${navHTML("shop")}`;
  const rer = () => renderShop(navHTML);
  app.querySelectorAll("[data-chk]").forEach(b => b.onclick = () => { const s = shopData(); if (s.checked[b.dataset.chk]) delete s.checked[b.dataset.chk]; else s.checked[b.dataset.chk] = 1; save(s); rer(); });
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
  const sh = $("#sh-share"); if (sh) sh.onclick = () => shareText(shopText(), t("shopTitle"));
}

export async function shareText(text, title) {
  try { if (navigator.share) { await navigator.share({ title, text }); return; } } catch (e) { if (e?.name === "AbortError") return; }
  try { await navigator.clipboard.writeText(text); toast(t("copiedList")); }
  catch (_) { openSheet(title, `<textarea class="ta" rows="14" readonly>${esc(text)}</textarea>`); }
}
export { nf };
