// One recipe: servings, ingredients, nutrition per serving, steps, your rating and note,
// and the buttons: start cooking, shopping list, share, and (when switched on) Sousto.
import {
  grow,
  $, app, esc, IC, t, getLang, S, FOODS, ST, saveST, byId, name, tile, nf, fmtTime, toast, openSheet, closeSheet, go, isFav, toggleFav,
  rates, setRate, notes, setNote, cooked, avoidedIngs, dietOK, heatable, L2, clamp, ownRaw, goBack, TAB, isIOS, isAndroid, standalone, feat, pantry,
  libPhoto, libPhotos, photoTurn,
  DIET_IC, verOf, versionOf, moveMarks, PAN, ART, CUISINE_IC, MEALS
} from "./core.js";
import { PANS, panOf, panRatio, panStep, panNote, panLabel } from "./pan.js";
import { qty, stepText } from "./units.js";
import { SUBS } from "./subs.js";
import { anyFood } from "./match.js";
import { norm } from "./foods.js";
import { addToShop, shopKey } from "./shop.js";
import { openShare } from "./share.js";
import { LIB_BY_ID } from "./recipes.js";
import { navHTML, setMineTab } from "./home.js";
import { splat } from "./feel.js";
import { judge, myVote, withdraw, offer } from "./people.js";
import { pphOn, photosFor, imgURL, votePhoto, preparePhoto, sendPhoto, dropMine } from "./pphotos.js";

// The ingredients in two groups: what makes the dish, then seasoning and extras (spices, oil, water,
// fresh herbs, anything optional). Order within each group stays as written. One group if nothing is extra.
const EXTRA_AISLES = ["spice", "oil"];
function ingGroups(r) {
  // Seasoning goes under its own heading. An optional ingredient that is food (feta, ham, nuts) stays with the
  // main ones, last and marked "optional", so cheese never reads as a spice.
  const main = [], opt = [], extra = [];
  r.ings.forEach((g, i) => { const f = FOODS[g.f], seas = f && (EXTRA_AISLES.includes(f.aisle) || f.kind === "water" || f.kind === "herb"); (seas ? extra : g.opt ? (f ? opt : extra) : main).push(i); });
  main.push(...opt);
  return main.length && extra.length ? [main, extra] : [[...main, ...extra]];
}
const serv = {}; // servings chosen per recipe while the app is open
// A cake, a tray of brownies or a batch of cookies is made whole: start from the recipe's own count.
export const servOf = r => serv[r.id] || (r.own || r.m === "baking" || r.s > 6 ? r.s : ST.serv || r.s);
const ticked = {};
const panSel = {}; // the tin chosen per recipe while the app is open
// The tin chosen for a recipe and how much that scales everything (1 when it's the recipe's own tin).
export function panFor(r) {
  const from = feat("pan") ? panOf(r) : null, to = from && PANS.find(p => p.k === panSel[r.id]);
  return { from, to: to && to.k !== from.k ? to : null, k: to && to.k !== from.k ? panRatio(from, to) : 1 };
}
// A step's text in this language, with the chosen tin's size where it fits.
export function stepOf(r, s, panKey) {
  const from = panKey && feat("pan") ? panOf(r) : null, to = from && PANS.find(p => p.k === panKey);
  return panStep(L2(s.t), from, to);
}

export const DIET_BADGES = ["vegan", "veg", "pesc", "gf", "df", "lowcarb", "keto", "paleo", "carni", "fruit", "hp"];
export const badgeOK = (r, b) => b === "gf" || b === "df" || b === "hp" ? r.tags.includes(b) : !!r.fits[b];

// English names are plural ("Peppers"); one piece reads "1 pepper", not "1 Peppers".
const one = s => /[^s]s$/.test(s) ? s.replace(/(o)es$|s$/, "$1") : s;
export function ingLine(g, k) {
  const f = FOODS[g.f];
  let label = f ? L2([f.cs, f.en]) : g.name;
  if (f && getLang() === "en" && g.u === "pc" && !f.pw && g.q != null && g.q * k <= 1) label = one(label);
  return { label, amount: qty(g.f ? g : { ...g, f: null }, k, getLang(), ST.units) };
}

