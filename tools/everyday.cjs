// Everyday things from 1.21.0: the bar is on every screen, a second tap on Recipes clears the search, cooking can be
// ended for good, favourites by course, an adjusted recipe keeps its place in favourites, a removed ingredient leaves
// the steps too, and an optional food (feta) stays with the main ingredients. Run with the app on :8765.
const { chromium } = require("playwright");
const noLive = async c => require("./nolive.cjs")(await c);
const BASE = process.env.BASE || "http://localhost:8765/";
let fails = 0; const ok = (c, m) => { console.log((c ? "✓ " : "✗ ") + m); if (!c) fails++; };
(async () => {
  const b = await chromium.launch();
  const ctx = await noLive(b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: "cs-CZ", reducedMotion: "reduce",
    userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1" }));
  const p = await ctx.newPage(), errs = [];
  p.on("pageerror", e => errs.push(e.message)); p.on("console", m => m.type() === "error" && !/favicon|ERR_|Failed to load resource/.test(m.text()) && errs.push(m.text()));
  await p.goto(BASE); await p.waitForTimeout(3300);
  for (let i = 0; i < 9; i++) { const n = await p.$("#ob-next") || await p.$("#ob-skip"); if (!n) break; await n.click(); await p.waitForTimeout(120); }
  if (await p.$("#ob-later")) await p.click("#ob-later");
  await p.waitForTimeout(300);
  const S = (k, v) => p.evaluate(async ([k, v]) => { const s = await import("/js/store.js"); if (v === undefined) return s.get(k, null); s.set(k, v); }, [k, v]);

  /* the bar everywhere */
  for (const h of ["#/r/svickova", "#/edit/copy:svickova", "#/r/neexistuje"]) { await p.goto(BASE + h); await p.waitForTimeout(350); ok(await p.isVisible(".nav"), "the bottom bar shows on " + h); }
  await p.goto(BASE + "#/r/svickova"); await p.waitForTimeout(300); await p.evaluate(() => scrollTo(0, 99999)); await p.waitForTimeout(200);
  { const [last, nav] = await p.evaluate(() => [document.querySelector(".page .src").getBoundingClientRect().bottom, document.querySelector(".nav").getBoundingClientRect().top]); ok(last <= nav, `the end of a recipe isn't hidden behind the bar (${Math.round(last)} ≤ ${Math.round(nav)})`); }
  await p.click('.nav a[href="#/mine"]'); await p.waitForTimeout(300);
  ok(await p.evaluate(() => location.hash) === "#/mine", "from a recipe, the bar goes straight to My recipes");

  /* the bar: from another tab back to where you were, a tap on the tab you're in goes to its start */
  {
    const tap = async k => { await p.click(`.nav a[data-tab="${k}"]`); await p.waitForTimeout(400); }, at = () => p.evaluate(() => location.hash || "#/");
    const mt = () => p.evaluate(() => document.querySelector('[data-mt][aria-selected="true"]')?.dataset.mt), lit = () => p.evaluate(() => document.querySelector(".nav a.on")?.dataset.tab);
    await S("cooked", { svickova: ["2026-12-01"], brownies: ["2026-12-02"] }); await p.goto(BASE + "#/mine"); await p.waitForTimeout(400);
    await p.click('[data-mt="noted"]'); await tap("plan"); await tap("mine");
    ok(await mt() === "noted", "Mine left on With a note, back from Plan: still there");
    await tap("mine"); ok(await mt() === "fav", "a second tap on Mine: Favourites");
    await p.click('[data-mt="noted"]'); await p.click(".rlist a"); await p.waitForTimeout(400); const rec = await at();
    ok(rec.startsWith("#/r/") && await lit() === "mine", "a recipe opened from Mine keeps Mine lit");
    await tap("shop"); await tap("mine"); ok(await at() === rec, "the open recipe is still there after a look at the shopping list");
    await p.click("#back"); await p.waitForTimeout(400); ok(await at() === "#/mine" && await mt() === "noted", "its back arrow stays in Mine, on With a note");
    await p.click(".rlist a"); await p.waitForTimeout(400); await tap("mine"); ok(await at() === "#/mine" && await mt() === "noted", "a tap on Mine from its recipe: the list");
    await tap("mine"); ok(await mt() === "fav", "…and another one: Favourites");
    await tap("plan"); const w = () => p.textContent(".wknav b"), now = await w(); await p.click("#wk-n"); const next = await w(); await tap("home"); await tap("plan"); ok(next !== now && await w() === next, "Plan stays on the week you were looking at");
    await tap("plan"); ok(await w() === now, "a tap on Plan again: this week");
    await p.goto(BASE + "#/settings/feats"); await p.waitForTimeout(400); await p.evaluate(() => scrollTo(0, 500)); await tap("shop"); await tap("settings");
    const y = await p.evaluate(() => scrollY); ok(await at() === "#/settings/feats" && Math.abs(y - 500) < 5, "Settings come back on the same page and place " + y);
    await tap("settings"); ok(await at() === "#/settings", "a tap on Settings again: its main page");
    await tap("home"); await tap("home"); if (await at() !== "#/") await tap("home"); await p.fill("#q", "polévka"); await p.waitForTimeout(500); await p.click(".rlist a"); await p.waitForTimeout(400);
    await tap("home"); ok(await at() === "#/" && await p.inputValue("#q") === "polévka", "a tap on Recipes from a recipe: back to the search");
    await S("cooked", {}); await p.goto(BASE + "#/r/svickova"); await p.waitForTimeout(300);
  }

  /* a note: its own Save button, and the recipe shows up in Mine under With a note */
  {
    const keepN = await S("notes"), keepR = await S("rates");
    await S("notes", { shakshuka: "Starší poznámka" }); await S("rates", { brownies: 4 }); await S("cooked", { svickova: ["2026-12-01"], brownies: ["2026-12-02"] });
    await p.goto(BASE + "#/"); await p.goto(BASE + "#/r/svickova"); await p.waitForTimeout(400);
    ok(await p.$$eval(".card.mine button:not([data-rt])", l => l.length) === 1 && /Uložit/.test(await p.innerText("#note-ok")), "under the note there's one button: Save");
    await p.fill("#note", "Víc smetany <b>x</b>"); await p.evaluate(() => document.querySelector('[data-rt="5"]').click()); await p.waitForTimeout(300);
    ok(await p.inputValue("#note") === "Víc smetany <b>x</b>" && (await S("rates")).svickova === 5, "stars given while writing don't lose the note");
    await p.fill("#note", "Víc smetany <b>y</b>"); await p.click("#note-ok"); await p.waitForTimeout(300);
    ok((await S("notes")).svickova === "Víc smetany <b>y</b>" && /Uloženo/.test(await p.innerText("#note-ok")) && /S poznámkou/.test(await p.innerText(".toast")), "Save keeps it and says where it is");
    for (const th of ["light", "dark"]) {
      const [bg, fg] = await p.evaluate(th => { const h = document.documentElement, was = h.dataset.theme; h.dataset.theme = th; const c = getComputedStyle(document.querySelector(".toast")), r = [c.backgroundColor, c.color]; h.dataset.theme = was; return r.map(x => x.match(/\d+/g).slice(0, 3).reduce((a, b) => a + +b, 0)); }, th);
      ok(fg - bg > 400, `a message above the bar is light text on dark, ${th} look (${fg} on ${bg})`);
    }
    await p.click("#note-go"); await p.waitForTimeout(400);
    ok(await p.evaluate(() => location.hash) === "#/mine" && (await p.$$("[data-mt]")).length === 3 && await p.getAttribute('[data-mt="noted"]', "aria-selected") === "true", "the link opens Mine on With a note, one of three");
    const ids = await p.$$eval(".rlist", l => l.map(u => [...u.querySelectorAll("a")].map(a => a.getAttribute("href").slice(4)).join()));
    ok(ids.join("|") === "svickova,shakshuka|brownies", "newest note first, then cooked and rated without a note " + ids.join("|"));
    ok(/Víc smetany <b>y<\/b>/.test(await p.innerText(".rlist .ntx")), "the note shows in the list, as plain text");
    await p.goto(BASE + "#/r/svickova"); await p.waitForTimeout(400); await p.fill("#note", "bez tlačítka"); await p.click("#back"); await p.waitForTimeout(500);
    ok((await S("notes")).svickova === "bez tlačítka", "leaving without Save doesn't lose the note");
    await p.goto(BASE + "#/r/svickova"); await p.waitForTimeout(400); await p.fill("#note", ""); await p.click("#note-ok"); await p.waitForTimeout(300);
    ok(!(await S("notes")).svickova && /smazána/.test(await p.innerText(".toast")), "an emptied note is deleted");
    const long = "Dlouhá poznámka o tom, jak to příště udělat líp a na co si dát pozor. ".repeat(6).trim() + "\nNový řádek", fits = q => p.$$eval(q, l => l.every(e => e.scrollHeight <= e.clientHeight + 1));
    const h0 = (await (await p.$("#note")).boundingBox()).height; await p.fill("#note", long); await p.waitForTimeout(200);
    ok(await fits("#note") && (await (await p.$("#note")).boundingBox()).height > h0 + 100, "a long note: the box grows, no line is hidden");
    await p.setViewportSize({ width: 320, height: 700 }); await p.waitForTimeout(300); ok(await fits("#note"), "…on a narrower screen too"); await p.setViewportSize({ width: 390, height: 844 });
    await p.click("#note-ok"); await p.click("#note-go"); await p.waitForTimeout(400);
    ok(!await fits(".ntx") && await p.isVisible('[data-nt="svickova"]') && !await p.isVisible('[data-nt="shakshuka"]'), "in the list a long note is shortened and has a button, a short one hasn't");
    await p.click('[data-nt="svickova"]'); await p.waitForTimeout(200); ok(await fits(".ntx") && /Nový řádek/.test(await p.innerText(".ntx")) && /Sbalit/.test(await p.innerText('[data-nt="svickova"]')), "the button shows all of it");
    await p.click('[data-nt="svickova"]'); await p.waitForTimeout(200); ok(!await fits(".ntx"), "…and shortens it again");
    await p.goto(BASE + "#/edit/copy:svickova"); await p.waitForTimeout(500); ok(await fits(".st-t"), "steps in the editor are shown whole");
    await S("notes", keepN || {}); await S("rates", keepR || {}); await S("cooked", {});
    await p.goto(BASE + "#/mine"); await p.waitForTimeout(300); await p.click('[data-mt="fav"]');
  }

  /* an old message never shows up again when a window opens (the support window used to flash the last "Saved") */
  {
    const seen = async (wait, undo, open) => { await p.goto(BASE + "#/settings"); await p.waitForTimeout(400);
      return p.evaluate(async ([wait, undo, open]) => {
        const m = await import("/js/core.js"), z = ms => new Promise(r => setTimeout(r, ms));
        m.toast("Uloženo", undo ? () => {} : null); await z(wait);
        if (open) document.querySelector("[data-support]").click();
        const from = performance.now(); let hits = 0;
        while (performance.now() - from < 700) { await new Promise(requestAnimationFrame); const e = document.querySelector(".toast"), b = e.getBoundingClientRect();
          if (performance.now() - from > (wait > 4000 ? 0 : 400) && getComputedStyle(e).visibility === "visible" && b.bottom > 0 && b.top < innerHeight) hits++; }
        if (open) { m.closeSheet(); await z(400); } return hits; }, [wait, undo, open]); };
    ok(await seen(600, false, false) > 0, "a message shows");
    ok(await seen(4500, false, true) === 0, "a message that has gone stays gone when the support window opens");
    ok(await seen(600, false, true) === 0, "a plain message still on screen leaves when a window opens");
    ok(await seen(600, true, true) > 0, "a message with Undo stays, above the window");
  }

  /* a second tap on Recipes clears search and filters */
  await p.goto(BASE + "#/"); await p.waitForTimeout(300);
  await p.fill("#q", "polévka"); await p.waitForTimeout(500);
  await p.evaluate(async () => { const h = await import("/js/home.js"); h.H.F.time = 30; h.H.chip = "quick"; });
  await p.click('.nav a[href="#/"]'); await p.waitForTimeout(400);
  const st = await p.evaluate(async () => { const h = await import("/js/home.js"); return { q: h.H.q, chip: h.H.chip, time: h.H.F.time, val: document.querySelector("#q").value }; });
  ok(!st.q && !st.val && st.chip === "foryou" && !st.time, "a second tap on Recipes clears the search, quick picks and filters " + JSON.stringify(st));
  ok(!!(await p.$(".rowsec")), "…and the main screen with its rows is back");

  /* cooking: end for good */
  await p.goto(BASE + "#/r/svickova"); await p.waitForTimeout(300); await p.click("#cook"); await p.waitForTimeout(300);
  await p.click("#ck-x"); await p.waitForTimeout(300);
  ok(!!(await p.$("#ck-end")) && !!(await p.$("#ck-hide")), "the cross asks: end cooking, or just put it aside");
  await p.click("#ck-hide"); await p.waitForTimeout(300); await p.goto(BASE + "#/"); await p.waitForTimeout(400);
  ok(!!(await p.$(".cookbar")), "put aside: it waits at the top of Home");
  await p.click("#cook-end"); await p.waitForTimeout(300);
  ok(!(await p.$(".cookbar")) && !(await S("cook")), "the × on that bar ends cooking: gone from Home");
  await p.click(".toast button"); await p.waitForTimeout(400);
  ok(!!(await p.$(".cookbar")), "…and Undo brings it back");
  await p.goto(BASE + "#/cook"); await p.waitForTimeout(300); await p.click("#ck-x"); await p.waitForTimeout(250); await p.click("#ck-end"); await p.waitForTimeout(300);
  ok(!(await S("cook")), "End cooking in the cooking screen ends it");
  await p.goto(BASE + "#/"); await p.waitForTimeout(300); ok(!(await p.$(".cookbar")), "…and Home has no cooking bar");
  ok(!Object.keys((await S("cooked")) || {}).includes("svickova"), "ending isn't counted as cooked");

  /* favourites by course */
  await S("favs", ["svickova", "gulasova-polevka", "brownies", "kulajda"]);
  await p.goto(BASE + "#/mine"); await p.waitForTimeout(400);
  const heads = await p.$$eval(".fvh", l => l.map(x => x.textContent));
  ok(heads[0] === "Hlavní jídla" && heads.includes("Polévky") && heads.includes("Pečení"), "favourites come by course, mains first: " + heads.join(", "));
  await p.click('[data-fg="soup"]'); await p.waitForTimeout(300);
  ok(!(await p.$$eval(".fvh", l => l.map(x => x.textContent))).includes("Polévky") && (await p.$$eval(".rrow", l => l.length)) === 2, "a tap on Polévky hides the soups");
  await p.reload(); await p.waitForTimeout(1200); await p.goto(BASE + "#/mine"); await p.waitForTimeout(300);
  ok(await p.getAttribute('[data-fg="soup"]', "aria-pressed") === "false", "…and it stays hidden after reload");
  await p.click('[data-fg="soup"]'); await p.waitForTimeout(200);
  await p.evaluate(async () => { const c = await import("/js/core.js"); c.ST.feat.favGroups = false; c.saveST(); });
  await p.goto(BASE + "#/"); await p.goto(BASE + "#/mine"); await p.waitForTimeout(300);
  ok(!(await p.$(".fgchips")) && (await p.$$eval(".rrow", l => l.length)) === 4, "switched off: one plain list");
  await p.evaluate(async () => { const c = await import("/js/core.js"); c.ST.feat.favGroups = true; c.saveST(); });

  /* an adjusted favourite keeps its place, one entry; a removed ingredient leaves the steps */
  await p.goto(BASE + "#/r/arrabbiata"); await p.waitForTimeout(300);
  await S("favs", ["svickova", "arrabbiata", "brownies"]);
  await p.goto(BASE + "#/edit/copy:arrabbiata"); await p.waitForTimeout(400);
  const idx = await p.$$eval(".ing-n", l => l.findIndex(x => /chilli/i.test(x.value)));
  ok(idx >= 0, "the copy has chilli");
  await p.click(`[data-rmi="${idx}"]`); await p.waitForTimeout(300);
  const steps = await p.$$eval(".st-t", l => l.map(x => x.value));
  ok(!steps.some(s => /chilli/i.test(s)) && steps.some(s => /česnek\./.test(s)), "chilli is gone from the steps too: " + steps.find(s => /česnek/.test(s)));
  ok(/Odebráno i z kroku/.test(await p.innerText(".toast")), "…and a note says so, with Undo");
  await p.click("#ed-save"); await p.waitForTimeout(500);
  const favs = await S("favs"), vid = await p.evaluate(() => location.hash.slice(4));
  ok(favs.length === 3 && favs[1] === vid && !favs.includes("arrabbiata"), "in favourites it's still one entry, in the same place, now your version " + JSON.stringify(favs));
  ok(await p.getAttribute("#fav", "aria-pressed") === "true", "your version shows the heart filled");
  await p.goto(BASE + "#/mine"); await p.waitForTimeout(300);
  ok((await p.$$eval(".rrow", l => l.filter(x => /Arrabbiata/i.test(x.textContent)).length)) === 1, "My recipes → favourites lists it once");
  ok(await p.evaluate(async id => { const c = await import("/js/core.js"); const a = c.allRecipes(); return !a.some(r => r.id === "arrabbiata") && a.some(r => r.id === id); }, vid), "search and Home show your version in place of the original");
  await p.goto(BASE + "#/r/arrabbiata"); await p.waitForTimeout(300);
  ok(!!(await p.$(".verhas")), "the original says you have your own version, with a link");
  await p.click("#adjust2"); await p.waitForTimeout(300);
  ok(await p.evaluate(() => location.hash) === "#/edit/" + vid, "adjusting the original again opens your version, no second copy");
  await p.goto(BASE + "#/r/" + vid); await p.waitForTimeout(300);
  await p.click("#more"); await p.waitForTimeout(250); await p.click("#m-del"); await p.click("#m-del"); await p.waitForTimeout(300);
  ok((await S("favs"))[1] === "arrabbiata", "deleting your version puts the original back in favourites");

  /* a step where it's the only thing is marked */
  await p.goto(BASE + "#/edit/copy:pad-kra-pao"); await p.waitForTimeout(400);
  { const i = await p.$$eval(".ing-n", l => l.findIndex(x => /chilli/i.test(x.value))); if (i >= 0) { await p.click(`[data-rmi="${i}"]`); await p.waitForTimeout(300); const st2 = await p.$$eval(".st-t", l => l.map(x => x.value)); ok(st2.every(s => !/chilli/i.test(s)) || (await p.$$(".edsteps li.mark")).length > 0, "a step that still names it is marked: " + (await p.$$eval(".edsteps li.mark .st-t", l => l.map(x => x.value).join(" | ")))); } }
  await p.click("#ed-x"); await p.waitForTimeout(300);

  /* feta: an optional food stays with the main ingredients */
  const feta = await p.evaluate(async () => { const r = (await import("/js/recipes.js")).LIB.find(r => r.ings.some(g => g.opt && g.f === "feta")); return r?.id; });
  if (feta) {
    await p.goto(BASE + "#/r/" + feta); await p.waitForTimeout(300);
    const where = await p.evaluate(() => { const uls = [...document.querySelectorAll(".ingsec .ings")]; return uls.findIndex(u => /feta/i.test(u.innerText)); });
    ok(where === 0, `${feta}: optional feta is with the main ingredients, not under seasoning`);
  } else ok(true, "no recipe with optional feta");
  await p.goto(BASE + "#/settings/feats"); await p.waitForTimeout(300);
  ok(!!(await p.$('[data-ft="favGroups"]')) && !!(await p.$('[data-ft="stepClean"]')), "both have a switch in Settings → Features");
  ok(!errs.length, "no errors " + errs.join(" | "));
  await b.close(); console.log(fails ? `${fails} FAILED` : "ALL OK"); process.exit(fails ? 1 : 0);
})();
