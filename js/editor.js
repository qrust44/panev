// Writing your own recipe (or your own copy of one from the library).
import { grow, $, app, esc, uid, IC, t, getLang, S, FOODS, norm, ST, byId, name, toast, go, goBack, TAB, MEALS, CUISINES, L2, clamp, ownRaw, openSheet, closeSheet, foodInDiet, pantry, feat, photoOf, moveMarks } from "./core.js";
import { makePhoto, pickImage, savePhoto, dropPhoto } from "./photo.js";
import { AISLES } from "./foods.js";
import { stepText } from "./units.js";
import { shareEdit, ORIG } from "./community.js";
import { offer, withdraw, bigChange, pplOn } from "./people.js";
import { rank, matchFood } from "./match.js";
import { navHTML } from "./home.js";
import { LIB_BY_ID } from "./recipes.js";

const UNIT_OPTS = ["g", "ml", "pc", "tbsp", "tsp", "pinch", "tt"];
let draft = null, draftKey = null, pending = null, marked = new Set();
// A recipe read from pasted text (js/paste.js) opens here as a draft to check and save.
export function setDraft(d) { pending = d; draft = null; draftKey = null; }

function fromRecipe(r, copy) {
  const lang = getLang();
  return {
    id: copy ? "u-" + uid() : r.id, name: copy ? name(r) : r.n[0], s: r.s, t: r.t, d: r.d || 1, m: r.m || "main", c: r.c || "",
    ings: r.ings.map(g => ({ f: g.f || "", name: g.f ? L2([FOODS[g.f].cs, FOODS[g.f].en]) : g.name, q: g.q, u: g.u, opt: !!g.opt })),
    steps: r.steps.map(s => ({ text: stepText(L2(s.t), lang, ST.units), min: s.min || "" })),
    diet: r.diet || [],
    // A copy remembers which library recipe it came from, so the change can be shared (see community.js).
    from: copy ? (r.own ? r.from : (r.orig || r).id) : r.from,
    // Offered to others (js/people.js): what you chose last time; null = decide by the kind of change.
    pub: copy ? null : (r.pub ?? null), sid: copy ? null : r.sid || null
  };
}
const blank = () => ({ id: "u-" + uid(), name: "", s: ST.serv || 2, t: 30, d: 1, m: "main", c: "", ings: [{ f: "", name: "", q: "", u: "g" }], steps: [{ text: "", min: "" }], diet: [] });

