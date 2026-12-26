// Settings, and the preference panels shared with the first-run guide.
import { applyCommunity, syncCommunity } from "./community.js";
import {
  $, app, esc, IC, t, getLang, setLang, S, FOODS, ST, saveST, reloadST, resetST, VERSION, openSheet, closeSheet, toast, go, render, L2,
  creditsHTML, verHTML, bindSupport, LOOKS, applyLook, avoidCovered, foodInDiet, allRecipes, fitsMe, standalone, installBlock, bindInstall, stopGuide, onSheetClose, AVOID, CUISINES, download, clamp, sheetEl, feat, PLAN_HOURS, headHTML, DIET_IC, AVOID_IC, CUISINE_IC, GOAL_IC, SKILL_IC
} from "./core.js";
import { canSpeak, canListen, hasVoice, speak } from "./voice.js";
import { DIETS } from "./foods.js";
import { detectLang } from "./i18n.js";
import { openPantry, bindFoodPicker } from "./home.js";
import { dayKey } from "./store.js";
import { pushWhy, pushLive, pushOn, pushOff, syncTimers } from "./push.js";

/* ---------- preference panels: each edits the object it's given ---------- */
export const GOALS = ["quick", "protein", "light", "veggie", "budget", "mealprep", "kids"];
const DIET_OI = { ...DIET_IC, omni: "plate", flexi: "salad" };
export const PANELS = {
  diet: {
    html: p => `<div class="opts" role="radiogroup">${DIETS.map(d => `<button class="opt" role="radio" aria-checked="${p.diet === d}" data-diet="${d}"><i class="oi">${IC[DIET_OI[d]]}</i><b>${t("diet_" + d)}</b><small>${t("diet_" + d + "_d")}</small><i class="tick"></i></button>`).join("")}</div>`,
    bind: (root, p, redraw) => root.querySelectorAll("[data-diet]").forEach(b => b.onclick = () => { p.diet = b.dataset.diet; root.querySelectorAll("[data-diet]").forEach(x => x.setAttribute("aria-checked", x === b)); redraw?.(); })
  },
  avoid: {
    html: p => { const cov = Object.keys(AVOID).filter(a => avoidCovered(a, p.diet));
      return `<div class="otiles">${Object.keys(AVOID).filter(a => !cov.includes(a)).map(a => `<button class="otile" data-av="${a}" aria-pressed="${p.avoid.includes(a)}">${IC[AVOID_IC[a]]}${t("av_" + a)}</button>`).join("")}</div>
      ${cov.length ? `<p class="small">${t("avCovered", { d: t("diet_" + p.diet).toLowerCase(), list: cov.map(a => (t("avA_" + a) === "avA_" + a ? t("av_" + a) : t("avA_" + a)).toLowerCase()).join(", ") })}</p>` : ""}
      <div class="fgrp"><h3>${t("avoidFoodsT")}</h3><div class="pills" id="avf">${p.avoidFoods.map(f => FOODS[f] && foodInDiet(FOODS[f], p.diet) ? `<button class="pill on" data-rmav="${f}" aria-label="${t("remove")}">${esc(L2([FOODS[f].cs, FOODS[f].en]))} ${IC.x}</button>` : "").join("")}</div>
      <div class="fpick"><label class="search sm">${IC.search}<input id="av-add" type="search" placeholder="${t("avoidFoodsPh")}" autocomplete="off"></label><div class="sugg" id="av-add-s"></div></div></div>`; },
    bind: (root, p, redraw) => {
      root.querySelectorAll("[data-av]").forEach(b => b.onclick = () => { const a = b.dataset.av, i = p.avoid.indexOf(a); if (i >= 0) p.avoid.splice(i, 1); else p.avoid.push(a); b.setAttribute("aria-pressed", i < 0);
        if (a === "spicy" && i < 0 && p.hot) { p.hot = false; document.querySelector("[data-hot]")?.setAttribute("aria-checked", false); } });
      root.querySelectorAll("[data-rmav]").forEach(b => b.onclick = () => { p.avoidFoods = p.avoidFoods.filter(f => f !== b.dataset.rmav); redraw(); });
      bindFoodPicker(root, "av-add", id => { if (!p.avoidFoods.includes(id)) p.avoidFoods.push(id); redraw(); }, () => [...p.avoidFoods, ...Object.values(FOODS).filter(f => !foodInDiet(f, p.diet)).map(f => f.id)]);
    }
  },
  cuisines: {
    html: p => { const st = { ...ST, ...p }, n = {}; for (const r of allRecipes()) if (fitsMe(r, st)) n[r.c] = (n[r.c] || 0) + 1;
      return `<div class="otiles">${CUISINES.filter(c => c !== "int" && (n[c] || p.cuisines.includes(c))).map(c => `<button class="otile" data-cu="${c}" aria-pressed="${p.cuisines.includes(c)}">${IC[CUISINE_IC[c]]}${t("c_" + c)} <small>${n[c] || 0}</small></button>`).join("")}</div><p class="small">${t("cuisinesNote")}</p>`; },
    bind: (root, p) => root.querySelectorAll("[data-cu]").forEach(b => b.onclick = () => { const c = b.dataset.cu, i = p.cuisines.indexOf(c); if (i >= 0) p.cuisines.splice(i, 1); else p.cuisines.push(c); b.setAttribute("aria-pressed", i < 0); })
  },
  kitchen: {
    html: p => `<div class="fld"><span>${t("kTime")}</span><div class="otiles" role="group">${[20, 40, 0].map(v => `<button class="otile" data-mt="${v}" aria-pressed="${p.maxTime === v}">${IC[v === 20 ? "timer" : v ? "clock" : "sun"]}${v ? t("upTo", { n: v }) : t("kTimeAny")}</button>`).join("")}</div></div>
      <div class="fld"><span>${t("kSkill")}</span><div class="opts" role="radiogroup">${[1, 2, 3].map(v => `<button class="opt" role="radio" aria-checked="${p.skill === v}" data-sk="${v}"><i class="oi">${IC[SKILL_IC[v]]}</i><b>${t("skill_" + v)}</b><small>${t("skill_" + v + "_d")}</small><i class="tick"></i></button>`).join("")}</div></div>
      <div class="fld"><span>${t("kServ")}</span><div class="servrow plain"><span>${IC.users}${t("kServS")}</span><div class="step"><button data-sd="-1" aria-label="${t("fewer")}">${IC.minus}</button><output id="ks">${p.serv}</output><button data-sd="1" aria-label="${t("moreServ")}">${IC.plus}</button></div></div></div>`,
    bind: (root, p) => {
      root.querySelectorAll("[data-mt]").forEach(b => b.onclick = () => { p.maxTime = +b.dataset.mt; root.querySelectorAll("[data-mt]").forEach(x => x.setAttribute("aria-pressed", x === b)); });
      root.querySelectorAll("[data-sk]").forEach(b => b.onclick = () => { p.skill = +b.dataset.sk; root.querySelectorAll("[data-sk]").forEach(x => x.setAttribute("aria-checked", x === b)); });
      root.querySelectorAll("[data-sd]").forEach(b => b.onclick = () => { p.serv = clamp(p.serv + +b.dataset.sd, 1, 12); root.querySelector("#ks").textContent = p.serv; });
    }
  },
  goals: {
    // At the very end, quietly: "I like it hot". Not in onboarding, not a goal, just for those who look.
    html: p => `<div class="opts">${GOALS.filter(g => !(g === "veggie" && p.diet === "carni") || p.goals.includes(g)).map(g => `<button class="opt" role="checkbox" aria-checked="${p.goals.includes(g)}" data-go="${g}"><i class="oi">${IC[GOAL_IC[g]]}</i><b>${t("goal_" + g)}</b><small>${t("goal_" + g + "_d")}</small><i class="tick sq"></i></button>`).join("")}</div>
      <div class="tglrow hot"><span>${IC.flame}<span><b>${t("hotT")}</b><small>${t("hotS")}</small></span></span><button class="tgl" data-hot role="switch" aria-checked="${!!p.hot}" aria-label="${t("hotT")}"><i></i></button></div>`,
    bind: (root, p, redraw) => {
      root.querySelectorAll("[data-go]").forEach(b => b.onclick = () => { const g = b.dataset.go, i = p.goals.indexOf(g); if (i >= 0) p.goals.splice(i, 1); else p.goals.push(g); b.setAttribute("aria-checked", i < 0); });
      // Liking it hot and avoiding heat can't both be true: the newer choice wins.
      root.querySelector("[data-hot]").onclick = e => { p.hot = !p.hot; e.currentTarget.setAttribute("aria-checked", p.hot); if (p.hot) { p.avoid = p.avoid.filter(a => a !== "spicy"); document.querySelector('[data-av="spicy"]')?.setAttribute("aria-pressed", false); } };
    }
  }
};
export const prefSummary = k => {
  if (k === "diet") return t("diet_" + ST.diet);
  if (k === "avoid") { const av = ST.avoid.filter(a => !avoidCovered(a)), af = ST.avoidFoods.filter(f => FOODS[f] && foodInDiet(FOODS[f])), n = av.length + af.length; return n ? [...av.map(a => t("av_" + a)), ...af.map(f => L2([FOODS[f].cs, FOODS[f].en]))].filter(Boolean).slice(0, 3).join(", ") + (n > 3 ? "…" : "") : t("nothing"); }
  if (k === "cuisines") return ST.cuisines.length ? ST.cuisines.map(c => t("c_" + c)).slice(0, 3).join(", ") + (ST.cuisines.length > 3 ? "…" : "") : t("allCuisines");
  if (k === "kitchen") return `${ST.maxTime ? t("upTo", { n: ST.maxTime }) : t("kTimeAny")} · ${t("skill_" + ST.skill)} · ${ST.serv} ${t("servShort")}`;
  if (k === "goals") { const g = [...ST.goals.map(g => t("goal_" + g)), ...(ST.hot ? [t("hotT")] : [])]; return g.length ? g.slice(0, 3).join(", ") + (g.length > 3 ? "…" : "") : t("nothing"); }
};
function editPref(k, after) {
  const p = structuredClone({ diet: ST.diet, avoid: ST.avoid, avoidFoods: ST.avoidFoods, cuisines: ST.cuisines, maxTime: ST.maxTime, skill: ST.skill, serv: ST.serv, goals: ST.goals, hot: ST.hot });
  const sh = openSheet(t("pref_" + k), `<p class="sub" style="margin:-4px 0 0">${t("pref_" + k + "_s")}</p><div id="pp"></div>`, `<button class="btn" id="pp-ok">${t("save")}</button>`);
  const draw = () => { const b = sh.querySelector("#pp"); b.innerHTML = PANELS[k].html(p); PANELS[k].bind(b, p, draw); };
  draw();
  sh.querySelector("#pp-ok").onclick = () => { Object.assign(ST, p); saveST(); closeSheet(); after?.(); toast(t("prefsSaved")); };
}