// Ingredients written in your own words: what each was recognised as, and what couldn't be counted.
function nutGuess(r) {
  const lab = id => { const f = anyFood(id); return L2([f.cs, f.en]) + (f.sousto ? " (Sousto)" : ""); };
  const g = r.guessed.filter(([n, id]) => norm(n) !== norm(L2([anyFood(id).cs, anyFood(id).en])));
  return (g.length ? `<p class="small guess">${t("nutGuessed")} ${g.map(([n, id]) => `${esc(n)} = ${esc(lab(id))}`).join(", ")}.</p>` : "")
    + (r.uncounted.length ? `<p class="small guess">${t("nutUncounted")} ${r.uncounted.map(esc).join(", ")}.</p>` : "");
}

// Library recipes changed by the community: what changed, in a line, and the original one tap away.
const origView = new Set();
function commNote(cur, cm, showingOrig) {
  const nm = f => esc(L2([FOODS[f].cs, FOODS[f].en]));
  const items = cm.c.map(ch => { const f = ch.slice(1).split(":")[0], x = ch.split(":")[1];
    return ch[0] === "-" ? `${nm(f)} → ${t("optional")}` : ch[0] === "~" ? `${nm(f)} ×${nf(+x)}` : `+ ${nm(f)}`; });
  return `<div class="comm${showingOrig ? " off" : ""}"><p><b>${t(showingOrig ? "cmOrig" : "cmT", { n: cm.n })}</b>${showingOrig ? "" : `<span>${items.map(s => `<i>${s}</i>`).join("")}</span>`}</p><button class="lnk" id="comm-tg">${t(showingOrig ? "cmShow" : "cmShowOrig")}</button></div>`;
}

// A recipe from a user: said plainly that it isn't Panev's own, with "fine by me" and "don't want it".
function pplNote(r) {
  const v = myVote(r.ppl.id), base = r.from && LIB_BY_ID[r.from];
  return `<div class="pplbox" role="note"><p><b>${t("pplT")}</b>${t("pplS")}${base ? ` ${t("pplFrom")} <a href="#/r/${encodeURIComponent(base.id)}">${esc(name(base))}</a>.` : ""}</p>
    ${r.ppl.up + r.ppl.dn ? `<p class="small">${t("pplVotes", { up: r.ppl.up, dn: r.ppl.dn })}</p>` : ""}
    <div class="row2"><button class="btn ghost small${v === 1 ? " on" : ""}" id="pp-ok" aria-pressed="${v === 1}">${IC.check}${t(v === 1 ? "pplOkDone" : "pplOk")}</button><button class="btn ghost small danger" id="pp-no">${IC.x}${t("pplNo")}</button></div></div>`;
}

// Every photo of a recipe: the Commons ones and the approved ones from people. They take turns at the top (a different
// one each day); "All photos" shows them all.
function allPhotos(r) {
  const lib = libPhotos(r).map(p => ({ ...p, k: "lib" }));
  const ppl = pphOn() && !r.own && !r.ppl ? photosFor(r.id).ok.map(p => ({ big: imgURL(p.id), k: "ppl", id: p.id })) : [];
  return [...lib, ...ppl];
}
const credit = p => p.k === "lib" ? `${t("phBy")} <a href="${esc(p.page)}" target="_blank" rel="noopener">${esc(p.by)}</a>, ${esc(p.lic)}, Wikimedia Commons` : t("pphOpen");
function heroPhoto(r) {
  const all = allPhotos(r); if (!all.length) return "";
  const p = all[photoTurn(r.id, all.length)];
  return `<figure class="rphoto"><button class="rph-open" id="rph-open" aria-label="${t("phAll", { n: all.length })}"><img src="${p.big}" alt="${esc(name(r))}" width="600" height="400" decoding="async" onerror="this.closest('figure').nextElementSibling?.classList.remove('withph');this.closest('figure').remove()">${all.length > 1 ? `<span class="rph-n" aria-hidden="true">${IC.cam}${all.length}</span>` : ""}</button>
    <figcaption>${credit(p)}</figcaption></figure>`;
}
const heroHas = r => allPhotos(r).length > 0;
function openGallery(r) {
  const all = allPhotos(r);
  openSheet(t("phAllT"), `<div class="rgal">${all.map(p => `<figure><img src="${p.big}" alt="${esc(name(r))}" loading="lazy" decoding="async" onerror="this.closest('figure').remove()"><figcaption>${credit(p)}</figcaption></figure>`).join("")}</div>`);
}