export function renderEditor(arg) {
  if (draftKey !== arg || !draft) {
    draftKey = arg; marked = new Set();
    if (arg === "paste") { draft = pending ? { ...blank(), ...pending } : blank(); pending = null; }
    else if (arg === "new") draft = blank();
    else if (arg === "pick") { draft = blank(); draft.ings = []; setTimeout(() => openPicker(arg), 50); }
    else if (arg.startsWith("copy:")) { const r = byId(arg.slice(5)); draft = r ? fromRecipe(r, true) : blank(); }
    else { const r = byId(arg); draft = r && r.own ? fromRecipe(r, false) : blank(); }
  }
  const d = draft;
  app.innerHTML = `<div class="page editor">
    <header class="top"><button class="icon" id="ed-x" aria-label="${t("cancel")}">${IC.x}</button><h1 class="sm">${t(arg.startsWith("copy:") ? "adjustMine" : arg === "new" || arg === "pick" ? "newRecipe" : "editRecipe")}</h1><button class="btn small" id="ed-save">${t("save")}</button></header>
    <label class="fld"><span>${t("edName")}</span><input id="ed-name" type="text" maxlength="90" value="${esc(d.name)}" placeholder="${t("edNamePh")}"></label>
    ${d.pasted ? `<p class="msg">${t("pasteCheck")}</p>` : ""}
    ${feat("photos") ? photoBlock(d) : ""}
    <div class="grid3">
      <label class="fld"><span>${t("servings")}</span><input id="ed-s" type="number" inputmode="numeric" min="1" max="40" value="${d.s}"></label>
      <label class="fld"><span>${t("edTime")}</span><input id="ed-t" type="number" inputmode="numeric" min="1" max="1440" value="${d.t}"></label>
      <label class="fld"><span>${t("fDiff")}</span><select id="ed-d">${[1, 2, 3].map(v => `<option value="${v}" ${d.d === v ? "selected" : ""}>${t("diff_" + v)}</option>`).join("")}</select></label>
    </div>
    <div class="grid2">
      <label class="fld"><span>${t("fMeal")}</span><select id="ed-m">${MEALS.map(m => `<option value="${m}" ${d.m === m ? "selected" : ""}>${t("meal_" + m)}</option>`).join("")}</select></label>
      <label class="fld"><span>${t("fCuisine")}</span><select id="ed-c"><option value="">–</option>${CUISINES.map(c => `<option value="${c}" ${d.c === c ? "selected" : ""}>${t("c_" + c)}</option>`).join("")}</select></label>
    </div>
    <h2>${t("ingredients")}</h2><p class="small">${t("edIngNote")}</p>${d.ings.length ? "" : `<p class="small"><i>${t("edNoIng")}</i></p>`}
    <ul class="edings">${d.ings.map((g, i) => `<li data-i="${i}">
      <div class="nmwrap"><input class="ing-n" type="text" maxlength="80" value="${esc(g.name)}" placeholder="${t("edIngPh")}" aria-label="${t("edIngPh")}" autocomplete="off">${g.f ? `<span class="known" title="${t("edKnown")}">${IC.check}</span>` : ""}<p class="auto small" aria-live="polite">${g.f ? "" : autoNote(g.name)}</p><div class="sugg"></div></div>
      <input class="ing-q" type="number" inputmode="decimal" step="any" min="0" value="${g.q ?? ""}" placeholder="0" aria-label="${t("edAmount")}" ${g.u === "tt" ? "disabled" : ""}>
      <select class="ing-u" aria-label="${t("edUnit")}">${UNIT_OPTS.map(u => `<option value="${u}" ${g.u === u ? "selected" : ""}>${t("unit_" + u)}</option>`).join("")}</select>
      <button class="icon sm" data-rmi="${i}" aria-label="${t("remove")}">${IC.x}</button></li>`).join("")}</ul>
    <div class="row2"><button class="btn ghost small" id="ed-pick">${IC.check}${t("edPick")}</button><button class="btn ghost small" id="ed-addi">${IC.plus}${t("edAddIng")}</button></div>
    <h2>${t("steps")}</h2>
    <ol class="edsteps">${d.steps.map((s, i) => `<li data-s="${i}"${marked.has(i) ? ' class="mark"' : ""}><span class="n">${i + 1}</span><div><textarea class="st-t" rows="3" maxlength="600" placeholder="${t("edStepPh")}" aria-label="${t("stepN", { n: i + 1 })}">${esc(s.text)}</textarea>
      <label class="tmin">${IC.timer}<span>${t("edTimer")}</span><input class="st-m" type="number" inputmode="numeric" min="0" max="600" value="${s.min}" placeholder="–"> min</label></div>
      <button class="icon sm" data-rms="${i}" aria-label="${t("remove")}">${IC.x}</button></li>`).join("")}</ol>
    <button class="btn ghost small" id="ed-adds">${IC.plus}${t("edAddStep")}</button>
    ${pplOn() ? `<div class="tglrow pubrow"><span><span><b>${t("pubT")}</b><small>${t("pubS")}</small></span></span><button class="tgl" id="ed-pub" role="switch" aria-checked="${pubOf(d)}" aria-label="${t("pubT")}"><i></i></button></div>` : ""}
    <p class="small">${t(pplOn() ? "edPrivatePpl" : "edPrivate")}</p>
  </div>${navHTML(TAB.cur)}`;
  bind(arg);
}

