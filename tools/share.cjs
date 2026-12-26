// Sharing a recipe in every format and opening it on another phone. Start a static server first:
//   python3 -m http.server 8765    then    node tools/share.cjs [screenshot folder]
const { chromium, devices } = require("playwright");
const noLive = async c => require("./nolive.cjs")(await c);
const fs = require("fs");
const BASE = process.env.BASE || "http://localhost:8765/";
const SHOTS = process.argv[2] || "";
let fails = 0;
const ok = (c, m) => { console.log((c ? "✓ " : "✗ ") + m); if (!c) fails++; };

async function phone(b) {
  const ctx = await noLive(b.newContext({ ...devices["Pixel 7"], locale: "cs-CZ", permissions: ["clipboard-read", "clipboard-write"], acceptDownloads: true }));
  // Never send test edits to the real community server.
  await ctx.route(/workers\.dev/, r => r.abort());
  const p = await ctx.newPage();
  p.errs = [];
  p.on("console", m => { if (m.type() === "error" && !/workers\.dev|ERR_FAILED/.test(m.text())) p.errs.push(m.text()); });
  p.on("pageerror", e => p.errs.push("PAGEERROR " + e.message));
  return p;
}
async function onboard(p) {
  for (let i = 0; i < 12; i++) {
    if (await p.$(".page.mine, .page.home, .page.detail, .nav")) break;
    const b = await p.$("#ob-next") || await p.$("#ob-skip");
    if (!b) break;
    await b.click(); await p.waitForTimeout(250);
  }
}
const clip = p => p.evaluate(() => navigator.clipboard.readText());

