// The week's meals: recipes put on days, the whole week to the shopping list in one tap, a suggestion for
// the empty days, dinner on time for a day, and the plan printed. Kept on this phone ("plan": {day: [{id, serv}]}).
import { $, app, esc, IC, t, getLang, S, ST, byId, name, allRecipes, fitsMe, score, todayNum, cooked, isFav, favs, pantry, toast, openSheet, closeSheet, tile, nf, fmtTime, feat, norm, macroHTML, headHTML , PLAN } from "./core.js";
import { dayKey } from "./store.js";
import { addToShop } from "./shop.js";
import { matchQ } from "./home.js";
import { findRecipes } from "./find.js";
import { FOODS } from "./foods.js";
import { inSeason } from "./season.js";
import { syncTimers, askPlanNote } from "./push.js";

const obj = v => v && typeof v === "object" && !Array.isArray(v) ? v : {};
// Only well-formed days and entries count, so a damaged backup can't break the plan.
export function planData() {
  const p = obj(S.get("plan", {})), out = {};
  for (const [d, l] of Object.entries(p)) if (/^\d{4}-\d{2}-\d{2}$/.test(d) && Array.isArray(l)) {
    const ok = l.filter(x => x && typeof x.id === "string" && +x.serv > 0).slice(0, 12).map(x => ({ id: x.id, serv: Math.min(40, Math.round(+x.serv)) || 1 }));
    if (ok.length) out[d] = ok;
  }
  return out;
}
// Days more than eight weeks old are let go.
function savePlan(p, added) {
  if (added) setTimeout(askPlanNote, 700);
  const old = dayKey(new Date(Date.now() - 56 * 864e5));
  for (const d of Object.keys(p)) if (d < old || !p[d].length) delete p[d];
  S.set("plan", p);
  syncTimers();   // the reminders for planned meals follow the plan (js/push.js)
}
const monday = off => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7) + off * 7); return d; };
const daysOf = off => { const m = monday(off); return [...Array(7)].map((_, i) => { const d = new Date(m); d.setDate(m.getDate() + i); return d; }); };
const loc = () => getLang() === "cs" ? "cs-CZ" : "en-GB";
const dayName = d => d.toLocaleDateString(loc(), { weekday: "long" });
const dayShort = d => d.toLocaleDateString(loc(), { day: "numeric", month: "numeric" });

export function addToPlan(day, id, serv) {
  const p = planData(), prev = JSON.parse(JSON.stringify(p));
  (p[day] ||= []).push({ id, serv });
  savePlan(p, true);
  return () => { S.set("plan", prev); syncTimers(); };
}

// "Put on the plan": the next seven days, today first.
export function pickDay(id, serv, after) {
  const r = byId(id); if (!r) return;
  const p = planData(), days = [...Array(7)].map((_, i) => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + i); return d; });
  const sh = openSheet(t("toPlan"), `<p class="sub" style="margin:-4px 0 0">${esc(name(r))} · ${serv} ${t("servShort")}</p>
    <div class="menu">${days.map((d, i) => { const k = dayKey(d), n = (p[k] || []).length; return `<button class="mrow" data-day="${k}">${IC.cal}<span><b>${i === 0 ? t("today") : i === 1 ? t("tomorrow") : esc(dayName(d))}</b><small>${esc(dayShort(d))}${n ? " · " + t("planN", { n }) : ""}</small></span></button>`; }).join("")}</div>`);
  sh.querySelectorAll("[data-day]").forEach(b => b.onclick = () => {
    const undo = addToPlan(b.dataset.day, id, serv); closeSheet(); after?.();
    toast(t("planAdded", { d: b.querySelector("b").textContent.toLowerCase() }), () => { undo(); after?.(); });
  });
}

