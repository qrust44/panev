// "Choose what to buy": from a recipe to the shopping list with things you have or don't want left out,
// and a stand-in bought instead. Run with the app served on 8765: node tools/shoppick.cjs
const { chromium } = require("playwright");
const noLive = async c => require("./nolive.cjs")(await c);
const UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1";
(async () => { const b = await chromium.launch(); let ok = true; const ck = (c, m) => { console.log(c ? "✓" : "✗", m); if (!c) ok = false; };
  const c = await noLive(b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: "cs-CZ", userAgent: UA }));
  const p = await c.newPage(); const errs = []; p.on("pageerror", e => errs.push(e.message));
  await p.goto("http://localhost:8765/"); await p.waitForTimeout(3300);
  for (let i = 0; i < 9; i++) { const n = await p.$("#ob-next") || await p.$("#ob-skip"); if (!n) break; await n.click(); await p.waitForTimeout(120); }
  if (await p.$("#ob-later")) await p.click("#ob-later");
  // a recipe with a known stand-in for one of its ingredients
  const rid = await p.evaluate(async () => { const { LIB } = await import("/js/recipes.js"); const { SUBS } = await import("/js/subs.js"); return LIB.find(r => r.ings.filter(g => !g.opt).length > 6 && r.ings.some(g => !g.opt && SUBS[g.f]))?.id; });
  ck(!!rid, "recipe with a stand-in: " + rid);
  await p.goto("http://localhost:8765/#/r/" + rid); await p.waitForTimeout(500);
  await p.click('[data-tk="0"]'); // ticked in the recipe = I have it
  await p.click("#toshop"); await p.waitForTimeout(400);
  const boxes = await p.$$("[data-sp]");
  ck(boxes.length > 5, "sheet lists the ingredients (" + boxes.length + ")");
  ck(!(await boxes[0].isChecked()), "what you ticked in the recipe starts unticked");
  const homeRow = await p.$eval(".spick", u => [...u.querySelectorAll("li")].some(li => /máš doma/.test(li.textContent) && !li.querySelector("input").checked));
  ck(homeRow, "pantry staples start unticked with 'máš doma'");
  // untick one with a stand-in and buy that instead
  const j = await p.$$eval("[data-spalt]", a => a.map(x => +x.dataset.spalt));
  const pick = j.find(x => true);
  ck(pick != null, "a stand-in exists for some ingredient");
  let alt = "";
  if (pick != null) {
    const box = await p.$(`[data-sp="${pick}"]`); if (await box.isChecked()) await box.click();
    ck(await p.isVisible(`[data-spalt="${pick}"]`), "stand-in offered once unticked");
    await p.click(`[data-spalt="${pick}"]`); alt = await p.$eval(`[data-spalt="${pick}"] b`, e => e.textContent);
  }
  const label = await p.textContent("#sp-ok"); ck(/Přidat na seznam \(\d+\)/.test(label), "button counts: " + label);
  const skipped = await p.$$eval("[data-sp]", bs => bs.filter(b => !b.checked).map(b => b.closest("li").querySelector(".nm").firstChild.textContent.trim()));
  await p.click("#sp-ok"); await p.waitForTimeout(400);
  await p.goto("http://localhost:8765/#/shop"); await p.waitForTimeout(500);
  const txt = await p.textContent("#app");
  ck(alt && txt.includes(alt), "stand-in is on the list: " + alt);
  ck(/místo:/.test(txt), "stand-in says what it replaces");
  const rows = await p.$$eval(".shop li .nm b, .shop li b", e => e.map(x => x.textContent.trim()));
  const leaked = skipped.filter(s => rows.some(r => r.toLowerCase() === s.toLowerCase()));
  ck(!leaked.length, "left-out ingredients are not on the list " + JSON.stringify(leaked));
  // switch off: straight to the list
  await p.goto("http://localhost:8765/#/settings/feats"); await p.waitForTimeout(300); await p.click('[data-ft="shopPick"]');
  await p.goto("http://localhost:8765/#/r/gulasova-polevka"); await p.waitForTimeout(400); await p.click("#toshop"); await p.waitForTimeout(300);
  ck(!(await p.$("[data-sp]")), "switched off: no sheet, added straight away");
  ck(!errs.length, "no console errors " + JSON.stringify(errs));
  console.log(ok ? "ALL OK" : "FAILED"); await b.close(); process.exit(ok ? 0 : 1); })();