// Photos from people (js/pphotos.js): approved ones in a row, one new one asking "fits?", yours with a way to delete it.
function pphHTML(r) {
  const { ok, wait, my } = photosFor(r.id), img = (id, cls) => `<img class="${cls}" src="${imgURL(id)}" alt="${t("pphOpen")}" loading="lazy" decoding="async" onerror="this.closest('[data-ph]')?.remove()">`;
  return `<section class="pph"><h2>${t("pphT")}</h2>
    ${ok.length ? `<div class="pph-row">${ok.map(p => `<button class="pph-t" data-ph="${p.id}" aria-label="${t("pphOpen")}">${img(p.id, "")}</button>`).join("")}</div>` : !wait && !my ? `<p class="small">${t("pphNone")}</p>` : ""}
    ${wait ? `<div class="pph-wait" data-ph="${wait.id}">${img(wait.id, "")}<div><p>${t("pphWait")}</p><div class="row2"><button class="btn ghost small" data-phv="1">${IC.check}${t("pphFit")}</button><button class="btn ghost small danger" data-phv="-1">${IC.x}${t("pphNoFit")}</button></div></div></div>` : ""}
    ${my ? `<div class="pph-my" data-ph="${my.id}">${img(my.id, "")}<div><p class="small">${t(my.ok ? "pphMineOk" : "pphMine")}</p><button class="lnk" id="pph-del">${t("pphDel")}</button></div></div>` : ""}
    <button class="btn ghost small" id="pph-add">${IC.cam}${t(my ? "pphAddAgain" : "pphAdd")}</button></section>`;
}
function pphBind(r, re) {
  const w = app.querySelector(".pph-wait");
  w?.querySelectorAll("[data-phv]").forEach(b => b.onclick = () => { const v = +b.dataset.phv; votePhoto(w.dataset.ph, v); toast(t(v > 0 ? "pphThanks" : "pphHidden"), v < 0 ? () => { votePhoto(w.dataset.ph, 0); re(); } : null); re(); });
  app.querySelectorAll(".pph-t").forEach(b => b.onclick = () => {
    const id = b.dataset.ph, sh = openSheet(t("pphOpen"), `<img class="pph-big" src="${imgURL(id)}" alt="${t("pphOpen")}"><div class="row2"><button class="btn ghost small danger" id="pph-no">${IC.x}${t("pphNoFit")}</button></div>`);
    sh.querySelector("#pph-no").onclick = () => { votePhoto(id, -1); closeSheet(); toast(t("pphHidden"), () => { votePhoto(id, 0); re(); }); re(); };
  });
  const del = $("#pph-del"); if (del) del.onclick = () => { dropMine(r.id); toast(t("pphDeleted")); re(); };
  $("#pph-add").onclick = async () => {
    const here = location.hash;
    let img; try { img = await preparePhoto(); } catch (_) { img = null; toast(t("pphBad")); return; }
    if (!img || location.hash !== here) return;
    const sh = openSheet(t("pphSendT"), `<img class="pph-big" src="${img}" alt=""><p class="sub">${t("pphSendS")}</p><button class="btn pap" id="pph-go">${IC.check}${t("pphSend")}</button>`);
    sh.querySelector("#pph-go").onclick = async e => {
      e.currentTarget.disabled = true;
      const here = location.hash;
      try { await sendPhoto(r.id, img); closeSheet(); toast(t("pphSent")); if (location.hash === here) re(); }
      catch (er) { closeSheet(); toast(t(er.message === "offline" ? "pphOffline" : er.message === "slow" ? "pphSlow" : "pphFail")); }
    };
  };
}

