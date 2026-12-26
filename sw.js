/* Panev offline copy. All of the app, recipes included, is kept in the browser, so it opens and cooks
   without internet. Only community edits (js/community.js) and, when turned on, running timers (js/push.js) go out. Bump V when any file changes. */
const V = "panev-2.1.1";
const IMG = "panev-img";
const CORE = [
  "./", "index.html", "app.css", "manifest.webmanifest",
  "js/app.js", "js/core.js", "js/art.js", "js/guide.js", "js/i18n.js", "js/foods.js", "js/recipes.js", "js/units.js", "js/store.js",
  "js/subs.js", "js/feel.js", "js/people.js", "js/pphotos.js", "js/community.js", "js/share.js", "js/push.js", "js/home.js", "js/detail.js", "js/cook.js", "js/shop.js", "js/settings.js", "js/onboard.js", "js/editor.js", "js/match.js", "js/plan.js", "js/find.js", "js/dinner.js", "js/voice.js", "js/paste.js", "js/pan.js", "js/photo.js", "js/season.js", "data/sousto-foods.js", "data/photos.js",
  "data/1-breakfast.js", "data/2-soups.js", "data/3-czech.js", "data/4-italian.js", "data/5-asian.js",
  "data/6-world.js", "data/7-salads-sides.js", "data/8-fish-special.js", "data/9-desserts.js", "data/10-snacks-drinks.js",
  "data/11-more-breakfast-soups.js", "data/12-more-czech-italian.js", "data/13-more-asian.js",
  "data/14-more-world-veg.js", "data/15-more-sweet-sides-drinks.js", "data/16-breakfast-soups-3.js", "data/17-mains-3.js", "data/18-sides-salads-snacks-3.js", "data/19-sweet-drinks-3.js",
  "data/20-breakfast-soups-4.js", "data/21-mains-4.js", "data/22-sides-salads-snacks-4.js", "data/23-sweet-drinks-4.js", "data/24-classics-5.js",
  "data/25-soups-breakfast-6.js", "data/26-mains-6.js", "data/27-salads-sides-snacks-6.js", "data/28-sweet-drinks-6.js", "data/29-mains-7.js",
  "data/30-asia-7.js", "data/31-salads-snacks-drinks-7.js", "data/32-sweet-7.js", "data/33-mains-sides-8.js", "data/34-hungary-2.js",
  "data/35-fish-meat-9.js", "data/36-vegan-sides-9.js", "data/37-world-sweet-9.js", "data/38-breakfast-snacks-9.js", "data/39-soups-korea-drinks-10.js",
  "vendor/qrcode.js",
  "fonts/fraunces-latin-normal.woff2", "fonts/fraunces-latin-ext-normal.woff2",
  "fonts/fraunces-latin-italic.woff2", "fonts/fraunces-latin-ext-italic.woff2",
  "icons/favicon.svg", "icons/hrot-star.svg", "icons/favicon-64.png", "icons/favicon-32.png", "icons/favicon-180.png",
  "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png"
];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(CORE.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("panev-") && k !== V && k !== IMG).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Own files: answer from the copy at once, refresh it in the background.
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || !u.pathname.startsWith(new URL("./", location).pathname)) return;
  // Dish photos (img/r/) aren't in CORE: each is kept the first time it's shown, in its own cache that survives new versions.
  if (u.pathname.includes("/img/r/")) {
    e.respondWith(caches.open(IMG).then(async c => (await c.match(e.request, { ignoreSearch: true })) ||
      fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => new Response("", { status: 503 }))));
    return;
  }
  e.respondWith(caches.open(V).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: true }) || (e.request.mode === "navigate" ? await c.match("./") : null);
    const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => null);
    if (hit) { e.waitUntil(net); return hit; }
    return (await net) || new Response("Offline", { status: 503 });
  }));
});

/* Timers on a locked phone (js/push.js, server/timers.js). The push says only which timer it is ({"t":"…"});
   the words come from this phone: the app keeps them under "pushmsg" in its IndexedDB. */
const readMsg = () => new Promise(res => {
  try {
    const r = indexedDB.open("panev", 1);
    r.onupgradeneeded = () => { r.transaction.abort(); res(null); };
    r.onerror = () => res(null);
    r.onsuccess = () => { try { const g = r.result.transaction("kv").objectStore("kv").get("pushmsg"); g.onsuccess = () => { res(g.result || null); r.result.close(); }; g.onerror = () => res(null); } catch (_) { res(null); } };
  } catch (_) { res(null); }
});
self.addEventListener("push", e => {
  let id = ""; try { id = String(e.data?.json()?.t || ""); } catch (_) {}
  e.waitUntil((async () => {
    const m = await readMsg(), w = m?.m?.[id];
    const cs = (m?.lang || (/^(cs|sk)/i.test(self.navigator?.language || "") ? "cs" : "en")) === "cs";
    const wins = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    // With the app on screen it rings by itself; the notification then stays quiet.
    const seen = wins.some(c => c.visibilityState === "visible");
    const plan = id.startsWith("p"), go = plan && /^#\/(plan|r\/[a-z0-9-]+)$/.test(w?.url || "") ? w.url : plan ? "#/plan" : "cook";
    await self.registration.showNotification((plan ? "🍳 " : "⏰ ") + (w?.title || (plan ? (cs ? "Dnes máš na plánu jídlo" : "A meal is planned for today") : cs ? "Minutka doběhla" : "Timer done")), {
      body: w?.body || "Panev", tag: (plan ? "panev-plan-" : "panev-timer-") + id, renotify: true, requireInteraction: !seen && !plan, silent: seen,
      ...(seen || plan ? {} : { vibrate: [300, 150, 300, 150, 600] }), lang: cs ? "cs" : "en", icon: "icons/icon-192.png", badge: "icons/favicon-64.png", data: { go }
    });
  })());
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(list => {
    const c = list.find(x => x.url.startsWith(new URL("./", self.location).href));
    const go = e.notification.data?.go || "cook";
    if (c) { c.postMessage({ go }); return c.focus(); }
    return self.clients.openWindow(new URL("./" + (go === "cook" ? "#/cook" : go), self.location).href);
  }));
});
