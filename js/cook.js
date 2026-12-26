// Cooking mode: one step at a time in big type, the screen stays on, each step's ingredients,
// timers you start and pause with a tap (they keep running while you go on), and "Enjoy" at the end.
import { $, app, esc, IC, t, getLang, S, ST, saveST, byId, name, fmtClock, fmtTime, toast, openSheet, closeSheet, go, rates, setRate, cooked, L2, vibrate, goBack, paintBar, isIOS, isAndroid, standalone, feat, PAN, ART, stepTool } from "./core.js";
import { splat } from "./feel.js";
import { stepText } from "./units.js";
import { ingLine, stepOf } from "./detail.js";
import { canSpeak, canListen, speak, stopSpeak, speaking, listen, stopListen, listening } from "./voice.js";
import { checkDinner } from "./dinner.js";
import { dayKey } from "./store.js";
import { syncTimers, clearTimerNotes, pushWhy, pushOn } from "./push.js";

const cookState = () => S.get("cook", null);
const saveCook = c => S.set("cook", c);

/* ---------- screen stays on ---------- */
let lock = null, wantLock = false;
async function grabLock() {
  if (!wantLock || lock || document.visibilityState !== "visible") return;
  try { lock = await navigator.wakeLock?.request("screen"); lock?.addEventListener("release", () => { lock = null; }); } catch (_) { lock = null; }
}
export function releaseLock() { wantLock = false; try { lock?.release(); } catch (_) {} lock = null; }
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") grabLock(); });

/* ---------- the alarm ---------- */
let actx = null;
export function unlockAudio() {
  try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === "suspended") actx.resume(); } catch (_) {}
}
function beep() {
  if (!actx) return;
  try {
    const now = actx.currentTime;
    for (let i = 0; i < 3; i++) {
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = "sine"; o.frequency.value = 880;
      g.gain.setValueAtTime(0.0001, now + i * 0.45); g.gain.exponentialRampToValueAtTime(0.35, now + i * 0.45 + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.45 + 0.32);
      o.connect(g).connect(actx.destination); o.start(now + i * 0.45); o.stop(now + i * 0.45 + 0.35);
    }
  } catch (_) {}
}
// Called every second from anywhere in the app: a timer that has run out rings once.
export function checkTimers() {
  syncTimers();   // timers on a locked phone (js/push.js), when that's on
  checkDinner(() => { beep(); vibrate([300, 150, 300]); });   // "start cooking now" for dinner on time (js/dinner.js)
  const c = cookState(); if (!c) return;
  let changed = false;
  for (const [i, x] of Object.entries(c.timers || {})) {
    if (x.run && x.end <= Date.now()) {
      x.run = false; x.left = 0; x.rang = true; changed = true;
      beep(); vibrate([300, 150, 300, 150, 600]);
      const r = byId(c.id);
      if (!location.hash.startsWith("#/cook")) toast(t("timerDoneStep", { n: +i + 1 }), () => go("cook"), t("open"));
      else { document.body.classList.add("ring"); setTimeout(() => document.body.classList.remove("ring"), 2600); }
      if (r) document.title = "⏰ " + name(r);
      setTimeout(clearTimerNotes, 1500);
    }
  }
  if (changed) { saveCook(c); if (location.hash.startsWith("#/cook")) draw(); }
}

/* ---------- the view ---------- */
let tick = 0, finish = false, spokenAt = "", shown = "";
const stepSay = (c, r, i) => stepText(stepOf(r, r.steps[i], c.pan), getLang(), ST.units);
export function renderCook() {
  const c = cookState(), r = c && byId(c.id);
  if (!r) { go("", true); return; }
  finish = false; wantLock = true; grabLock();
  document.body.classList.add("cooking"); paintBar();
  draw();
  clearInterval(tick);
  tick = setInterval(() => { if (!location.hash.startsWith("#/cook")) return clearInterval(tick); updateClocks(); }, 250);
}
// Ending cooking without finishing: nothing is counted as cooked; it can be undone for a few seconds.
export function stopCooking() {
  const c = S.get("cook", null); if (!c) return;
  S.del("cook"); leaveCook(); syncTimers(); clearTimerNotes();
  toast(t("ckEnded"), () => { S.set("cook", c); syncTimers(); if ((location.hash || "#/") === "#/") go("", true); });
}
export function leaveCook() { clearInterval(tick); releaseLock(); stopSpeak(); stopListen(); spokenAt = ""; document.body.classList.remove("cooking", "ring"); paintBar(); document.title = "Panev"; }