// Offer it to others? Your last choice; otherwise yes for a new recipe or a big change of a library one, and no
// for a small tweak (that goes only as a community change).
function pubOf(d) {
  if (typeof d.pub === "boolean") return d.pub;
  if (!d.from) return true;
  const base = ORIG[d.from];
  return bigChange(base, { n: [d.name], st: d.steps.filter(s => s.text), i: d.ings.filter(g => g.name) });
}
// The photo as it will be saved: a new one, none (removed) or the one the recipe has.
const curPhoto = d => d.photo === null ? null : d.photo || photoOf(d.id);
function photoBlock(d) {
  const p = curPhoto(d);
  return `<div class="edphoto">${p ? `<img src="${p.big}" alt="${t("photo")}">` : `<span class="ph0">${IC.cam}</span>`}
    <div class="col"><button class="btn ghost small" id="ed-ph">${IC.cam}${t(p ? "photoChange" : "photoAdd")}</button>${p ? `<button class="btn ghost small danger" id="ed-phx">${t("photoRemove")}</button>` : ""}<p class="small">${t("photoNote")}</p></div></div>`;
}
const AMT_U = { g: "g", gramu: "g", ml: "ml", ks: "pc", kus: "pc", kusy: "pc", pc: "pc", pcs: "pc", lzice: "tbsp", lzic: "tbsp", tbsp: "tbsp", lzicka: "tsp", lzicky: "tsp", lzicek: "tsp", tsp: "tsp", spetka: "pinch", pinch: "pinch" };
const AMT = /^(\d+(?:[.,]\d+)?)\s*(g|gramů|ml|ks|kus|kusy|pc|pcs|lžíce|lžic|tbsp|lžička|lžičky|lžiček|tsp|špetka|pinch)?\.?\s+(\D.*)$/i;

// Under an ingredient written in your own words: what Panev counts it as, or that it can't count it.
function autoNote(nm) {
  if (!nm || nm.trim().length < 2) return "";
  const f = matchFood(nm);
  return f ? `≈ ${esc(L2([f.cs, f.en]))}${f.sousto ? " · Sousto" : ""}` : `<i>${t("edNotCounted")}</i>`;
}

