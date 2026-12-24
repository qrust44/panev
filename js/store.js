// Everything is kept in this browser's IndexedDB as key/value pairs, and mirrored in memory.
// Keys: "settings", "favs" (recipe ids), "rates" ({id: 1–5}), "notes" ({id: text}), "own" (your recipes),
// "shop" (shopping list), "pantry" (what you have at home), "cooked" ({id: [days]}), "cook" (cooking now), "pushmsg" (words for timer notifications, read by sw.js),
// "plan" ({day: [{id, serv}]}, the week's meals), "dinner" (reminders for dinner on time), "ph:<recipe id>" (photo of your own recipe: {big, thumb}).
const DB = "panev", OS = "kv";
let db = null;
const mem = new Map();

const open = () => new Promise((res, rej) => {
  const r = indexedDB.open(DB, 1);
  r.onupgradeneeded = () => r.result.createObjectStore(OS);
  r.onsuccess = () => res(r.result);
  r.onerror = () => rej(r.error);
});

export async function load() {
  try {
    db = await open();
    await new Promise((res, rej) => {
      const tx = db.transaction(OS), os = tx.objectStore(OS);
      const keys = os.getAllKeys(), vals = os.getAll();
      tx.oncomplete = () => { keys.result.forEach((k, i) => mem.set(k, vals.result[i])); res(); };
      tx.onerror = () => rej(tx.error);
    });
  } catch (e) {
    // Private mode or a blocked IndexedDB: fall back to localStorage.
    db = null;
    try { const raw = JSON.parse(localStorage.getItem("panev") || "{}"); for (const k in raw) mem.set(k, raw[k]); } catch (_) {}
  }
  try { navigator.storage?.persist?.(); } catch (_) {}
}

let lsTimer = 0;
const flushLS = () => { try { localStorage.setItem("panev", JSON.stringify(Object.fromEntries(mem))); } catch (_) {} };

// A stored value of the wrong kind (damaged storage, an old bug, hand editing) reads as missing, never as a crash.
export const get = (k, d) => mem.has(k) && kindOk(k, mem.get(k)) ? mem.get(k) : d;
export function set(k, v) {
  mem.set(k, v);
  if (db) {
    try { db.transaction(OS, "readwrite").objectStore(OS).put(JSON.parse(JSON.stringify(v)), k); } catch (_) {}
  } else { clearTimeout(lsTimer); lsTimer = setTimeout(flushLS, 200); }
}
export function del(k) {
  mem.delete(k);
  if (db) { try { db.transaction(OS, "readwrite").objectStore(OS).delete(k); } catch (_) {} }
  else flushLS();
}
export const keys = () => [...mem.keys()];
export const dump = () => Object.fromEntries(mem);
export function wipe() {
  for (const k of [...mem.keys()]) del(k);
}
// Only Panev's own keys are taken from a backup, and nothing is wiped unless there's something to put back.
const OWN = /^(settings|favs|rates|notes|own|shop|pantry|cooked|plan|dinner|ph:u-[\w-]{1,40})$/;
// What each saved key must look like, so a damaged or hand-edited backup can't break the app.
const SHAPE = { settings: "object", favs: "array", rates: "object", notes: "object", own: "array", shop: "object", pantry: "array", cooked: "object", plan: "object", dinner: "object" };
const KIND = { ...SHAPE, comm: "object", cook: "object", ppl: "object", pph: "object", pphm: "object", pphv: "object", pplv: "object", pushmsg: "object", wid: "string" };
function kindOk(k, v) {
  const want = KIND[k] || (k.startsWith("ph:") ? "object" : null);
  if (!want) return true;
  if (want === "string") return typeof v === "string";
  return want === "array" ? Array.isArray(v) : !!v && typeof v === "object" && !Array.isArray(v);
}
const fits = (k, v) => (SHAPE[k] || "object") === "array" ? Array.isArray(v) : !!v && typeof v === "object" && !Array.isArray(v);
export function restore(obj) {
  const keep = Object.entries(obj || {}).filter(([k, v]) => OWN.test(k) && fits(k, v));
  if (!keep.length) throw new Error("empty backup");
  wipe();
  for (const [k, v] of keep) set(k, v);
}

// Local calendar date, never UTC.
export const dayKey = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
