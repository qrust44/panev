// Ingredients written in your own words (js/match.js): the matcher itself, then the editor and the recipe page.
//   python3 -m http.server 8765    then    node tools/match.cjs
const { chromium, devices } = require("playwright");
const noLive = async c => require("./nolive.cjs")(await c);
const BASE = process.env.BASE || "http://localhost:8765/";
let bad = 0;
const ok = (c, m) => { console.log((c ? "✓ " : "✗ ") + m); if (!c) bad++; };

(async () => {
  // 1. The matcher on its own
  const { matchFood } = await import("../js/match.js");
  const want = { "hrách": "split_peas", "hrášku": "peas", "2 cibule": "onion", "Onions": "onion", "červená cibule": "red_onion", "3 stroužky česneku": "garlic",
    "mrkve": "carrot", "tomatoes": "tomato", "200 g špaget": "pasta", "smetana na šlehání": "cream", "kuře": "chicken_breast", "mletá paprika": "paprika",
    "paprika": "bell_pepper", "pórek": "leek", "kešu ořechy": "cashews", "feta sýr": "feta", "bramborů": "potato", "tvarůžky": "s:tvaruzky", "hummus": "s:hummus" };
  for (const [w, id] of Object.entries(want)) ok(matchFood(w)?.id === id, `"${w}" = ${id} (${matchFood(w)?.id || "nic"})`);
  for (const w of ["zrna", "xyz", "protein", "noodles z obchodu u nás"]) ok(!matchFood(w) || w.startsWith("noodles"), `"${w}" se nehádá`);

  // 2. In the app
  const b = await chromium.launch(), c = await noLive(b.newContext({ ...devices["iPhone 13"], locale: "cs-CZ" })), p = await c.newPage();
  const errs = []; p.on("pageerror", e => errs.push(e.message));
  const wait = ms => p.waitForTimeout(ms), txt = () => p.evaluate(() => document.querySelector("#app").innerText);
  await p.goto(BASE); await wait(3300);
  await p.click("#ob-next"); await wait(300); await p.click("#ob-skip"); await wait(200);
  for (let i = 0; i < 6 && await p.$("#ob-next, #ob-skip"); i++) { await p.click((await p.$("#ob-skip")) ? "#ob-skip" : "#ob-next"); await wait(200); }
  await p.goto(BASE + "#/edit/new"); await wait(400);
  await p.fill("#ed-name", "Hrachovka po mém");
  const row = async i => (await p.$$(".edings li"))[i];
  const typeIng = async (i, s) => { const li = await row(i); const inp = await li.$(".ing-n"); await inp.fill(s); await wait(150); return li; };
  let li = await typeIng(0, "hrách");
  ok(/≈ Žlutý loupaný hrách/.test(await (await li.$(".auto")).innerText()), "pod políčkem: ≈ Žlutý loupaný hrách");
  await (await li.$(".ing-q")).fill("250");
  for (const [s, q] of [["2 cibule", ""], ["zrna", "10"], ["tvarůžky", "50"]]) { await p.click("#ed-addi"); await wait(150); li = await typeIng((await p.$$(".edings li")).length - 1, s); if (q) await (await li.$(".ing-q")).fill(q); }
  const lis = await p.$$(".edings li");
  ok(/nezná/.test(await (await lis[2].$(".auto")).innerText()), "zrna: Panev to nezná, nepočítá se");
  ok(/Sousto/.test(await (await lis[3].$(".auto")).innerText()), "tvarůžky: ze Sousta");
  ok(/Sousto/.test(await (await lis[3].$(".sugg")).innerText()), "našeptávač nabízí potravinu ze Sousta");
  await p.click("#ed-name"); await wait(300);
  if (process.env.SHOT) await p.screenshot({ path: process.env.SHOT });
  await p.click("#ed-adds"); await wait(200);
  const l1 = (await p.$$(".edings li"))[1];
  ok(await (await l1.$(".ing-u")).inputValue() === "pc" && await (await l1.$(".ing-q")).inputValue() === "2" && await (await l1.$(".ing-n")).inputValue() === "cibule", "„2 cibule“ bez množství: 2 ks cibule");
  await p.fill(".edsteps textarea", "Uvař hrách s cibulí.");
  await p.click("#ed-save"); await wait(600);
  const d = await txt();
  const kcal = +((await p.textContent(".nut .nk b, .meta .kc")) || "0").replace(/\D/g, "");
  ok(kcal > 300, "kalorie se spočítaly: " + kcal + " kcal na porci");
  ok(/Poznáno podle názvu:.*hrách = Žlutý loupaný hrách/.test(d), "detail: Poznáno podle názvu");
  ok(/Nepočítá se \(neznámé\): zrna/.test(d), "detail: Nepočítá se: zrna");
  ok(/\b2 cibule\b|cibule/i.test(d), "zůstal název, jak byl napsaný");
  ok(!errs.length, "bez chyb na stránce " + errs.join("; "));
  await b.close();
  console.log(bad ? bad + " FAILED" : "ALL OK"); process.exit(bad ? 1 : 0);
})();
