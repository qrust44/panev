// Timers on a locked phone (js/push.js, sw.js): what the app sends to the timer server, the question under a
// running timer, Settings, and the notification the service worker shows for a push. The push service and
// the server are stand-ins here (nothing leaves the machine); tools/push-live.mjs tests the real ones.
const { chromium } = require("playwright");
const noLive = async c => require("./nolive.cjs")(await c);
const BASE = process.env.BASE || "http://localhost:8765/";
const ANDROID = "Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 Chrome/126 Mobile Safari/537.36";
const IPHONE = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1";
let fails = 0; const ok = (c, s) => { console.log((c ? "✓ " : "✗ ") + s); if (!c) fails++; };
const wait = ms => new Promise(r => setTimeout(r, ms));

async function phone(b, ua, opts = {}) {
  const ctx = await noLive(b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, userAgent: ua, locale: "cs-CZ" }));
  if (opts.grant) await ctx.grantPermissions(["notifications"], { origin: new URL(BASE).origin });
  // A stand-in push subscription (headless Chromium has no push service).
  await ctx.addInitScript(() => {
    if (!window.PushManager) return;
    const fake = { endpoint: "https://updates.push.services.mozilla.com/wpush/v2/test", toJSON() { return { endpoint: this.endpoint, keys: { p256dh: "B" + "A".repeat(86), auth: "A".repeat(22) } }; }, async unsubscribe() { window.__unsub = (window.__unsub || 0) + 1; has = null; return true; } };
    let has = null;
    PushManager.prototype.subscribe = async function () { has = fake; return fake; };
    PushManager.prototype.getSubscription = async function () { return has; };
  });
  const p = await ctx.newPage(), errs = [], posts = [];
  p.on("pageerror", e => errs.push(String(e))); p.on("console", m => m.type() === "error" && errs.push(m.text()));
  await ctx.route("https://panev-push.hrot.workers.dev/**", r => {
    const h = { "access-control-allow-origin": "*", "access-control-allow-headers": "Content-Type", "access-control-allow-methods": "POST, OPTIONS" };
    if (r.request().method() === "OPTIONS") return r.fulfill({ status: 204, headers: h });
    posts.push(JSON.parse(r.request().postData())); r.fulfill({ status: 200, headers: { ...h, "content-type": "application/json" }, body: '{"ok":true}' });
  });
  await ctx.route("https://panev-community.hrot.workers.dev/**", r => r.fulfill({ status: 200, headers: { "access-control-allow-origin": "*", "content-type": "application/json" }, body: '{"at":0,"min":3,"r":{}}' }));
  await p.goto(BASE); await p.waitForTimeout(3300);
  for (let i = 0; i < 9; i++) { const n = await p.$("#ob-next") || await p.$("#ob-skip"); if (!n) break; await n.click(); await p.waitForTimeout(120); }
  if (await p.$("#ob-later")) await p.click("#ob-later");
  return { ctx, p, errs, posts };
}
async function toTimerStep(p) {
  await p.goto(BASE + "#/r/svickova"); await p.waitForTimeout(300); await p.click("#cook"); await p.waitForTimeout(300);
  for (let i = 0; i < 12 && !(await p.$("#tm")); i++) { await p.click("#ck-next"); await p.waitForTimeout(150); }
  return p.evaluate(() => +document.querySelector(".ck-k").textContent.match(/\d+/)[0]);
}
const lastPost = async (posts, n) => { for (let i = 0; i < 30 && posts.length < n; i++) await wait(100); return posts.at(-1); };