function timerOf(c, r, i) {
  const s = r.steps[i]; if (!s?.min) return null;
  const x = c.timers[i] || { left: s.min * 60, run: false, dur: s.min * 60 };
  const left = x.run ? (x.end - Date.now()) / 1000 : x.left;
  return { ...x, leftNow: Math.max(0, left) };
}

function draw() {
  const c = cookState(), r = c && byId(c.id);
  if (!r) return;
  const lang = getLang(), k = c.serv / r.s * (+c.pk > 0 ? +c.pk : 1);
  if (finish) return drawFinish(c, r);
  const i = Math.min(c.step, r.steps.length - 1), s = r.steps[i], last = i === r.steps.length - 1;
  const tm = timerOf(c, r, i);
  const others = Object.entries(c.timers || {}).filter(([j, x]) => +j !== i && (x.run || x.rang)).map(([j]) => [+j, timerOf(c, r, +j)]);
  const ings = (s.ings || []).filter(j => r.ings[j]);
  // A picture of what the step is done with (a pan, a pot, a board…), found in its own words.
  const tool = stepTool([].concat(s.t)[0], "cs") || stepTool([].concat(s.t).at(-1), "en");
  app.innerHTML = `<div class="cook" id="cook">
    <header class="ck-top"><button class="icon dk" id="ck-x" aria-label="${t("closeCooking")}">${IC.x}</button>
      <span class="wake">${IC.sun}${t("screenOn")}</span>
      ${feat("voiceCmd") && canListen() ? `<button class="icon dk ${listening() ? "lit" : ""}" id="ck-mic" aria-pressed="${listening()}" aria-label="${t("voiceCmdB")}">${IC.mic}</button>` : ""}
      ${feat("voice") && canSpeak() ? `<button class="icon dk" id="ck-say" aria-label="${t("readAloud")}">${IC.speak}</button>` : ""}
      <button class="icon dk" id="ck-ing" aria-label="${t("ingredients")}">${IC.list}</button></header>
    <div class="ck-prog" aria-hidden="true">${r.steps.map((_, j) => `<i class="${j <= i ? "on" : ""}${j === i ? " now" : ""}"></i>`).join("")}</div>
    <h1 class="ck-k"><i class="ck-n" aria-hidden="true">${i + 1}</i><span>${t("stepOf", { n: i + 1, m: r.steps.length })} · ${esc(name(r))}</span>${tool ? ART(tool, "", "ck-art") : ""}</h1>
    <p class="ck-t" id="ck-t">${esc(stepSay(c, r, i))}</p>
    ${ings.length ? `<div class="ck-ings">${ings.map(j => { const l = ingLine(r.ings[j], k); return `<span><b>${esc(l.amount)}</b> ${esc(l.label)}</span>`; }).join("")}</div>` : ""}
    <div class="sp"></div>
    ${others.length ? `<div class="ck-others">${others.map(([j, x]) => `<button data-jump="${j}" class="${x.leftNow <= 0 ? "done" : ""}">${IC.timer}<span>${t("stepN", { n: j + 1 })}</span><b data-clk="${j}">${x.leftNow <= 0 ? t("timerDone") : fmtClock(x.leftNow)}</b></button>`).join("")}</div>` : ""}
    ${tm ? `<div class="timer ${tm.run ? "run" : ""} ${tm.leftNow <= 0 ? "done" : ""}"><button id="tm" class="tmain" style="--p:${tm.dur ? Math.min(1, tm.leftNow / tm.dur).toFixed(4) : 0}">
        <span class="tl">${tm.leftNow <= 0 ? t("timerDone") : tm.run ? t("timerRunning") : tm.leftNow < tm.dur ? t("timerPaused") : t("timerTap")}</span>
        <b data-clk="${i}">${fmtClock(tm.leftNow)}</b><span class="tb">${tm.leftNow <= 0 ? IC.undo : tm.run ? IC.pause : IC.play}</span></button>
        <button id="tm-add" class="tadd" aria-label="+1 min · ${t("plusMin")}">+1 min</button></div>` : ""}
    ${tm && tm.run && !ST.push && !ST.pushAsked && !pushWhy() ? `<div class="tpush"><p>${t("pushAsk")}</p><div><button class="btn small" id="tp-on">${t("pushOnB")}</button><button class="btn small ghost dk" id="tp-no">${t("pushNo")}</button></div></div>` : ""}
    <div class="ck-nav"><button class="btn ghost dk" id="ck-prev" ${i === 0 ? "disabled" : ""}>${t("prevStep")}</button><button class="btn pap" id="ck-next">${last ? t("finish") : t("nextStep")}</button></div>
  </div>`;
  // The step slides in only when it is a new one, not when a timer redraws the screen.
  if (shown !== c.id + i) { app.querySelector("#cook").classList.add(shown.startsWith(c.id) && +shown.slice(c.id.length) > i ? "stepback" : "stepin"); shown = c.id + i; }
  bind(c, r, i);
  // Read each new step aloud when that's switched on (not again on a timer's redraw).
  const at = c.id + ":" + i;
  if (at !== spokenAt) { spokenAt = at; if (feat("voice") && feat("voiceAuto") && canSpeak()) speak(stepSay(c, r, i)); }
}