export const thisWeek = () => { PLAN.wk = 0; };
export function renderPlan(navHTML) {
  const p = planData(), days = daysOf(PLAN.wk), today = dayKey(new Date());
  const week = days.flatMap(d => p[dayKey(d)] || []);
  const label = `${dayShort(days[0])} – ${dayShort(days[6])}`;
  app.innerHTML = `<div class="page plan">
    ${headHTML(t("nav_plan"), IC.cal, feat("print") && week.length ? `<button class="icon" id="pl-print" aria-label="${t("printPlan")}">${IC.print}</button>` : "", "", "plate")}
    <div class="wknav"><button class="icon" id="wk-p" aria-label="${t("weekPrev")}">${IC.back}</button><b>${PLAN.wk === 0 ? t("thisWeek") : PLAN.wk === 1 ? t("nextWeek") : PLAN.wk === -1 ? t("lastWeek") : ""} <small>${esc(label)}</small></b><button class="icon" id="wk-n" aria-label="${t("weekNext")}">${IC.right}</button></div>
    ${week.length ? `<div class="row2"><button class="btn" id="pl-shop">${IC.cart}${t("planShop")}</button></div>` : `<p class="small">${t("planEmpty")}</p>`}
    ${feat("planFind") ? `<button class="btn ghost small" id="pl-find">${IC.search}${t("planFindB")}</button>` : ""}
    <button class="btn ghost small" id="pl-fill">${IC.sparkle}${t("planFill")}</button>
    ${days.map(d => { const k = dayKey(d), l = p[k] || [], past = k < today;
      return `<section class="pday ${k === today ? "today" : ""} ${past ? "past" : ""}"><div class="pdh"><i class="dd" aria-hidden="true">${d.getDate()}</i><h2>${esc(dayName(d))} <small>${esc(dayShort(d))}</small></h2>
        ${feat("dinner") && l.length && !past ? `<button class="sech-b" data-dn="${k}">${IC.clock}${t("dinnerShort")}</button>` : ""}</div>
        ${l.length ? `<ul class="plist">${l.map((x, i) => { const r = byId(x.id); return r ? `<li><a href="#/r/${esc(r.id)}">${tile(r)}<span class="rt"><b>${esc(name(r))}</b><small>${fmtTime(r.t)} · ${nf(r.per.kcal)} kcal</small>${macroHTML(r)}</span></a>
          <div class="step sm"><button data-ps="${k}|${i}" data-d="-1" aria-label="${t("fewer")}">${IC.minus}</button><span>${x.serv} <small>${t("servShort")}</small></span><button data-ps="${k}|${i}" data-d="1" aria-label="${t("moreServ")}">${IC.plus}</button></div>
          <button class="icon sm" data-prm="${k}|${i}" aria-label="${t("remove")}">${IC.x}</button></li>` : ""; }).join("")}</ul>` : ""}
        <button class="addday" data-add="${k}">${IC.plus}${t("planAdd")}</button></section>`; }).join("")}
  </div>${navHTML("plan")}`;
  const re = () => { const y = scrollY; renderPlan(navHTML); scrollTo(0, y); };
  $("#wk-p").onclick = () => { PLAN.wk = Math.max(-8, PLAN.wk - 1); renderPlan(navHTML); };
  $("#wk-n").onclick = () => { PLAN.wk = Math.min(8, PLAN.wk + 1); renderPlan(navHTML); };
  app.querySelectorAll("[data-add]").forEach(b => b.onclick = () => addSheet(b.dataset.add, re));
  app.querySelectorAll("[data-prm]").forEach(b => b.onclick = () => {
    const [k, i] = b.dataset.prm.split("|"), q = planData(), prev = JSON.parse(JSON.stringify(q));
    q[k]?.splice(+i, 1); savePlan(q); re(); toast(t("planRemoved"), () => { S.set("plan", prev); syncTimers(); re(); });
  });
  app.querySelectorAll("[data-ps]").forEach(b => b.onclick = () => {
    const [k, i] = b.dataset.ps.split("|"), q = planData(), x = q[k]?.[+i]; if (!x) return;
    x.serv = Math.max(1, Math.min(40, x.serv + +b.dataset.d)); savePlan(q); re();
  });
  app.querySelectorAll("[data-dn]").forEach(b => b.onclick = async () => (await import("./dinner.js")).openDinner(planData()[b.dataset.dn] || [], b.dataset.dn));
  const ps = $("#pl-shop"); if (ps) ps.onclick = () => {
    const undos = week.map(x => addToShop(x.id, x.serv));
    toast(t("planShopped", { n: week.length }), () => undos.reverse().forEach(u => u()));
  };
  $("#pl-fill").onclick = () => { const n = fillWeek(days); re(); toast(n ? t("planFilled", { n }) : t("planFull")); };
  const pf = $("#pl-find"); if (pf) pf.onclick = () => addSheet(null, re);
  const pp = $("#pl-print"); if (pp) pp.onclick = () => printPlan(days);
}

// A suggestion for each empty day from today on: a main dish or soup that fits you, not one cooked in the
// last two weeks, not twice in the week, in your usual order with a little variety.
function fillWeek(days) {
  const p = planData(), today = dayKey(new Date()), C = cooked(), recent = dayKey(new Date(Date.now() - 14 * 864e5));
  const used = new Set(Object.values(p).flat().map(x => x.id));
  const pool = allRecipes().filter(r => fitsMe(r) && r.m === "main" && !used.has(r.id) && !(C[r.id] || []).some(d => d >= recent));
  const day = todayNum();
  pool.sort((a, b) => score(b, day) - score(a, day) + (isFav(b.id) - isFav(a.id)) * 0.5);
  let n = 0, j = 0;
  for (const d of days) {
    const k = dayKey(d);
    if (k < today || (p[k] || []).length) continue;
    // Take from the top, skipping a few so a week isn't five of the same cuisine.
    let pick = null;
    while (j < pool.length && !pick) { const r = pool[j++]; const cs = Object.values(p).flat().map(x => byId(x.id)?.c); if (cs.filter(c => c === r.c).length < 2 || j > pool.length - 3) pick = r; }
    if (!pick) break;
    p[k] = [{ id: pick.id, serv: ST.serv || 2 }]; n++;
  }
  savePlan(p, n > 0);
  return n;
}