(async () => {
  const b = await chromium.launch({ channel: "chromium" });   // the old headless mode has no notifications

  /* 1. Android, notifications allowed: the question, then what goes to the server */
  { const { ctx, p, errs, posts } = await phone(b, ANDROID, { grant: true });
    ok(!(await p.$(".tpush")), "no question before a timer runs");
    const step = await toTimerStep(p);
    ok(!(await p.$(".tpush")), `step ${step} has a timer, still no question while it isn't running`);
    await p.click("#tm"); await p.waitForTimeout(300);
    ok(!!(await p.$("#tp-on")), "under a running timer: “Má minutka zazvonit i se zamčeným telefonem?”");
    ok(posts.length === 0, "nothing sent before it's turned on");
    const t0 = Date.now(); await p.click("#tp-on");
    let last = await lastPost(posts, 1);
    ok(last && last.timers.length === 1 && last.timers[0].at > t0, "turned on: the running timer goes to the server");
    const st = await p.evaluate(async () => { const S = await import("/js/store.js"); const c = S.get("cook"); return { cook: c, msg: S.get("pushmsg"), set: S.get("settings") }; });
    const x = Object.values(st.cook.timers).find(v => v.run);
    ok(last && last.timers[0].at === Math.round(x.end) && /^[a-z0-9]{1,24}$/.test(last.timers[0].id), `server gets just {id, at}: ${JSON.stringify(last && last.timers[0])}`);
    ok(last && Object.keys(last).sort().join() === "sub,timers" && last.sub.endpoint.includes("push.services.mozilla.com"), "and the push address, nothing about the recipe");
    const id = last.timers[0].id, w = st.msg?.m?.[id];
    ok(w && w.title === `Minutka u kroku ${step} doběhla` && /Svíčková/.test(w.body), `the words stay on the phone: “${w?.title}” · “${w?.body}”`);
    ok(st.set.push === true && !(await p.$(".tpush")), "setting saved, question gone");
    ok(/zazvoní i se zamčeným/.test(await p.evaluate(() => document.querySelector(".toast")?.innerText || "")), "toast: minutky zazvoní i se zamčeným telefonem");
    // +1 min, pause, resume
    let n = posts.length; await p.click("#tm-add"); last = await lastPost(posts, n + 1);
    ok(posts.length === n + 1 && last.timers[0].at === Math.round(x.end) + 60000, "+1 min moves the time on the server by 60 s");
    n = posts.length; await p.click("#tm"); last = await lastPost(posts, n + 1);
    ok(posts.length === n + 1 && last.timers.length === 0, "pause: the server forgets it");
    n = posts.length; await p.click("#tm"); last = await lastPost(posts, n + 1);
    ok(posts.length === n + 1 && last.timers.length === 1, "go on: back on the server");
    n = posts.length; await p.waitForTimeout(2500);
    ok(posts.length === n, "nothing more is sent while nothing changes");
    // a second timer in another step
    await p.click("#ck-next"); await p.waitForTimeout(150);
    for (let i = 0; i < 12 && !(await p.$("#tm")); i++) { await p.click("#ck-next"); await p.waitForTimeout(150); }
    if (await p.$("#tm")) { n = posts.length; await p.click("#tm"); last = await lastPost(posts, n + 1); ok(last.timers.length === 2, "a second running timer: both go"); }

    // 2. a push arrives: the service worker shows the words from the phone
    const cdp = await ctx.newCDPSession(p); let regId = null;
    cdp.on("ServiceWorker.workerRegistrationUpdated", e => { for (const r of e.registrations) if (!r.isDeleted) regId = r.registrationId; });
    await cdp.send("ServiceWorker.enable"); for (let i = 0; i < 30 && !regId; i++) await wait(100);
    await cdp.send("ServiceWorker.deliverPushMessage", { origin: new URL(BASE).origin, registrationId: regId, data: JSON.stringify({ t: id }) });
    await p.waitForTimeout(800);
    const notes = await p.evaluate(async () => (await (await navigator.serviceWorker.ready).getNotifications()).map(n => ({ title: n.title, body: n.body, tag: n.tag, silent: n.silent })));
    const nt = notes.find(v => v.tag === "panev-timer-" + id);
    ok(nt && nt.title === `⏰ Minutka u kroku ${step} doběhla` && /Svíčková/.test(nt.body), `push → notification “${nt?.title}” · “${nt?.body}”`);
    ok(nt && nt.silent === true, "app on screen: the notification stays quiet (the app rings itself)");
    await cdp.send("ServiceWorker.deliverPushMessage", { origin: new URL(BASE).origin, registrationId: regId, data: JSON.stringify({ t: "zzunknown" }) });
    await p.waitForTimeout(600);
    const unk = (await p.evaluate(async () => (await (await navigator.serviceWorker.ready).getNotifications()).map(n => n.title + "|" + n.body))).find(v => v.startsWith("⏰ Minutka doběhla"));
    ok(!!unk, "a push for a timer the phone doesn't know still says “Minutka doběhla”");

    // 3. leaving the cooking: nothing left on the server
    n = posts.length; await p.click("#ck-x"); await p.waitForTimeout(300); await p.click("#ck-end"); await p.waitForTimeout(300);
    await p.evaluate(async () => { const S = await import("/js/store.js"); S.del("cook"); }); last = await lastPost(posts, n + 1);
    ok(last && last.timers.length === 0, "cooking ended: the server's list is emptied");

    // 3b. Plan reminders: a meal on the plan tomorrow goes to the server as "p" + date at the chosen hour
    n = posts.length;
    const day = await p.evaluate(async () => { const pl = await import("/js/plan.js"), st = await import("/js/store.js"); const d = new Date(); d.setDate(d.getDate() + 1); const k = st.dayKey(d); pl.addToPlan(k, "svickova", 2); return k; });
    last = await lastPost(posts, n + 1);
    const pid = "p" + day.replace(/-/g, ""), pt = last && last.timers.find(x => x.id === pid);
    const want = new Date(day + "T09:00:00").getTime();
    ok(pt && pt.at === want, `plan: tomorrow's meal goes to the server as {${pid}, 9:00}, nothing else (${JSON.stringify(pt)})`);
    const msg = await p.evaluate(async id => (await import("/js/store.js")).get("pushmsg").m[id], pid);
    ok(msg && /Svíčková/.test(msg.title) && msg.url === "#/r/svickova", "the words stay on the phone: " + JSON.stringify(msg));
    await p.keyboard.press("Escape"); await p.waitForTimeout(200);
    await p.goto(BASE + "#/settings"); await p.waitForTimeout(300);
    n = posts.length; await p.click('[data-ph="18"]'); last = await lastPost(posts, n + 1);
    ok(last && last.timers.find(x => x.id === pid)?.at === new Date(day + "T18:00:00").getTime(), "Settings → Kdy 18:00 moves the reminder");
    n = posts.length; await p.click('[data-ft="planNote"]'); last = await lastPost(posts, n + 1);
    ok(last && !last.timers.some(x => x.id.startsWith("p")), "reminders switched off: gone from the server");
    await p.click('[data-ft="planNote"]'); await p.waitForTimeout(400);
    n = posts.length; await p.click('[data-ft="plan"]'); last = await lastPost(posts, n + 1);
    ok(last && !last.timers.some(x => x.id.startsWith("p")) && !(await p.$('.nav a[href="#/plan"]')), "plan switched off: no reminders and no Plan tab");
    await p.click('[data-ft="plan"]'); await p.waitForTimeout(400);
    ok(!!(await p.$('.nav a[href="#/plan"]')), "plan on again: the tab is back");

    // 4. Settings: on, then off
    await p.goto(BASE + "#/settings"); await p.waitForTimeout(300);
    ok(await p.getAttribute("#tp-tgl", "aria-checked") === "true", "Settings → Minutky: the switch is on");
    n = posts.length; await p.click("#tp-tgl"); await p.waitForTimeout(600);
    ok(await p.getAttribute("#tp-tgl", "aria-checked") === "false" && await p.evaluate(() => window.__unsub) === 1, "switched off: unsubscribed from push");
    ok(!errs.length, "no console errors" + (errs.length ? ": " + errs.slice(0, 3).join(" | ") : ""));
    await ctx.close(); }

  /* 5. "Not now" */
  { const { ctx, p, errs, posts } = await phone(b, ANDROID, { grant: false });
    await toTimerStep(p); await p.click("#tm"); await p.waitForTimeout(200);
    await p.click("#tp-no"); await p.waitForTimeout(200);
    ok(!(await p.$(".tpush")), "“Teď ne” hides the question");
    await p.click("#tm"); await p.waitForTimeout(100); await p.click("#tm"); await p.waitForTimeout(200);
    ok(!(await p.$(".tpush")) && posts.length === 0, "and it doesn't come back, nothing is sent");
    await p.goto(BASE + "#/settings"); await p.waitForTimeout(300);
    ok(await p.getAttribute("#tp-tgl", "aria-checked") === "false", "it can still be turned on in Settings");
    ok(!errs.length, "no console errors" + (errs.length ? ": " + errs[0] : ""));
    await ctx.close(); }

  /* 6. iPhone in Safari (not on the home screen): explained, never asked */
  { const { ctx, p, errs } = await phone(b, IPHONE);
    await toTimerStep(p); await p.click("#tm"); await p.waitForTimeout(200);
    ok(!(await p.$(".tpush")), "iPhone in the browser: no question (it only works from the home screen)");
    await p.goto(BASE + "#/settings"); await p.waitForTimeout(300);
    const txt = await p.evaluate(() => [...document.querySelectorAll(".setgrp")].find(s => s.querySelector("h2")?.textContent === "Plán a upozornění")?.innerText || "");
    ok(/jen v aplikaci na ploše/.test(txt) && !(await p.$("#tp-tgl")), "Settings explains: na iPhonu jen v aplikaci na ploše");
    ok(!errs.length, "no console errors" + (errs.length ? ": " + errs[0] : ""));
    await ctx.close(); }

  await b.close(); console.log(fails ? fails + " FAILED" : "ALL OK"); process.exit(fails ? 1 : 0);
})();