function readForm() {
  const d = draft;
  // The editor may already be gone (cancelled, or another screen is showing): nothing to read.
  if (!d || !$("#ed-name")) return;
  d.name = $("#ed-name").value.trim(); d.s = clamp(+$("#ed-s").value || 1, 1, 40); d.t = clamp(+$("#ed-t").value || 1, 1, 1440); d.d = +$("#ed-d").value; d.m = $("#ed-m").value; d.c = $("#ed-c").value;
  app.querySelectorAll(".edings li").forEach(li => {
    const g = d.ings[+li.dataset.i]; let nm = li.querySelector(".ing-n").value.trim();
    let q = li.querySelector(".ing-q").value; g.u = li.querySelector(".ing-u").value;
    // "2 cibule", "200 g špaget", "1 lžíce oleje" with the amount box empty: the amount comes out of the name.
    const am = q === "" && g.u !== "tt" && nm.match(AMT);
    if (am) { q = am[1].replace(",", "."); if (am[2]) g.u = AMT_U[norm(am[2])]; nm = am[3]; li.querySelector(".ing-n").value = nm; }
    if (g.f && nm !== g.name) g.f = ""; g.name = nm;
    g.q = g.u === "tt" || q === "" ? null : +q;
    // "2 cibule" with no amount yet: measure it the way that food usually is (pieces for onions).
    if (!g.f && (q === "" || (am && !am[2])) && g.u === "g") { const m = matchFood(nm); if (m && !m.sousto && m.unit !== "g") g.u = m.unit; }
  });
  app.querySelectorAll(".edsteps li").forEach(li => { const s = d.steps[+li.dataset.s]; s.text = li.querySelector(".st-t").value.trim(); s.min = li.querySelector(".st-m").value; });
}
function bind(arg) {
  // Redraw keeping the scroll. After removing a row the form is already read: reading it again would be off by one.
  const redraw = () => { const y = scrollY; renderEditor(arg); scrollTo(0, y); };
  const re = () => { readForm(); redraw(); };
  app.querySelectorAll(".st-t").forEach(grow);
  $("#ed-x").onclick = () => { draft = null; draftKey = null; goBack("mine"); };
  const ph = $("#ed-ph"); if (ph) ph.onclick = async () => {
    readForm(); const d0 = draft, f = await pickImage(); if (!f || draft !== d0 || !draft) return;
    ph.disabled = true;
    let p = null; try { p = await makePhoto(f); } catch (_) { toast(t("photoBad")); }
    if (draft !== d0 || !draft) return; // cancelled while the photo was being made
    if (p) draft.photo = p;
    redraw();
  };
  const phx = $("#ed-phx"); if (phx) phx.onclick = () => { readForm(); draft.photo = null; redraw(); };
  $("#ed-pick").onclick = () => { readForm(); openPicker(arg); };
  $("#ed-addi").onclick = () => { readForm(); draft.ings.push({ f: "", name: "", q: "", u: "g" }); renderEditor(arg); app.querySelector(".edings li:last-child .ing-n")?.focus(); };
  $("#ed-pub") && ($("#ed-pub").onclick = e => { draft.pub = !pubOf(draft); e.currentTarget.setAttribute("aria-checked", draft.pub); });
  $("#ed-adds").onclick = () => { readForm(); draft.steps.push({ text: "", min: "" }); renderEditor(arg); app.querySelector(".edsteps li:last-child textarea")?.focus(); };
  app.querySelectorAll("[data-rmi]").forEach(b => b.onclick = () => {
    readForm();
    const [gone] = draft.ings.splice(+b.dataset.rmi, 1); if (!draft.ings.length) draft.ings.push({ f: "", name: "", q: "", u: "g" });
    // Out of the steps too, where it sits in a list; a step that still names it is marked for you.
    if (gone?.name && feat("stepClean")) {
      const prev = draft.steps.map(s => s.text), res = cleanSteps(prev, gone.name, draft.ings.map(g => g.name));
      res.texts.forEach((x, i) => { draft.steps[i].text = x; });
      marked = new Set(res.left);
      const nums = l => l.map(i => i + 1).join(", ");
      if (res.changed.length || res.left.length) toast(res.changed.length ? t("edStepsOut", { n: nums(res.changed) }) + (res.left.length ? " " + t("edStepsLeft", { n: nums(res.left) }) : "") : t("edStepsLeft", { n: nums(res.left) }), res.changed.length ? () => { prev.forEach((x, i) => { if (draft.steps[i]) draft.steps[i].text = x; }); marked = new Set(); redraw(); } : null);
    }
    redraw();
  });
  app.querySelectorAll("[data-rms]").forEach(b => b.onclick = () => { readForm(); marked = new Set(); draft.steps.splice(+b.dataset.rms, 1); if (!draft.steps.length) draft.steps.push({ text: "", min: "" }); redraw(); });
  app.querySelectorAll(".ing-u").forEach(sel => sel.onchange = () => { sel.parentElement.querySelector(".ing-q").disabled = sel.value === "tt"; });
  // Ingredients can be written in your own words: Panev recognises them (js/match.js) and says what it counts them as.
  // The suggestions offer the closest foods, Panev's own first, then Sousto's.
  app.querySelectorAll(".edings li").forEach(li => {
    const inp = li.querySelector(".ing-n"), box = li.querySelector(".sugg"), note = li.querySelector(".auto"), known = li.querySelector(".known");
    inp.oninput = () => {
      if (known) known.remove();
      note.innerHTML = autoNote(inp.value);
      const n = norm(inp.value.trim());
      if (n.length < 2) { box.innerHTML = ""; return; }
      const near = rank(inp.value, 6).map(x => x.f);
      const typed = Object.values(FOODS).filter(f => norm(f.cs).includes(n) || norm(f.en).includes(n));
      const hits = [...new Map([...near, ...typed].map(f => [f.id, f])).values()].slice(0, 6);
      box.innerHTML = hits.map(f => `<button type="button" class="pill" data-f="${f.id}">${esc(L2([f.cs, f.en]))}${f.sousto ? " · Sousto" : ""}</button>`).join("");
      box.querySelectorAll("[data-f]").forEach(b => b.onmousedown = b.onclick = e => {
        e.preventDefault(); readForm();
        const g = draft.ings[+li.dataset.i], f = FOODS[b.dataset.f];
        // Sousto's foods are kept by name: the name is all a recipe stores, and it's recognised again each time.
        if (!f) { const s = near.find(x => x.id === b.dataset.f); g.f = ""; g.name = L2([s.cs, s.en]); }
        else { g.f = f.id; g.name = L2([f.cs, f.en]); if (g.q == null || g.q === "") g.u = f.unit; }
        renderEditor(arg); app.querySelector(`.edings li[data-i="${li.dataset.i}"] .ing-q`)?.focus();
      });
    };
    inp.onblur = () => setTimeout(() => {
      box.innerHTML = "";
      // "2 cibule" with no amount yet: measure it the way that food usually is (pieces for onions).
      const f = matchFood(inp.value), q = li.querySelector(".ing-q"), u = li.querySelector(".ing-u");
      if (f && !f.sousto && !q.value && u.value === "g" && f.unit !== "g") u.value = f.unit;
    }, 200);
  });
  $("#ed-save").onclick = () => {
    readForm();
    const d = draft;
    const ings = d.ings.filter(g => g.name);
    const steps = d.steps.filter(s => s.text);
    if (!d.name) { toast(t("edNeedName")); $("#ed-name").focus(); return; }
    if (!ings.length) { toast(t("edNeedIng")); return; }
    if (!steps.length) { toast(t("edNeedStep")); return; }
    const raw = { id: d.id, own: 1, n: [d.name, d.name], s: d.s, t: d.t, d: d.d, m: d.m, c: d.c || "", k: "", diet: d.diet,
      i: ings.map(g => g.f ? { f: g.f, q: g.q, u: g.u, opt: !!g.opt } : { name: g.name, q: g.q, u: g.u }), st: steps.map(s => [s.text, s.text, +s.min || 0]), ...(d.from ? { from: d.from } : {}) };
    if (d.from) shareEdit(d.from, { s: raw.s, ings: raw.i.map(g => ({ ...g, q: g.q === "" || g.q == null ? null : +g.q })) });
    const before = ownRaw().find(x => x.id === raw.id), pub = pplOn() ? pubOf(d) : !!before?.pub;
    if (before?.sid) { raw.sid = before.sid; if (before.gone) raw.gone = 1; }
    raw.pub = pub;
    const all = ownRaw().filter(x => x.id !== raw.id);
    S.set("own", [raw, ...all]);
    // Your adjusted library recipe takes the original's place: in favourites (same spot), with its stars and note.
    if (raw.from && LIB_BY_ID[raw.from] && !before) moveMarks(raw.from, raw.id);
    if (pplOn()) { if (pub && !raw.gone) offer(raw); else if (!pub && raw.sid && !raw.gone) withdraw(raw.sid); }
    if (d.photo === null) dropPhoto(raw.id); else if (d.photo) savePhoto(raw.id, d.photo);
    draft = null; draftKey = null;
    toast(t("edSaved"));
    go("r/" + raw.id, true);
  };
}

