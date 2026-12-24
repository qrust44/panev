// Panev timers: rings a cooking timer on a locked phone. Cloudflare Worker "panev-push" with one
// Durable Object per phone (per push subscription), which wakes up with an alarm at the exact second.
//
// The app sends the whole list of running timers every time it changes: POST /v1/timers
//   { sub: <PushSubscription JSON>, timers: [{ id: "lq3k0a2", at: <ms since 1970> }] }   (empty list = none)
// At the time, the phone gets a push that says only which timer it is ({"t":"lq3k0a2"}). The words
// ("Timer for step 3 is done", the dish) come from the phone itself: the app keeps them in its own storage.
// So the server never sees what is cooking, only a random id and a time. A fired timer is forgotten.
//
// Secret: VAPID_PRIVATE (JWK JSON of the P-256 key). The public half is VAPID in js/push.js.

const ORIGINS = ["https://panev.hrot.org", "http://localhost:8765", "http://127.0.0.1:8765"];
const PUSH_HOSTS = /(^|\.)(push\.apple\.com|fcm\.googleapis\.com|push\.services\.mozilla\.com|notify\.windows\.com)$/;
const VAPID_PUBLIC = "BLcLlLT_pkuWYDJnJLgiJ8MurAI0vKrZMPYcUo_4L-eDh4NISbeKS1-k_fh5lLG1zP9L9J8TaeEllXzDTxhlWXY";
const SUBJECT = "https://panev.hrot.org";
// Up to 12 cooking timers within a day, plus reminders for the planned meals of the next 8 days.
const MAX_TIMERS = 24, MAX_AHEAD = 8 * 864e5, PER_HOUR = 300;

const b64u = {
  enc: buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""),
  dec: s => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4)), c => c.charCodeAt(0))
};
const te = new TextEncoder();
const cat = (...a) => { const o = new Uint8Array(a.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of a) { o.set(x, i); i += x.length; } return o; };

/* ---------- VAPID (RFC 8292) ---------- */
let signKey = null;
async function vapidHeader(env, endpoint) {
  if (!signKey) signKey = await crypto.subtle.importKey("jwk", JSON.parse(env.VAPID_PRIVATE), { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
  const aud = new URL(endpoint).origin, exp = Math.floor(Date.now() / 1000) + 12 * 3600;
  const body = b64u.enc(te.encode(JSON.stringify({ typ: "JWT", alg: "ES256" }))) + "." + b64u.enc(te.encode(JSON.stringify({ aud, exp, sub: SUBJECT })));
  const sig = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, signKey, te.encode(body));
  return "vapid t=" + body + "." + b64u.enc(sig) + ", k=" + VAPID_PUBLIC;
}

/* ---------- payload encryption (RFC 8291, aes128gcm) ---------- */
const hkdf = async (salt, ikm, info, bits) => new Uint8Array(await crypto.subtle.deriveBits({ name: "HKDF", hash: "SHA-256", salt, info },
  await crypto.subtle.importKey("raw", ikm, "HKDF", false, ["deriveBits"]), bits));
async function encrypt(data, p256dh, auth) {
  const ua = b64u.dec(p256dh), secret = b64u.dec(auth);
  const eph = await crypto.subtle.generateKey({ name: "ECDH", namedCurve: "P-256" }, true, ["deriveBits"]);
  const as = new Uint8Array(await crypto.subtle.exportKey("raw", eph.publicKey));
  const uaKey = await crypto.subtle.importKey("raw", ua, { name: "ECDH", namedCurve: "P-256" }, false, []);
  const ecdh = new Uint8Array(await crypto.subtle.deriveBits({ name: "ECDH", public: uaKey }, eph.privateKey, 256));
  const ikm = await hkdf(secret, ecdh, cat(te.encode("WebPush: info\0"), ua, as), 256);
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const cek = await hkdf(salt, ikm, te.encode("Content-Encoding: aes128gcm\0"), 128);
  const nonce = await hkdf(salt, ikm, te.encode("Content-Encoding: nonce\0"), 96);
  const key = await crypto.subtle.importKey("raw", cek, "AES-GCM", false, ["encrypt"]);
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv: nonce }, key, cat(te.encode(data), new Uint8Array([2]))));
  const head = new Uint8Array(21); head.set(salt); new DataView(head.buffer).setUint32(16, 4096); head[20] = 65;
  return cat(head, as, ct);
}
async function push(env, sub, payload) {
  const r = await fetch(sub.endpoint, { method: "POST", body: await encrypt(JSON.stringify(payload), sub.p256dh, sub.auth), headers: {
    Authorization: await vapidHeader(env, sub.endpoint), TTL: "900", Urgency: "high",
    "Content-Encoding": "aes128gcm", "Content-Type": "application/octet-stream" } });
  return r.status;
}

