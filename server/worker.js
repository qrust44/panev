// Panev community: when several people change a library recipe in a similar way, it changes for everyone.
// Cloudflare Worker + D1. Nothing personal is stored: a random install id, the recipe id, what changed,
// and a salted hash of the IP address (so one person can't vote many times). No accounts, no cookies.
//
// POST /v1/edits      { r: "recipe-id", w: "random-install-id", c: ["-sugar", "~garlic:1.5", "+chilli:1:pc"] }
//                     Replaces this install's earlier vote for the recipe. An empty list takes it back.
// GET  /v1/community  { at, min, r: { "recipe-id": { n: people, c: ["~garlic:1.5", "+chilli:1:pc", "-sugar"] } } }
//
// Similar changes count together. What counts is the intent, per ingredient of the recipe:
//   more of it (any ratio above 1), less of it (any ratio below 1, or taking it out), or adding something
//   from a family of similar foods (chilli, chilli flakes and hot paprika are one "add something hot").
// An intent is accepted when at least MIN different people share it and at least half of the people who
// edited that recipe agree. Then it is made concrete: the median ratio, removed only if most of them removed
// it, and of a family the food most of them picked, with the median amount.

const MIN = 3, SHARE = 0.5, YEAR = 365 * 864e5;
const RATIOS = [0.25, 0.5, 0.75, 1.25, 1.5, 2, 3];
// Foods that stand in for each other. Anything not listed is its own family.
export const FAMILIES = [
  "chilli chilli_flakes hot_paprika", "paprika smoked_paprika", "onion red_onion spring_onion leek", "parmesan pecorino cheddar edam emmental",
  "feta bryndza", "ricotta quark cream_cheese mascarpone", "mozzarella paneer", "cream cooking_cream", "sour_cream greek_yogurt yogurt", "milk plant_milk",
  "oil olive_oil butter coconut_oil lard", "parsley dill chives basil coriander mint", "marjoram oregano thyme herbs rosemary sage",
  "cinnamon nutmeg cloves allspice gingerbread_spice cardamom star_anise", "curry_powder garam_masala curry_paste turmeric",
  "sugar brown_sugar honey maple_syrup powdered_sugar", "lemon lime vinegar wine_vinegar balsamic rice_vinegar", "mustard dijon",
  "veg_stock chicken_stock beef_stock", "canned_tomato passata tomato cherry_tomato tomato_paste", "soy_sauce fish_sauce miso",
  "walnuts almonds ground_almonds cashews hazelnuts pine_nuts peanuts", "sesame sunflower_seeds pumpkin_seeds chia poppy",
  "strawberries blueberries raspberries berries", "spinach kale rocket lettuce", "mushrooms oyster_mushrooms dried_mushrooms",
  "pasta noodles rice_noodles glass_noodles", "rice risotto_rice", "couscous bulgur quinoa buckwheat pearl_barley",
  "chickpeas kidney_beans black_beans white_beans", "red_lentils lentils split_peas", "chicken_breast chicken_thigh chicken_thigh_skin turkey_breast",
  "beef_mince beef_mince_lean pork_mince mixed_mince lamb_mince", "bacon smoked_meat prosciutto ham", "sausage frankfurters chorizo",
  "salmon cod trout carp", "potato waxy_potato sweet_potato", "zucchini eggplant", "cabbage red_cabbage", "bread toast_bread baguette roll",
  "tortilla pita", "red_wine white_wine"
];
const FAM = {}; FAMILIES.forEach((l, i) => l.split(" ").forEach(f => { FAM[f] = "f" + i; }));
const fam = f => FAM[f] || f;
const median = a => { const s = [...a].sort((x, y) => x - y); return s[s.length >> 1]; };
const bucket = x => RATIOS.reduce((a, r) => Math.abs(Math.log(r / x)) < Math.abs(Math.log(a / x)) ? r : a, RATIOS[0]);
const top = a => { const n = {}; for (const x of a) n[x] = (n[x] || 0) + 1; return Object.keys(n).sort((x, y) => n[y] - n[x])[0]; };

// rows: { rid, ip, ch, q } as stored. Returns { rid: { n, c: [changes in the app's format] } }.
export function aggregate(rows, min = MIN) {
  const people = {}, intents = {};
  for (const v of rows) {
    (people[v.rid] ??= new Set()).add(v.ip);
    if (v.ch === "=") continue;
    let key, val;
    if (v.ch[0] === "-") { key = "dn:" + v.ch.slice(1); val = 0; }
    else if (v.ch[0] === "~") { const [f, r] = v.ch.slice(1).split(":"); key = (+r > 1 ? "up:" : "dn:") + f; val = +r; }
    else { const [f, u] = v.ch.slice(1).split(":"); key = "add:" + fam(f); val = { f, u, q: v.q }; }
    const o = (intents[v.rid + " " + key] ??= { rid: v.rid, key, by: new Map() });
    o.by.set(v.ip, val); // one voice per person per intent
  }
  const out = {}, won = {};
  for (const o of Object.values(intents)) {
    const n = o.by.size, all = people[o.rid].size;
    if (n < min || n < all * SHARE) continue;
    const vals = [...o.by.values()];
    let ch;
    if (o.key.startsWith("add:")) {
      const f = top(vals.map(x => x.f)), mine = vals.filter(x => x.f === f), u = top(mine.map(x => x.u));
      const q = median(mine.filter(x => x.u === u && x.q != null).map(x => x.q));
      ch = "+" + f + ":" + (q ?? 1) + ":" + u;
    } else {
      const f = o.key.slice(3);
      if (o.key.startsWith("dn:") && vals.filter(x => x === 0).length * 2 >= n) ch = "-" + f;
      else ch = "~" + f + ":" + bucket(median(vals.filter(x => x > 0)));
      // More and less of one ingredient can't both win: the bigger group does.
      const w = o.rid + " " + f; if (won[w] && won[w].n >= n) continue;
      if (won[w]) out[o.rid].c = out[o.rid].c.filter(x => x !== won[w].ch);
      won[w] = { n, ch };
    }
    (out[o.rid] ??= { n: all, c: [] }).c.push(ch);
  }
  return out;
}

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
  const out = aggregate(results);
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
