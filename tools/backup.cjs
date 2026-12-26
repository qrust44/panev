// Damaged or hand-edited backups: whatever is inside, the app must keep working (and never run HTML from it).
const { chromium } = require("playwright"); const fs = require("fs");
const noLive = async c => require("./nolive.cjs")(await c);
const BASE = process.env.BASE || "http://localhost:8765/";
const UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1";
const X = `<img src=x onerror="window.__x=1">`;
const variants = {
  html_everywhere: { settings: { lang: X, units: X, diet: X, avoid: [X], look: X, onboarded: true, serv: 1e9, maxTime: -5 }, favs: [X, "svickova"], rates: { svickova: 99, [X]: 3 }, notes: { svickova: X }, cooked: { svickova: [X] }, own: [{ id: X, own: 1, n: [X, X], s: "x", t: X, i: [{ name: X, q: X, u: X }], st: [[X, X, X]] }], shop: { rs: [{ id: X, serv: X }], items: [X, { t: X }] }, pantry: [X] },
  cooked_numbers: { settings: { onboarded: true }, cooked: { svickova: 5, gulas: "2026-01-01" } },
  own_broken: { settings: { onboarded: true }, own: [null, 5, "x", { id: "a" }, { id: "b", n: "str", i: "x", st: 5 }] },
  shop_broken: { settings: { onboarded: true }, shop: { rs: "x", items: 5, checked: null } },
  shop_rs_items: { settings: { onboarded: true }, shop: { rs: [null, { id: "svickova", serv: "abc" }, { id: "nope", serv: 2 }], items: [null, 5, { t: 7 }] } },
  rates_notes: { settings: { onboarded: true }, rates: { svickova: "x" }, notes: { svickova: { a: 1 } }, favs: [null, 5, {}] },
  settings_types: { settings: { onboarded: true, avoid: "x", avoidFoods: 5, cuisines: null, goals: "a", lang: 5, units: [], serv: "x" } },
};
(async () => {
  const b = await chromium.launch(); let fails = 0;
  for (const [nm, data] of Object.entries(variants)) {
    const c = await noLive(b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, userAgent: UA, locale: "cs-CZ" }));
    const p = await c.newPage(); const errs = new Set(); p.on("pageerror", e => errs.add(String(e).slice(0, 140)));
    await p.goto(BASE); await p.waitForTimeout(3300);
    for (let i = 0; i < 9; i++) { const n = await p.$("#ob-next") || await p.$("#ob-skip"); if (!n) break; await n.click(); await p.waitForTimeout(120); }
    if (await p.$("#ob-later")) await p.click("#ob-later");
    const f = require("os").tmpdir() + "/panev-backup-test.json"; fs.writeFileSync(f, JSON.stringify({ app: "panev", v: 1, data }));
    await p.goto(BASE + "#/settings/data"); await p.waitForTimeout(300); await p.setInputFiles("#imp", f); await p.waitForTimeout(700);
    const empty = [];
    for (const h of ["#/", "#/r/svickova", "#/mine", "#/shop", "#/settings", "#/settings/feats", "#/settings/look", "#/settings/comm", "#/settings/data", "#/edit/new", "#/edit/pick"]) { await p.goto(BASE + h); await p.waitForTimeout(250); if ((await p.evaluate(() => document.querySelector("#app")?.innerText.length || 0)) < 30) empty.push(h); }
    for (const tab of ["fav", "own", "cooked"]) { await p.goto(BASE + "#/mine"); await p.waitForTimeout(200); const t = await p.$(`[data-mt=${tab}]`); if (t) { await t.click(); await p.waitForTimeout(200); } }
    await p.reload(); await p.waitForTimeout(3500); const afterReload = await p.evaluate(() => document.querySelector("#app")?.innerText.length || 0);
    const x = await p.evaluate(() => window.__x || 0);
    const bad = errs.size || empty.length || x || afterReload < 30; if (bad) fails++;
    console.log((bad ? "✗ " : "✓ ") + nm, x ? "SCRIPT RAN" : "", empty.length ? "empty: " + empty.join(",") : "", afterReload < 30 ? "BLANK AFTER RELOAD" : "", [...errs].join(" | "));
    await c.close();
  }
  await b.close(); console.log(fails ? fails + " FAILED" : "ALL OK"); process.exit(fails ? 1 : 0);
})();