// "To shopping list": first a short list of what you'd buy. Already off: what's in your pantry at home and what
// you ticked in the recipe. Untick what you have or don't want; for something you leave out that has a known
// stand-in, one tap puts that on the list instead. Settings → Features → "Choose what to buy" skips this.
function pickShop(r, n, serv, k, tk) {
  const have = new Set(pantry()), seen = new Set(), rows = [];
  r.ings.forEach((g, i) => {
    if (g.opt || FOODS[g.f]?.kind === "water") return;
    const key = shopKey(g); if (seen.has(key)) return; seen.add(key);
    const l = ingLine(g, k), home = !!g.f && have.has(g.f), sub = SUBS[g.f];
    rows.push({ key, i, l, home, on: !home && !tk.has(i), sub: sub ? L2(sub).split(/(?<=[^.]{12})\.\s/)[0].replace(/\.$/, "") : "" });
  });
  const alt = new Set();
  const sh = openSheet(t("spT"), `<p class="sub" style="margin:-4px 0 6px">${t("spS")}</p><ul class="spick">${rows.map((x, j) => `<li><label><input type="checkbox" data-sp="${j}" ${x.on ? "checked" : ""}><span class="nm">${esc(x.l.label)}${x.home ? ` <small>${t("spHome")}</small>` : ""}</span><span class="am">${esc(x.l.amount)}</span></label>${x.sub ? `<button class="lnk spalt" data-spalt="${j}" aria-pressed="false" ${x.on ? "hidden" : ""}>${IC.plus}${t("spAlt")} <b>${esc(x.sub)}</b></button>` : ""}</li>`).join("")}</ul>`, `<button class="btn" id="sp-ok"></button>`);
  const count = () => { const c = sh.querySelectorAll("[data-sp]:checked").length + alt.size; sh.querySelector("#sp-ok").textContent = c ? t("spAdd", { n: c }) : t("spNone"); };
  sh.querySelectorAll("[data-sp]").forEach(b => b.onchange = () => {
    const j = +b.dataset.sp, a = sh.querySelector(`[data-spalt="${j}"]`);
    if (a) { a.hidden = b.checked; if (b.checked) { alt.delete(j); a.setAttribute("aria-pressed", "false"); } }
    count();
  });
  sh.querySelectorAll("[data-spalt]").forEach(a => a.onclick = () => { const j = +a.dataset.spalt; if (alt.has(j)) alt.delete(j); else alt.add(j); a.setAttribute("aria-pressed", alt.has(j)); count(); });
  count();
  sh.querySelector("#sp-ok").onclick = () => {
    const skip = rows.filter((x, j) => !sh.querySelector(`[data-sp="${j}"]`).checked).map(x => x.key);
    const extra = [...alt].map(j => `${rows[j].sub} (${t("spFor")} ${rows[j].l.label.toLowerCase()})`);
    if (skip.length === rows.length && !extra.length) { closeSheet(); return; }
    const undo = addToShop(r.id, serv, skip, extra);
    closeSheet();
    toast(t("addedShop", { n }), () => { undo(); });
  };
}

