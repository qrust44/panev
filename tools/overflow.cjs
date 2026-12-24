// Checks that no screen scrolls sideways on a small phone (320 px wide).
const { chromium } = require("playwright");
const BASE = process.env.BASE || "http://localhost:8765/";
(async () => {
  const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 320, height: 640 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1, userAgent: "Mozilla/5.0 (Linux; Android 14; Pixel) AppleWebKit/537.36 Chrome/126 Mobile Safari/537.36", locale: "cs-CZ" })).newPage();
  let bad = 0;
  await p.goto(BASE); await p.waitForTimeout(3300);
  const check = async n => { const w = await p.evaluate(() => [document.documentElement.scrollWidth, 320]); if (w[0] > w[1]) { bad++; console.log("✗", n, w); } else console.log("✓", n); };
  for (let i = 0; i < 7; i++) { await check("onboarding " + i); const n = await p.$("#ob-next") || await p.$("#ob-skip"); if (!n) break; await n.click(); await p.waitForTimeout(200); }
  if (await p.$("#ob-later")) await p.click("#ob-later");
  const LIB = await p.evaluate(async () => (await import("/js/recipes.js")).LIB.map(r => r.id));
  for (const r of LIB) { await p.goto(BASE + "#/r/" + r); await p.waitForTimeout(60); const w = await p.evaluate(() => [document.documentElement.scrollWidth, 320]); if (w[0] > w[1]) { bad++; console.log("✗ recipe", r); } }
  console.log("✓ checked", LIB.length, "recipes");
  await p.click("#toshop"); await p.waitForTimeout(300); await check("shop pick sheet"); await p.click("#sp-ok"); await p.goto(BASE + "#/r/svickova"); await p.waitForTimeout(200); await p.click("#toshop"); await p.waitForTimeout(300); await p.click("#sp-ok");
  for (const h of ["#/", "#/mine", "#/shop", "#/settings", "#/edit/new"]) { await p.goto(BASE + h); await p.waitForTimeout(300); await check(h); }
  await p.goto(BASE + "#/r/svickova"); await p.waitForTimeout(200); await p.click("#cook"); await p.waitForTimeout(300); await check("cook");
  for (let i = 0; i < 8; i++) { const n = await p.$("#ck-next"); if (!n) break; await n.click(); await p.waitForTimeout(120); await check("cook step " + (i + 2)); }
  await b.close(); console.log(bad ? bad + " FAILED" : "ALL OK"); process.exit(bad ? 1 : 0);
})();
