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
//
// Recipes from people (whole recipes someone wrote, or a library recipe they changed a lot):
// POST /v1/recipes        { w, r: recipe, id? }  shares one (or, with the id it got back, replaces it). → { id }
// POST /v1/recipes/del    { w, id }              the author takes it back.
// POST /v1/judge          { w, id, v: 1 | -1 | 0 } "fine by me", "don't want it", or take the vote back.
// GET  /v1/recipes        { at, r: [{ id, r, up, dn, ts }] }
// Once at least REJECT people reject a recipe and they are at least two thirds of the votes, it is gone for
// good: the server drops it from the list (the author keeps it on their phone, it is their own recipe).
//
// Photos from people (someone cooked a library recipe and shows how it came out):
// POST /v1/photos         { w, r: "recipe-id", img: "data:image/jpeg;base64,…" } → { id }  (a JPEG of at most 400 kB)
// POST /v1/photos/del     { w, id }              the author takes it back.
// POST /v1/photos/judge   { w, id, v: 1 | -1 | 0 } "fits", "doesn't fit", or take the vote back.
// GET  /v1/photos         { at, p: [{ id, r, up, dn, ok, ts }] }   ok: approved, shown to everyone
// GET  /v1/photos/<id>.jpg  the picture (never changes, cached for a year)
// A photo is approved once at least P_OK people say it fits and they are at least twice those who say it doesn't.
// It is gone once at least P_REJECT people say it doesn't fit and they are at least two thirds of the votes.

const P_OK = 3, P_REJECT = 3, P_PER_DAY = 5, P_MAX = 400000, P_LIST = 3000;
const MIN = 3, SHARE = 0.5, YEAR = 365 * 864e5, REJECT = 5, PER_DAY = 10, LIST = 400;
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

// One person = one address. Phones and homes on IPv6 get a whole /64 block (billions of addresses), so the
// block is the person there; otherwise a new address per vote would count as a new person.
export function netOf(ip) {
  if (!ip.includes(":")) return ip;
  const [a, b = ""] = ip.split("::"), L = a ? a.split(":") : [], R = b ? b.split(":") : [];
  const all = ip.includes("::") ? [...L, ...Array(Math.max(0, 8 - L.length - R.length)).fill("0"), ...R] : L;
  return all.slice(0, 4).map(x => (parseInt(x, 16) || 0).toString(16)).join(":") + "::/64";
}
async function ipHash(req, env) {
  if (!env.SALT) throw new Error("SALT is not set");
  const ip = netOf(req.headers.get("CF-Connecting-IP") || "");
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(env.SALT + "|" + ip));
  return [...new Uint8Array(d)].slice(0, 12).map(b => b.toString(16).padStart(2, "0")).join("");
}

// The most anyone can add in one go, per unit. The app also checks an addition against the recipe itself.
export const ADD_MAX = { g: 1500, ml: 1500, pc: 12, tbsp: 8, tsp: 8, pinch: 4, tt: 1 };