// Add a dish to a day (or, with no day, pick the day after). With "by ingredients" on, the search
// understands words like "žampiony" or "moučník jablka" and shows which of your ingredients a dish uses.
function addSheet(day, after) {
  const smart = feat("planFind");
  const sh = openSheet(day ? t("planAddT") : t("planFindT"), `${smart ? `<p class="sub" style="margin:-4px 0 0">${t("planFindS")}</p>` : ""}<label class="search sm">${IC.search}<input id="pa-q" type="search" maxlength="200" placeholder="${smart ? t("planFindPh") : t("searchPh")}" autocomplete="off" aria-label="${t("search")}"></label><p class="small" id="pa-n" aria-live="polite"></p><ul class="rlist" id="pa-l"></ul>`);
  const day0 = todayNum();
  const draw = () => {
    const q = sh.querySelector("#pa-q").value.trim();
    const pool = allRecipes().filter(r => fitsMe(r) || isFav(r.id));
    let list, note = "", seen = [], hits = new Map();
    if (q && smart) {
      const o = findRecipes(pool, q, r => score(r, day0) / 10 + (isFav(r.id) ? 1 : 0), { season: new Set(inSeason()), cooked: new Set(Object.keys(cooked())), favs: new Set(favs()), have: new Set(pantry()) });
      // Words it couldn't read as food or a kind of dish still work as a plain search.
      list = o.list.length ? o.list.map(x => { hits.set(x.r.id, x.hit); return x.r; }) : pool.filter(r => matchQ(r, q) || norm(name(r)).includes(norm(q)));
      const fname = x => FOODS[x] ? (getLang() === "cs" ? FOODS[x].cs : FOODS[x].en).toLowerCase() : x;
      seen = o.P.said.map(([k, p]) => { const v = t(k, p ? { n: p.n, x: fname(p.x) } : undefined); return k.startsWith("meal_") ? v.toLowerCase() : v; }).filter(Boolean);
      note = o.partial ? t("planFindPart") : list.length ? t("planFindN", { n: list.length }) : "";
    } else if (q) list = pool.filter(r => matchQ(r, q) || norm(name(r)).includes(norm(q)));
    else list = [...pool.filter(r => isFav(r.id)), ...pool.filter(r => !isFav(r.id) && ["main", "soup"].includes(r.m)).sort((a, b) => score(b, day0) - score(a, day0))];
    list = list.slice(0, 30);
    const used = r => { const h = hits.get(r.id); return h?.length ? [...new Set(h)].map(f => FOODS[f] ? (getLang() === "cs" ? FOODS[f].cs : FOODS[f].en) : "").filter(Boolean).join(", ") + " · " : ""; };
    sh.querySelector("#pa-n").innerHTML = (seen.length ? `<span class="seen">${esc(t("fx_seen"))} ${seen.map(x => `<b>${esc(x)}</b>`).join(" · ")}</span>` : "") + esc(note);
    sh.querySelector("#pa-l").innerHTML = list.length ? list.map(r => `<li class="rrow"><button class="rpick" data-pick="${esc(r.id)}">${tile(r)}<span class="rt"><b>${esc(name(r))}</b><small>${esc(used(r))}${fmtTime(r.t)} · ${nf(r.per.kcal)} kcal${isFav(r.id) ? " · ♥" : ""}</small>${macroHTML(r)}</span>${IC.plus}</button></li>`).join("") : `<li class="small">${t(q && smart ? "planFindNone" : "noneT")}</li>`;
    sh.querySelectorAll("[data-pick]").forEach(b => b.onclick = () => {
      if (!day) { pickDay(b.dataset.pick, ST.serv || 2, after); return; }
      addToPlan(day, b.dataset.pick, ST.serv || 2); closeSheet(); after(); toast(t("planAddedShort"));
    });
  };
  let qt = 0;
  sh.querySelector("#pa-q").oninput = () => { clearTimeout(qt); qt = setTimeout(draw, 150); };
  draw();
}

async function printPlan(days) {
  const p = planData(), { printHTML } = await import("./share.js");
  const rows = days.map(d => { const l = (p[dayKey(d)] || []).map(x => [byId(x.id), x.serv]).filter(([r]) => r);
    return `<h2>${esc(dayName(d))} <small>${esc(dayShort(d))}</small></h2>${l.length ? `<ul class="pl">${l.map(([r, s]) => `<li><b>${esc(name(r))}</b> · ${s} ${t("servShort")} · ${fmtTime(r.t)}</li>`).join("")}</ul>` : `<p class="pt">–</p>`}`; }).join("");
  printHTML(`<h1>${t("nav_plan")}</h1><p class="pm">${esc(dayShort(days[0]))} – ${esc(dayShort(days[6]))}</p>${rows}`, "plan");
}