function bind(c, r, i) {
  const set = fn => { const cc = cookState(); fn(cc); saveCook(cc); draw(); syncTimers(); };
  const tpOn = $("#tp-on"), tpNo = $("#tp-no");
  if (tpOn) tpOn.onclick = async () => { tpOn.disabled = true; const res = await pushOn(); toast(t(res === "on" ? "pushOnDone" : res === "denied" ? "pushDenied" : "pushFail")); draw(); };
  if (tpNo) tpNo.onclick = () => { ST.pushAsked = true; saveST(); draw(); };
  // The cross asks: end cooking for good (gone from Home, timers off), or just put it aside and come back.
  $("#ck-x").onclick = () => {
    const sh = openSheet(t("ckCloseT"), `<div class="col"><button class="btn" id="ck-end">${IC.x}${t("ckEnd")}</button><button class="btn ghost" id="ck-hide">${t("ckHide")}</button></div><p class="small">${t("ckHideS")}</p>`);
    // The sheet has its own history entry: step off it first, then back to where cooking started.
    const leave = () => { const own = history.state?.sheet; closeSheet(true); if (own) { addEventListener("popstate", () => goBack("r/" + r.id), { once: true }); history.back(); } else goBack("r/" + r.id); };
    sh.querySelector("#ck-hide").onclick = leave;
    sh.querySelector("#ck-end").onclick = () => { stopCooking(); leave(); };
  };
  const say = $("#ck-say"); if (say) say.onclick = () => { if (speaking()) stopSpeak(); else speak(stepSay(c, r, i)); };
  const mic = $("#ck-mic"); if (mic) mic.onclick = () => {
    if (listening()) { stopListen(); draw(); return; }
    const ok = listen(cmd => {
      const cc = cookState(), j = cc ? Math.min(cc.step, r.steps.length - 1) : 0;
      if (cmd === "again") return speak(stepSay(cc, r, j));
      const b = { next: "#ck-next", prev: "#ck-prev", timer: "#tm", ings: "#ck-ing" }[cmd];
      const el = b && $(b); if (el && !el.disabled) el.click(); else if (cmd === "timer") speak(t("voiceNoTimer"));
    }, st => { if (st === "denied") toast(t("voiceDenied")); if (location.hash.startsWith("#/cook")) draw(); });
    if (ok) toast(t("voiceListening")); else toast(t("voiceDenied"));
    draw();
  };
  $("#ck-ing").onclick = () => {
    const k = c.serv / r.s * (+c.pk > 0 ? +c.pk : 1);
    openSheet(t("ingredients") + ` · ${c.serv} ${t("servShort")}`, `<ul class="ings plain">${r.ings.map(g => { const l = ingLine(g, k); return `<li><span class="nm">${esc(l.label)}</span><span class="am">${esc(l.amount)}</span></li>`; }).join("")}</ul>`);
  };
  $("#ck-prev").onclick = () => set(cc => { cc.step = Math.max(0, i - 1); });
  $("#ck-next").onclick = () => { if (i === r.steps.length - 1) { finish = true; markCooked(r); draw(); splat(app.querySelector(".panart"), 14); } else set(cc => { cc.step = i + 1; }); };
  const tm = $("#tm");
  if (tm) tm.onclick = () => {
    unlockAudio();
    set(cc => {
      const x = timerOf(cc, r, i);
      if (x.leftNow <= 0) cc.timers[i] = { left: x.dur, run: false, dur: x.dur };
      else if (x.run) cc.timers[i] = { left: x.leftNow, run: false, dur: x.dur };
      else cc.timers[i] = { end: Date.now() + x.leftNow * 1000, run: true, dur: x.dur };
      document.title = "Panev";
    });
  };
  const ta = $("#tm-add");
  if (ta) ta.onclick = () => set(cc => {
    const x = timerOf(cc, r, i);
    cc.timers[i] = x.run ? { ...x, end: x.end + 60000, dur: x.dur + 60 } : { left: x.leftNow + 60, run: false, dur: Math.max(x.dur, x.leftNow + 60), rang: false };
  });
  app.querySelectorAll("[data-jump]").forEach(b => b.onclick = () => set(cc => { cc.step = +b.dataset.jump; }));
  // Swipe left and right between steps.
  const el = $("#cook"); let x0 = null, y0 = 0;
  el.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  el.addEventListener("touchend", e => {
    if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(dx) < 70 || Math.abs(dy) > Math.abs(dx)) return;
    if (dx < 0 && i < r.steps.length - 1) set(cc => { cc.step = i + 1; });
    if (dx > 0 && i > 0) set(cc => { cc.step = i - 1; });
  });
}
function updateClocks() {
  const c = cookState(), r = c && byId(c.id); if (!r || finish) return;
  app.querySelectorAll("[data-clk]").forEach(b => { const x = timerOf(c, r, +b.dataset.clk); if (x && x.run) { b.textContent = fmtClock(x.leftNow); if (x.dur) b.closest(".tmain")?.style.setProperty("--p", Math.min(1, x.leftNow / x.dur).toFixed(4)); } });
}