export function renderDetail(id) {
  let r = byId(id);
  const cm = r?.comm, showOrig = !!cm && origView.has(id);
  if (showOrig) r = r.orig;
  if (!r) { app.innerHTML = `<div class="page"><header class="top"><button class="icon" id="back" aria-label="${t("back")}">${IC.back}</button></header><div class="empty">${ART("cloche", IC.search, "inempty")}<b>${t("notFoundT")}</b><a class="btn small" href="#/">${t("browse")}</a></div></div>${navHTML(TAB.cur)}`; $("#back").onclick = () => goBack(""); return; }
  const pf = panFor(r), n = servOf(r), k = n / r.s * pf.k, avoid = new Set(avoidedIngs(r)), tk = ticked[r.id] || (ticked[r.id] = new Set());
  const fav = isFav(r.id), rt = rates()[r.id] || 0, note = notes()[r.id] || "", cc = (cooked()[r.id] || []).length;
  const warn = [];
  if (!dietOK(r)) warn.push(t("warnDiet", { d: t("diet_" + ST.diet).toLowerCase() }));
  if (avoid.size) warn.push(t("warnAvoid", { x: [...avoid].map(i => ingLine(r.ings[i], 1).label.toLowerCase()).join(", ") }));
  const badges = DIET_BADGES.filter(b => badgeOK(r, b) && !(b === "veg" && r.fits.vegan) && !(b === "pesc" && r.fits.veg) && !(b === "lowcarb" && r.fits.keto));
  const N = r.per;
  app.innerHTML = `<div class="page detail">
    <header class="top"><button class="icon" id="back" aria-label="${t("back")}">${IC.back}</button><span class="sp"></span>
      <button class="icon ${fav ? "favon" : ""}" id="fav" aria-pressed="${fav}" aria-label="${t(fav ? "favOff" : "favOn")}">${fav ? IC.heartOn : IC.heart}</button>
      ${feat("plan") ? `<button class="icon" id="toplan" aria-label="${t("toPlan")}">${IC.cal}</button>` : ""}
      <button class="icon" id="share" aria-label="${t("share")}">${IC.share}</button>
      <button class="icon" id="more" aria-label="${t("more")}">${IC.dots}</button></header>
    ${heroPhoto(r)}
    <div class="hero m-${MEALS.includes(r.m) ? r.m : "main"}${heroHas(r) ? " withph" : ""}">${tile(r, "hero")}<div><h1>${esc(name(r))}</h1>
      <p class="meta"><span>${IC.clock}${fmtTime(r.t)}</span><span>${IC.flame}${t("diff_" + r.d)}</span>${r.c ? `<span>${IC[CUISINE_IC[r.c]] || IC.globe}${t("c_" + r.c)}</span>` : ""}${feat("macros") ? "" : `<span class="kc">${nf(N.kcal)} kcal</span>`}</p></div></div>
    ${!r.own && !r.ppl && versionOf(r.id) ? `<p class="msg verhas">${IC.edit}<span>${t("verHas")} <a class="link" href="#/r/${esc(versionOf(r.id).id)}">${t("verOpen")}</a></span></p>` : ""}
    ${r.ppl ? pplNote(r) : r.own && r.sid && feat("people") ? `<p class="pplown${r.gone ? " gone" : ""}">${IC.users}<span>${t(r.gone ? "pplGone" : "pplShared")}</span></p>` : ""}
    ${badges.length ? `<div class="badges">${badges.map(b => `<span class="badge-d">${IC[DIET_IC[b]] || ""}${t("p_" + b)}</span>`).join("")}</div>` : ""}
    ${warn.length ? `<div class="msg warn">${warn.map(w => `<span>${esc(w)}</span>`).join("")}</div>` : ""}
    <div class="servrow"><span>${IC.users}<b>${t("servings")}</b></span><div class="step"><button id="s-minus" aria-label="${t("fewer")}">${IC.minus}</button><output id="sv" aria-live="polite">${n}</output><button id="s-plus" aria-label="${t("moreServ")}">${IC.plus}</button></div></div>
    ${pf.from ? `<div class="panrow"><span>${t("panT")}</span><select id="pan" aria-label="${t("panT")}"><option value="">${esc(panLabel(pf.from))} · ${t("panOrig")}</option>${PANS.filter(p => p.k !== pf.from.k).map(p => `<option value="${p.k}" ${pf.to?.k === p.k ? "selected" : ""}>${esc(panLabel(p))}</option>`).join("")}</select></div>${pf.to ? `<p class="msg">${esc(panNote(pf.from, pf.to))}</p>` : ""}` : ""}
    <div class="acts">
      <button class="btn pap" id="cook">${IC.pan}${t("startCooking")}</button>
      <div class="row2"><button class="btn ghost" id="toshop">${IC.cart}${t("toShop")}</button>${ST.sousto ? `<button class="btn ghost" id="sousto">${IC.ext}${t("toSousto")}</button>` : ""}</div>
    </div>
    ${feat("macros") ? `<section class="card nut"><div class="nbar" aria-hidden="true"><i class="np" style="flex:${N.p * 4}"></i><i class="nc" style="flex:${N.c * 4}"></i><i class="nf" style="flex:${N.f * 9}"></i></div><div class="nk"><b>${nf(N.kcal)}</b><span>kcal<br>${t("perServing")}</span></div>
      <div class="nm3"><span class="np"><b>${nf(N.p)} g</b>${t("protein")}</span><span class="nc"><b>${nf(N.c)} g</b>${t("carbs")}</span><span class="nf"><b>${nf(N.f)} g</b>${t("fat")}</span></div>
      <div class="nsm">${t("fiber")} ${nf(N.fib, 1)} g · ${t("sugar")} ${nf(N.sug, 1)} g · ${t("salt")} ${nf(N.salt, 1)} g${r.portion ? ` · ${t("portion")} ~${nf(r.portion)} g` : ""}</div>
      <p class="small">${t("nutNote")}</p></section>` : ""}${nutGuess(r)}
    <section class="ingsec"><div class="sech"><h2>${IC.list}${t("ingredients")}</h2><button class="sech-b" id="adjust2">${IC.edit}${t(r.own ? "editIngs" : "adjustIngs")}</button></div>${cm ? commNote(r, cm, showOrig) : ""}${ingGroups(r).map((grp, gi) => `${gi ? `<h3 class="ingsub">${t("ingsExtra")}</h3>` : ""}<ul class="ings">${grp.map(i => { const g = r.ings[i], l = ingLine(g, k), sub = !g.opt && SUBS[g.f]; return `<li class="${avoid.has(i) ? "avoid" : ""} ${tk.has(i) ? "tk" : ""}"><button data-tk="${i}" aria-pressed="${tk.has(i)}"><span class="ck">${IC.check}</span><span class="nm">${esc(l.label)}${g.opt ? ` <small>(${t("optional")})</small>` : ""}${g.fry ? ` <small>(${t("forFrying")})</small>` : ""}${avoid.has(i) ? ` <small class="av">${t("youAvoid")}</small>` : ""}</span><span class="am">${esc(l.amount)}</span></button>${sub ? `<button class="altb" data-alt="${i}" aria-expanded="false">${t("swap")}</button><p class="alt" id="alt-${i}" hidden><b>${t("noHave")}</b> ${esc(L2(sub))}</p>` : ""}</li>`; }).join("")}</ul>`).join("")}${r.own ? "" : `<p class="inghint">${t("ingsHint")}</p>`}</section>
    <section class="stepsec"><h2>${IC.flame}${t("steps")}</h2><ol class="steps">${r.steps.map((s, i) => `<li><span class="n">${i + 1}</span><p>${esc(stepText(stepOf(r, s, pf.to?.k), getLang(), ST.units))}${s.min ? ` <span class="tbadge">${IC.timer}${fmtTime(s.min)}</span>` : ""}</p></li>`).join("")}</ol></section>
    ${r.x ? `<section class="tip"><b>${IC.sparkle}${t("tip")}</b><p>${esc(L2(r.x))}</p></section>` : ""}
    ${ST.hot && (r.flags.includes("X") || heatable(r)) ? `<section class="tip hot"><b>${IC.flame}${t("hotTip")}</b><p>${t(r.flags.includes("X") ? "hotMore" : "hotAdd")}</p></section>` : ""}
    ${pphOn() && !r.own && !r.ppl ? pphHTML(r) : ""}
    <section class="card mine"><h2>${IC.star}${t("yourRating")}</h2><div class="stars" role="radiogroup" aria-label="${t("yourRating")}">${[1, 2, 3, 4, 5].map(v => `<button role="radio" aria-checked="${rt === v}" data-rt="${v}" aria-label="${v}/5" class="${v <= rt ? "on" : ""}">${v <= rt ? IC.starOn : IC.star}</button>`).join("")}</div>
      ${cc ? `<p class="small">${t("cookedTimes", { n: cc })}</p>` : ""}
      <label class="fld"><span>${t("yourNote")}</span><textarea id="note" rows="2" maxlength="800" placeholder="${t("notePh")}">${esc(note)}</textarea></label>
      <div class="ntsave"><button class="btn pap small" id="note-ok"></button><a class="link" id="note-go" href="#/mine">${t("noteWhere")}</a></div></section>
    <p class="small center src">${r.ppl ? t("pplRecipe") : r.own ? (verOf(r) ? `${t("verRecipe")} <a class="link" href="#/r/${esc(r.from)}">${t("verOrig")}</a>` : t("ownRecipe")) : t("libRecipe")}</p>
  </div>${navHTML(TAB.cur)}`;
  const re = () => { const y = scrollY; keep(); renderDetail(id); scrollTo(0, y); };
  if (r.ppl) {
    const pid = r.ppl.id;
    $("#pp-ok").onclick = () => { const on = myVote(pid) === 1; judge(pid, on ? 0 : 1); if (!on) toast(t("pplThanks")); re(); };
    $("#pp-no").onclick = () => { judge(pid, -1); toast(t("pplHidden"), () => { judge(pid, 0); go("r/" + id); }); goBack(""); };
  }
  if ($("#pph-add")) pphBind(r, re);
  if ($("#rph-open")) $("#rph-open").onclick = () => openGallery(r);
  $("#back").onclick = () => goBack("");
  $("#fav").onclick = () => { const on = toggleFav(r.id); toast(t(on ? "favAdded" : "favRemoved")); re(); if (on) { $("#fav")?.classList.add("pop"); splat($("#fav")); } };
  $("#s-minus").onclick = () => { serv[r.id] = clamp(n - 1, 1, 40); re(); };
  $("#s-plus").onclick = () => { serv[r.id] = clamp(n + 1, 1, 40); re(); };
  $("#comm-tg") && ($("#comm-tg").onclick = () => { if (origView.has(id)) origView.delete(id); else origView.add(id); renderDetail(id); });
  app.querySelectorAll("[data-alt]").forEach(b => b.onclick = () => { const p = $("#alt-" + b.dataset.alt), open = p.hidden; p.hidden = !open; b.setAttribute("aria-expanded", open); });
  app.querySelectorAll("[data-tk]").forEach(b => b.onclick = () => { const i = +b.dataset.tk; if (tk.has(i)) tk.delete(i); else tk.add(i); b.setAttribute("aria-pressed", tk.has(i)); b.parentElement.classList.toggle("tk", tk.has(i)); });
  app.querySelectorAll("[data-rt]").forEach(b => b.onclick = () => { const v = +b.dataset.rt; setRate(r.id, v === rt ? 0 : v); re(); });
  // A recipe you already adjusted: adjusting it again changes your version, not a second copy.
  $("#adjust2").onclick = () => { const v = !r.own && !r.ppl && versionOf(r.id); go("edit/" + (r.own ? r.id : v ? v.id : "copy:" + r.id)); };
  // What you type is kept even if you leave without the button; the button confirms it and says where to find it.
  const nt = $("#note"), nk = $("#note-ok"), ng = $("#note-go"); let ntT = 0;
  const keep = () => { clearTimeout(ntT); setNote(r.id, nt.value); };
  const ntDraw = done => { nk.innerHTML = done ? IC.check + t("noteSaved") : t("save"); nk.classList.toggle("pap", !done); nk.classList.toggle("ghost", done); ng.hidden = !done; };
  ntDraw(!!note); grow(nt);
  nt.oninput = () => { ntDraw(false); clearTimeout(ntT); ntT = setTimeout(keep, 400); };
  nt.onchange = nt.onblur = keep;
  nk.onclick = () => {
    const had = !!note, v = nt.value.trim(); keep(); nt.blur();
    if (v) { ntDraw(true); toast(t("noteDone")); } else if (had) { toast(t("noteGone")); re(); } else if (rates()[r.id]) toast(t("rateDone")); else nt.focus();
  };
  ng.onclick = () => { keep(); setMineTab("noted"); };
  $("#cook").onclick = () => startCooking(r, n, pf);
  $("#toshop").onclick = () => feat("shopPick") ? pickShop(r, n, Math.round(n * pf.k * 10) / 10, n / r.s * pf.k, tk) : (() => { const undo = addToShop(r.id, Math.round(n * pf.k * 10) / 10); toast(t("addedShop", { n }), () => { undo(); }); })();
  const pn = $("#pan"); if (pn) pn.onchange = () => { if (pn.value) panSel[r.id] = pn.value; else delete panSel[r.id]; re(); };
  const tp = $("#toplan"); if (tp) tp.onclick = async () => (await import("./plan.js")).pickDay(r.id, n);
  $("#share").onclick = () => openShare(r, n);
  $("#more").onclick = () => moreMenu(r);
  // Android: the link opens Sousto by itself (the installed app takes its links, and a browser tab shares its data),
  // so one tap goes straight there, nothing copied. Elsewhere a sheet explains what happens first.
  const so = $("#sousto"); if (so) { const link = isAndroid ? soustoLink(r) : null; so.onclick = async () => isAndroid ? window.open(await link, "_blank", "noopener") : openSousto(r); }
}