/* ---------- features: each can be switched off ---------- */
// Grouped by where they show up, so the list reads at a glance. Voice: reading aloud, then (under it) reading every step by itself and spoken commands.
const FEAT_GROUPS = [
  ["fg_find", [["libPhotos", "cam"], ["searchCats", "search"], ["season", "leaf"], ["macros", "chart"], ["people", "users"], ["pplPhotos", "users"], ["favGroups", "heart"]]],
  ["fg_cook", [["voice", "speak", ["voiceAuto", "voiceCmd"]], ["dinner", "clock"], ["pan", "pan"], ["print", "print"]]],
  ["fg_shop", [["shopPick", "cart"], ["listShare", "qr"]]],
  ["fg_own", [["paste", "paste"], ["photos", "cam"], ["stepClean", "edit"]]]];
const FEAT_ROWS = FEAT_GROUPS.flatMap(g => g[1]);
function featRows() {
  const tg = (f, sub) => {
    const na = (f === "voice" || f === "voiceAuto") && !canSpeak() ? "voiceNo" : f === "voiceCmd" && !canListen() ? "voiceCmdNo" : "";
    return `<div class="tglrow ${sub ? "sub" : ""}"><span>${sub ? "" : IC[FEAT_ROWS.find(x => x[0] === f)[1]]}<span><b>${t("ft_" + f)}</b><small>${t("ft_" + f + "_d")}${na ? " " + t(na) : ""}</small></span></span><button class="tgl" data-ft="${f}" role="switch" aria-checked="${!!ST.feat[f]}" aria-label="${t("ft_" + f)}"><i></i></button></div>`;
  };
  const rows = list => list.map(([f, , subs]) => tg(f) + (subs && ST.feat[f] ? subs.map(x => tg(x, true)).join("") + (f === "voice" && canSpeak() ? `<button class="link" id="voice-test">${IC.speak}${t("voiceTest")}</button>${hasVoice() ? "" : `<p class="small">${t("voiceNoLang")}</p>`}` : "") : "")).join("");
  return FEAT_GROUPS.map(([g, list]) => `<h3 class="fgh">${t(g)}<small>${t("fgOn", { n: list.filter(([f]) => ST.feat[f]).length, m: list.length })}</small></h3>${rows(list)}`).join("");
}

