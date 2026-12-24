// Photos from people: you cooked a library recipe and add a photo of how it came out. The phone makes it small
// and draws it anew (so nothing from the camera, like the place it was taken, goes along) and sends only the picture
// and the recipe's id, with the random install id so only you can take it back. Others see it as new and say
// "fits" or "doesn't"; once enough say it fits (server/worker.js, pApproved) everyone sees it under the recipe,
// once enough say it doesn't (pRejected) it's gone. "Doesn't fit" hides it on that phone at once.
// Settings → Features → "Photos from people" turns all of it off: nothing is fetched, sent or shown.
import { API } from "./community.js";
import { S, feat, uid } from "./core.js";
import { shrink, pickImage } from "./photo.js";

const DAY = 864e5, RE = /^[a-z0-9]{10,16}$/;
const installId = () => { let w = S.get("wid"); if (!w) { w = (uid() + uid()).replace(/[^a-z0-9]/g, "").slice(0, 24); S.set("wid", w); } return w; };
const post = (path, body) => fetch(API + path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
export const pphOn = () => feat("pplPhotos");
export const imgURL = id => RE.test(id) ? `${API}/v1/photos/${id}.jpg` : "";

// The list (ids, recipe, votes, approved; no pictures), at most every 3 hours, or now if asked.
export async function syncPhotos(after, force) {
  if (!pphOn() || !navigator.onLine) return;
  const have = S.get("pph", null);
  if (!force && have && Date.now() - have.got < DAY / 8) return;
  try {
    const res = await fetch(API + "/v1/photos", { cache: "no-store" });
    if (!res.ok) return;
    const j = await res.json();
    if (!j || !Array.isArray(j.p)) return;
    const p = j.p.slice(0, 3000).filter(x => RE.test(x?.id || "") && /^[a-z0-9-]{1,60}$/.test(x?.r || ""))
      .map(x => ({ id: x.id, r: x.r, up: Math.max(0, x.up | 0), dn: Math.max(0, x.dn | 0), ok: x.ok ? 1 : 0, ts: +x.ts || 0 }));
    const changed = JSON.stringify(have?.p || []) !== JSON.stringify(p);
    S.set("pph", { got: Date.now(), p });
    if (changed) after?.();
  } catch (_) {}
}

export const myVote = id => S.get("pphv", {})[id] || 0;
const mine = () => S.get("pphm", {});           // { recipe id: photo id } for photos you sent
// For one recipe: approved photos (newest first), one new photo waiting for your say, and yours.
export function photosFor(rid) {
  if (!pphOn()) return { ok: [], wait: null, my: null };
  const myId = mine()[rid], list = (S.get("pph", null)?.p || []).filter(x => x.r === rid && myVote(x.id) !== -1);
  return {
    ok: list.filter(x => x.ok && x.id !== myId).slice(0, 12),
    wait: list.find(x => !x.ok && x.id !== myId && !myVote(x.id)) || null,
    my: myId ? { id: myId, ok: !!list.find(x => x.id === myId && x.ok) } : null
  };
}

export function votePhoto(id, v) {
  const all = { ...S.get("pphv", {}) };
  if (v) all[id] = v; else delete all[id];
  S.set("pphv", all);
  if (pphOn() && navigator.onLine) post("/v1/photos/judge", { w: installId(), id, v }).catch(() => {});
}

// Picks a picture and makes it ready to send: at most 1000 px, JPEG. Returns the data URL, null if nothing was picked,
// and throws if the file isn't a picture it can read.
export async function preparePhoto() {
  const f = await pickImage();
  if (!f) return null;                       // nothing picked
  if (!/^image\//.test(f.type || "image/")) throw new Error("bad");
  let d = await shrink(f, 1000, 0.8);
  if (d.length > 520000) d = await shrink(f, 800, 0.7);
  if (!/^data:image\/jpeg;base64,/.test(d) || d.length > 520000 || d.length < 3000) throw new Error("bad");
  return d;
}

// Sends it. Throws "offline", "slow" (too many today) or "fail".
export async function sendPhoto(rid, img) {
  if (!navigator.onLine) throw new Error("offline");
  const res = await post("/v1/photos", { w: installId(), r: rid, img }).catch(() => null);
  if (!res) throw new Error("offline");
  if (res.status === 429) throw new Error("slow");
  const j = await res.json().catch(() => ({}));
  if (!res.ok || !RE.test(j.id || "")) throw new Error("fail");
  S.set("pphm", { ...mine(), [rid]: j.id });
  const have = S.get("pph", null) || { got: 0, p: [] };
  S.set("pph", { ...have, p: [{ id: j.id, r: rid, up: 0, dn: 0, ok: 0, ts: Date.now() }, ...have.p.filter(x => x.id !== j.id)] });
  return j.id;
}

export function dropMine(rid) {
  const m = { ...mine() }, id = m[rid];
  if (!id) return;
  delete m[rid]; S.set("pphm", m);
  const have = S.get("pph", null);
  if (have) S.set("pph", { ...have, p: have.p.filter(x => x.id !== id) });
  if (navigator.onLine) post("/v1/photos/del", { w: installId(), id }).catch(() => {});
}