function markCooked(r) {
  const all = { ...cooked() }, d = dayKey(new Date()), list = [...(all[r.id] || [])];
  if (list.at(-1) !== d) list.push(d);
  all[r.id] = list.slice(-50); S.set("cooked", all);
}
function drawFinish(c, r) {
  const rt = rates()[r.id] || 0;
  app.innerHTML = `<div class="cook fin">
    <header class="ck-top"><span></span><button class="icon dk" id="ck-x" aria-label="${t("close")}">${IC.x}</button></header>
    <div class="fin-b">${PAN(IC.smile, "toss")}
      <h1>${t("enjoy")}</h1><p>${t("enjoyS")}</p>
      <div class="stars big" role="radiogroup" aria-label="${t("howWasIt")}">${[1, 2, 3, 4, 5].map(v => `<button role="radio" aria-checked="${rt === v}" data-rt="${v}" class="${v <= rt ? "on" : ""}" aria-label="${v}/5">${v <= rt ? IC.starOn : IC.star}</button>`).join("")}</div>
      <p class="small">${t("howWasIt")}</p></div>
    <div class="ck-nav col">${ST.sousto ? `<button class="btn ghost dk" id="fin-sousto">${IC.ext}${t("toSousto")}</button>` : ""}<button class="btn pap" id="fin-done">${t("done")}</button></div>
  </div>`;
  app.querySelectorAll("[data-rt]").forEach(b => b.onclick = () => { setRate(r.id, +b.dataset.rt); drawFinish(c, r); });
  const end = () => { S.del("cook"); leaveCook(); go("r/" + r.id, true); };
  $("#ck-x").onclick = end; $("#fin-done").onclick = end;
  const so = $("#fin-sousto"); if (so) so.onclick = async () => {
    const link = import("./detail.js").then(m => m.soustoLink(r));
    // iPhone home-screen app: copy only (a link would open a throwaway browser). The promise keeps Safari's tap permission.
    if (isIOS && standalone()) { try { await navigator.clipboard.write([new ClipboardItem({ "text/plain": link.then(u => new Blob([u], { type: "text/plain" })) })]); toast(t("soustoCopied")); } catch (_) { toast(t("copyFail")); } return; }
    const url = await link; if (!isAndroid) try { await navigator.clipboard.writeText(url); } catch (_) {} window.open(url, "_blank", "noopener"); };
}
export { fmtTime };