/* ---------- settings ---------- */
// The main page stays short: your taste, the plan and notifications, and rows that open the rest
// (language and look, features, community and Sousto, backup). Each of those is its own page (#/settings/<sub>).
const SUBS = ["look", "feats", "comm", "data"];
const tglRow = (id, ic, title, small, on, attr = "") => `<div class="tglrow"><span>${ic}<span><b>${title}</b>${small ? `<small>${small}</small>` : ""}</span></span><button class="tgl" ${id.startsWith("data-") ? id : `id="${id}"`} role="switch" aria-checked="${!!on}" aria-label="${esc(title)}" ${attr}><i></i></button></div>`;
function planSection() {
  const why = pushWhy(), live = pushLive();
  const notif = why && !live ? `<div class="tglrow"><span>${IC.bell}<span><b>${t("notifT")}</b><small>${t("pushWhy_" + why)}</small></span></span></div>` : tglRow("tp-tgl", IC.bell, t("notifT"), t("notifS"), live);
  const plan = feat("plan");
  return `<section class="setgrp planset"><h2>${t("planSetT")}</h2>
    ${tglRow('data-ft="plan"', IC.cal, t("ft_plan"), t("planSetPlanS"), plan)}
    ${plan ? `<div class="subset">${tglRow('data-ft="planNote"', "", t("ft_planNote"), live || !feat("planNote") ? t("ft_planNote_d") : t("planNoteNeeds"), feat("planNote"))}
      ${feat("planNote") ? `<div class="fld hours"><span>${t("planHourT")}</span><div class="seg wide" role="group" aria-label="${t("planHourT")}">${PLAN_HOURS.map(h => `<button data-ph="${h}" aria-pressed="${ST.planHour === h}">${h}:00</button>`).join("")}</div></div>` : ""}
      ${tglRow('data-ft="planFind"', "", t("ft_planFind"), t("ft_planFind_d"), feat("planFind"))}</div>` : ""}
    ${notif}
    <details class="how"><summary>${t("pushHowT")}</summary><p class="small">${t("pushHow")}</p></details></section>`;
}
function subPage(sub) {
  const head = title => headHTML(title, IC[{ look: "globe", feats: "sliders", comm: "users", data: "note" }[sub]], "", `<a class="icon" href="#/settings" aria-label="${t("back")}">${IC.back}</a>`, "salt");
  if (sub === "look") return head(t("lookPageT")) + `
    <section class="setgrp"><h2>${t("language")}</h2><div class="seg wide" role="group" aria-label="${t("language")}"><button data-l="en" aria-pressed="${getLang() === "en"}">English</button><button data-l="cs" aria-pressed="${getLang() === "cs"}">Čeština</button></div></section>
    <section class="setgrp"><h2>${t("units")}</h2><div class="seg wide" role="group" aria-label="${t("units")}">${["metric", "uk", "us"].map(u => `<button data-un="${u}" aria-pressed="${ST.units === u}">${t("u_" + u)}</button>`).join("")}</div><p class="small">${t("u_" + ST.units + "_d")}</p></section>
    <section class="setgrp"><h2>${t("look")}</h2><div class="seg wide" role="group" aria-label="${t("look")}">${LOOKS.map(l => `<button data-lk="${l}" aria-pressed="${(ST.look || "system") === l}">${t("look_" + l)}</button>`).join("")}</div><p class="small">${t("look_d")}</p>
      <div class="fld"><span>${t("fontT")}</span><div class="seg wide" role="group" aria-label="${t("fontT")}">${["panev", "system"].map(f => `<button data-fn="${f}" aria-pressed="${ST.font === f}">${t("font_" + f)}</button>`).join("")}</div></div><p class="small">${t("font_d")}</p></section>`;
  if (sub === "feats") return head(t("featT")) + `<section class="setgrp feats"><p class="small">${t("featS")}</p>${featRows()}</section>`;
  if (sub === "comm") return head(t("commPageT")) + `
    <section class="setgrp"><h2>${t("commT")}</h2><p>${t("commAbout")}</p>
      <div class="tglrow"><span>${t("commShare")}</span><button class="tgl" id="cm-share" role="switch" aria-checked="${ST.share !== false}" aria-label="${t("commShare")}"><i></i></button></div>
      <div class="tglrow"><span>${t("commUse")}</span><button class="tgl" id="cm-use" role="switch" aria-checked="${ST.community !== false}" aria-label="${t("commUse")}"><i></i></button></div>
      <p class="small">${t("commHow")}</p></section>
    <section class="setgrp sousto"><h2>Sousto</h2><p>${t("soustoAbout")}</p>
      <div class="tglrow"><span>${t("soustoToggle")}</span><button class="tgl" id="so-tgl" role="switch" aria-checked="${ST.sousto}" aria-label="${t("soustoToggle")}"><i></i></button></div>
      <p class="small">${t("soustoHow")}</p><a class="link" href="https://sousto.hrot.org/" target="_blank" rel="noopener">sousto.hrot.org ${IC.ext}</a></section>`;
  if (sub === "data") return head(t("dataT")) + `<section class="setgrp"><p class="small">${t("dataS")}</p>
      <div class="col"><button class="btn ghost" id="exp">${t("backupDl")}</button><button class="btn ghost" id="send">${t("backupSend")}</button>
      <label class="btn ghost" for="imp">${t("backupRestore")}</label><input id="imp" type="file" accept="application/json,.json" hidden>
      <button class="btn ghost danger" id="wipe">${t("wipe")}</button></div></section>`;
  return "";
}
export function renderSettings(nav, sub) {
  stopGuide();
  const page = SUBS.includes(sub) ? sub : "";
  const row = (id, ic, title, val, href) => `<${href ? `a href="${href}"` : "button"} class="srow2" id="${id}">${ic}<span><b>${title}</b>${val ? `<small>${esc(val)}</small>` : ""}</span>${IC.right}</${href ? "a" : "button"}>`;
  const nOn = FEAT_ROWS.flatMap(([f, , s]) => [f, ...(s || [])]), on = nOn.filter(f => ST.feat[f]).length;
  app.innerHTML = `<div class="page settings${page ? " subpage" : ""}">${page ? subPage(page) : `${headHTML(t("nav_settings"), IC.gear, "", "", "salt")}
    <section class="setgrp"><h2>${t("prefsT")}</h2><p class="small">${t("prefsS")}</p>
      ${["diet", "avoid", "cuisines", "kitchen", "goals"].map(k => row("pf-" + k, IC[{ diet: "leaf", avoid: "x", cuisines: "globe", kitchen: "clock", goals: "sparkle" }[k]], t("pref_" + k), prefSummary(k))).join("")}
      ${row("pantry", IC.home, t("pantryT"), t("pantryN", { n: (S.get("pantry", null) ?? []).length || 0 }))}</section>
    ${planSection()}
    <section class="setgrp more"><h2>${t("moreSetT")}</h2>
      ${row("go-look", IC.globe, t("lookPageT"), `${getLang() === "cs" ? "Čeština" : "English"} · ${t("u_" + ST.units)} · ${t("look_" + (ST.look || "system"))}`, "#/settings/look")}
      ${row("go-feats", IC.sliders, t("featT"), t("fgOn", { n: on, m: nOn.length }), "#/settings/feats")}
      ${row("go-comm", IC.users, t("commPageT"), `${t(ST.community !== false ? "commOnS" : "commOffS")} · Sousto ${t(ST.sousto ? "onS" : "offS")}`, "#/settings/comm")}
      ${row("go-data", IC.note, t("dataT"), t("dataRowS"), "#/settings/data")}
      ${!standalone() ? row("inst-open", IC.phone, t("installT"), t("installRowS")) : ""}</section>
    <section class="setgrp about"><h2>${t("aboutT")}</h2><p>${t("aboutS")}</p>${creditsHTML()}<p class="small">${verHTML()}</p></section>`}
  </div>${nav("settings")}`;
  const re = () => { const y = scrollY; renderSettings(nav, page); scrollTo(0, y); };
  const on$ = (sel, fn) => { const e = $(sel); if (e) e.onclick = fn; };
  ["diet", "avoid", "cuisines", "kitchen", "goals"].forEach(k => on$("#pf-" + k, () => editPref(k, re)));
  on$("#pantry", () => openPantry(re));
  app.querySelectorAll("[data-l]").forEach(b => b.onclick = () => { setLang(b.dataset.l); ST.lang = b.dataset.l; saveST(); re(); });
  app.querySelectorAll("[data-lk]").forEach(b => b.onclick = () => { ST.look = b.dataset.lk; saveST(); applyLook(); re(); });
  app.querySelectorAll("[data-un]").forEach(b => b.onclick = () => { ST.units = b.dataset.un; saveST(); re(); });
  app.querySelectorAll("[data-fn]").forEach(b => b.onclick = () => { ST.font = b.dataset.fn; saveST(); applyLook(); re(); });
  app.querySelectorAll("[data-ph]").forEach(b => b.onclick = () => { ST.planHour = +b.dataset.ph; saveST(); syncTimers(); re(); });
  app.querySelectorAll("[data-ft]").forEach(b => b.onclick = () => {
    const f = b.dataset.ft; ST.feat[f] = !ST.feat[f]; saveST(); dispatchEvent(new Event("panev:feat")); re();
    if (f === "voice" && ST.feat.voice && canSpeak()) speak(t("voiceHello"));
  });
  on$("#voice-test", () => { if (!speak(t("voiceHello"))) toast(t("voiceNone")); });
  on$("#cm-share", () => { ST.share = ST.share === false; saveST(); re(); });
  on$("#cm-use", () => { ST.community = ST.community === false; saveST(); applyCommunity(); if (ST.community) syncCommunity(); re(); });
  const tp = $("#tp-tgl");
  if (tp) tp.onclick = async () => {
    tp.disabled = true;
    if (pushLive()) { await pushOff(); toast(t("pushOffDone")); }
    else { const res = await pushOn(); toast(t(res === "on" ? "pushOnDone" : res === "denied" ? "pushDenied" : "pushFail")); }
    re();
  };
  on$("#so-tgl", () => { ST.sousto = !ST.sousto; saveST(); re(); toast(t(ST.sousto ? "soustoOn" : "soustoOff")); });
  on$("#inst-open", () => { const sh = openSheet(t("installT"), `<p class="sub" style="margin:-4px 0 0">${t("installS")}</p>${installBlock()}`); bindInstall(sh, () => closeSheet()); onSheetClose(stopGuide); });
  on$("#exp", () => download(backupBlob(), `panev-${dayKey(new Date())}.json`));
  on$("#send", sendBackup);
  const imp = $("#imp");
  if (imp) imp.onchange = async ev => {
    const f = ev.target.files[0]; if (!f) return;
    try {
      const j = JSON.parse(await f.text());
      if (!j || j.app !== "panev" || typeof j.data !== "object") throw 0;
      S.restore(j.data); reloadST(); if (ST.lang) setLang(ST.lang);
      toast(t("imported")); go("", true); render();
    } catch (_) { toast(t("importBad")); }
    ev.target.value = "";
  };
  on$("#wipe", () => {
    const b = $("#wipe");
    if (!b.dataset.armed) { b.dataset.armed = 1; b.textContent = t("wipeQ"); b.classList.add("armed"); return; }
    S.wipe(); resetST(); setLang(detectLang()); ST.lang = getLang(); go("", true); render();
  });
  bindSupport(app);
  if (sub === "prefs" && !sheetEl) openAllPrefs(re);
}
// From the sliders button on Home: every preference in one sheet.
function openAllPrefs(after) {
  const p = structuredClone({ diet: ST.diet, avoid: ST.avoid, avoidFoods: ST.avoidFoods, cuisines: ST.cuisines, maxTime: ST.maxTime, skill: ST.skill, serv: ST.serv, goals: ST.goals, hot: ST.hot });
  const ks = ["diet", "avoid", "cuisines", "kitchen", "goals"];
  const sh = openSheet(t("prefsT"), ks.map(k => `<div class="fgrp"><h3>${t("pref_" + k)}</h3><div id="pp-${k}"></div></div>`).join(""), `<button class="btn" id="pp-ok">${t("saveShow")}</button>`);
  const draw = k => { const b = sh.querySelector("#pp-" + k); b.innerHTML = PANELS[k].html(p); PANELS[k].bind(b, p, () => draw(k)); };
  ks.forEach(draw);
  sh.querySelector("#pp-ok").onclick = () => { Object.assign(ST, p); saveST(); closeSheet(true); go("", true); toast(t("prefsSaved")); };
  onSheetClose(() => { if (location.hash === "#/settings/prefs") history.replaceState(null, "", "#/settings"); });
}

/* ---------- backup ---------- */
const backupBlob = () => new Blob([JSON.stringify({ app: "panev", v: 1, exported: new Date().toString(), data: S.dump() }, null, 1)], { type: "application/json" });
async function sendBackup() {
  const fname = `panev-${dayKey(new Date())}.json`, file = new File([backupBlob()], fname, { type: "application/json" });
  try { if (navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file], title: "Panev" }); return; } } catch (e) { if (e?.name === "AbortError") return; }
  download(file, fname);
}
