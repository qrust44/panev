// Checks that no screen scrolls sideways on a small phone (320 px wide).
const { chromium } = require("playwright");
const noLive = async c => require("./nolive.cjs")(await c);
const BASE = process.env.BASE || "http://localhost:8765/";
(async () => {
  const b = await chromium.launch(); const p = await (await noLive(b.newContext({ viewport: { width: 320, height: 640 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1, userAgent: "Mozilla/5.0 (Linux; Android 14; Pixel) AppleWebKit/537.36 Chrome/126 Mobile Safari/537.36", locale: "cs-CZ" }))).newPage();
  let bad = 0;
  await p.goto(BASE); await p.waitForTimeout(3300);
  const check = async n => { const w = await p.evaluate(() => [document.documentElement.scrollWidth, 320]); if (w[0] > w[1]) { bad++; console.log("✗", n, w); } else console.log("✓", n); };
  for (let i = 0; i < 7; i++) { await check("onboarding " + i); const n = await p.$("#ob-next") || await p.$("#ob-skip"); if (!n) break; await n.click(); await p.waitForTimeout(200); }
  if (await p.$("#ob-later")) await p.click("#ob-later");
  const LIB = await p.evaluate(async () => (await import("/js/recipes.js")).LIB.map(r => r.id));
  for (const r of LIB) { await p.goto(BASE + "#/r/" + r); await p.waitForTimeout(60); const w = await p.evaluate(() => [document.documentElement.scrollWidth, 320]); if (w[0] > w[1]) { bad++; console.log("✗ recipe", r); } }
  console.log("✓ checked", LIB.length, "recipes");
  await p.click("#toshop"); await p.waitForTimeout(300); await check("shop pick sheet"); await p.click("#sp-ok"); await p.goto(BASE + "#/r/svickova"); await p.waitForTimeout(200); await p.click("#toshop"); await p.waitForTimeout(300); await p.click("#sp-ok");
  // Rows of cards: after a swipe they snap with room to spare, never glued to the screen edge or out of the season box.
  await p.goto(BASE + "#/"); await p.waitForTimeout(500);
  for (const i of [0, 1, 2]) {
    const r = await p.evaluate(async i => { const h = document.querySelectorAll(".hscroll")[i]; if (!h) return null; h.scrollIntoView(); h.scrollBy({ left: 230 }); await new Promise(r => setTimeout(r, 700));
      const box = h.closest(".rowsec.season")?.getBoundingClientRect(); const c = [...h.querySelectorAll(".hcard")].map(x => x.getBoundingClientRect()).find(x => x.right > 20);
      return { left: Math.round(c.left), boxL: box ? Math.round(box.left) : 0 }; }, i);
    if (!r) continue;
    const okEdge = r.left >= 12 && r.left >= r.boxL + 12;
    if (!okEdge) bad++; console.log(okEdge ? "✓" : "✗", `row ${i}: the card a swipe stops at starts ${r.left}px from the edge${r.boxL ? ` (box ${r.boxL}px)` : ""}`);
  }
  for (const h of ["#/", "#/mine", "#/shop", "#/settings", "#/settings/look", "#/settings/feats", "#/settings/comm", "#/settings/data", "#/edit/new"]) { await p.goto(BASE + h); await p.waitForTimeout(300); await check(h); }
  await p.goto(BASE + "#/r/svickova"); await p.waitForTimeout(200); await p.click("#cook"); await p.waitForTimeout(300); await check("cook");
  for (let i = 0; i < 8; i++) { const n = await p.$("#ck-next"); if (!n) break; await n.click(); await p.waitForTimeout(120); await check("cook step " + (i + 2)); }
  await b.close(); console.log(bad ? bad + " FAILED" : "ALL OK"); process.exit(bad ? 1 : 0);
})();
