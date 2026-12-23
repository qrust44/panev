// Dinner on time: say when you want to eat, and Panev works out when to start each recipe and each step,
// so everything is ready together. It can remind you (a ring and a message) while Panev is open.
import { esc, IC, t, S, ST, byId, name, toast, openSheet, closeSheet, L2, getLang } from "./core.js";
import { stepText } from "./units.js";
import { dayKey } from "./store.js";

const pad = n => String(n).padStart(2, "0");
const hm = ms => { const d = new Date(ms); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
const short = s => s.length > 90 ? s.slice(0, 88).replace(/\s+\S*$/, "") + "…" : s;

// When each step starts: steps with a timer take their minutes, the rest share what's left of the recipe's time.
export function schedule(items, target) {
  const ev = [];
  for (const { id } of items) {
    const r = byId(id); if (!r) continue;
    const timed = r.steps.reduce((a, s) => a + (s.min || 0), 0), free = r.steps.filter(s => !s.min).length;
    const total = Math.max(r.t, timed), each = free ? Math.max(0, total - timed) / free : 0;
    let at = target - total * 60000;
    r.steps.forEach((s, i) => { ev.push({ at, id, i, r, text: short(stepText(L2(s.t), getLang(), ST.units)) }); at += (s.min || each) * 60000; });
  }
  return ev.sort((a, b) => a.at - b.at || a.i - b.i);
}
// Default time: half past six, or the next half hour by which everything can still be ready.
function defTime(items, day) {
  const need = Math.max(0, ...items.map(x => byId(x.id)?.t || 0)), base = day ? new Date(day + "T18:30") : new Date();
  if (!day) base.setHours(18, 30, 0, 0);
  const soon = Date.now() + need * 60000 + 5 * 60000;
  let at = base.getTime();
  if (at < soon) { at = Math.ceil(soon / 1800000) * 1800000; }
  return at;
}

export function openDinner(items, day = "") {
  items = items.filter(x => byId(x.id));
  if (!items.length) return;
  let target = defTime(items, day);
  const cur = S.get("dinner", null);
  const sh = openSheet(t("dinnerT"), `<p class="sub" style="margin:-4px 0 0">${t("dinnerS")}</p>
    <p class="small">${items.map(x => esc(name(byId(x.id)))).join(" · ")}</p>
    <label class="fld"><span>${t("dinnerAt")}</span><input id="dn-t" type="time" value="${hm(target)}" step="300"></label>
    <div id="dn-b"></div>`,
    `<div class="col"><button class="btn" id="dn-ok">${IC.timer}${t("dinnerRemind")}</button>${cur ? `<button class="btn ghost small" id="dn-off">${t("dinnerOff")}</button>` : ""}<p class="small">${t("dinnerOpen")}</p></div>`);
  const draw = () => {
    const ev = schedule(items, target), first = ev[0]?.at ?? target, late = first < Date.now() - 60000;
    sh.querySelector("#dn-b").innerHTML = `${late ? `<p class="msg warn">${esc(t("dinnerLate", { t: hm(target + (Date.now() - first)) }))}</p>` : `<p class="msg">${esc(t("dinnerStart", { t: hm(first) }))}</p>`}
      <ol class="tline">${ev.map(e => `<li><time>${hm(e.at)}</time><span>${items.length > 1 ? `<b>${esc(name(e.r))}</b> · ` : ""}${esc(t("stepN", { n: e.i + 1 }))}: ${esc(e.text)}</span></li>`).join("")}<li class="end"><time>${hm(target)}</time><span><b>${t("dinnerReady")}</b></span></li></ol>`;
  };
  draw();
  sh.querySelector("#dn-t").onchange = sh.querySelector("#dn-t").oninput = e => {
    const [h, m] = (e.target.value || "").split(":").map(Number); if (!Number.isFinite(h) || !Number.isFinite(m)) return;
    const d = day ? new Date(day + "T00:00") : new Date(); d.setHours(h, m, 0, 0);
    // A time earlier than now today means tomorrow, unless a day was given.
    if (!day && d.getTime() < Date.now() - 3600000) d.setDate(d.getDate() + 1);
    target = d.getTime(); draw();
  };
  sh.querySelector("#dn-ok").onclick = () => {
    // One reminder per recipe start and per step with a timer, only those still ahead.
    const ev = schedule(items, target), now = Date.now();
    const starts = new Set();
    const rem = ev.filter(e => { const k = e.id; const first = !starts.has(k); starts.add(k); return first || e.r.steps[e.i].min; })
      .filter(e => e.at > now - 30000).map(e => ({ at: e.at, id: e.id, i: e.i }));
    S.set("dinner", { target, day: dayKey(new Date(target)), rem });
    closeSheet(); toast(t("dinnerSet", { t: hm(rem[0]?.at ?? target) }));
  };
  const off = sh.querySelector("#dn-off"); if (off) off.onclick = () => { S.del("dinner"); closeSheet(); toast(t("dinnerOffDone")); };
}

// Every second (from cook.js's timer check): a reminder that's due rings once.
export function checkDinner(ring) {
  const d = S.get("dinner", null); if (!d) return;
  if (typeof d !== "object" || !Array.isArray(d.rem)) { S.del("dinner"); return; }
  const now = Date.now();
  if (!(+d.target > 0) || now > d.target + 3600000) { S.del("dinner"); return; }
  const due = d.rem.filter(x => x && +x.at <= now && !x.done);
  if (!due.length) return;
  for (const x of due) x.done = 1;
  S.set("dinner", d);
  const x = due.at(-1), r = byId(x.id);
  if (!r || now - x.at > 10 * 60000) return;
  ring();
  toast(t(x.i === 0 ? "dinnerNowStart" : "dinnerNowStep", { r: name(r), n: x.i + 1 }), () => { location.hash = "#/r/" + encodeURIComponent(r.id); }, t("open"));
}
