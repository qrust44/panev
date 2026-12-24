// Recipes from people: a whole recipe someone wrote, or a library recipe they changed a lot, can be offered
// to everyone. Others see it marked "from a user, not Panev's own" and can say "fine by me" or "don't want it".
// "Don't want it" hides it on that phone at once; once enough people reject it (server/worker.js, `rejected`),
// it is gone from the shared list for everyone, and stays only with its author, as their own recipe.
// Settings → Features → "Recipes from people" turns all of it off: nothing is fetched, sent or shown.
import { API } from "./community.js";
import { ST, S, feat, ownRaw, uid } from "./core.js";
import { clean } from "./share.js";
import { LIB_BY_ID } from "./recipes.js";

const DAY = 864e5;
const installId = () => { let w = S.get("wid"); if (!w) { w = (uid() + uid()).replace(/[^a-z0-9]/g, "").slice(0, 24); S.set("wid", w); } return w; };
const post = (path, body) => fetch(API + path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), keepalive: true });
export const pplOn = () => feat("people");

// The list from the server, fetched at most every 3 hours (or now, if asked). Every recipe is cleaned the same way
// as one opened from a link, so only what a recipe can hold gets in.
export async function syncPeople(after, force) {
  if (!pplOn() || !navigator.onLine) return;
  const have = S.get("ppl", null);
  if (!force && have && Date.now() - have.got < DAY / 8) return;
  try {
    const res = await fetch(API + "/v1/recipes", { cache: "no-store" });
    if (!res.ok) return;
    const j = await res.json();
    if (!j || !Array.isArray(j.r)) return;
    const r = [];
    for (const x of j.r.slice(0, 400)) {
      if (!/^[a-z0-9]{10,16}$/.test(x?.id || "")) continue;
      try { const raw = clean(x.r); if (x.r?.from && LIB_BY_ID[x.r.from]) raw.from = x.r.from; r.push({ id: x.id, r: raw, up: Math.max(0, x.up | 0), dn: Math.max(0, x.dn | 0), ts: +x.ts || 0 }); } catch (_) {}
    }
    const changed = JSON.stringify(have?.r || []) !== JSON.stringify(r);
    S.set("ppl", { got: Date.now(), r });
    if (changed) after?.();
  } catch (_) {}
}

// Your vote: 1 fine by me, -1 don't want it (hidden here at once), 0 take it back.
export const myVote = id => S.get("pplv", {})[id] || 0;
export function judge(id, v) {
  const all = { ...S.get("pplv", {}) };
  if (v) all[id] = v; else delete all[id];
  S.set("pplv", all);
  if (pplOn() && navigator.onLine) post("/v1/judge", { w: installId(), id, v }).catch(() => {});
}

// Offering your own recipe: sent whole (names, ingredients, steps), with your random install id so only you
// can replace or take it back. The id it gets is kept with the recipe ("sid").
export async function offer(raw) {
  if (!pplOn() || !navigator.onLine) return;
  const { id, own, sid, pub, gone, ...r } = raw;
  try {
    const res = await post("/v1/recipes", { w: installId(), r, ...(sid ? { id: sid } : {}) });
    const j = await res.json().catch(() => ({}));
    const list = ownRaw(), i = list.findIndex(x => x.id === id);
    if (i < 0) return;
    const next = [...list];
    if (res.status === 410 || j.gone) next[i] = { ...next[i], gone: 1 };
    else if (j.id) next[i] = { ...next[i], sid: j.id, gone: 0 };
    else return;
    S.set("own", next);
    dispatchEvent(new CustomEvent("panev:own", { detail: id }));
  } catch (_) {}
}
export function withdraw(sid) {
  if (!sid || !navigator.onLine) return;
  post("/v1/recipes/del", { w: installId(), id: sid }).catch(() => {});
}

// A copy of a library recipe counts as a big change (and is offered by default) when the name, the steps,
// or at least three ingredients changed. Small tweaks go only as community changes (js/community.js).
export function bigChange(base, raw) {
  if (!base) return true;
  const nm = s => String(s || "").trim().toLowerCase();
  if (!base.n.some(n => nm(n) === nm(raw.n[0]))) return true;
  if (raw.st.length !== base.steps.length) return true;
  const a = new Set(base.ings.map(g => g.f).filter(Boolean)), b = new Set(raw.i.map(g => g.f).filter(Boolean));
  let n = 0; for (const f of a) if (!b.has(f)) n++; for (const f of b) if (!a.has(f)) n++;
  return n >= 3;
}
