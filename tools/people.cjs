// Recipes from people, end to end against the live server (panev-community): one phone offers a recipe,
// a second sees it marked as not Panev’s own, says fine, then rejects it; a third turns the feature off; the
// author deletes it (taken back). Writes to the real database: one test recipe, taken back at the end.
// Run with the app served on 8765: node tools/people.cjs
const { chromium } = require("playwright");
const UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1";
async function phone(b) {
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: "cs-CZ", userAgent: UA });
  const p = await c.newPage(); p.errs = []; p.on("pageerror", e => p.errs.push(e.message));
  await p.goto("http://localhost:8765/"); await p.waitForTimeout(3300);
  for (let i = 0; i < 9; i++) { const n = await p.$("#ob-next") || await p.$("#ob-skip"); if (!n) break; await n.click(); await p.waitForTimeout(120); }
  if (await p.$("#ob-later")) await p.click("#ob-later");
  await p.waitForTimeout(300); return p;
}
(async () => { const b = await chromium.launch(); let ok = true; const ck = (c, m) => { console.log(c ? "✓" : "✗", m); if (!c) ok = false; };
  const a = await phone(b);
  await a.goto("http://localhost:8765/#/edit/new"); await a.waitForTimeout(400);
  ck(!!await a.$("#ed-pub"), "editor has offer switch");
  ck(await a.getAttribute("#ed-pub", "aria-checked") === "true", "new recipe offered by default");
  await a.fill("#ed-name", "Testovací vajíčka od Ády"); await a.fill(".ing-n", "vejce"); await a.fill(".ing-q", "3"); await a.fill(".st-t", "Vejce uvař natvrdo 9 minut.");
  await a.click("#ed-save"); await a.waitForTimeout(2500);
  const sid = await a.evaluate(async () => (await import("/js/core.js")).ownRaw()[0]?.sid);
  ck(/^[a-z0-9]{10}$/.test(sid || ""), "got server id " + sid);
  ck(!!await a.$(".pplown"), "author sees 'offered to others'");
  // the author does not see it twice
  await a.evaluate(async () => { const m = await import("/js/people.js"); await m.syncPeople(null, true); });
  ck(await a.evaluate(async () => (await import("/js/core.js")).pplList().length) === 0, "author's own not in people list");
  const bb = await phone(b);
  await bb.evaluate(async () => { const m = await import("/js/people.js"); await m.syncPeople(null, true); });
  await bb.goto("http://localhost:8765/#/settings"); await bb.goto("http://localhost:8765/#/"); await bb.waitForTimeout(600);
  const strip = await bb.$$eval(".rowsec h2", h => h.map(x => x.textContent));
  ck(strip.includes("Od lidí"), "home has 'Od lidí' strip " + JSON.stringify(strip));
  await bb.goto("http://localhost:8765/#/r/p-" + sid); await bb.waitForTimeout(500);
  const box = await bb.textContent(".pplbox").catch(() => "");
  ck(/není oficiální/.test(box), "detail says not official");
  ck(await bb.$eval(".tile.hero i", e => e.textContent) === "Od lidí", "tile marked Od lidí");
  await bb.click("#pp-ok"); await bb.waitForTimeout(400);
  ck(await bb.getAttribute("#pp-ok", "aria-pressed") === "true", "fine by me pressed");
  await bb.click("#pp-no"); await bb.waitForTimeout(600);
  ck(await bb.evaluate(async () => (await import("/js/core.js")).pplList().length) === 0, "rejected is hidden at once");
  ck(!(await bb.evaluate(() => location.hash)).includes("p-"), "went back after reject");
  // search should find people recipes too (before reject on a fresh phone)
  const c3 = await phone(b);
  await c3.evaluate(async () => { const m = await import("/js/people.js"); await m.syncPeople(null, true); });
  ck(await c3.evaluate(async () => (await import("/js/core.js")).allRecipes().some(r => r.ppl)), "third phone sees it");
  // switch off: gone
  await c3.goto("http://localhost:8765/#/settings"); await c3.waitForTimeout(400);
  await c3.click('[data-ft="people"]'); await c3.waitForTimeout(300);
  ck(await c3.evaluate(async () => (await import("/js/core.js")).allRecipes().some(r => r.ppl)) === false, "feature off hides all");
  // author deletes → withdrawn
  await a.goto("http://localhost:8765/#/r/" + await a.evaluate(async () => (await import("/js/core.js")).ownRaw()[0].id)); await a.waitForTimeout(300);
  await a.click("#more"); await a.waitForTimeout(300); await a.click("#m-del"); await a.waitForTimeout(300);
  if (await a.$("#m-del")) { await a.click("#m-del"); }
  await a.waitForTimeout(1500);
  const live = await (await fetch("https://panev-community.hrot.workers.dev/v1/recipes?x=" + Date.now(), { headers: { Origin: "http://localhost:8765" } })).json().catch(() => null);
  console.log("live list (may be cached 5 min):", live?.r?.length);
  ck(!a.errs.length && !bb.errs.length && !c3.errs.length, "no console errors " + JSON.stringify([...a.errs, ...bb.errs, ...c3.errs]));
  console.log(ok ? "ALL OK" : "FAILED", "sid", sid); await b.close(); })();
