// Community edits. When you "make a recipe your way", Panev can send what you changed (only that: which
// ingredient went, which got more or less, what you added) with a random id, no account and nothing else.
// When enough people change a library recipe the same way, the change comes back to everyone, and the recipe
// says so, with the original one tap away. Both directions can be switched off in Settings.
// The server is a small Cloudflare Worker, see server/ and the README.
import { LIB, LIB_BY_ID, prep, grams } from "./recipes.js";
import { FOODS } from "./foods.js";
import { ST, S, uid } from "./core.js";

export const API = "https://panev-community.hrot.workers.dev";
const RATIOS = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 2, 3];
const UNITS = ["g", "ml", "pc", "tbsp", "tsp", "pinch", "tt"];
// The same caps as ADD_MAX in server/worker.js.
const ADD_MAX = { g: 1500, ml: 1500, pc: 12, tbsp: 8, tsp: 8, pinch: 4, tt: 1 };
const DAY = 864e5;
// The library as written, before any community changes (for diffs and "show the original").
export const ORIG = Object.fromEntries(LIB.map(r => [r.id, r]));

const installId = () => { let w = S.get("wid"); if (!w) { w = (uid() + uid()).replace(/[^a-z0-9]/g, "").slice(0, 24); S.set("wid", w); } return w; };

// What changed between the library recipe and your copy, in the server's words.
export function diff(base, copy) {
  const k = base.s / (copy.s || base.s), out = [];
  const inCopy = new Map(copy.ings.filter(g => g.f).map(g => [g.f, g]));
  const inBase = new Set(base.ings.map(g => g.f));
  for (const g of base.ings) {
    if (!g.f || g.opt) continue;
    const c = inCopy.get(g.f);
    if (!c) { out.push("-" + g.f); continue; }
    if (g.q > 0 && c.q > 0 && c.u === g.u) {
      const x = c.q * k / g.q, b = RATIOS.reduce((a, r) => Math.abs(Math.log(r / x)) < Math.abs(Math.log(a / x)) ? r : a, 1);
      if (b !== 1) out.push("~" + g.f + ":" + b);
    }
  }
  for (const c of copy.ings) {
    if (!c.f || c.opt || inBase.has(c.f) || !FOODS[c.f] || !(c.q > 0) || !UNITS.includes(c.u)) continue;
    const q = Math.round(c.q * k * 100) / 100;
    if (q > ADD_MAX[c.u]) continue; // the server would refuse the whole edit for it
    out.push("+" + c.f + ":" + q + ":" + c.u);
  }
  return [...new Set(out)].slice(0, 40);
}

// Send your changes to a library recipe. Replaces what you sent for it before; nothing changed takes it back.
export function shareEdit(fromId, copy) {
  const base = ORIG[fromId];
  if (!base || ST.share === false || !navigator.onLine) return;
  const body = JSON.stringify({ r: fromId, w: installId(), c: diff(base, copy) });
  fetch(API + "/v1/edits", { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true }).catch(() => {});
}

// Apply the agreed changes to the library. Removed ingredients become optional (the steps still mention them),
// amounts are scaled, additions go to the end.
// An addition has to make sense for this recipe: a spice at most about 1.5 % of the dish (at least 5 g),
// anything else at most a third of it. More than that is a joke or a mistake, so it isn't applied.
export const sane = (f, g, tot) => g <= (FOODS[f].aisle === "spice" ? Math.max(5, tot * 0.015) : tot * 0.35);

export function applyCommunity() {
  const data = ST.community === false ? null : S.get("comm", null);
  for (let i = 0; i < LIB.length; i++) {
    const o = ORIG[LIB[i].id], cm = data?.r?.[o.id];
    let r = o;
    if (cm?.c?.length) {
      try {
        const ings = o.ings.map(g => ({ ...g }));
        const done = [], tot = o.ings.reduce((a, g) => a + grams(g), 0) || 500;
        for (const ch of cm.c) {
          const [op, f] = [ch[0], ch.slice(1).split(":")[0]], p = ch.split(":");
          if (!FOODS[f]) continue;
          if (op === "-") { const hit = ings.filter(g => g.f === f && !g.opt); hit.forEach(g => { g.opt = true; g.comm = "-"; }); if (hit.length) done.push(ch); }
          else if (op === "~") { const x = +p[1]; const hit = ings.filter(g => g.f === f && g.q > 0); hit.forEach(g => { g.q = Math.round(g.q * x * 100) / 100; g.comm = "~"; }); if (hit.length && x > 0) done.push(ch); }
          else if (op === "+" && !ings.some(g => g.f === f) && +p[1] > 0 && UNITS.includes(p[2]) && sane(f, grams({ f, q: +p[1], u: p[2] }), tot)) { ings.push({ f, q: +p[1], u: p[2], opt: false, comm: "+" }); done.push(ch); }
        }
        if (done.length) r = { ...prep({ ...o, i: ings }), no: o.no, comm: { n: cm.n, c: done }, orig: o };
      } catch (_) { r = o; }
    }
    LIB[i] = r; LIB_BY_ID[r.id] = r;
  }
}

// Fetch the agreed changes at most twice a day, quietly; apply them on the next start (or now, if asked).
export async function syncCommunity(after) {
  if (ST.community === false || !navigator.onLine) return;
  const have = S.get("comm", null);
  if (have && Date.now() - have.got < DAY / 2) return;
  try {
    const res = await fetch(API + "/v1/community", { cache: "no-store" });
    if (!res.ok) return;
    const j = await res.json();
    if (!j || typeof j.r !== "object") return;
    const changed = JSON.stringify(have?.r || {}) !== JSON.stringify(j.r);
    S.set("comm", { got: Date.now(), r: j.r });
    if (changed) { applyCommunity(); after?.(); }
  } catch (_) {}
}
