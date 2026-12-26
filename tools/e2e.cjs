// End-to-end check in a phone-sized Chromium. Start a static server first:
//   python3 -m http.server 8765    then    node tools/e2e.cjs [screenshot folder]
const { chromium, devices } = require("playwright");
const noLive = async c => require("./nolive.cjs")(await c);
const BASE = process.env.BASE || "http://localhost:8765/";
const SHOTS = process.argv[2] || "";
let fails = 0;
const ok = (c, m) => { console.log((c ? "✓ " : "✗ ") + m); if (!c) fails++; };
(async () => {
  const b = await chromium.launch();
  const ctx = await noLive(b.newContext({ ...devices["Pixel 7"], locale: "cs-CZ", permissions: ["clipboard-read", "clipboard-write"] }));
  const p = await ctx.newPage();
  const errs = [];
  p.on("console", m => { if (m.type() === "error") errs.push(m.text()); });
  p.on("pageerror", e => errs.push("PAGEERROR " + e.message));
  const shot = async n => SHOTS && p.screenshot({ path: `${SHOTS}/${n}.png`, fullPage: false });
  const txt = () => p.evaluate(() => document.querySelector("#app").innerText);
  const wait = ms => p.waitForTimeout(ms);

  await p.goto(BASE); await wait(3300);
  ok(!(await p.$("#splash")), "splash goes away");
  await shot("01-hello");
  ok((await txt()).includes("Dobré jídlo"), "onboarding in Czech");
  await p.click("#ob-next"); await wait(300); await shot("02-install");
  ok((await txt()).includes("Nejdřív si dej Panev na plochu"), "on a phone the home screen comes first");
  await p.click("#ob-skip"); await wait(200); await shot("03-diet");
  await p.click('[data-diet="veg"]'); await wait(100);
  const c1 = await p.textContent("#cnt"); ok(/\d+/.test(c1), "live count: " + c1);
  await p.click("#ob-next"); await wait(200);
  await p.click('[data-av="mushrooms"]'); await wait(100); await shot("03-avoid");
  await p.click("#ob-next"); await wait(200); await shot("04-cuisines");
  await p.click("#ob-skip"); await wait(200); await shot("05-kitchen");
  await p.click("#ob-next"); await wait(200); await shot("06-goals");
  await p.click("#ob-next"); await wait(400);
  await shot("10-home");
  const home = await txt();
  ok(home.includes("Co dnes uvaříš"), "home heading");
  ok(/recept dne/i.test(home), "recipe of the day");
  const st = await p.evaluate(() => JSON.parse(localStorage.getItem("panev:settings") || "null"));
  console.log("  settings in localStorage:", st ? "yes" : "no (IndexedDB)");

  // search
  await p.fill("#q", "čočk"); await wait(300); await shot("11-search");
  const rows = await p.$$eval(".rrow b", a => a.map(x => x.textContent));
  ok(rows.length > 0, "search finds: " + rows.slice(0, 3).join(", "));
  await p.fill("#q", "guláš"); await wait(300);
  ok(!(await p.$$eval(".rrow b", a => a.map(x => x.textContent))).some(r => /hovězí guláš/i.test(r)), "vegetarian: beef goulash hidden");
  await p.click("#qx").catch(() => {}); await p.fill("#q", ""); await wait(200);

  // chips + filters + sort
  for (const c of await p.$$eval("[data-chip]", a => a.map(x => x.dataset.chip))) { await p.click(`[data-chip="${c}"]`); await wait(350); if (await p.$(".sheet.on")) { await p.goBack(); await wait(350); } }
  ok(true, "all chips clickable");
  await p.click('[data-chip="foryou"]').catch(() => {}); await wait(150);
  await p.click("#filters"); await wait(400); await shot("12-filters");
  await p.click('[data-k="meal"][data-v="soup"]').catch(e => ok(false, "filter meal: " + e.message)); await wait(150);
  await p.click("#f-ok"); await wait(400);
  const soups = await p.$$eval(".rrow b", a => a.map(x => x.textContent));
  ok(soups.length > 3, "filter soups: " + soups.length);
  await p.click("#filters"); await wait(300); await p.click("#f-reset"); await wait(150); await p.click("#f-ok"); await wait(300);
  await p.click("#sort"); await wait(300); await shot("13-sort");
  const sorts = await p.$$("[data-s]"); ok(sorts.length >= 5, "sort options " + sorts.length);
  await sorts[1].click(); await wait(300);
  await p.click("#pantry").catch(() => {}); await wait(300); await shot("14-pantry");
  if (await p.$("#p-basic")) { await p.click("#p-basic"); await wait(100); await p.click("#p-ok"); await wait(300); }

  // detail
  await p.goto(BASE + "#/r/svickova"); await wait(500); await shot("20-detail-meat");
  ok((await txt()).includes("Svíčková"), "detail opens by hash");
  await p.goto(BASE + "#/r/shakshuka"); await wait(500); await shot("21-detail");
  const d = await txt();
  ok(/kcal/i.test(d) && /suroviny/i.test(d) && /postup/i.test(d), "detail sections");
  const servBefore = await p.textContent("#sv");
  await p.click("#s-plus"); await wait(200);
  const servAfter = await p.textContent("#sv");
  ok(servBefore !== servAfter, `servings stepper ${servBefore} → ${servAfter}`);
  await p.click('[data-tk="0"]'); await wait(100);
  ok(await p.$eval('[data-tk="0"]', e => e.getAttribute("aria-pressed")) === "true", "tick ingredient");
  await p.click('[data-rt="5"]'); await wait(150);
  await p.click("#fav"); await wait(150);
  await p.click("#toshop"); await wait(300); await shot("22a-pick"); await p.click("#sp-ok"); await wait(300); await shot("22-toast");
  ok(await p.$(".toast.on"), "added-to-shop toast");
  await p.goto(BASE + "#/r/cesnecka"); await wait(400); await p.click("#toshop"); await wait(300); await p.click("#sp-ok"); await wait(300);

  // shopping
  await p.goto(BASE + "#/shop"); await wait(500); await shot("30-shop");
  const s = await txt();
  ok(/Česnek/i.test(s), "shop has garlic (merged from 2 recipes)");
  const garlicRows = await p.$$eval(".srow .nm", a => a.filter(x => /^Česnek/.test(x.textContent)).length);
  ok(garlicRows === 1, "garlic merged into one row: " + garlicRows);
  await p.fill("#sh-in", "Toaletní papír"); await p.click("#sh-add"); await wait(200);
  ok((await txt()).includes("Toaletní papír"), "own shopping item");
  const chk = await p.$$("[data-chk]"); await chk[0].click(); await wait(200);
  ok(await p.$(".srow.done"), "tick shopping row");
  await shot("31-shop-ticked");

  // cooking
  await p.goto(BASE + "#/r/cesnecka"); await wait(400);
  await p.click("#cook"); await wait(500); await shot("40-cook");
  ok(await p.$(".cook"), "cooking mode");
  await p.click("#ck-next"); await wait(200);
  await p.click("#ck-prev"); await wait(200);
  const tm = await p.$("#tm");
  ok(!!tm, "first step has a timer");
  if (tm) { await tm.click(); await wait(1300); await shot("41-timer"); const t1 = await p.textContent("#tm b"); await wait(1100); const t2 = await p.textContent("#tm b"); ok(t1 !== t2, `timer runs ${t1} → ${t2}`); await p.click("#tm-add"); await wait(200); }
  await p.click("#ck-ing").catch(() => {}); await wait(300); await shot("42-cook-ings");
  await p.keyboard.press("Escape"); await p.goBack().catch(() => {}); await wait(300);
  // leave and see the cooking bar
  await p.goto(BASE + "#/"); await wait(400); await shot("43-cookbar");
  ok(await p.$(".cookbar"), "cooking bar on home while a timer runs");
  await p.goto(BASE + "#/cook"); await wait(400);
  for (let i = 0; i < 8; i++) { const n = await p.$("#ck-next"); if (!n) break; await n.click(); await wait(150); }
  await shot("44-finish");
  ok((await txt()).includes("Dobrou chuť"), "finish screen");
  await p.click('.fin [data-rt="4"]').catch(() => {}); await wait(100);
  await p.click("#fin-done"); await wait(400);

  // mine
  await p.goto(BASE + "#/mine"); await wait(400); await shot("50-mine");
  ok((await txt()).includes("Shakshuka"), "favourite in My recipes");

  // editor
  await p.goto(BASE + "#/edit/new"); await wait(400); await shot("51-editor");
  await p.fill("#ed-name", "Babiččina testovací polévka");
  await p.click("#ed-addi"); await wait(150);
  const nm = await p.$$(".edings input"); await nm[0].fill("brambory"); await wait(300);
  const sug = await p.$(".sugg .pill"); if (sug) await sug.click(); await wait(150);
  const qn = await p.$$(".edings input[type=number], .edings .ing-q"); if (qn[0]) await qn[0].fill("500");
  await p.click("#ed-adds"); await wait(150);
  const ta = await p.$(".edsteps textarea"); if (ta) await ta.fill("Brambory uvař v osolené vodě doměkka.");
  await shot("52-editor-filled");
  await p.click("#ed-save"); await wait(500); await shot("53-own-detail");
  ok((await txt()).includes("Babiččina testovací polévka"), "own recipe saved & shown");

  // settings
  await p.goto(BASE + "#/settings"); await wait(400); await shot("60-settings");
  const sTxt = await txt();
  ok(/podpoř mě/i.test(sTxt), "support button");
  ok(/Hrot/.test(sTxt) && /Claude/.test(sTxt), "credits");
  ok(!/Pánev/.test(sTxt + home + d + s), "never 'Pánev'");
  await p.goto(BASE + "#/settings/comm"); await wait(300); await p.click("#so-tgl"); await wait(200);
  await p.goto(BASE + "#/r/shakshuka"); await wait(400);
  ok(await p.$("#sousto"), "Sousto button appears when enabled");
  // On Android one tap opens Sousto straight away (no sheet, nothing copied).
  await p.context().route(/sousto\.hrot\.org/, r => r.fulfill({ body: "<title>Sousto</title>", contentType: "text/html" }));
  const [pop] = await Promise.all([p.context().waitForEvent("page"), p.click("#sousto")]);
  await pop.waitForLoadState().catch(() => {});
  const href = pop.url(); await pop.close();
  ok(!(await p.$(".sheet")), "Android: no sheet in between");
  ok(/^https:\/\/sousto\.hrot\.org\/#recipe=[jg]\./.test(href), "Sousto link " + href.slice(0, 60) + "…");
  const payload = await p.evaluate(async h => {
    const s = h.split("#recipe=")[1]; const kind = s[0]; const b64 = s.slice(2).replace(/-/g, "+").replace(/_/g, "/");
    const bin = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
    if (kind === "j") return JSON.parse(new TextDecoder().decode(bin));
    const ds = new Blob([bin]).stream().pipeThrough(new DecompressionStream("gzip"));
    return JSON.parse(await new Response(ds).text());
  }, href);
  console.log("  payload:", JSON.stringify(payload));
  ok(payload.app === "panev" && payload.v === 1 && payload.kcal > 0 && payload.portion_g > 0, "payload shape");
  await p.goto(BASE + "#/settings/data"); await wait(300);
  const [dl] = await Promise.all([p.waitForEvent("download"), p.click("#exp")]);
  const bpath = await dl.path(); const bk = JSON.parse(require("fs").readFileSync(bpath, "utf8"));
  ok(bk.app === "panev" && bk.data, "backup file: " + Object.keys(bk.data || {}).join(","));
  // wipe and restore
  await p.click("#wipe"); await wait(100); await p.click("#wipe"); await wait(800);
  ok((await txt()).includes("Dobré jídlo") || (await txt()).includes("Co dnes"), "wipe → back to start");
  // English
  await p.evaluate(() => { localStorage.clear(); });
  console.log("console errors:", errs.length ? "\n  " + errs.join("\n  ") : "none");
  ok(!errs.length, "no console errors");
  await b.close();
  console.log(fails ? `${fails} FAILED` : "ALL OK");
  process.exit(fails ? 1 : 0);
})();