export function startCooking(r, n, pf = { k: 1 }) {
  const c = S.get("cook", null), pan = pf.to?.k || "";
  if (!c || c.id !== r.id || c.serv !== n || (c.pan || "") !== pan) S.set("cook", { id: r.id, serv: n, step: 0, timers: {}, at: Date.now(), ...(pan ? { pan, pk: pf.k } : {}) });
  go("cook");
}

function moreMenu(r) {
  const sh = openSheet(name(r), `<div class="menu">
    ${r.own ? `<button class="mrow" id="m-edit">${IC.edit}${t("editRecipe")}</button>` : `<button class="mrow" id="m-copy">${IC.copy}${t("copyAsOwn")}</button>`}
    <button class="mrow" id="m-shop">${IC.cart}${t("toShop")}</button>
    ${feat("plan") ? `<button class="mrow" id="m-plan">${IC.cal}${t("toPlan")}</button>` : ""}
    ${feat("dinner") ? `<button class="mrow" id="m-dinner">${IC.clock}${t("dinnerT")}</button>` : ""}
    ${feat("print") ? `<button class="mrow" id="m-print">${IC.print}${t("printRecipe")}</button>` : ""}
    <button class="mrow" id="m-share">${IC.share}${t("shT")}</button>
    ${r.own ? `<button class="mrow danger" id="m-del">${IC.trash}${t("deleteRecipe")}</button>` : ""}</div>`);
  sh.querySelector("#m-shop").onclick = () => { const n = servOf(r); const undo = addToShop(r.id, n); closeSheet(); toast(t("addedShop", { n }), undo); };
  sh.querySelector("#m-share").onclick = () => openShare(r, servOf(r));
  const mp = sh.querySelector("#m-plan"); if (mp) mp.onclick = async () => (await import("./plan.js")).pickDay(r.id, servOf(r));
  const md = sh.querySelector("#m-dinner"); if (md) md.onclick = async () => (await import("./dinner.js")).openDinner([{ id: r.id, serv: servOf(r) }]);
  const mpr = sh.querySelector("#m-print"); if (mpr) mpr.onclick = async () => { closeSheet(true); (await import("./share.js")).printRecipe(r, servOf(r), panFor(r)); };
  const e = sh.querySelector("#m-edit"); if (e) e.onclick = () => { closeSheet(true); go("edit/" + r.id); };
  const c = sh.querySelector("#m-copy"); if (c) c.onclick = () => { closeSheet(true); go("edit/copy:" + r.id); };
  const d = sh.querySelector("#m-del"); if (d) d.onclick = () => {
    if (!d.dataset.armed) { d.dataset.armed = 1; d.textContent = t("deleteQ"); return; }
    const prev = ownRaw(), ph = S.get("ph:" + r.id, null), mine = prev.find(x => x.id === r.id), marks = ["favs", "rates", "notes"].map(k => [k, S.get(k, null)]);
    S.set("own", prev.filter(x => x.id !== r.id)); S.del("ph:" + r.id); closeSheet(true);
    if (verOf(r) && !versionOf(r.from)) moveMarks(r.id, r.from);
    go("mine");
    if (mine?.sid && !mine.gone) withdraw(mine.sid);
    toast(t("deleted"), () => { S.set("own", prev); for (const [k, v] of marks) if (v != null) S.set(k, v); if (ph) S.set("ph:" + r.id, ph); if (mine?.sid && !mine.gone && mine.pub) offer(mine); go("r/" + r.id); });
  };
}

