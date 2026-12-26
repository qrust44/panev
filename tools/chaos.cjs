// Crash test: someone who doesn't know the app and tries to break it. Random taps on anything that can be tapped,
// nonsense typed into every field, odd addresses (#/r/%E0, #/edit/<script>…), back and forward, rotating the phone,
// going offline, reloading in the middle of things, Escape and Enter mashing, and stored data scrambled to wrong types.
// After every step: no uncaught error, the page isn't empty, nothing sticks out sideways, and no "undefined", "NaN"
// or "[object Object]" on screen. Every request to another site is answered offline-style, so nothing leaves.
// Run with the app served on 8765: node tools/chaos.cjs [steps per run, default 300] [seed]
const { chromium } = require("playwright");
const noLive = async c => require("./nolive.cjs")(await c);
const STEPS = +process.argv[2] || 300, SEED0 = +process.argv[3] || 1;
const BASE = "http://localhost:8765/";
const UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1";
const NASTY = ["", " ", "<img src=x onerror=alert(1)>", "\"'><script>alert(1)</script>", "%E0%A4%A", "../../etc/passwd", "😀🍳🔥".repeat(30),
  "a".repeat(5000), "-1", "0", "1e309", "NaN", "Infinity", "-0", "99999999999", "3,5", "½", "  česnek  ", "ŘÍZEK", "null", "undefined",
  "{\"a\":1}", "\u202Eevil", "\u0000\u0001", "javascript:alert(1)", "#/r/x", "SELECT * FROM x;--", "\n\n\n", "تجربة", "漢字テスト"];
const HASHES = ["#/", "#/r/%E0", "#/r/%", "#/r/<script>", "#/r/", "#/r/neexistuje", "#/r/../../", "#/edit/%E0%A4", "#/edit/new", "#/edit/zz",
  "#/cook", "#/cook/neexistuje", "#/mine", "#/shop", "#/plan", "#/settings", "#/settings/look", "#/settings/feats", "#/settings/comm", "#/settings/data", "#/settings/zzz", "#/list/", "#/list/%%%", "#/list/AAAA",
  "#/import/", "#/import/%E0", "#/import/garbage", "#recipe=", "#recipe=%E0", "#recipe=AAAA", "#/r/shakshuka", "#/r/svickova", "#/r/rizek",
  "#///", "#/r/shakshuka/extra/parts", "#/" + "x".repeat(3000), "#/mine?x=1", "#/shop#again"];
const GARBAGE = [null, 0, -1, "x", "", [], {}, [null], { a: { b: [1, "2", null] } }, "a".repeat(20000), true, [{ id: 5 }], { "": "" }, [[["deep"]]]];
const KEYS = ["settings", "favs", "rates", "notes", "own", "shop", "pantry", "cooked", "cook", "plan", "dinner", "comm", "ppl", "pplv", "pph", "pphv", "pphm", "wid", "ph:shakshuka"];

function rng(seed) { let s = seed >>> 0 || 1; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32; }