async function postEdits(req, env) {
  if ((+req.headers.get("Content-Length") || 0) > 4000) return json(req, { error: "too big" }, 413);
  let b; try { b = await req.json(); } catch (_) { return json(req, { error: "bad json" }, 400); }
  const r = b?.r, w = b?.w, c = Array.isArray(b?.c) ? [...new Set(b.c)] : null;
  if (!RE_ID.test(r || "") || !RE_W.test(w || "") || !c || c.length > 40 || !c.every(x => typeof x === "string" && RE_CH.test(x) && (x[0] !== "+" || +x.split(":")[1] <= ADD_MAX[x.split(":")[2]]))) return json(req, { error: "bad input" }, 400);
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

// A shared recipe as stored: only what a recipe holds, cut to size. The app cleans it again when it reads it.
const str = (x, m) => typeof x === "string" ? x.slice(0, m) : "";
const num = (x, a, b, d) => { const v = +x; return Number.isFinite(v) ? Math.min(b, Math.max(a, v)) : d; };
const MEALS = ["breakfast", "soup", "main", "salad", "side", "snack", "dessert", "baking", "drink"], UNITS = ["g", "ml", "pc", "tbsp", "tsp", "pinch", "tt"];
export function shrink(o) {
  if (!o || typeof o !== "object" || !Array.isArray(o.i) || !Array.isArray(o.st)) return null;
  const pair = (p, m) => Array.isArray(p) ? [str(p[0], m), str(p[1] ?? p[0], m)] : [str(p, m), str(p, m)];
  const r = {
    n: pair(o.n, 120), s: num(o.s, 1, 40, 2), t: num(o.t, 1, 2880, 30), d: num(o.d, 1, 3, 1), m: MEALS.includes(o.m) ? o.m : "main",
    c: str(o.c, 4).replace(/[^a-z]/g, ""), diet: Array.isArray(o.diet) ? o.diet.slice(0, 10).map(x => str(x, 10)) : [],
    i: o.i.slice(0, 80).map(g => g && typeof g === "object" ? {
      ...(RE_FOOD.test(g.f || "") ? { f: g.f } : { name: str(g.name, 80) }), q: g.q == null || g.q === "" ? null : num(g.q, 0, 99999, null),
      u: UNITS.includes(g.u) ? g.u : "g", ...(g.opt ? { opt: 1 } : {}), ...(g.fry ? { fry: 1 } : {}) } : null).filter(g => g && (g.f || g.name)),
    st: o.st.slice(0, 60).map(x => Array.isArray(x) ? [str(x[0], 2000), str(x[1] ?? x[0], 2000), num(x[2], 0, 1440, 0)] : null).filter(x => x && x[0])
  };
  if (o.x) r.x = pair(o.x, 2000);
  if (RE_ID.test(o.from || "")) r.from = o.from;
  return r.n[0].trim() && r.i.length && r.st.length ? r : null;
}
const RE_FOOD = /^[a-z_]{1,30}$/, RE_SID = /^[a-z0-9]{10,16}$/;
const newId = () => [...crypto.getRandomValues(new Uint8Array(10))].map(b => "abcdefghijkmnopqrstuvwxyz23456789"[b % 33]).join("");
// Gone when enough people reject it and they are at least two thirds of everyone who voted.
export const rejected = (up, dn) => dn >= REJECT && dn * 3 >= (up + dn) * 2;
// Any change to the shared list: the cached copy goes, so the next phone sees it at once.
const fresh = (req, ctx) => ctx.waitUntil(caches.default.delete(new Request(new URL("/v1/recipes", req.url).toString())));

async function postRecipe(req, env, ctx) {
  if ((+req.headers.get("Content-Length") || 0) > 40000) return json(req, { error: "too big" }, 413);
  let b; try { b = await req.json(); } catch (_) { return json(req, { error: "bad json" }, 400); }
  const w = b?.w, r = shrink(b?.r);
  if (!RE_W.test(w || "") || !r) return json(req, { error: "bad input" }, 400);
  const body = JSON.stringify(r);
  if (body.length > 40000) return json(req, { error: "too big" }, 413);
  const ip = await ipHash(req, env), now = Date.now();
  if (RE_SID.test(b.id || "")) {
    const row = await env.DB.prepare("SELECT who, gone FROM shared WHERE id = ?").bind(b.id).first();
    if (row && row.who === w) {
      if (row.gone === 1) return json(req, { error: "gone", gone: true }, 410);
      await env.DB.prepare("UPDATE shared SET body = ?, ts = ?, gone = 0 WHERE id = ?").bind(body, now, b.id).run();
      fresh(req, ctx);
      return json(req, { id: b.id });
    }
  }
  const recent = await env.DB.prepare("SELECT COUNT(*) n FROM shared WHERE ip = ? AND ts > ?").bind(ip, now - 864e5).first();
  if (recent && recent.n >= PER_DAY) return json(req, { error: "slow down" }, 429);
  const id = newId();
  await env.DB.prepare("INSERT INTO shared (id, who, ip, body, ts, gone) VALUES (?, ?, ?, ?, ?, 0)").bind(id, w, ip, body, now).run();
  fresh(req, ctx);
  return json(req, { id });
}

async function delRecipe(req, env, ctx) {
  let b; try { b = await req.json(); } catch (_) { return json(req, { error: "bad json" }, 400); }
  if (!RE_W.test(b?.w || "") || !RE_SID.test(b?.id || "")) return json(req, { error: "bad input" }, 400);
  await env.DB.prepare("UPDATE shared SET gone = 2 WHERE id = ? AND who = ? AND gone = 0").bind(b.id, b.w).run();
  fresh(req, ctx);
  return json(req, { ok: true });
}

async function judge(req, env, ctx) {
  let b; try { b = await req.json(); } catch (_) { return json(req, { error: "bad json" }, 400); }
  const w = b?.w, id = b?.id, v = b?.v;
  if (!RE_W.test(w || "") || !RE_SID.test(id || "") || ![1, -1, 0].includes(v)) return json(req, { error: "bad input" }, 400);
  const row = await env.DB.prepare("SELECT who, gone FROM shared WHERE id = ?").bind(id).first();
  if (!row || row.gone) return json(req, { ok: true, gone: true });
  if (row.who === w) return json(req, { ok: true });
  const ip = await ipHash(req, env), now = Date.now();
  const recent = await env.DB.prepare("SELECT COUNT(*) n FROM judg WHERE ip = ? AND ts > ?").bind(ip, now - 864e5).first();
  if (recent && recent.n > 300) return json(req, { error: "slow down" }, 429);
  await env.DB.prepare("DELETE FROM judg WHERE sid = ? AND (ip = ? OR who = ?)").bind(id, ip, w).run();
  if (v) await env.DB.prepare("INSERT INTO judg (sid, ip, who, v, ts) VALUES (?, ?, ?, ?, ?)").bind(id, ip, w, v, now).run();
  const c = await env.DB.prepare("SELECT SUM(v = 1) up, SUM(v = -1) dn FROM judg WHERE sid = ?").bind(id).first();
  const up = c?.up || 0, dn = c?.dn || 0, gone = rejected(up, dn);
  if (gone) await env.DB.prepare("UPDATE shared SET gone = 1 WHERE id = ?").bind(id).run();
  fresh(req, ctx);
  return json(req, { ok: true, up, dn, gone });
}

async function recipes(req, env, ctx) {
  const cache = caches.default, key = new Request(new URL("/v1/recipes", req.url).toString());
  const hit = await cache.match(key);
  if (hit) { const h = new Response(hit.body, hit); for (const [k, v] of Object.entries(cors(req))) h.headers.set(k, v); return h; }
  const { results } = await env.DB.prepare("SELECT s.id, s.body, s.ts, COALESCE(SUM(j.v = 1), 0) up, COALESCE(SUM(j.v = -1), 0) dn " +
    "FROM shared s LEFT JOIN judg j ON j.sid = s.id WHERE s.gone = 0 GROUP BY s.id ORDER BY s.ts DESC LIMIT ?").bind(LIST).all();
  const r = results.filter(x => !rejected(x.up, x.dn)).map(x => ({ id: x.id, r: JSON.parse(x.body), up: x.up, dn: x.dn, ts: x.ts }));
  const res = json(req, { at: Date.now(), r }, 200, { "Cache-Control": "public, max-age=300" });
  ctx.waitUntil(cache.put(key, res.clone()));
  return res;
}

// Photos from people.
export const pApproved = (up, dn) => up >= P_OK && up >= dn * 2;
export const pRejected = (up, dn) => dn >= P_REJECT && dn * 3 >= (up + dn) * 2;
const freshP = (req, ctx) => ctx.waitUntil(caches.default.delete(new Request(new URL("/v1/photos", req.url).toString())));
const RE_PID = /^[a-z0-9]{10,16}$/;

async function postPhoto(req, env, ctx) {
  if ((+req.headers.get("Content-Length") || 0) > P_MAX * 1.4 + 500) return json(req, { error: "too big" }, 413);
  let b; try { b = await req.json(); } catch (_) { return json(req, { error: "bad json" }, 400); }
  const w = b?.w, r = b?.r, m = /^data:image\/jpeg;base64,([A-Za-z0-9+/]+=*)$/.exec(typeof b?.img === "string" ? b.img : "");
  if (!RE_W.test(w || "") || !RE_ID.test(r || "") || !m) return json(req, { error: "bad input" }, 400);
  let bytes; try { bytes = Uint8Array.from(atob(m[1]), c => c.charCodeAt(0)); } catch (_) { return json(req, { error: "bad input" }, 400); }
  // A real JPEG: starts with FF D8 FF, ends with FF D9, and isn't tiny or huge.
  if (bytes.length < 2000 || bytes.length > P_MAX || bytes[0] !== 0xff || bytes[1] !== 0xd8 || bytes[2] !== 0xff || bytes[bytes.length - 2] !== 0xff || bytes[bytes.length - 1] !== 0xd9) return json(req, { error: "bad image" }, 400);
  const ip = await ipHash(req, env), now = Date.now();
  const recent = await env.DB.prepare("SELECT COUNT(*) n FROM photos WHERE ip = ? AND ts > ?").bind(ip, now - 864e5).first();
  if (recent && recent.n >= P_PER_DAY) return json(req, { error: "slow down" }, 429);
  // One photo per person per recipe: a new one replaces the old one.
  await env.DB.prepare("UPDATE photos SET gone = 2 WHERE rid = ? AND who = ? AND gone = 0").bind(r, w).run();
  const id = newId();
  await env.DB.prepare("INSERT INTO photos (id, rid, who, ip, img, ts, gone) VALUES (?, ?, ?, ?, ?, ?, 0)").bind(id, r, w, ip, m[1], now).run();
  freshP(req, ctx);
  return json(req, { id });
}

async function delPhoto(req, env, ctx) {
  let b; try { b = await req.json(); } catch (_) { return json(req, { error: "bad json" }, 400); }
  if (!RE_W.test(b?.w || "") || !RE_PID.test(b?.id || "")) return json(req, { error: "bad input" }, 400);
  await env.DB.prepare("UPDATE photos SET gone = 2 WHERE id = ? AND who = ? AND gone = 0").bind(b.id, b.w).run();
  freshP(req, ctx);
  return json(req, { ok: true });
}

async function judgePhoto(req, env, ctx) {
  let b; try { b = await req.json(); } catch (_) { return json(req, { error: "bad json" }, 400); }
  const w = b?.w, id = b?.id, v = b?.v;
  if (!RE_W.test(w || "") || !RE_PID.test(id || "") || ![1, -1, 0].includes(v)) return json(req, { error: "bad input" }, 400);
  const row = await env.DB.prepare("SELECT who, gone FROM photos WHERE id = ?").bind(id).first();
  if (!row || row.gone) return json(req, { ok: true, gone: true });
  if (row.who === w) return json(req, { ok: true });
  const ip = await ipHash(req, env), now = Date.now();
  const recent = await env.DB.prepare("SELECT COUNT(*) n FROM pjudg WHERE ip = ? AND ts > ?").bind(ip, now - 864e5).first();
  if (recent && recent.n > 300) return json(req, { error: "slow down" }, 429);
  await env.DB.prepare("DELETE FROM pjudg WHERE pid = ? AND (ip = ? OR who = ?)").bind(id, ip, w).run();
  if (v) await env.DB.prepare("INSERT INTO pjudg (pid, ip, who, v, ts) VALUES (?, ?, ?, ?, ?)").bind(id, ip, w, v, now).run();
  const c = await env.DB.prepare("SELECT SUM(v = 1) up, SUM(v = -1) dn FROM pjudg WHERE pid = ?").bind(id).first();
  const up = c?.up || 0, dn = c?.dn || 0, gone = pRejected(up, dn);
  if (gone) await env.DB.prepare("UPDATE photos SET gone = 1 WHERE id = ?").bind(id).run();
  freshP(req, ctx);
  return json(req, { ok: true, up, dn, approved: pApproved(up, dn), gone });
}

async function photoList(req, env, ctx) {
  const cache = caches.default, key = new Request(new URL("/v1/photos", req.url).toString());
  const hit = await cache.match(key);
  if (hit) { const h = new Response(hit.body, hit); for (const [k, v] of Object.entries(cors(req))) h.headers.set(k, v); return h; }
  const { results } = await env.DB.prepare("SELECT p.id, p.rid, p.ts, COALESCE(SUM(j.v = 1), 0) up, COALESCE(SUM(j.v = -1), 0) dn " +
    "FROM photos p LEFT JOIN pjudg j ON j.pid = p.id WHERE p.gone = 0 GROUP BY p.id ORDER BY p.ts DESC LIMIT ?").bind(P_LIST).all();
  const p = results.filter(x => !pRejected(x.up, x.dn)).map(x => ({ id: x.id, r: x.rid, up: x.up, dn: x.dn, ok: pApproved(x.up, x.dn) ? 1 : 0, ts: x.ts }));
  const res = json(req, { at: Date.now(), p }, 200, { "Cache-Control": "public, max-age=300" });
  ctx.waitUntil(cache.put(key, res.clone()));
  return res;
}

async function photoImg(req, env, id) {
  const row = await env.DB.prepare("SELECT img, gone FROM photos WHERE id = ?").bind(id).first();
  if (!row || row.gone) return new Response("gone", { status: 404, headers: { ...cors(req), "Cache-Control": "no-store" } });
  const raw = typeof row.img === "string" ? Uint8Array.from(atob(row.img), c => c.charCodeAt(0)) : new Uint8Array(row.img);
  return new Response(raw, { headers: { "Content-Type": "image/jpeg", "Cache-Control": "public, max-age=31536000, immutable", "X-Content-Type-Options": "nosniff", "Content-Security-Policy": "default-src 'none'", ...cors(req) } });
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
      if (u.pathname === "/v1/recipes" && req.method === "GET") return await recipes(req, env, ctx);
      if (u.pathname === "/v1/recipes" && req.method === "POST") return await postRecipe(req, env, ctx);
      if (u.pathname === "/v1/recipes/del" && req.method === "POST") return await delRecipe(req, env, ctx);
      if (u.pathname === "/v1/judge" && req.method === "POST") return await judge(req, env, ctx);
      if (u.pathname === "/v1/photos" && req.method === "GET") return await photoList(req, env, ctx);
      if (u.pathname === "/v1/photos" && req.method === "POST") return await postPhoto(req, env, ctx);
      if (u.pathname === "/v1/photos/del" && req.method === "POST") return await delPhoto(req, env, ctx);
      if (u.pathname === "/v1/photos/judge" && req.method === "POST") return await judgePhoto(req, env, ctx);
      { const m = /^\/v1\/photos\/([a-z0-9]{10,16})\.jpg$/.exec(u.pathname); if (m && req.method === "GET") return await photoImg(req, env, m[1]); }
      if (u.pathname === "/") return json(req, { name: "panev-community", see: "https://github.com/qrust44/panev" });
      return json(req, { error: "not found" }, 404);
    } catch (e) { return json(req, { error: "server" }, 500); }
  }
};