/* ---------- one phone ---------- */
export class TimerBox {
  constructor(ctx, env) { this.ctx = ctx; this.env = env; }
  async fetch(req) {
    const { sub, timers } = await req.json();
    const st = this.ctx.storage, now = Date.now();
    // A cap per phone, so a broken app can't hammer the push services.
    const hour = Math.floor(now / 3600e3), use = (await st.get("use")) || { hour, n: 0 };
    if (use.hour !== hour) { use.hour = hour; use.n = 0; }
    if (++use.n > PER_HOUR) return new Response("slow down", { status: 429 });
    if (!timers.length) { await st.delete(["sub", "timers"]); await st.put("use", use); await st.deleteAlarm(); return new Response("ok"); }
    await st.put({ sub, timers, use });
    await st.setAlarm(Math.min(...timers.map(x => x.at)));
    return new Response("ok");
  }
  async alarm() {
    const st = this.ctx.storage, sub = await st.get("sub"), timers = (await st.get("timers")) || [];
    if (!sub || !timers.length) return st.delete(["sub", "timers"]);
    const now = Date.now(), due = timers.filter(x => x.at <= now + 1000), left = timers.filter(x => x.at > now + 1000);
    for (const x of due) {
      const s = await push(this.env, sub, { t: x.id }).catch(() => 0);
      if (s === 404 || s === 410) { await st.delete(["sub", "timers"]); return; }   // the phone dropped the subscription
    }
    if (left.length) { await st.put("timers", left); await st.setAlarm(Math.min(...left.map(x => x.at))); }
    else { await st.delete("timers"); await st.delete("sub"); }
  }
}

/* ---------- requests from the app ---------- */
const cors = req => { const o = req.headers.get("Origin") || ""; return ORIGINS.includes(o) ? { "Access-Control-Allow-Origin": o, "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type", "Access-Control-Max-Age": "86400", Vary: "Origin" } : {}; };
const json = (req, body, status = 200) => new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", ...cors(req) } });
function cleanSub(s) {
  const ep = s?.endpoint, k = s?.keys || {};
  if (typeof ep !== "string" || ep.length > 1000) return null;
  let u; try { u = new URL(ep); } catch (_) { return null; }
  if (u.protocol !== "https:" || !PUSH_HOSTS.test(u.hostname)) return null;
  if (typeof k.p256dh !== "string" || !/^[A-Za-z0-9_-]{86,88}$/.test(k.p256dh) || typeof k.auth !== "string" || !/^[A-Za-z0-9_-]{21,24}$/.test(k.auth)) return null;
  return { endpoint: ep, p256dh: k.p256dh, auth: k.auth };
}
async function postTimers(req, env) {
  if (!ORIGINS.includes(req.headers.get("Origin") || "")) return json(req, { error: "origin" }, 403);
  if ((+req.headers.get("Content-Length") || 0) > 6000) return json(req, { error: "too big" }, 413);
  let b; try { b = await req.json(); } catch (_) { return json(req, { error: "bad json" }, 400); }
  const sub = cleanSub(b?.sub), now = Date.now();
  const timers = Array.isArray(b?.timers) && b.timers.length <= MAX_TIMERS ? b.timers.filter(x => x && typeof x.id === "string" && /^[a-z0-9]{1,24}$/.test(x.id) && Number.isFinite(x.at) && x.at > now - 60e3 && x.at < now + MAX_AHEAD).map(x => ({ id: x.id, at: Math.round(x.at) })) : null;
  if (!sub || !timers || timers.length !== b.timers.length) return json(req, { error: "bad input" }, 400);
  const id = env.BOX.idFromName(b64u.enc(await crypto.subtle.digest("SHA-256", te.encode(sub.endpoint))));
  const r = await env.BOX.get(id).fetch("https://box/", { method: "POST", body: JSON.stringify({ sub, timers }) });
  return r.ok ? json(req, { ok: true, n: timers.length }) : json(req, { error: "slow down" }, r.status);
}

export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(req) });
    try {
      if (u.pathname === "/v1/timers" && req.method === "POST") return await postTimers(req, env);
      if (u.pathname === "/") return json(req, { name: "panev-push", what: "cooking timers on a locked phone", see: "https://github.com/qrust44/panev" });
      return json(req, { error: "not found" }, 404);
    } catch (_) { return json(req, { error: "server" }, 500); }
  }
};
