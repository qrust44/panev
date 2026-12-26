// Dish photos from Wikimedia Commons: every entry in data/photos.js has both pictures and a free licence, the photo
// shows up in the recipe with its author and licence, small in lists, is kept for offline, and the switch in
// Settings removes all of it. Run with the app served on 8765: node tools/photos.cjs
const { chromium } = require("playwright");
const noLive = async c => require("./nolive.cjs")(await c);
const fs = require("fs"), path = require("path");
const UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1";
const ROOT = path.join(__dirname, "..");
(async () => { let ok = true; const ck = (c, m) => { console.log(c ? "✓" : "✗", m); if (!c) ok = false; };
  const { PHOTOS } = await import(path.join(ROOT, "data/photos.js"));
  const { LIB } = await import(path.join(ROOT, "js/recipes.js")).catch(() => ({ LIB: null }));
  const ids = Object.keys(PHOTOS);
  ck(ids.length > 0, `data/photos.js has ${ids.length} photos`);
  // One entry is [author, licence, file]; more photos of one dish are a list of those (img/r/<id>.webp, <id>-2.webp, …).
  const list = id => Array.isArray(PHOTOS[id]?.[0]) ? PHOTOS[id] : [PHOTOS[id]];
  const okOne = e => Array.isArray(e) && e.length === 3 && e.every(x => typeof x === "string" && x) && /^(CC0|Public domain|CC BY(-SA)? [\d.]+( [A-Z]{2})?)$/.test(e[1]);
  const bad = ids.filter(id => !/^[a-z0-9-]+$/.test(id) || !list(id).every(okOne) || list(id).some((e, i) => {
    const f = id + (i ? "-" + (i + 1) : ""); return !fs.existsSync(path.join(ROOT, `img/r/${f}.webp`)) || !fs.existsSync(path.join(ROOT, `img/r/t/${f}.webp`)); }));
  ck(!bad.length, "each has author, a free licence, a Commons file and both pictures" + (bad.length ? ": " + bad.slice(0, 5).join(", ") : ""));
  const files = fs.readdirSync(path.join(ROOT, "img/r")).filter(f => f.endsWith(".webp")).map(f => f.slice(0, -5));
  ck(files.every(f => { const m = /^(.+?)(?:-(\d+))?$/.exec(f); return (PHOTOS[f] && !/-\d+$/.test(f)) || (m[2] && PHOTOS[m[1]] && list(m[1]).length >= +m[2]) || PHOTOS[f]; }), "no picture without its entry");
  const nMore = ids.filter(id => list(id).length > 1).length;
  console.log(`  ${nMore} recipes have more than one photo`);
  const b = await chromium.launch();
  const c = await noLive(b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: "cs-CZ", userAgent: UA, reducedMotion: "reduce" }));
  const p = await c.newPage(); const errs = []; p.on("pageerror", e => errs.push(e.message));
  await p.goto("http://localhost:8765/"); await p.waitForTimeout(1500);
  for (let i = 0; i < 9; i++) { const n = await p.$("#ob-next") || await p.$("#ob-skip"); if (!n) break; await n.click(); await p.waitForTimeout(120); }
  if (await p.$("#ob-later")) await p.click("#ob-later");
  const lib = await p.evaluate(async () => (await import("/js/recipes.js")).LIB.map(r => r.id));
  ck(ids.every(id => lib.includes(id)), "every photo belongs to a recipe in the library");
  const id = ids.find(x => list(x).length === 1), none = lib.find(x => !PHOTOS[x]);
  await p.goto("http://localhost:8765/#/r/" + id); await p.waitForTimeout(600);
  const fig = await p.$(".rphoto img");
  ck(!!fig && await fig.evaluate(i => i.complete && i.naturalWidth === 600), "the recipe shows its 600×400 photo");
  const cap = await p.textContent(".rphoto figcaption").catch(() => "");
  ck(cap.includes(PHOTOS[id][0]) && cap.includes(PHOTOS[id][1]) && /Wikimedia Commons/.test(cap), "with author and licence: " + cap);
  ck(/commons\.wikimedia\.org\/wiki\/File:/.test(await p.getAttribute(".rphoto a", "href")), "linked to the file page");
  if (none) { await p.goto("http://localhost:8765/#/r/" + none); await p.waitForTimeout(400); ck(!(await p.$(".rphoto")) && !!(await p.$(".tile.hero b")), "a recipe without a photo keeps its number"); }
  await p.goto("http://localhost:8765/#/"); await p.waitForTimeout(300); await p.fill("#q", ""); await p.evaluate(() => window.scrollTo(0, 99999)); await p.waitForTimeout(800);
  const th = await p.$$eval(".tile.ph img", l => l.filter(i => i.complete && i.naturalWidth === 160).length);
  ck(th > 3, `lists show small photos (${th} loaded)`);
  const cached = await p.evaluate(async id => { const c = await caches.open("panev-img"); return !!(await c.match(`img/r/${id}.webp`)) || !!(await c.match(new URL(`img/r/${id}.webp`, location).href)); }, id);
  ck(cached, "a shown photo is kept for offline in panev-img");
  await c.setOffline(true); await p.goto("http://localhost:8765/#/r/" + id); await p.waitForTimeout(600);
  ck(await p.$eval(".rphoto img", i => i.naturalWidth === 600).catch(() => false), "offline: the seen photo still shows");
  await c.setOffline(false);
  await p.evaluate(async () => { const c = await import("/js/core.js"); c.ST.feat.libPhotos = false; c.saveST(); });
  await p.goto("http://localhost:8765/#/settings/feats"); await p.waitForTimeout(300);
  ck(await p.$eval('[data-ft="libPhotos"]', e => e.getAttribute("aria-checked")) === "false", "Settings → Features has the switch");
  await p.goto("http://localhost:8765/#/r/" + id); await p.waitForTimeout(400);
  ck(!(await p.$(".rphoto")) && !(await p.$(".tile.ph")), "switched off: no photo in the recipe");
  await p.goto("http://localhost:8765/#/"); await p.waitForTimeout(400);
  ck(!(await p.$(".tile.ph")), "switched off: no photos in lists");
  // Several photos of one dish (faked here for shakshuka): one shows at the top, "All photos" opens them all with credits,
  // and which one is at the top changes by the day.
  const c2 = await noLive(b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: "cs-CZ", userAgent: UA, reducedMotion: "reduce", serviceWorkers: "block" }));
  await c2.route("**/data/photos.js", async rt => { const src = fs.readFileSync(path.join(ROOT, "data/photos.js"), "utf8").replace(/"shakshuka": (\[[^\]]+\])/, '"shakshuka": [$1, ["Druhý Autor", "CC0", "File:Second shakshuka.jpg"], ["Třetí Autor", "CC BY 4.0", "File:Third.jpg"]]'); rt.fulfill({ status: 200, contentType: "text/javascript", body: src }); });
  await c2.route(/img\/r\/(t\/)?shakshuka-\d\.webp/, rt => rt.fulfill({ status: 200, contentType: "image/webp", body: fs.readFileSync(path.join(ROOT, rt.request().url().includes("/t/") ? "img/r/t/shakshuka.webp" : "img/r/shakshuka.webp")) }));
  const p2 = await c2.newPage(); p2.on("pageerror", e => errs.push(e.message));
  await p2.goto("http://localhost:8765/"); await p2.waitForTimeout(1200);
  for (let i = 0; i < 9; i++) { const n = await p2.$("#ob-next") || await p2.$("#ob-skip"); if (!n) break; await n.click(); await p2.waitForTimeout(100); }
  if (await p2.$("#ob-later")) await p2.click("#ob-later");
  await p2.goto("http://localhost:8765/#/r/shakshuka"); await p2.waitForTimeout(700);
  ck((await p2.textContent(".rph-n")).trim() === "3" && /Všechny fotky \(3\)/.test(await p2.getAttribute("#rph-open", "aria-label")), "a dish with 3 photos shows a small 3 on the photo; tapping it opens them all");
  ck(!(await p2.isVisible(".hero .tile")), "with a photo on top the numbered tile is left out");
  await p2.click("#rph-open"); await p2.waitForTimeout(500);
  const gal = await p2.$$eval(".rgal figure", f => f.map(x => x.textContent));
  ck(gal.length === 3 && gal.some(x => x.includes("Druhý Autor") && x.includes("CC0")) && gal.some(x => x.includes("Třetí Autor")), "the gallery shows all 3, each with its author and licence");
  await p2.keyboard.press("Escape"); await p2.waitForTimeout(300);
  const tops = new Set();
  for (let d = 0; d < 6; d++) { await p2.evaluate(d => { const D = Date; const base = new D(2027, 0, 1 + d).getTime(); window.Date = class extends D { constructor(...a) { super(...(a.length ? a : [base])); } static now() { return base; } }; }, d);
    await p2.evaluate(() => { location.hash = "#/"; }); await p2.waitForTimeout(150); await p2.evaluate(() => { location.hash = "#/r/shakshuka"; }); await p2.waitForTimeout(250);
    tops.add(await p2.textContent(".rphoto figcaption")); }
  ck(tops.size > 1, `the photo at the top takes turns by the day (${tops.size} different in 6 days)`);
  ck(!errs.length, "no script errors " + JSON.stringify(errs));
  console.log(ok ? "ALL OK" : "FAILED"); await b.close(); process.exit(ok ? 0 : 1); })();