// Build a recipe by tapping ingredients: Panev's whole table by aisle, with search and "what I have at home".
function openPicker(arg) {
  const have = new Set(draft.ings.map(g => g.f).filter(Boolean)), sel = new Set();
  const sh = openSheet(t("edPickT"), `<p class="sub" style="margin:-4px 0 0">${t("edPickS")}</p>
    <label class="search sm">${IC.search}<input id="pk-q" type="search" placeholder="${t("edPickPh")}" autocomplete="off"></label>
    <div class="row2"><button class="link" id="pk-home">${t("edPickHome")}</button></div><div id="pk-b"></div>`,
    `<button class="btn" id="pk-ok"></button>`);
  const label = f => L2([f.cs, f.en]);
  const draw = () => {
    const q = norm(sh.querySelector("#pk-q").value.trim());
    const ok = f => !have.has(f.id) && f.aisle !== "none" && (foodInDiet(f) || sel.has(f.id)) && (!q || norm(f.cs).includes(q) || norm(f.en).includes(q));
    const by = AISLES.map(a => [a, Object.values(FOODS).filter(f => f.aisle === a && ok(f)).sort((x, y) => label(x).localeCompare(label(y), getLang()))]).filter(([, l]) => l.length);
    sh.querySelector("#pk-b").innerHTML = by.length ? by.map(([a, l]) => `<div class="fgrp"><h3>${t("aisle_" + a)}</h3><div class="pills">${l.map(f => `<button class="pill" data-pk="${f.id}" aria-pressed="${sel.has(f.id)}">${esc(label(f))}</button>`).join("")}</div></div>`).join("") : `<p class="small">${t("edPickNone")}</p>`;
    sh.querySelectorAll("[data-pk]").forEach(b => b.onclick = () => { const id = b.dataset.pk; if (sel.has(id)) sel.delete(id); else sel.add(id); b.setAttribute("aria-pressed", sel.has(id)); count(); });
    count();
  };
  const count = () => { sh.querySelector("#pk-ok").textContent = sel.size ? t("edPickAdd", { n: sel.size }) : t("done"); };
  sh.querySelector("#pk-q").oninput = draw;
  sh.querySelector("#pk-home").onclick = () => { pantry().forEach(id => { if (FOODS[id] && !have.has(id) && FOODS[id].aisle !== "none" && !["salt", "pepper", "oil", "olive_oil", "sugar", "flour"].includes(id)) sel.add(id); }); draw(); };
  sh.querySelector("#pk-ok").onclick = () => {
    draft.ings = draft.ings.filter(g => g.name);
    for (const id of sel) { const f = FOODS[id]; draft.ings.push({ f: id, name: label(f), q: "", u: f.unit }); }
    if (!draft.ings.length) draft.ings.push({ f: "", name: "", q: "", u: "g" });
    closeSheet(); renderEditor(arg);
    if (sel.size) { toast(t("edPicked", { n: sel.size })); app.querySelector(".edings li .ing-q")?.focus(); }
  };
  draw();
}

