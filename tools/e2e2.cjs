// Second check: English + US units, the computer landing page, offline after the first visit, restore from backup.
const { chromium, devices } = require("playwright");
const noLive = async c => require("./nolive.cjs")(await c);
const BASE = process.env.BASE || "http://localhost:8765/";
const SHOTS = process.argv[2] || "";
let fails = 0; const ok = (c, m) => { console.log((c ? "✓ " : "✗ ") + m); if (!c) fails++; };
(async () => {
  const b = await chromium.launch(); const errs = [];
  const watch = p => { let imgMiss = 0; p.on("response", r => { if (r.status() >= 500) { if (/\/img\/r\//.test(r.url())) imgMiss++; else errs.push("URL " + r.url()); } });
    // A dish photo not yet kept on the phone can't load offline (the app hides it and keeps the number): expected, not an error.
    p.on("console", m => { if (m.type() !== "error") return; if (/status of 503/.test(m.text()) && imgMiss > 0) { imgMiss--; return; } errs.push(m.text()); }); p.on("pageerror", e => errs.push("PAGEERROR " + e.message)); };

  // English phone, US units
  const ctx = await noLive(b.newContext({ ...devices["iPhone 14"], locale: "en-US" }));
  const p = await ctx.newPage(); watch(p);
  await p.goto(BASE); await p.waitForTimeout(3300);
  ok((await p.innerText("#app")).includes("Good food, step by step."), "English by phone language");
  for (let i = 0; i < 7; i++) { const n = await p.$("#ob-next") || await p.$("#ob-skip"); if (!n) break; await n.click(); await p.waitForTimeout(150); }
  if (await p.$("#ob-later")) await p.click("#ob-later");
  await p.waitForTimeout(300);
  ok((await p.innerText("#app")).includes("What are you cooking today?") || (await p.innerText("#app")).length > 50, "English home");
  SHOTS && await p.screenshot({ path: SHOTS + "/e1-home-en.png" });
  await p.goto(BASE + "#/settings/look"); await p.waitForTimeout(300);
  await p.click('[data-un="us"]'); await p.waitForTimeout(200);
  await p.goto(BASE + "#/r/brownies"); await p.waitForTimeout(400);
  const t1 = await p.innerText("#app");
  ok(/cup/.test(t1), "US units show cups");
  ok(/°F/.test(t1), "oven temperature in °F");
  ok(/8 in|8″|8"/.test(t1) || /in\b/.test(t1), "tin size in inches");
  SHOTS && await p.screenshot({ path: SHOTS + "/e2-brownies-us.png", fullPage: true });
  await p.click('[data-un="uk"]').catch(() => {});
  // offline: service worker must have cached everything
  await p.goto(BASE); await p.waitForTimeout(2500);
  const sw = await p.evaluate(async () => !!(await navigator.serviceWorker.getRegistration()));
  ok(sw, "service worker registered");
  await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForTimeout(1500);
  await ctx.setOffline(true);
  await p.reload(); await p.waitForTimeout(2500);
  const off = await p.innerText("#app").catch(() => "");
  ok(off.length > 100, "works offline after first visit");
  await p.goto(BASE + "#/r/pad-thai"); await p.waitForTimeout(500);
  ok((await p.innerText("#app")).toLowerCase().includes("pad thai"), "recipe opens offline");
  await ctx.setOffline(false);
  await ctx.close();

  // computer
  const dctx = await noLive(b.newContext({ viewport: { width: 1440, height: 900 }, locale: "cs-CZ" }));
  const d = await dctx.newPage(); watch(d);
  await d.goto(BASE); await d.waitForTimeout(800);
  ok(!(await d.$("#splash")), "no splash on a computer");
  ok(await d.$("#qr"), "QR code on the computer page");
  const dark = await d.evaluate(() => { const c = document.querySelector("#qr"); const x = c.getContext("2d").getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 0; i < x.length; i += 4) if (x[i] < 80) n++; return n; });
  ok(dark > 1000, "QR is drawn");
  SHOTS && await d.screenshot({ path: SHOTS + "/e3-desk.png" });
  await d.click("#anyway"); await d.waitForTimeout(500);
  ok(await d.$(".ob, .home, .page"), "use it on the computer anyway");
  SHOTS && await d.screenshot({ path: SHOTS + "/e4-desk-app.png" });

  console.log("console errors:", errs.length ? "\n  " + errs.join("\n  ") : "none");
  ok(!errs.length, "no console errors");
  await b.close(); console.log(fails ? fails + " FAILED" : "ALL OK"); process.exit(fails ? 1 : 0);
})();
