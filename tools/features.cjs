// Tests for the 1.10 features: week plan, dinner on time, reading aloud and voice commands, pasting a recipe,
// tin size, sending the shopping list (link, QR, print), photos, season, print, the typeface, and switching
// each one off in Settings. Run with the app served on :8765:  node tools/features.cjs
const { chromium } = require("playwright");
const noLive = async c => require("./nolive.cjs")(await c);
const BASE = process.env.BASE || "http://localhost:8765/";
let fails = 0;
const ok = (c, m) => { console.log((c ? "✓ " : "✗ ") + m); if (!c) fails++; };

// Speech in a headless browser: a fake voice that writes down what it says, and a fake listener we can talk to.
const SPEECH = () => {
  window.__said = [];
  const synth = { speaking: false, getVoices: () => [{ lang: "cs-CZ", name: "x", localService: true }, { lang: "en-GB", name: "y", localService: true }], speak: u => { window.__said.push(u.text); u.onend?.(); }, cancel: () => {}, addEventListener: () => {} };
  Object.defineProperty(window, "speechSynthesis", { value: synth, configurable: true });
  window.SpeechSynthesisUtterance = function (t) { this.text = t; };
  window.SpeechRecognition = function () { window.__rec = this; this.start = () => { this.on = 1; }; this.stop = () => { this.on = 0; this.onend?.(); }; };
  window.__hear = said => window.__rec?.onresult?.({ resultIndex: 0, results: [Object.assign([{ transcript: said }], { isFinal: true })] });
  window.print = () => { window.__printed = document.getElementById("printout")?.innerText || ""; };
};