/* ---------- an ingredient taken out: out of the steps too ---------- */
// "Osmahni cibuli, česnek a chilli." without chilli → "Osmahni cibuli a česnek." Only where it sits in a list
// (with "a", "and", "nebo", "or" or a comma); a step where it is the only thing ("Nasekej chilli.") is left for you,
// and the editor marks it. Works on the step texts in your language; matches word stems, so "česneku" counts.
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const stemOf = w => w.length > 5 ? w.slice(0, -2) : w.length > 3 ? w.slice(0, -1) : w;
export function cleanSteps(texts, ingName, otherNames = []) {
  const others = new Set(otherNames.flatMap(x => norm(x).split(/[^a-z0-9]+/)).filter(w => w.length >= 3).map(stemOf));
  const stems = [...new Set(norm(ingName).split(/[^a-z0-9]+/).filter(w => w.length >= 3).map(stemOf))].filter(s => s.length >= 3 && ![...others].some(o => o.startsWith(s) || s.startsWith(o)));
  if (!stems.length) return { texts, changed: [], left: [] };
  const W = `(?:${stems.map(reEsc).join("|")})[a-z]*`, ADJ = `(?:[a-z]+(?:e|ou|y|ych|ymi|eho|em|im|ed)\\s+)?`;
  const ITEM = `${ADJ}${W}(?:\\s+${W})*`, AND = "(?:a|i|and|nebo|or)", END = "(?=[\\s.,;:!?)]|$)";
  const pats = [
    [new RegExp(`,\\s*${ITEM}${END}(?=\\s*,)`), () => ""],                                   // middle of a comma list
    [new RegExp(`,\\s*${ITEM}${END}(?=\\s+${AND}\\s)`), () => ""],                          // "česnek, chilli a koření"
    [new RegExp(`\\s+${AND}\\s+${ITEM}${END}`), () => "", true],                              // "… česnek a chilli"
    [new RegExp(`(^|[\\s(])${ITEM}\\s+${AND}\\s+`), m => m[1]],                                // "chilli a česnek …"
    [new RegExp(`(^|[\\s(])${ITEM},\\s*`), m => m[1]],                                         // "chilli, česnek …"
  ];
  const hit = new RegExp(`(^|[^a-z])${W}`);
  const changed = [], left = [];
  const out = texts.map((orig, i) => {
    let o = orig, did = false;
    for (let guard = 0; guard < 8; guard++) {
      const n = norm(o); let done = false;
      for (const [re, rep, last] of pats) {
        const m = re.exec(n); if (!m) continue;
        let a = m.index, b = m.index + m[0].length, r = rep(m), before = o.slice(0, a);
        // "cibuli, česnek a chilli" → "cibuli a česnek": the comma before a lone last item becomes "a"/"and".
        if (last) { const c = before.lastIndexOf(", "), seg = before.slice(c + 2); if (c >= 0 && !/[.;:!?]/.test(seg) && seg.trim().split(/\s+/).length <= 2) { const and = /\s(and|or)\s/.test(m[0]) ? " and " : " a "; before = before.slice(0, c) + and + seg; } }
        o = before + r + o.slice(b);
        // A sentence that now starts with a small letter gets its capital back.
        o = o.replace(/(^|[.!?]\s+)(\p{Ll})/u, (x, p, ch) => p + ch.toUpperCase());
        did = done = true; break;
      }
      if (!done) break;
    }
    if (did) changed.push(i);
    if (hit.test(norm(o))) left.push(i);
    return o;
  });
  return { texts: out, changed, left };
}