/* ---------- Sousto ---------- */
// One way only: Panev opens https://sousto.hrot.org/#recipe=j.<base64url JSON> (or g.<gzip, base64url>).
// The part after # never reaches a server. Values are for one serving.
export function soustoPayload(r) {
  const N = r.per, o = { app: "panev", v: 1, name: name(r), lang: getLang(), portion_g: r.portion || undefined, kcal: N.kcal, protein: N.p, carbs: N.c, fat: N.f, fiber: N.fib, sugar: N.sug, salt: N.salt, fvp: r.fvp, fruit: r.fruitp, veg: r.vegp == null ? undefined : Math.round(r.vegp * 10) / 10 };
  for (const k in o) if (o[k] == null || Number.isNaN(o[k])) delete o[k];
  return o;
}
const b64u = bytes => { let s = ""; for (const b of bytes) s += String.fromCharCode(b); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
export async function soustoLink(r) {
  const json = JSON.stringify(soustoPayload(r)), raw = new TextEncoder().encode(json);
  let best = "j." + b64u(raw);
  try {
    if (typeof CompressionStream === "function") {
      const gz = new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream("gzip"))).arrayBuffer());
      const g = "g." + b64u(gz); if (g.length < best.length) best = g;
    }
  } catch (_) {}
  return "https://sousto.hrot.org/#recipe=" + best;
}
// A home-screen app on iPhone opens links in a throwaway in-app browser, where Sousto would start from scratch.
// There the honest way is the clipboard: copy here, paste in Sousto.
async function openSousto(r) {
  const url = await soustoLink(r), N = r.per, iosApp = isIOS && standalone();
  const sh = openSheet(t("soustoT"), `<p class="sub" style="margin:-4px 0 0">${t("soustoS")}</p>
    <div class="card sum"><b>${esc(name(r))}</b><span>${t("perServing")}: ${nf(N.kcal)} kcal · ${t("protein")} ${nf(N.p)} g · ${t("carbs")} ${nf(N.c)} g · ${t("fat")} ${nf(N.f)} g${r.portion ? ` · ~${nf(r.portion)} g` : ""}</span></div>
    ${iosApp ? `<button class="btn" id="so-copy">${IC.copy}${t("soustoCopy")}</button><p class="small">${t("soustoIosApp")}</p>`
    : `<a class="btn" id="so-go" href="${esc(url)}" target="_blank" rel="noopener">${IC.ext}${t("soustoOpen")}</a>
    ${isIOS ? `<p class="small">${t("soustoIos")}</p>` : ""}<button class="btn ghost small" id="so-copy">${IC.copy}${t("copyLink")}</button>`}`);
  const copy = async () => { try { await navigator.clipboard.writeText(url); return true; } catch (_) { return false; } };
  sh.querySelector("#so-go")?.addEventListener("click", () => { copy(); setTimeout(() => closeSheet(), 300); });
  sh.querySelector("#so-copy").onclick = async () => { const ok = await copy(); if (iosApp && ok) { closeSheet(); toast(t("soustoCopied")); } else toast(t(ok ? "linkCopied" : "copyFail")); };
}
