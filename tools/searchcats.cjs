// Quick categories in search: folded until you tap into search, then sweet/savoury and breakfast/lunch/dinner/other
// narrow the list; the switch in Settings removes them. Run with the app served on 8765: node tools/searchcats.cjs
const { chromium } = require("playwright");
const UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1";
(async () => { const b = await chromium.launch(); let ok = true; const ck = (c, m) => { console.log(c ? "✓" : "✗", m); if (!c) ok = false; };
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: "cs-CZ", userAgent: UA, reducedMotion: "reduce" });
  const p = await c.newPage(); const errs = []; p.on("pageerror", e => errs.push(e.message));
  await p.goto("http://localhost:8765/"); await p.waitForTimeout(1500);
  for (let i = 0; i < 9; i++) { const n = await p.$("#ob-next") || await p.$("#ob-skip"); if (!n) break; await n.click(); await p.waitForTimeout(120); }
  if (await p.$("#ob-later")) await p.click("#ob-later");
  await p.goto("http://localhost:8765/#/"); await p.waitForTimeout(400);
  ck(!(await p.isVisible("#qcats")), "categories are folded away at first");
  await p.focus("#q"); await p.waitForTimeout(150);
  ck(await p.isVisible('[data-cat="taste"][data-v="sweet"]'), "tapping into search shows them");
  await p.click('[data-cat="taste"][data-v="sweet"]'); await p.waitForTimeout(400);
  const found = async () => +((await p.textContent(".lhead h2")).match(/\d+/) || [0])[0];
  const sweet = await found();
  ck(sweet > 20 && await p.isVisible("#qcats"), `sweet narrows the list and stays open (${sweet})`);
  await p.click('[data-cat="when"][data-v="breakfast"]'); await p.waitForTimeout(400);
  const sb = await found(); ck(sb > 3 && sb < sweet, `sweet + breakfast narrows further (${sb})`);
  const names = await p.$$eval(".rlist .rrow b, .rlist b", e => e.map(x => x.textContent).slice(0, 30).join(" | "));
  ck(/kaše|lívan|palačin|toast|chia|granola|smoothie|oats/i.test(names), "sweet breakfasts look right: " + names.slice(0, 120));
  await p.click('[data-cat="taste"][data-v="savoury"]'); await p.waitForTimeout(400);
  const sv = await p.$$eval(".rlist .rrow b, .rlist b", e => e.map(x => x.textContent).slice(0, 30).join(" | "));
  ck(/vejce|omelet|shakshuk|toast|burrito|slanin/i.test(sv), "savoury breakfasts look right: " + sv.slice(0, 120));
  await p.click('[data-cat="taste"][data-v="savoury"]'); await p.click('[data-cat="when"][data-v="breakfast"]'); await p.waitForTimeout(400);
  ck(!!(await p.$(".rod")) || !(await p.$('[data-cat][aria-pressed="true"]')), "tapping again clears a category");
  await p.goto("http://localhost:8765/#/settings"); await p.waitForTimeout(300);
  ck(!(await p.$('[data-ft="feel"]')), "the button-feel switch is gone (always on)");
  ck((await p.$$(".setgrp.feats .fgh")).length === 4, "features come in 4 groups");
  await p.click('[data-ft="searchCats"]'); await p.goto("http://localhost:8765/#/"); await p.waitForTimeout(300); await p.focus("#q");
  ck(!(await p.$("#qcats")), "switched off: no categories at all");
  ck(!errs.length, "no console errors " + JSON.stringify(errs));
  console.log(ok ? "ALL OK" : "FAILED"); await b.close(); process.exit(ok ? 0 : 1); })();
