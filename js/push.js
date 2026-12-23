// Timers on a locked phone. A phone puts web apps to sleep in the background, so a timer can't ring by
// itself there. When it's on, the app tells Panev's small timer server (server/timers.js) which timers are
// running and when they end; at that second the server sends a push and the phone shows the notification.
// The server only gets a random id and a time. The words ("Timer for step 3 is done", the dish) stay on the
// phone: they're kept under "pushmsg" in the app's storage and the service worker reads them from there.
import { ST, saveST, S, byId, name, t, getLang, isIOS, standalone, go } from "./core.js";

export const PUSH_URL = "https://panev-push.hrot.workers.dev";
const VAPID = "BLcLlLT_pkuWYDJnJLgiJ8MurAI0vKrZMPYcUo_4L-eDh4NISbeKS1-k_fh5lLG1zP9L9J8TaeEllXzDTxhlWXY";
const u8 = s => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4)), c => c.charCodeAt(0));

export const pushOK = () => "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
// Why it can't be used here: "ios" (iPhone, only from the home screen), "no" (this browser), "denied" (blocked in settings).
export const pushWhy = () => isIOS && !standalone() ? "ios" : !pushOK() ? "no" : Notification.permission === "denied" ? "denied" : "";
export const pushLive = () => !!ST.push && pushOK() && Notification.permission === "granted";

async function subscription(make) {
  const reg = await navigator.serviceWorker.ready;
  let sub = await reg.pushManager.getSubscription();
  if (!sub && make) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: u8(VAPID) });
  return sub;
}

// Turned on from a tap (the browser only asks then). Returns "on", "denied" or "fail".
export async function pushOn() {
  try {
    const p = await Notification.requestPermission();
    if (p !== "granted") { ST.pushAsked = true; saveST(); return "denied"; }
    await subscription(true);
    ST.push = true; ST.pushAsked = true; saveST();
    sent = null; await syncTimers();
    return "on";
  } catch (_) { return "fail"; }
}
export async function pushOff() {
  ST.push = false; ST.pushAsked = true; saveST();
  try { const sub = await subscription(false); if (sub) { await post(sub, []); await sub.unsubscribe(); } } catch (_) {}
  sent = null;
}

// The running timers of what you're cooking, as the server wants them.
function running() {
  const c = S.get("cook", null), r = c && byId(c.id), list = [], words = {};
  if (r) for (const [i, x] of Object.entries(c.timers || {})) {
    if (!x || !x.run || !(x.end > Date.now())) continue;
    const id = (Math.round(+c.at || 0).toString(36) + "s" + i).slice(-24);
    list.push({ id, at: Math.round(x.end) });
    words[id] = { title: t("timerDoneStep", { n: +i + 1 }), body: name(r) };
  }
  return { list, words };
}
const post = (sub, timers) => fetch(PUSH_URL + "/v1/timers", { method: "POST", keepalive: true, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ sub: sub.toJSON(), timers }) });

// Called every second and right after a tap on a timer. Only talks to the server when the list changed.
let sent = null, busy = false, retry = 0;
export async function syncTimers() {
  if (!pushLive() || busy || Date.now() < retry) return;
  const { list, words } = running(), sig = JSON.stringify(list);
  if (sig === sent) return;
  busy = true;
  try {
    S.set("pushmsg", { lang: getLang(), m: words });
    const sub = await subscription(true);   // the phone may have dropped it; with permission it comes back quietly
    const r = await post(sub, list);
    if (!r.ok) throw new Error(r.status);
    sent = sig; retry = 0;
  } catch (_) { retry = Date.now() + 15000; }
  busy = false;
}

// Notifications for timers that already rang in the app aren't needed any more.
export async function clearTimerNotes() {
  try { const reg = await navigator.serviceWorker?.getRegistration(); (await reg?.getNotifications() || []).filter(n => n.tag?.startsWith("panev-timer")).forEach(n => n.close()); } catch (_) {}
}

// A tap on the notification brings the app to cooking.
if (typeof navigator !== "undefined" && navigator.serviceWorker) navigator.serviceWorker.addEventListener("message", e => { if (e.data?.go === "cook" && S.get("cook", null)) go("cook"); });
