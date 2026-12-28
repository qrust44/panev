// From what I have: recipes in groups (cook it now, one thing missing, a few missing) by what's at home,
// and the plan and the editor loading only when first opened. Run with the app served on :8765: node tools/pantry.cjs
const { chromium } = require("playwright");
const noLive = async c => require("./nolive.cjs")(await c);
const BASE = process.env.BASE || "http://localhost:8765/";
let fails = 0; const ok = (c, m) => { console.log((c ? "✓ " : "✗ ") + m); if (!c) fails++; };
(async () => {
  const b = await chromium.launch(), shots = process.env.SHOTS;
  for (const [lang, dark] of [["cs", false], ["en", true]]) {
    const ctx = await noLive(b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, locale: lang === "cs" ? "cs-CZ" : "en-GB", colorScheme: dark ? "dark" : "light",
      userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1" }));
    const p = await ctx.newPage(), errs = [], loaded = [];
    p.on("pageerror", e => errs.push(e.message)); p.on("request", r => { if (!r.serviceWorker()) loaded.push(new URL(r.url()).pathname); });
    await p.goto(BASE); await p.waitForTimeout(2000);
    // (The offline copy fetches everything in the background; only what the page itself asked for counts here.)
    const early = [...loaded];
    await p.waitForTimeout(1300);
    for (let i = 0; i < 9; i++) { const n = await p.$("#ob-next") || await p.$("#ob-skip"); if (!n) break; await n.click(); await p.waitForTimeout(120); }
    if (await p.$("#ob-later")) await p.click("#ob-later");
    await p.waitForTimeout(300);
    ok(early.length > 5 && !early.includes("/js/plan.js") && !early.includes("/js/editor.js") && !early.includes("/js/find.js"), `${lang}: the plan, its search and the editor aren't loaded at the start`);
    await p.evaluate(async () => { const c = await import("/js/core.js"); c.S.set("pantry", ["salt", "pepper", "oil", "olive_oil", "sugar", "flour", "water", "egg", "milk", "butter", "onion", "garlic", "tomato", "potato", "pasta", "rice", "bacon", "parmesan", "cream", "cooking_cream", "canned_tomato", "chicken_breast", "carrot", "lemon", "herbs", "paprika", "bread", "cheddar"]); c.render(); });
    await p.click('[data-chip="pantry"]'); await p.waitForTimeout(500);
    const g = await p.evaluate(() => [0, 1, 2].map(k => document.querySelectorAll(`.pg${k} .rlist > li`).length));
    ok(g[0] > 0 && g[1] > 0, `${lang}: groups cook now / one missing / more: ${g.join(" / ")}`);
    ok(await p.evaluate(() => [...document.querySelectorAll(".pg0 .rlist > li")].every(li => !/Chybí|Missing/.test(li.innerText))), `${lang}: nothing is missing in "cook it now"`);
    ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${lang}: nothing scrolls sideways`);
    if (shots) await p.screenshot({ path: `${shots}/pantry-${lang}.png` });
    await p.goto(BASE + "#/plan"); await p.waitForTimeout(900);
    ok(await p.evaluate(() => !!document.querySelector(".page.plan")), `${lang}: the plan opens (loaded when needed)`);
    ok(!errs.length, `${lang}: no script errors ${errs.join(" | ")}`);
    await ctx.close();
  }
  await b.close(); console.log(fails ? fails + " FAILED" : "ALL OK"); process.exit(fails ? 1 : 0);
})();