async function start(b, lang = "cs") {
  const ctx = await noLive(b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: lang === "cs" ? "cs-CZ" : "en-GB",
    userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1" }));
  await ctx.grantPermissions(["clipboard-read", "clipboard-write"], { origin: BASE });
  await ctx.addInitScript(SPEECH);
  const p = await ctx.newPage(); p.errs = [];
  p.on("pageerror", e => p.errs.push(e.message)); p.on("console", m => m.type() === "error" && !/favicon|ERR_|Failed to load resource/.test(m.text()) && p.errs.push(m.text()));
  await p.goto(BASE); await p.waitForTimeout(3300);
  for (let i = 0; i < 9; i++) { const n = await p.$("#ob-next") || await p.$("#ob-skip"); if (!n) break; await n.click(); await p.waitForTimeout(120); }
  if (await p.$("#ob-later")) await p.click("#ob-later");
  await p.waitForTimeout(300);
  return p;
}
// Opening the screen we're already on draws it again (a plain hash change wouldn't).
const go = async (p, h, w = 450) => {
  if (await p.evaluate(h => location.hash === "#/" + h || (!h && !location.hash), h)) await p.evaluate(async () => (await import("/js/core.js")).render());
  else await p.goto(BASE + "#/" + h);
  await p.waitForTimeout(w);
};
const setFeat = (p, f, v) => p.evaluate(async ([f, v]) => { const c = await import("/js/core.js"); c.ST.feat[f] = v; c.saveST(); }, [f, v]);
const store = (p, k) => p.evaluate(async k => (await import("/js/store.js")).get(k, null), k);
const txt = (p, s) => p.$eval(s, e => e.innerText).catch(() => "");

(async () => {
  const b = await chromium.launch();
  const p = await start(b);

  /* ---------- settings: every feature has a switch, and it sticks ---------- */
  await go(p, "settings");
  ok((await p.$$eval("[data-ft]", l => l.map(x => x.dataset.ft))).join() === "plan,planNote,planFind", "Settings: the plan and its reminders are on the main page, under Plan and notifications");
  await go(p, "settings/feats");
  const sw = [...await p.$$eval("[data-ft]", l => l.map(x => x.dataset.ft)), "plan"];
  ok(["plan", "dinner", "voice", "paste", "pan", "listShare", "photos", "season", "print"].every(f => sw.includes(f)), `Settings → Features has a switch for each feature (${sw.length})`);
  await p.click('[data-ft="voice"]'); await p.waitForTimeout(200);
  ok(!(await p.$('[data-ft="voiceAuto"]')), "switching reading aloud off hides its sub-switches");
  await p.reload(); await p.waitForTimeout(800); await go(p, "settings/feats");
  ok(await p.$eval('[data-ft="voice"]', e => e.getAttribute("aria-checked")) === "false", "a switched-off feature stays off after reload");
  await p.click('[data-ft="voice"]'); await p.waitForTimeout(200);
  ok((await p.evaluate(() => window.__said.at(-1) || "")).length > 5, "switching reading aloud on says a test sentence");

  /* ---------- season ---------- */
  await go(p, "");
  const season = await txt(p, ".season");
  ok(/sezóně/.test(season) && (await p.$$(".season .hcard")).length >= 3, "Home has an in-season row with recipes: " + season.split("\n").filter(Boolean)[1]);
  const seasonIds = await p.evaluate(async () => { const s = await import("/js/season.js"), c = await import("/js/core.js"); return [1, 4, 7, 10].map(m => s.seasonal(c.allRecipes(), m).length); });
  ok(seasonIds.every(n => n >= 3), "every season has recipes (Jan, Apr, Jul, Oct: " + seasonIds.join(", ") + ")");
  const badSeason = await p.evaluate(async () => { const s = await import("/js/season.js"), c = await import("/js/core.js"); return Object.values(s.SEASON).flat().filter(f => !c.FOODS[f]); });
  ok(!badSeason.length, "every in-season food exists in the food table " + badSeason.join(","));
  await setFeat(p, "season", false); await go(p, "");
  ok(!(await p.$(".season")), "season off: the row is gone");
  await setFeat(p, "season", true);

  /* ---------- tin size ---------- */
  await go(p, "r/sachrovy-dort", 600);
  ok(!!(await p.$("#pan")), "a cake shows the tin picker");
  const am0 = await p.$$eval(".ings .am", l => l.map(x => x.innerText));
  await p.selectOption("#pan", "r28"); await p.waitForTimeout(300);
  const am1 = await p.$$eval(".ings .am", l => l.map(x => x.innerText));
  const g = s => parseFloat(s.replace(/\s/g, "").replace(",", "."));
  const pairs = am0.map((a, i) => [g(a), g(am1[i])]).filter(([a, c]) => a >= 50 && /g$/.test(am0[am0.indexOf(am0.find(x => g(x) === a))]));
  const ratio = pairs.length ? pairs[0][1] / pairs[0][0] : 0;
  ok(ratio > 1.25 && ratio < 1.45, `28 cm instead of 24 cm scales amounts ×${ratio.toFixed(2)} (area ×1.36)`);
  ok(/28 cm/.test(await txt(p, ".steps")) && !/24 cm/.test(await txt(p, ".steps")), "the step names the new tin");
  await p.click("#cook"); await p.waitForTimeout(500);
  ok(/28 cm/.test(await txt(p, "#ck-t")), "cooking mode uses the new tin");
  await p.click("#ck-x"); await p.waitForTimeout(300); await p.click("#ck-hide"); await p.waitForTimeout(300);
  await p.selectOption("#pan", "q30"); await p.waitForTimeout(250);
  ok(/×/.test(await txt(p, ".msg")), "a rectangle tin: the note says how everything changes");
  const nopan = await p.evaluate(async () => { const pn = await import("/js/pan.js"), r = await import("/js/recipes.js"); return r.LIB.filter(x => pn.panOf(x)).map(x => x.id + ":" + pn.panOf(x).k); });
  ok(nopan.length >= 6 && !nopan.some(x => x.startsWith("medovnik")), "tins found in " + nopan.length + " recipes (" + nopan.join(", ") + ")");
  await go(p, "r/svickova", 400);
  ok(!(await p.$("#pan")), "a dish with no tin has no tin picker");
  await setFeat(p, "pan", false); await go(p, "r/sachrovy-dort");
  ok(!(await p.$("#pan")), "tin size off: no picker");
  await setFeat(p, "pan", true);

  /* ---------- week plan ---------- */
  await go(p, "r/svickova", 500);
  await p.click("#toplan"); await p.waitForTimeout(250); await p.click("[data-day]"); await p.waitForTimeout(300);
  await go(p, "plan"); await p.waitForTimeout(700);
  ok(/Připomenout/.test(await txt(p, ".sheet")), "the first meal on the plan: asks once whether to remind you on the day");
  await p.click("#pa-no"); await p.waitForTimeout(300);
  ok(await p.evaluate(async () => (await import("/js/core.js")).ST.planAsked) === true, "…and doesn't ask again");
  ok((await txt(p, ".nav")).includes("Plán"), "the plan has its own tab");
  ok(/Svíčková/.test(await txt(p, ".pday.today")), "a recipe put on today shows on today");
  await p.click("#pl-fill"); await p.waitForTimeout(300);
  const filled = await p.$$eval(".pday:not(.past) .plist li", l => l.length);
  const daysLeft = (await p.$$(".pday:not(.past)")).length; // on a Sunday only today is left
  ok(filled >= Math.min(2, daysLeft), `suggesting fills the empty days from today on (${filled} dishes)`);
  const ids = await p.evaluate(async () => Object.values((await import("/js/plan.js")).planData()).flat().map(x => x.id));
  ok(new Set(ids).size === ids.length, "no dish twice in the week");
  await p.click("[data-ps][data-d='1']"); await p.waitForTimeout(200);
  ok(/3 porce|3 porc/.test(await txt(p, ".pday.today .plist li")), "servings can be changed on the plan");
  await p.click("#pl-shop"); await p.waitForTimeout(300);
  const shop = await store(p, "shop");
  ok(shop?.rs?.length === ids.length, `the whole week went to the shopping list (${shop?.rs?.length} recipes)`);
  const before = await p.$$eval(".plist li", l => l.length);
  await p.click("[data-prm]"); await p.waitForTimeout(200);
  ok((await p.$$eval(".plist li", l => l.length)) === before - 1, "a dish can be taken off");
  await p.click(".toast button"); await p.waitForTimeout(200);
  ok((await p.$$eval(".plist li", l => l.length)) === before, "…and put back with Undo");
  await p.click("#wk-n"); await p.waitForTimeout(200);
  ok(/Příští týden/.test(await txt(p, ".wknav")), "next week can be planned");
  await p.click("[data-add]"); await p.waitForTimeout(300);
  await p.fill("#pa-q", "guláš"); await p.waitForTimeout(350);
  await p.click("[data-pick]"); await p.waitForTimeout(300);
  ok((await p.$$(".plist li")).length === 1, "a dish found by search is added to a day next week");
  await p.click("#wk-p"); await p.waitForTimeout(200);
  await p.click("#pl-print"); await p.waitForTimeout(300);
  ok(/Svíčková/.test(await p.evaluate(() => window.__printed)), "the week prints");
  // Search by ingredients: "žampiony", "moučník jablka".
  await p.click("#wk-n"); await p.waitForTimeout(200);
  await p.click(".pday:nth-of-type(3) [data-add]"); await p.waitForTimeout(300);
  await p.fill("#pa-q", "žampiony"); await p.waitForTimeout(350);
  { const l = await p.$$eval("#pa-l .rt", l => l.map(x => x.textContent)); ok(l.length >= 5 && l.slice(0, 5).every(x => /Žampiony|houb/i.test(x)), `“žampiony” finds mushroom dishes and says so (${l.length}: ${l[0]?.slice(0, 60)})`); }
  await p.fill("#pa-q", "moučník jablka"); await p.waitForTimeout(350);
  { const n = await p.$$eval("#pa-l .rt b", l => l.map(x => x.textContent));
    const ms = await p.evaluate(async ns => { const c = await import("/js/core.js"); return ns.map(n => c.allRecipes().find(r => c.name(r) === n)).map(r => r.m + ":" + r.ings.some(g => g.f === "apple")); }, n);
    ok(n.length >= 4 && ms.every(x => /^(dessert|baking):true$/.test(x)), `“moučník jablka” gives only apple desserts and cakes (${n.slice(0, 4).join(", ")})`); }
  await p.fill("#pa-q", "Rychlá polévka"); await p.waitForTimeout(350);
  { const ms = await p.evaluate(async ns => { const c = await import("/js/core.js"); return ns.map(n => c.allRecipes().find(r => c.name(r) === n)).every(r => r.m === "soup" && r.t <= 30); }, await p.$$eval("#pa-l .rt b", l => l.map(x => x.textContent))); ok(ms, "“rychlá polévka” gives quick soups"); }
  // Context and many ways of saying things.
  const pick = async q => { await p.fill("#pa-q", q); await p.waitForTimeout(350); return p.evaluate(async ns => { const c = await import("/js/core.js"); return ns.map(n => c.allRecipes().find(r => c.name(r) === n)).filter(Boolean).map(r => ({ id: r.id, m: r.m, t: r.t, c: r.c, veg: r.fits.veg, fl: r.flags, ings: r.ings.filter(g => !g.opt).map(g => g.f), tags: r.tags, kcal: r.per.kcal })); }, await p.$$eval("#pa-l .rt b", l => l.map(x => x.textContent))); };
  { const l = await pick("mouční"); ok(l.length >= 10 && l.every(r => ["dessert", "baking"].includes(r.m)), `a half-written “mouční” still means desserts and cakes (${l.length})`); }
  { const l = await pick("čokoládový dort"); ok(l.length >= 3 && l.slice(0, 3).every(r => r.ings.includes("chocolate") || r.ings.includes("cocoa")) && l.every(r => ["dessert", "baking"].includes(r.m)), `“čokoládový dort”: chocolate cakes first (${l.slice(0, 3).map(r => r.id).join(", ")})`); }
  { const l = await pick("koláč se špenátem"); ok(l.length >= 1 && l.every(r => !["dessert"].includes(r.m) && r.ings.includes("spinach")), `context: “koláč se špenátem” is a savoury pie (${l.map(r => r.id).join(", ")})`); }
  { const l = await pick("upéct kuře"); ok(l.length >= 3 && l.every(r => r.ings.some(f => /^chicken/.test(f)) && r.m !== "dessert"), `context: “upéct kuře” is chicken in the oven, not a cake (${l.length})`); }
  { const l = await pick("upéct"); ok(l.length >= 5 && l.every(r => ["dessert", "baking"].includes(r.m)), "…and “upéct” alone is baking"); }
  { const l = await pick("rychlá večeře bez masa"); ok(l.length >= 5 && l.every(r => r.veg && r.t <= 30 && ["main", "soup", "salad"].includes(r.m)), `“rychlá večeře bez masa”: quick, meatless, a dinner (${l.length})`); }
  { const l = await pick("dezert bez lepku a bez laktózy"); ok(l.length >= 3 && l.every(r => !r.fl.includes("G") && !r.fl.includes("M")), `“bez lepku a bez laktózy” rules both out (${l.length})`); }
  { const l = await pick("italské těstoviny do 20 minut"); ok(l.length >= 2 && l.every(r => r.c === "it" && r.t <= 20), `cuisine, food and a time: “italské těstoviny do 20 minut” (${l.length})`); }
  { const l = await pick("něco lehkého pod 400 kcal"); ok(l.length >= 5 && l.every(r => r.kcal <= 400), "“pod 400 kcal” keeps to it"); }
  { const l = await pick("zbylo mi kuře a rýže"); ok(l.length >= 3 && l.slice(0, 3).every(r => r.ings.includes("rice") && r.ings.some(f => /^chicken/.test(f))), "a sentence: “zbylo mi kuře a rýže”"); }
  { const l = await pick("zemáky"); ok(l.length >= 10 && l.slice(0, 10).every(r => r.ings.some(f => /potato/.test(f))), "dialect: “zemáky” are potatoes"); }
  { const l = await pick("něco k pivu"); ok(l.length >= 5 && l.every(r => r.m === "snack"), "“něco k pivu” gives snacks"); }
  { const l = await pick("houby bez smetany"); ok(l.length >= 3 && l.every(r => r.fl.includes("H") && !r.ings.some(f => /cream/.test(f) && f !== "cream_cheese")), "“houby bez smetany”: no cream at all"); }
  { await pick("sladká snídaně bez lepku do 15 minut"); const sn = await txt(p, "#pa-n"); ok(/Hledám:/.test(sn) && /sladké/.test(sn) && /bez lepku/.test(sn) && /do 15 min/.test(sn), `it says what it understood: ${sn.replace(/\s+/g, " ").slice(0, 90)}`); }
  await p.fill("#pa-q", "jahody lilek"); await p.waitForTimeout(350);
  ok(/aspoň s něčím/.test(await txt(p, "#pa-n")), "nothing with all of it: says so and shows dishes with some of it");
  await p.fill("#pa-q", "<img src=x onerror=alert(1)> xyzzy"); await p.waitForTimeout(350);
  ok(/Nic jsem nenašel/.test(await txt(p, "#pa-l")) && p.errs.length === 0, "nonsense finds nothing, with a message, no errors");
  await p.fill("#pa-q", "moučník jablka"); await p.waitForTimeout(350);
  await p.click("[data-pick]"); await p.waitForTimeout(300);
  ok(/jabl|apple|crumble/i.test(await txt(p, ".pday:nth-of-type(3) .plist")), "the found dish lands on that day");
  await p.click("#pl-find"); await p.waitForTimeout(300);
  ok(/Co uvařit z/.test(await txt(p, ".sheet")), "“What can I make with…” has its own button on the plan");
  await p.fill("#pa-q", "dýně"); await p.waitForTimeout(350);
  await p.click("[data-pick]"); await p.waitForTimeout(300);
  await p.click("[data-day]"); await p.waitForTimeout(300);
  ok(Object.values(await p.evaluate(async () => (await import("/js/plan.js")).planData())).flat().some(x => /dyn|pumpkin|hokkaido/.test(x.id)), "…and asks which day");
  await setFeat(p, "planFind", false); await go(p, "plan");
  ok(!(await p.$("#pl-find")), "search by ingredients off: no button");
  await p.click("[data-add]"); await p.waitForTimeout(300);
  await p.fill("#pa-q", "moučník jablka"); await p.waitForTimeout(350);
  ok(!(await p.$("#pa-l [data-pick]")), "…and the add search is the plain one again");
  await p.keyboard.press("Escape"); await setFeat(p, "planFind", true); await p.click("#wk-p").catch(() => {}); await go(p, "plan");
  // A broken plan from a backup doesn't break the screen.
  // Today and tomorrow, whenever the test runs (a fixed date falls out of the plan's window a week later).
  await p.evaluate(async () => { const st = await import("/js/store.js"), d = k => st.dayKey(new Date(Date.now() + k * 864e5)); st.set("plan", { [d(0)]: [{ id: "<img src=x onerror=alert(1)>", serv: "x" }, null, { id: "svickova", serv: 1e9 }], "nonsense": 5, [d(1)]: "x" }); });
  await go(p, "plan");
  ok(p.errs.length === 0 && /Svíčková/.test(await txt(p, ".page")), "a damaged plan is cleaned up, the screen still works " + p.errs.join(" | "));
  await setFeat(p, "plan", false); await go(p, "plan");
  { const nv = await txt(p, ".nav"), pl = !!(await p.$(".page.plan")); ok(!nv.includes("Plán") && !pl, "plan off: no tab, #/plan goes home (" + nv.replace(/\n/g, ",") + " plan:" + pl + ")"); }
  await go(p, "r/svickova");
  ok(!(await p.$("#toplan")), "plan off: no “Do plánu” on a recipe");
  await setFeat(p, "plan", true);

  /* ---------- dinner on time ---------- */
  await go(p, "r/svickova", 500);
  await p.click("#more"); await p.waitForTimeout(250); await p.click("#m-dinner"); await p.waitForTimeout(300);
  // Late in the evening 23:59 today is too close for a long dish, so then aim at 05:00 tomorrow.
  const eat = await p.evaluate(() => new Date().getHours() < 20 ? "23:59" : "05:00");
  await p.fill("#dn-t", eat); await p.dispatchEvent("#dn-t", "change"); await p.waitForTimeout(200);
  const tl = await p.$$eval(".tline li", l => l.map(x => x.innerText));
  const steps = await p.evaluate(async () => (await import("/js/core.js")).byId("svickova").steps.length);
  ok(tl.length === steps + 1 && tl.at(-1).includes(eat), `a timeline with every step and the time to eat (${tl.length} rows)`);
  const times = tl.map(x => x.slice(0, 5));
  ok(times.every((x, i) => !i || x >= times[i - 1] || times[i - 1] > "20:00" && x < "04:00"), "steps come in time order");
  const sch = await p.evaluate(async () => { const d = await import("/js/dinner.js"), r = (await import("/js/core.js")).byId("svickova"); const T = Date.now() + 864e5; const e = d.schedule([{ id: "svickova" }], T); return { mins: (T - e[0].at) / 60000, t: r.t }; });
  ok(Math.abs(sch.mins - sch.t) < 1, `it starts the recipe’s own time ahead (${sch.mins} min)`);
  await p.click("#dn-ok"); await p.waitForTimeout(250);
  ok((await store(p, "dinner"))?.rem?.length >= 1, "reminders are saved");
  await p.evaluate(async () => { const s = await import("/js/store.js"), d = s.get("dinner"); d.rem[0].at = Date.now() - 1000; d.rem[0].done = 0; s.set("dinner", d); });
  await p.waitForTimeout(1600);
  ok(/Čas začít|teď krok/.test(await txt(p, ".toast")), "a reminder that is due shows: " + (await txt(p, ".toast")).split("\n")[0]);
  await p.evaluate(async () => (await import("/js/store.js")).set("dinner", { target: "x", rem: "<b>" }));
  await p.waitForTimeout(1200);
  ok(!(await store(p, "dinner")) && p.errs.length === 0, "broken reminders are dropped quietly");
  await setFeat(p, "dinner", false); await go(p, "r/svickova"); await p.click("#more"); await p.waitForTimeout(200);
  ok(!(await p.$("#m-dinner")), "dinner on time off: not in the menu");
  await p.keyboard.press("Escape"); await setFeat(p, "dinner", true);

  /* ---------- reading aloud and voice commands ---------- */
  await go(p, "r/palacinky", 400);
  await p.click("#cook"); await p.waitForTimeout(400);
  await p.evaluate(() => { window.__said = []; });
  await p.click("#ck-say"); await p.waitForTimeout(100);
  const said = await p.evaluate(() => window.__said[0] || "");
  ok(said.length > 10 && !/°C|½/.test(said), "the speaker button reads the step, units as words: “" + said.slice(0, 60) + "…”");
  await setFeat(p, "voiceAuto", true); await p.evaluate(() => { window.__said = []; });
  await p.click("#ck-next"); await p.waitForTimeout(250);
  ok((await p.evaluate(() => window.__said.length)) === 1, "with “read every step” on, the next step is read by itself");
  ok(!(await p.$("#ck-mic")), "voice commands start off (no microphone button)");
  await setFeat(p, "voiceCmd", true); await go(p, "cook", 400);
  await p.click("#ck-mic"); await p.waitForTimeout(200);
  ok(await p.$eval("#ck-mic", e => e.getAttribute("aria-pressed")) === "true", "the microphone button starts listening");
  const stepNow = async () => (await txt(p, ".ck-k")).match(/\d+/)[0];
  const s0 = await stepNow();
  await p.evaluate(() => window.__hear("Další")); await p.waitForTimeout(300);
  const s1 = await stepNow();
  await p.evaluate(() => window.__hear("zpět prosím")); await p.waitForTimeout(300);
  const s2 = await stepNow();
  ok(+s1 === +s0 + 1 && +s2 === +s0, `“další” and “zpět” move between steps (${s0} → ${s1} → ${s2})`);
  await p.evaluate(() => { window.__said = []; window.__hear("přečti to znovu"); }); await p.waitForTimeout(200);
  ok((await p.evaluate(() => window.__said.length)) === 1, "“znovu” reads the step again");
  await p.evaluate(() => window.__hear("suroviny")); await p.waitForTimeout(300);
  ok(!!(await p.$(".sheet")), "“suroviny” opens the ingredients");
  await p.keyboard.press("Escape"); await p.waitForTimeout(200);
  await p.evaluate(() => window.__hear("blábolení o počasí")); await p.waitForTimeout(200);
  ok(await stepNow() === s0, "anything else is ignored");
  await p.click("#ck-x"); await p.waitForTimeout(300); await p.click("#ck-hide"); await p.waitForTimeout(300);
  ok(!(await p.evaluate(() => window.__rec?.on)), "leaving cooking mode stops listening");
  await setFeat(p, "voice", false); await setFeat(p, "voiceCmd", false); await go(p, "cook", 400);
  ok(!(await p.$("#ck-say")) && !(await p.$("#ck-mic")), "voice off: no speaker or microphone");
  await p.click("#ck-x"); await p.waitForTimeout(250); await p.click("#ck-hide"); await setFeat(p, "voice", true); await setFeat(p, "voiceAuto", false);

  /* ---------- paste a recipe as text ---------- */
  const parse = await p.evaluate(async () => {
    const { parseIngLine, parseRecipe } = await import("/js/paste.js");
    const L = ["200 g hladké mouky", "1/2 lžičky soli", "1½ lžíce oleje", "2 cups flour", "Sůl podle chuti", "3 vejce", "1 kg brambor", "Mouka hladká – 200 g", "• 2 stroužky česneku", "1 dl smetany", "10 dkg cukru", "2 tbsp olive oil", "1 tsp salt", "petrželka na ozdobu"];
    const out = L.map(l => { const g = parseIngLine(l); return `${g.q ?? ""}${g.u}:${g.name}${g.opt ? "?" : ""}`; });
    const r = parseRecipe("Bramboračka\nPro 4 osoby\nČas: 50 minut\n\nSuroviny:\n- 500 g brambor\n- 1 cibule\n- 2 stroužky česneku\n- 1 lžíce majoránky\n- sůl podle chuti\n\nPostup:\n1. Cibuli nakrájej a osmahni na oleji.\n2. Přidej brambory, zalij vodou a vař 20 minut.\n3. Okořeň majoránkou a česnekem.");
    const e = parseRecipe("Best Pancakes\nServes: 4\n\nIngredients\n1 1/2 cups milk\n2 large eggs\n200g flour\n\nInstructions\nWhisk everything together until smooth.\nRest the batter for 10 minutes.\n\nFry in a hot pan, 1 minute per side.");
    return { out, r, e };
  });
  const want = ["200g:hladké mouky", "0.5tsp:soli", "1.5tbsp:oleje", "480ml:flour", "tt:Sůl", "3pc:vejce", "1000g:brambor", "200g:Mouka hladká", "2pc:česneku", "100ml:smetany", "100g:cukru", "2tbsp:olive oil", "1tsp:salt", "g:petrželka?"];
  const bad = want.map((w, i) => parse.out[i] === w ? null : `${w} ≠ ${parse.out[i]}`).filter(Boolean);
  ok(!bad.length, "ingredient lines are read right (14 kinds)" + (bad.length ? ": " + bad.join("; ") : ""));
  ok(parse.r.name === "Bramboračka" && parse.r.s === 4 && parse.r.t === 50 && parse.r.ings.length === 5 && parse.r.steps.length === 3 && parse.r.steps[1].min === 20, "a Czech recipe: name, 4 servings, 50 min, 5 ingredients, 3 steps, a 20-minute timer");
  ok(parse.e.name === "Best Pancakes" && parse.e.s === 4 && parse.e.ings.length === 3 && parse.e.steps.length >= 2 && parse.e.ings[0].q === 360, `an English recipe without numbered steps (${parse.e.ings.length} ingredients, ${parse.e.steps.length} steps)`);
  await go(p, "mine"); await p.click('[data-mt="own"]'); await p.waitForTimeout(200);
  await p.click("#paste-t"); await p.waitForTimeout(300);
  await p.fill("#pa-t", "Palačinky od babičky\nPro 4 osoby\n\nSuroviny\n250 g hladké mouky\n2 vejce\n500 ml mléka\nšpetka soli\n\nPostup\n1. Vše prošlehej do hladkého těsta a nech 10 minut odpočinout.\n2. Na rozpálené pánvi peč tenké palačinky.");
  await p.click("#pa-ok"); await p.waitForTimeout(500);
  const ed = await p.evaluate(() => ({ h: location.hash, name: document.querySelector("#ed-name")?.value, ings: document.querySelectorAll(".edings li").length, steps: document.querySelectorAll(".edsteps li").length, msg: !!document.querySelector(".editor .msg") }));
  ok(ed.h === "#/edit/paste" && ed.name === "Palačinky od babičky" && ed.ings === 4 && ed.steps === 2 && ed.msg, "pasted text opens in the editor, ready to check");
  await p.click("#ed-save"); await p.waitForTimeout(500);
  const kc = parseFloat((await txt(p, ".nk b, .meta .kc")).replace(/\s/g, ""));
  ok(/#\/r\/u-/.test(await p.evaluate(() => location.hash)) && kc > 200, `saved as your recipe, with nutrition worked out (${kc} kcal a serving)`);
  await go(p, "mine"); await p.click('[data-mt="own"]'); await p.waitForTimeout(200);
  await p.click("#paste-t"); await p.waitForTimeout(250); await p.fill("#pa-t", "hello"); await p.click("#pa-ok"); await p.waitForTimeout(300);
  ok(/nenašel/.test(await txt(p, ".toast")), "text with no recipe in it gets a message, not an empty recipe");
  await p.keyboard.press("Escape");
  await p.evaluate(() => navigator.clipboard.writeText("Čaj\n\nSuroviny\n1 sáček čaje\n300 ml vody\n\nPostup\nZalij vodou."));
  await p.click("#paste-t"); await p.waitForTimeout(250);
  if (await p.$("#pa-clip")) { await p.click("#pa-clip"); await p.waitForTimeout(250); ok((await p.$eval("#pa-t", e => e.value)).startsWith("Čaj"), "“paste from clipboard” fills the box"); }
  await p.keyboard.press("Escape");
  const hostile = await p.evaluate(async () => { const { parseRecipe } = await import("/js/paste.js"); const r = parseRecipe("<img src=x onerror=alert(1)>\nSuroviny\n<script>x</script> 2 g\n" + "9".repeat(400) + " g mouky\nPostup\n" + "a".repeat(30000)); return JSON.stringify(r).length; });
  ok(hostile < 25000, "huge or hostile pasted text is cut to size");
  await setFeat(p, "paste", false); await go(p, "mine"); await p.click('[data-mt="own"]'); await p.waitForTimeout(200);
  ok(!(await p.$("#paste-t")), "paste off: no button");
  await setFeat(p, "paste", true);

  /* ---------- photos ---------- */
  const own = await p.evaluate(() => location.hash);
  const ownId = (await p.evaluate(async () => (await import("/js/store.js")).get("own")[0].id));
  await go(p, "edit/" + ownId, 500);
  const [fc] = await Promise.all([p.waitForEvent("filechooser"), p.click("#ed-ph")]);
  await fc.setFiles("icons/icon-512.png"); await p.waitForTimeout(800);
  ok(!!(await p.$(".edphoto img")), "a picked photo shows in the editor");
  await p.click("#ed-save"); await p.waitForTimeout(500);
  const ph = await store(p, "ph:" + ownId);
  ok(ph && ph.big.startsWith("data:image/jpeg") && ph.big.length < 400000 && ph.thumb.length < 40000, `kept small: ${Math.round(ph.big.length / 1024)} KB, thumbnail ${Math.round(ph.thumb.length / 1024)} KB`);
  ok(!!(await p.$(".hero .tile.ph img")), "the recipe shows its photo");
  await go(p, "mine"); await p.click('[data-mt="own"]'); await p.waitForTimeout(200);
  ok(!!(await p.$(".rlist .tile.ph img")), "the list shows the thumbnail");
  await p.evaluate(async id => (await import("/js/store.js")).set("ph:" + id, { big: 'x" onerror="window.__pwn=1', thumb: "javascript:alert(1)" }), ownId);
  await go(p, "r/" + ownId);
  ok(!(await p.$(".tile.ph")) && !(await p.evaluate(() => window.__pwn)), "a forged photo in a backup is not shown or run");
  const backup = await p.evaluate(async () => { const s = await import("/js/store.js"); return s.dump(); });
  ok(Object.keys(backup).some(k => k.startsWith("ph:")), "photos are in the backup");
  await p.evaluate(async ([id, ph]) => { const s = await import("/js/store.js"); s.set("ph:" + id, ph); }, [ownId, ph]);
  await go(p, "r/" + ownId); await p.click("#more"); await p.waitForTimeout(200);
  await p.click("#m-del"); await p.click("#m-del"); await p.waitForTimeout(300);
  ok(!(await store(p, "ph:" + ownId)), "deleting the recipe deletes its photo");
  await p.click(".toast button"); await p.waitForTimeout(300);
  ok(!!(await store(p, "ph:" + ownId)), "…and Undo brings both back");
  await setFeat(p, "photos", false); await go(p, "r/" + ownId);
  ok(!(await p.$(".tile.ph")), "photos off: not shown");
  await go(p, "edit/" + ownId); ok(!(await p.$("#ed-ph")), "photos off: no photo button in the editor");
  await setFeat(p, "photos", true);

  /* ---------- print ---------- */
  await go(p, "r/svickova", 400); await p.click("#more"); await p.waitForTimeout(200); await p.click("#m-print"); await p.waitForTimeout(400);
  const pr = await p.evaluate(() => window.__printed || "");
  ok(/Svíčková/.test(pr) && /Postup/.test(pr) && /panev\.hrot\.org/.test(pr), "a recipe prints with ingredients, steps and the foot");
  await go(p, "r/sachrovy-dort"); await p.selectOption("#pan", "r26"); await p.waitForTimeout(200);
  await p.click("#more"); await p.waitForTimeout(200); await p.click("#m-print"); await p.waitForTimeout(400);
  ok(/26 cm/.test(await p.evaluate(() => window.__printed)), "the print uses the chosen tin");
  await setFeat(p, "print", false); await go(p, "r/svickova"); await p.click("#more"); await p.waitForTimeout(200);
  ok(!(await p.$("#m-print")), "print off: not in the menu"); await p.click("#m-share"); await p.waitForTimeout(250);
  ok(!(await p.$('[data-f="pdf"]')), "print off: no PDF in the share sheet");
  await p.keyboard.press("Escape"); await setFeat(p, "print", true);

  /* ---------- the shopping list: link, QR, print ---------- */
  await go(p, "shop");
  await p.fill("#sh-in", 'kousek <b>sýra</b> " & '); await p.click("#sh-add"); await p.waitForTimeout(200);
  await p.click("#sh-share"); await p.waitForTimeout(300);
  ok(!!(await p.$("#ls-link")) && !!(await p.$("#ls-qr")) && !!(await p.$("#ls-print")), "the list can go as text, link, QR or print");
  await p.click("#ls-qr"); await p.waitForTimeout(800);
  ok(!!(await p.$("#ls-cv")), "a QR code is drawn");
  await p.click("#ls-link"); await p.waitForTimeout(400);
  const link = await p.evaluate(() => navigator.clipboard.readText());
  ok(/^https:\/\/panev\.hrot\.org\/#\/list\/[gj]\./.test(link) && link.length < 3000, `a link that opens the list (${link.length} characters)`);
  await p.keyboard.press("Escape");
  await p.click("#sh-share"); await p.waitForTimeout(250); await p.click("#ls-print"); await p.waitForTimeout(400);
  ok(/Nákupní seznam|Nákup/.test(await p.evaluate(() => window.__printed)), "the list prints");
  const n0 = (await p.$$eval(".srow", l => l.length));
  const q = await start(b);
  await q.goto(link.replace("https://panev.hrot.org/", BASE)); await q.waitForTimeout(600);
  const prev = await txt(q, ".page");
  ok(/poslal nákupní seznam/.test(prev) && /<b>sýra<\/b>/.test(prev), "the other phone sees the list first, any HTML as plain text");
  await q.click("#li-add"); await q.waitForTimeout(400);
  const n1 = await q.$$eval(".srow", l => l.length);
  ok(n1 >= n0 - 1 && n1 > 5, `…and adds it to its own list (${n1} rows)`);
  await q.goto(BASE + "#/list/g.AAAA"); await q.waitForTimeout(400);
  ok(/poškozený/.test(await txt(q, ".page")), "a broken list link says so");
  await q.goto(BASE + "#/list/" + await q.evaluate(async () => (await import("/js/share.js")).encode({ panev: "list", rows: [["x".repeat(500), { a: 1 }], 5, null, ["<img src=x onerror=window.__pwn=1>", "1 kg"]] }))); await q.waitForTimeout(400);
  ok(!(await q.evaluate(() => window.__pwn)) && (await q.$$(".ings li")).length === 2, "a forged list is cut down and shown as text");
  ok(q.errs.length === 0, "no errors on the other phone " + q.errs.join(" | "));
  await setFeat(p, "listShare", false); await setFeat(p, "print", false); await go(p, "shop");
  await p.evaluate(() => { navigator.share = undefined; });
  await p.click("#sh-share"); await p.waitForTimeout(300);
  ok(!(await p.$("#ls-link")) && /zkopírován|Zkopírov|copied/i.test(await txt(p, ".toast")), "both off: sharing is plain text again");
  await setFeat(p, "listShare", true); await setFeat(p, "print", true);

  /* ---------- typeface ---------- */
  await go(p, "settings/look"); await p.click('[data-fn="system"]'); await p.waitForTimeout(200);
  ok(await p.evaluate(() => document.documentElement.dataset.font === "system" && !/Fraunces/.test(getComputedStyle(document.body).fontFamily)), "the phone’s own typeface can be chosen");
  await p.reload(); await p.waitForTimeout(500);
  ok(await p.evaluate(() => document.documentElement.dataset.font) === "system", "…and is there straight away after reload");
  await go(p, "settings/look"); await p.click('[data-fn="panev"]'); await p.waitForTimeout(400);
  const fonts = await p.evaluate(async () => { await document.fonts.ready; return [...document.fonts].filter(f => f.family.includes("Fraunces")).map(f => f.status); });
  ok(fonts.includes("loaded"), "Fraunces loads from the smaller files (" + fonts.join(",") + ")");
  const czech = await p.evaluate(async () => { await document.fonts.load('400 20px Fraunces', "ěščřžýáíéůú"); return document.fonts.check('400 20px Fraunces', "ěščřžýáíéůúďťň"); });
  ok(czech, "Czech letters are in the font");

  /* ---------- nutrition under every dish ---------- */
  await go(p, "");
  ok(!(await p.$(".mac")) && (await p.evaluate(async () => (await import("/js/core.js")).ST.feat.macros)) === false, "nutrition under dishes starts off");
  await go(p, "settings/feats");
  ok(!!(await p.$('[data-ft="macros"]')), "…with its own switch in Settings → Features");
  await p.click('[data-ft="macros"]'); await p.waitForTimeout(200); await go(p, "");
  { const m = await p.$$eval(".hcard .mac", l => l.map(x => x.textContent)); ok(m.length >= 5 && /Bílkoviny \d/.test(m[0]) && /Sacharidy/.test(m[0]) && /Tuky/.test(m[0]) && /Cukry/.test(m[0]) && /Vláknina/.test(m[0]) && /Sůl/.test(m[0]), `on: every dish on Home shows its nutrition (${m.length}: ${m[0]})`); }
  await go(p, "plan");
  ok((await p.$$(".plist .mac")).length >= 1, "…and in the plan");
  await p.click(".pday [data-add]"); await p.waitForTimeout(300); await p.fill("#pa-q", "žampiony"); await p.waitForTimeout(350);
  ok((await p.$$("#pa-l .mac")).length >= 5, "…and in search results"); await p.keyboard.press("Escape"); await p.waitForTimeout(300);
  await go(p, "mine"); await p.waitForTimeout(200);
  { const pp = await p.evaluate(async () => (await import("/js/core.js")).byId("svickova").per.p);
    await p.evaluate(async () => { const c = await import("/js/core.js"); if (!c.isFav("svickova")) c.toggleFav("svickova"); });
    await go(p, "mine"); await p.click('[data-mt="fav"]').catch(() => {}); await p.waitForTimeout(200);
    const row = await p.$$eval(".rrow .mac", l => l.map(x => x.textContent));
    ok(row.length >= 1 && row.some(x => x.includes(String(Math.round(pp)))), `…and in lists, with the recipe’s own numbers (${row[0] || "none"})`); }
  await go(p, "");
  ok(await p.evaluate(() => document.documentElement.scrollWidth - innerWidth) <= 0, "nothing sticks out sideways with it on");
  await setFeat(p, "macros", false); await go(p, ""); ok(!(await p.$(".mac")), "off again: gone");

  /* ---------- English ---------- */
  const e = await start(b, "en");
  await go(e, ""); ok(/In season now/.test(await txt(e, ".season")), "English: the season row");
  await go(e, "plan"); ok(/This week/.test(await txt(e, ".wknav")), "English: the plan");
  await go(e, "settings/feats"); ok(/Features/.test(await txt(e, ".settings")) && !!(await e.$(".feats [data-ft]")), "English: the features page");
  ok(e.errs.length === 0, "no errors in English " + e.errs.join(" | "));

  ok(p.errs.length === 0, "no script errors " + p.errs.join(" | "));
  await b.close();
  console.log(fails ? `${fails} FAILED` : "ALL OK");
  process.exit(fails ? 1 : 0);
})();
