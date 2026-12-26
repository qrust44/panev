// Photos from people under a recipe: an approved one is shown, a new one asks "fits?", adding your own goes through
// a confirm sheet and sends only the picture (a JPEG drawn anew) and the recipe id, you can delete it, and the switch
// in Settings removes everything and stops all requests. The server is faked here.
// Run with the app served on 8765: node tools/pphotos.cjs
const { chromium } = require("playwright");
const noLive = async c => require("./nolive.cjs")(await c);
const path = require("path"), fs = require("fs");
const UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1";
const API = "https://panev-community.hrot.workers.dev";
const DIR = path.join(__dirname, "..", "img", "r");
const IMG = path.join(DIR, fs.readdirSync(DIR).find(f => f.endsWith(".webp")));
(async () => { const b = await chromium.launch(); let ok = true; const ck = (c, m) => { console.log(c ? "✓" : "✗", m); if (!c) ok = false; };
  const c = await noLive(b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: "cs-CZ", userAgent: UA, reducedMotion: "reduce" }));
  const p = await c.newPage(); const errs = []; p.on("pageerror", e => errs.push(e.message));
  const calls = [], pic = fs.readFileSync(IMG);
  await c.route(API + "/v1/photos**", async rt => {
    const r = rt.request(), u = new URL(r.url());
    calls.push({ m: r.method(), path: u.pathname, body: r.postData() });
    const h = { "Access-Control-Allow-Origin": "*", "Content-Type": "application/json" };
    if (/\.jpg$/.test(u.pathname)) return rt.fulfill({ status: 200, headers: { "Access-Control-Allow-Origin": "*", "Content-Type": "image/webp" }, body: pic });
    if (u.pathname === "/v1/photos" && r.method() === "GET") return rt.fulfill({ status: 200, headers: h, body: JSON.stringify({ at: Date.now(), p: [
      { id: "approved0001", r: "shakshuka", up: 5, dn: 0, ok: 1, ts: 1 }, { id: "waiting00001", r: "shakshuka", up: 0, dn: 0, ok: 0, ts: 2 },
      { id: "waiting00002", r: "shakshuka", up: 1, dn: 0, ok: 0, ts: 3 }, { id: "<img src=x>", r: "shakshuka", up: 9, ok: 1 }] }) });
    if (u.pathname === "/v1/photos" && r.method() === "POST") return rt.fulfill({ status: 200, headers: h, body: JSON.stringify({ id: "mine00000001" }) });
    return rt.fulfill({ status: 200, headers: h, body: '{"ok":true}' });
  });
  await p.goto("http://localhost:8765/"); await p.waitForTimeout(1500);
  for (let i = 0; i < 9; i++) { const n = await p.$("#ob-next") || await p.$("#ob-skip"); if (!n) break; await n.click(); await p.waitForTimeout(120); }
  if (await p.$("#ob-later")) await p.click("#ob-later");
  await p.waitForTimeout(7000); // the app syncs the list 6 s after start
  ck(calls.some(x => x.m === "GET" && x.path === "/v1/photos"), "the list of photos is fetched");
  await p.goto("http://localhost:8765/#/r/shakshuka"); await p.waitForTimeout(800);
  ck(await p.isVisible(".pph h2"), "the recipe has a Fotky od lidí section");
  ck((await p.$$(".pph-t")).length === 1, "one approved photo in the row (the bad id is dropped)");
  ck(await p.isVisible(".pph-wait") && (await p.getAttribute(".pph-wait", "data-ph")) === "waiting00001", "one new photo asks whether it fits");
  await p.click('.pph-wait [data-phv="1"]'); await p.waitForTimeout(400);
  const j1 = calls.find(x => x.path === "/v1/photos/judge"), jb = j1 && JSON.parse(j1.body);
  ck(jb && jb.id === "waiting00001" && jb.v === 1 && /^[a-z0-9]{8,40}$/.test(jb.w) && Object.keys(jb).length === 3, "Sedí sends only the install id, photo id and vote");
  ck((await p.getAttribute(".pph-wait", "data-ph")) === "waiting00002", "after voting, the next new photo comes up");
  await p.click('.pph-wait [data-phv="-1"]'); await p.waitForTimeout(400);
  ck(!(await p.$(".pph-wait")), "Nesedí hides it on this phone");
  await p.click(".pph-t"); await p.waitForTimeout(300);
  ck(await p.isVisible(".sheet .pph-big"), "tapping an approved photo opens it big");
  await p.keyboard.press("Escape"); await p.waitForTimeout(400);
  // Add your own.
  const [fc] = await Promise.all([p.waitForEvent("filechooser"), p.click("#pph-add")]);
  await fc.setFiles(IMG); await p.waitForTimeout(1200);
  ck(await p.isVisible("#pph-go") && /bez místa/.test(await p.textContent(".sheet")), "a confirm sheet says what is sent before anything goes");
  ck(!calls.some(x => x.m === "POST" && x.path === "/v1/photos"), "nothing is sent before confirming");
  await p.click("#pph-go"); await p.waitForTimeout(800);
  const up = calls.find(x => x.m === "POST" && x.path === "/v1/photos"), ub = up && JSON.parse(up.body);
  ck(ub && ub.r === "shakshuka" && /^data:image\/jpeg;base64,/.test(ub.img) && Object.keys(ub).sort().join() === "img,r,w", "it sends a JPEG, the recipe id and the install id, nothing else");
  const bin = ub && Buffer.from(ub.img.split(",")[1], "base64");
  ck(bin && bin[0] === 0xff && bin[1] === 0xd8 && !bin.includes(Buffer.from("Exif")) && bin.length < 400000, `the JPEG is drawn anew, no EXIF, ${bin && Math.round(bin.length / 1024)} kB`);
  ck(await p.isVisible(".pph-my") && /čeká/.test(await p.textContent(".pph-my")), "your photo shows as waiting for approval");
  await p.click("#pph-del"); await p.waitForTimeout(400);
  ck(calls.some(x => x.path === "/v1/photos/del" && JSON.parse(x.body).id === "mine00000001") && !(await p.$(".pph-my")), "you can delete it");
  // Not a picture: a clear message, nothing sent.
  const before = calls.filter(x => x.m === "POST" && x.path === "/v1/photos").length;
  const [fc2] = await Promise.all([p.waitForEvent("filechooser"), p.click("#pph-add")]);
  await fc2.setFiles(path.join(__dirname, "..", "README.md")); await p.waitForTimeout(800);
  ck(/nejde použít/.test(await p.textContent("body")) && !(await p.$("#pph-go")) && calls.filter(x => x.m === "POST" && x.path === "/v1/photos").length === before, "a file that isn't a picture says so and sends nothing");
  await p.goto("http://localhost:8765/#/r/smazeny-syr"); await p.waitForTimeout(500);
  ck(/Zatím tu žádná fotka/.test(await p.textContent(".pph") || ""), "a recipe without photos invites you to add one");
  // Switched off.
  await p.goto("http://localhost:8765/#/settings/feats"); await p.waitForTimeout(300);
  await p.click('[data-ft="pplPhotos"]'); const n0 = calls.length;
  await p.goto("http://localhost:8765/#/r/shakshuka"); await p.waitForTimeout(500);
  await p.reload(); await p.waitForTimeout(7500);
  ck(!(await p.$(".pph")), "switched off: no section");
  ck(calls.length === n0, "switched off: no requests at all");
  ck(!errs.length, "no console errors " + JSON.stringify(errs));
  console.log(ok ? "ALL OK" : "FAILED"); await b.close(); process.exit(ok ? 0 : 1); })();
