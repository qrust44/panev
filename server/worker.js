// Panev community: when many people change a library recipe the same way, the recipe changes for everyone.
// Cloudflare Worker + D1. Nothing personal is stored: a random install id, the recipe id, what changed,
// and a salted hash of the IP address (so one person can't vote many times). No accounts, no cookies.
//
// POST /v1/edits      { r: "recipe-id", w: "random-install-id", c: ["-sugar", "~garlic:1.5", "+chilli:1:pc"] }
//                     Replaces this install's earlier vote for the recipe. An empty list takes it back.
// GET  /v1/community  { at, min, r: { "recipe-id": { n: people, c: ["~garlic:1.5", "+chilli:1:pc", "-sugar"] } } }
//
// A change is accepted when at least MIN different people made it and at least half of the people
// who edited that recipe agree. Amounts are bucketed ratios, added ingredients take the median amount.

const MIN = 5, SHARE = 0.5, YEAR = 365 * 864e5;
const ORIGINS = ["https://panev.hrot.org", "http://localhost:8765", "http://127.0.0.1:8765"];
const RE_ID = /^[a-z0-9-]{1,60}$/, RE_W = /^[a-z0-9]{8,40}$/;
const RE_CH = /^(-[a-z_]{1,30}|~[a-z_]{1,30}:(0\.25|0\.5|0\.75|1\.25|1\.5|2|3)|\+[a-z_]{1,30}:\d{1,4}(\.\d{1,2})?:(g|ml|pc|tbsp|tsp|pinch|tt))$/;

const cors = req => {
  const o = req.headers.get("Origin") || "";
  return { "Access-Control-Allow-Origin": ORIGINS.includes(o) ? o : ORIGINS[0], "Access-Control-Allow-Methods": "GET, POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type", "Access-Control-Max-Age": "86400", Vary: "Origin" };
};
const json = (req, body, status = 200, extra = {}) => new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json; charset=utf-8", ...cors(req), ...extra } });

async function ipHash(req, env) {
  const ip = req.headers.get("CF-Connecting-IP") || "";
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode((env.SALT || "panev") + "|" + ip));
  return [...new Uint8Array(d)].slice(0, 12).map(b => b.toString(16).padStart(2, "0")).join("");
}

async function postEdits(req, env) {
  if ((+req.headers.get("Content-Length") || 0) > 4000) return json(req, { error: "too big" }, 413);
  let b; try { b = await req.json(); } catch (_) { return json(req, { error: "bad json" }, 400); }
  const r = b?.r, w = b?.w, c = Array.isArray(b?.c) ? [...new Set(b.c)] : null;
  if (!RE_ID.test(r || "") || !RE_W.test(w || "") || !c || c.length > 40 || !c.every(x => typeof x === "string" && RE_CH.test(x))) return json(req, { error: "bad input" }, 400);
  const ip = await ipHash(req, env), now = Date.now();
  const recent = await env.DB.prepare("SELECT COUNT(DISTINCT rid) n FROM votes WHERE ip = ? AND ts > ?").bind(ip, now - 864e5).first();
  if (recent && recent.n > 60) return json(req, { error: "slow down" }, 429);
  const stmts = [env.DB.prepare("DELETE FROM votes WHERE rid = ? AND (who = ? OR ip = ?)").bind(r, w, ip)];
  for (const ch of c) {
    const key = ch[0] === "+" ? ch.split(":")[0] + ":" + ch.split(":")[2] : ch;
    const q = ch[0] === "+" ? +ch.split(":")[1] : null;
    stmts.push(env.DB.prepare("INSERT INTO votes (rid, who, ip, ch, q, ts) VALUES (?, ?, ?, ?, ?, ?)").bind(r, w, ip, key, q, now));
  }
  if (!c.length) stmts.push(env.DB.prepare("INSERT INTO votes (rid, who, ip, ch, q, ts) VALUES (?, ?, ?, '=', NULL, ?)").bind(r, w, ip, now));
  await env.DB.batch(stmts);
  return json(req, { ok: true });
}

async function community(req, env, ctx) {
  const cache = caches.default, key = new Request(new URL("/v1/community", req.url).toString());
  const hit = await cache.match(key);
  if (hit) { const h = new Response(hit.body, hit); for (const [k, v] of Object.entries(cors(req))) h.headers.set(k, v); return h; }
  const { results } = await env.DB.prepare("SELECT rid, ip, ch, q FROM votes WHERE ts > ?").bind(Date.now() - YEAR).all();
  const people = {}, votes = {};
  for (const v of results) {
    (people[v.rid] ??= new Set()).add(v.ip);
    if (v.ch === "=") continue;
    const k = v.rid + " " + v.ch, o = (votes[k] ??= { rid: v.rid, ch: v.ch, ips: new Set(), q: [] });
    o.ips.add(v.ip); if (v.q != null) o.q.push(v.q);
  }
  const out = {};
  // Amount changes of one ingredient compete: only the most popular ratio can win.
  const best = {};
  for (const o of Object.values(votes)) {
    const n = o.ips.size, all = people[o.rid].size;
    if (n < MIN || n < all * SHARE) continue;
    let ch = o.ch;
    if (ch[0] === "+") { const q = o.q.sort((a, b) => a - b)[o.q.length >> 1]; ch = ch.split(":")[0] + ":" + q + ":" + ch.split(":")[1]; }
    if (ch[0] === "~") { const f = o.rid + ch.split(":")[0]; if (best[f] && best[f].n >= n) continue; best[f] = { n, ch }; continue; }
    (out[o.rid] ??= { n: all, c: [] }).c.push(ch);
  }
  for (const [f, b] of Object.entries(best)) { const rid = f.split("~")[0]; (out[rid] ??= { n: people[rid].size, c: [] }).c.push(b.ch); }
  const res = json(req, { at: Date.now(), min: MIN, r: out }, 200, { "Cache-Control": "public, max-age=600" });
  ctx.waitUntil(cache.put(key, res.clone()));
  return res;
}

export default {
  async fetch(req, env, ctx) {
    const u = new URL(req.url);
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(req) });
    try {
      if (u.pathname === "/v1/edits" && req.method === "POST") return await postEdits(req, env);
      if (u.pathname === "/v1/community" && req.method === "GET") return await community(req, env, ctx);
      if (u.pathname === "/") return json(req, { name: "panev-community", see: "https://github.com/qrust44/panev" });
      return json(req, { error: "not found" }, 404);
    } catch (e) { return json(req, { error: "server" }, 500); }
  }
};