async function run(b, cfg, seed) {
  const R = rng(seed), pick = a => a[Math.floor(R() * a.length)];
  const c = await noLive(b.newContext({ viewport: cfg.vp, isMobile: cfg.mobile, hasTouch: cfg.mobile, locale: cfg.locale, colorScheme: cfg.dark ? "dark" : "light", userAgent: cfg.mobile ? UA : undefined, reducedMotion: "reduce", serviceWorkers: "block" }));
  await c.route(u => !u.href.startsWith(BASE), rt => {
    const u = rt.request().url();
    if (/panev-community|panev-push/.test(u)) return rt.fulfill({ status: R() < 0.3 ? 500 : 200, headers: { "Access-Control-Allow-Origin": "*", "Content-Type": "application/json" }, body: pick(['{"at":1,"r":[],"p":[]}', '{"at":1,"r":{}}', "not json", '{"p":[{"id":"zzzzzzzzzz","r":"shakshuka","ok":1}]}', '{"r":[{"id":"aaaaaaaaaa","r":{"n":["x","x"],"i":[{"f":"egg","q":2,"u":"pc"}],"st":[["a","a",0]]}}]}']) });
    return rt.abort();
  });
  const p = await c.newPage();
  const problems = [], trail = [], typed = new Set();
  const bad = m => { problems.push(`[${cfg.name} seed ${seed}] ${m}\n    after: ${trail.slice(-6).join(" → ")}`); };
  let crashed = false;
  p.on("crash", () => { crashed = true; bad("the page crashed"); });
  p.on("pageerror", e => bad("pageerror: " + e.message));
  p.on("console", m => { if (m.type() === "error" && !/Failed to load resource|net::ERR|ERR_FAILED|status of 500/.test(m.text())) bad("console.error: " + m.text().slice(0, 200)); });
  p.on("dialog", d => (R() < 0.5 ? d.accept(pick(NASTY)) : d.dismiss()).catch(() => {}));
  c.on("page", np => { if (np !== p) np.close().catch(() => {}); });
  await p.goto(BASE); await p.waitForTimeout(900);
  // Half the runs go through the first setup by tapping at random too; the rest finish it normally.
  if (R() < 0.5) { for (let i = 0; i < 12; i++) { const n = await p.$("#ob-next") || await p.$("#ob-skip"); if (!n) break; await n.click().catch(() => {}); await p.waitForTimeout(80); } if (await p.$("#ob-later")) await p.click("#ob-later").catch(() => {}); }
  let offline = false;
  for (let i = 0; i < STEPS; i++) {
    const r = R(); let act = "";
    try {
      if (!(await p.evaluate(() => location.protocol === "http:").catch(() => false))) { await p.goto(BASE).catch(() => {}); }
      if (r < 0.55) {
        const els = await p.$$('button:visible, a[href^="#"]:visible, [role=button]:visible, summary:visible, input[type=checkbox]:visible, input[type=radio]:visible, label:visible, select:visible, .tile:visible, [data-id]:visible');
        if (els.length) { const k = Math.floor(R() * els.length), el = els[k]; act = "tap " + ((await el.evaluate(e => (e.id ? "#" + e.id : e.tagName.toLowerCase()) + " " + (e.textContent || e.getAttribute("aria-label") || "").trim().slice(0, 24)).catch(() => "?"))); 
          if (await el.evaluate(e => e.tagName === "SELECT").catch(() => false)) { const opts = await el.$$eval("option", o => o.map(x => x.value)); if (opts.length) await el.selectOption(pick(opts), { timeout: 800 }); }
          else await el.click({ timeout: 800, force: R() < 0.2 }); }
      } else if (r < 0.7) {
        const els = await p.$$('input:not([type=checkbox]):not([type=radio]):not([type=file]):visible, textarea:visible, [contenteditable=true]:visible');
        if (els.length) { const el = pick(els), s = pick(NASTY); typed.add(s.trim()); act = "type " + JSON.stringify(s.slice(0, 20)); await el.fill(s, { timeout: 800 }).catch(() => el.type(s.slice(0, 200), { timeout: 2000 })); if (R() < 0.5) await p.keyboard.press("Enter"); }
      } else if (r < 0.78) { const h = pick(HASHES); act = "go " + h.slice(0, 30); await p.evaluate(h => { location.hash = h; }, h); }
      else if (r < 0.83) { act = "back"; await p.goBack({ timeout: 2000 }).catch(() => {}); if (R() < 0.4) { act += "+fwd"; await p.goForward({ timeout: 2000 }).catch(() => {}); } }
      else if (r < 0.87) { act = "key"; await p.keyboard.press(pick(["Escape", "Enter", "Tab", "Space", "ArrowDown", "Backspace"])); }
      else if (r < 0.9) { const w = pick([320, 360, 390, 700, 1024, 1400]), h = pick([480, 640, 844, 900]); act = `resize ${w}x${h}`; await p.setViewportSize({ width: w, height: h }); }
      else if (r < 0.93) { offline = !offline; act = offline ? "offline" : "online"; await c.setOffline(offline); }
      else if (r < 0.96) { if (offline) { offline = false; await c.setOffline(false); } act = "reload"; await p.reload({ timeout: 8000 }); }
      else if (r < 0.975) { act = "double-tap"; const els = await p.$$("button:visible"); if (els.length) { const el = pick(els); await el.dblclick({ timeout: 800 }); } }
      else {
        if (offline) { offline = false; await c.setOffline(false); }
        const k = pick(KEYS), v = pick(GARBAGE); act = `scramble ${k}=${JSON.stringify(v).slice(0, 20)}`;
        await p.evaluate(([k, v]) => new Promise(res => { const o = indexedDB.open("panev", 1); o.onupgradeneeded = () => o.result.createObjectStore("kv"); o.onsuccess = () => { try { const tx = o.result.transaction("kv", "readwrite"); tx.objectStore("kv").put(v, k); tx.oncomplete = () => { o.result.close(); res(); }; tx.onerror = () => res(); } catch (_) { res(); } }; o.onerror = () => res(); }), [k, v]);
        await p.reload({ timeout: 8000 });
      }
    } catch (e) { if (!/Timeout|detached|not attached|not visible|intercepts pointer|Target closed|Execution context|navigation|outside of the viewport|not an HTMLInputElement|Element is not|Cannot type/.test(e.message)) bad("step error: " + e.message.split("\n")[0]); }
    trail.push(act || "(nothing)");
    // Back past the first page leaves the app (about:blank), and history from an offline moment can show the browser's
    // own error page: both are the browser, not the app, so the test just comes back.
    const proto = await p.evaluate(() => location.protocol).catch(() => "");
    if (proto && proto !== "http:") { if (proto === "chrome-error:" && !/back|offline|online/.test(trail.slice(-8).join())) bad("browser error page"); await c.setOffline(false); offline = false; await p.goto(BASE).catch(() => {}); await p.waitForTimeout(300); }
    if (process.env.TRACE) console.log(seed, i, trail[trail.length - 1]);
    if (crashed) break;
    await p.waitForTimeout(40).catch(() => {});
    if (i % 3 === 0 || /go|reload|scramble|resize/.test(act)) {
      const st = await p.evaluate(typed => {
        const a = document.getElementById("app"), txt = document.body.innerText || "";
        const w = document.documentElement.scrollWidth, vw = innerWidth;
        const m0 = txt.match(/\bundefined\b|\bNaN\b|\[object Object\]|Infinity/g) || [], m = m0.find(x => !typed.includes(x)) ? txt.match(new RegExp(m0.find(x => !typed.includes(x)).replace(/[[\]]/g, "\\$&"))) : null;
        let wide = ""; if (w > vw + 2) { for (const e of document.querySelectorAll("body *")) { const r = e.getBoundingClientRect(); if (r.right > vw + 2 && r.width > 0 && getComputedStyle(e).position !== "fixed") { wide = (e.id ? "#" + e.id : e.className || e.tagName) + ""; } } }
        return { empty: !a || (a.innerText || "").trim().length < 3 && !a.querySelector("img,svg,canvas"), wide: w > vw + 2 ? `${w}>${vw} ${wide.slice(0, 60)}` : "", word: m ? m[0] + " … " + txt.slice(Math.max(0, m.index - 40), m.index + 20).replace(/\s+/g, " ") : "", hash: location.hash.slice(0, 40) };
      }, [...typed]).catch(() => null);
      if (st?.empty) bad("empty page at " + st.hash);
      if (st?.wide) bad("sticks out sideways at " + st.hash + ": " + st.wide);
      if (st?.word) bad("shows " + JSON.stringify(st.word) + " at " + st.hash);
    }
    if (problems.length > 25) break;
  }
  await c.close();
  return problems;
}

(async () => {
  const b = await chromium.launch();
  const CFGS = [
    { name: "cs phone", vp: { width: 390, height: 844 }, mobile: true, locale: "cs-CZ" },
    { name: "en phone dark", vp: { width: 360, height: 740 }, mobile: true, locale: "en-US", dark: true },
    { name: "cs tiny", vp: { width: 320, height: 568 }, mobile: true, locale: "cs-CZ", dark: true },
    { name: "en desktop", vp: { width: 1280, height: 800 }, mobile: false, locale: "en-GB" }];
  const runs = +process.env.RUNS || 8, all = [];
  for (let k = 0; k < runs; k++) {
    const cfg = CFGS[k % CFGS.length], seed = SEED0 + k;
    const pr = await run(b, cfg, seed);
    console.log(`${pr.length ? "✗" : "✓"} ${cfg.name}, seed ${seed}: ${STEPS} steps, ${pr.length} problems`);
    all.push(...pr);
  }
  const uniq = [...new Map(all.map(x => [x.split("\n")[0].replace(/seed \d+/, ""), x])).values()];
  uniq.forEach(x => console.log(x));
  console.log(uniq.length ? "FAILED" : "ALL OK"); await b.close(); process.exit(uniq.length ? 1 : 0);
})();