(async () => {
  const b = await chromium.launch();
  const p = await phone(b);
  const shot = async n => SHOTS && p.screenshot({ path: `${SHOTS}/${n}.png` });
  await p.goto(BASE); await p.waitForTimeout(3300); await onboard(p);
  const id = await p.evaluate(async () => (await import("./js/recipes.js")).LIB.find(r => r.ings.length > 6).id);
  await p.goto(BASE + "#/r/" + id); await p.waitForTimeout(400);

  // The ingredient checklist: no tick until ticked.
  const stroke = () => p.evaluate(() => getComputedStyle(document.querySelector(".ings li .ck svg")).stroke);
  ok(/rgba\(0, 0, 0, 0\)|transparent/.test(await stroke()), "unticked ingredient shows no tick");
  await p.click(".ings li [data-tk]"); await p.waitForTimeout(100);
  ok(!/rgba\(0, 0, 0, 0\)|transparent/.test(await stroke()), "ticked ingredient shows the tick");
  await p.click(".ings li [data-tk]");

  // A copy made your way, then the share sheet offers both versions.
  await p.goto(BASE + "#/edit/copy:" + id); await p.waitForTimeout(300);
  await p.fill("#ed-name", "Moje testovací verze");
  await p.click("#ed-save"); await p.waitForTimeout(400);
  const mineId = await p.evaluate(() => location.hash.split("/")[2]);
  ok(mineId.startsWith("u-"), "copy saved");
  await p.click("#share"); await p.waitForTimeout(300); await shot("s1-sheet");
  const pills = await p.$$eval("#sv-v [data-v]", a => a.map(x => [x.textContent, x.getAttribute("aria-pressed")]));
  ok(pills.length === 2 && pills[1][1] === "true", "versions offered, yours picked: " + JSON.stringify(pills));
  ok((await p.$$(".shrow")).length === 6, "six formats");

  await p.click('[data-c="link"]'); await p.waitForTimeout(200);
  const link = await clip(p);
  ok(/^https:\/\/panev\.hrot\.org\/#\/import\/g\./.test(link), "your version travels whole: " + link.length + " chars");
  await p.click('[data-v="0"]'); await p.click('[data-c="link"]'); await p.waitForTimeout(200);
  ok(await clip(p) === "https://panev.hrot.org/#/r/" + id, "the original is a short link");
  await p.click('[data-v="1"]');

  await p.click('[data-c="text"]'); await p.waitForTimeout(200);
  const text = await clip(p);
  ok(text.startsWith("Moje testovací verze") && text.includes("Suroviny:") && text.includes("Postup:"), "plain text");
  await p.click('[data-c="md"]'); await p.waitForTimeout(200);
  const md = await clip(p);
  ok(md.startsWith("# Moje testovací verze") && md.includes("## Suroviny") && /\n- \*\*/.test(md), "markdown");

  const dl = async sel => { const [d] = await Promise.all([p.waitForEvent("download"), p.click(sel)]); const f = await d.path(); return { name: d.suggestedFilename(), f }; };
  const img = await dl('[data-f="img"]');
  ok(/\.png$/.test(img.name) && fs.statSync(img.f).size > 20000, "picture " + img.name + " " + fs.statSync(img.f).size + " B");
  if (SHOTS) fs.copyFileSync(img.f, `${SHOTS}/s2-card.png`);
  const mdf = await dl('[data-f="md"]'); ok(/\.md$/.test(mdf.name), "markdown file " + mdf.name);
  const js = await dl('[data-f="file"]'); ok(/\.panev\.json$/.test(js.name), "panev file " + js.name);
  const raw = JSON.parse(fs.readFileSync(js.f, "utf8"));
  ok(raw.panev === 1 && raw.recipe.from === id && raw.recipe.i.length > 5, "file holds the recipe and where it came from");

  await p.evaluate(() => { window.print = () => {}; });
  await p.click('[data-f="pdf"]'); await p.waitForTimeout(300);
  ok(!!(await p.$("#printout h1")), "print view built");
  await p.emulateMedia({ media: "print" });
  if (SHOTS) await p.screenshot({ path: `${SHOTS}/s3-print.png`, fullPage: true });
  await p.emulateMedia({ media: "screen" });
  await p.evaluate(() => dispatchEvent(new Event("afterprint")));

  // Someone else opens the link: setup first, then the recipe, saved to their recipes.
  const q = await phone(b);
  await q.goto(link.replace("https://panev.hrot.org/", BASE)); await q.waitForTimeout(3300);
  ok(!!(await q.$("#ob-next")), "a new phone does the setup first");
  await onboard(q); await q.waitForTimeout(300);
  if (SHOTS) await q.screenshot({ path: `${SHOTS}/s4-import.png` });
  const it = await q.evaluate(() => document.querySelector("#app").innerText);
  ok(it.includes("Někdo ti poslal recept") && it.includes("Moje testovací verze"), "then the shared recipe");
  await q.click("#imp-save"); await q.waitForTimeout(400);
  const own = await q.evaluate(async () => (await import("./js/core.js")).ownRaw());
  ok(own.length === 1 && own[0].n[0] === "Moje testovací verze" && own[0].from === id, "saved to their recipes");
  ok(/#\/r\/u-/.test(q.url()), "and opened");

  // A file picked from the phone opens the same way.
  await q.goto(BASE + "#/mine"); await q.waitForTimeout(200);
  await q.click('[data-mt="own"]'); await q.waitForTimeout(200);
  const [fc] = await Promise.all([q.waitForEvent("filechooser"), q.click("#imp-file")]);
  await fc.setFiles(js.f); await q.waitForTimeout(500);
  ok((await q.evaluate(() => document.querySelector("#app").innerText)).includes("Někdo ti poslal recept"), "a recipe file opens as a preview");

  // A broken link says so.
  await q.goto(BASE + "#/import/g.AAAA"); await q.waitForTimeout(300);
  ok((await q.evaluate(() => document.querySelector("#app").innerText)).includes("poškozený"), "broken link is reported");

  ok(!p.errs.length && !q.errs.length, "no console errors " + [...p.errs, ...q.errs].join(" | "));
  await b.close();
  console.log(fails ? `${fails} FAILED` : "ALL OK");
  process.exit(fails ? 1 : 0);
})();
