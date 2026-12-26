// Sharing a recipe: pick the version (the original, the community's, yours) and a format: a link that opens
// in Panev, plain text, Markdown, a picture, PDF or print, or a Panev file. And the other end: a shared link
// (#/import/…) or file opens as a preview that can be saved to your recipes.
import { $, app, esc, IC, t, getLang, S, FOODS, ST, name, nf, fmtTime, toast, openSheet, closeSheet, go, goBack, L2, uid, ownRaw, ownList, download, LOGO, feat, emptyPan } from "./core.js";
import { LIB_BY_ID, prep } from "./recipes.js";
import { ORIG } from "./community.js";
import { stepText } from "./units.js";
import { ingLine, stepOf } from "./detail.js";

const SITE = "https://panev.hrot.org/";
const INKLOGO = () => LOGO("light").replace(/class="lgi"/g, 'fill="#1F1A17"');
const P = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const FI = {
  link: P('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'),
  text: P('<path d="M5 6h14M5 10h14M5 14h14M5 18h9"/>'),
  md: P('<rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="M6 15V9l2.5 3L11 9v6M16 9v6M13.5 12.5 16 15l2.5-2.5"/>'),
  img: P('<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="m4 18 5-5 4 4 3-3 4 4"/>'),
  pdf: P('<path d="M7 9V3.5h10V9M7 17H4.5V9h15v8H17"/><path d="M7 14h10v6.5H7z"/>'),
  file: P('<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 13h6M9 17h4"/>')
};

/* ---------- versions ---------- */
// Every version of this recipe you could mean: the library original, the community's change of it,
// and each copy you made your way. An own recipe written from scratch has only itself.
export function versions(r) {
  const libId = r.own ? r.from : r.id, lib = libId && LIB_BY_ID[libId], out = [];
  if (lib) {
    out.push({ k: "orig", r: ORIG[libId], lab: t("shOrig") });
    if (lib.comm) out.push({ k: "comm", r: lib, lab: t("shComm") });
  }
  const mine = ownList().filter(x => (lib && x.from === libId) || x.id === r.id);
  mine.forEach((x, i) => out.push({ k: "mine:" + x.id, r: x, lab: lib ? t("shMine") + (mine.length > 1 ? " " + (i + 1) : "") : name(x) }));
  return out;
}

/* ---------- formats ---------- */
// The recipe in Panev's own storage format (what an own recipe looks like), both languages kept.
export function toRaw(r) {
  const from = r.own ? r.from : r.id;
  const o = {
    n: r.n, s: r.s, t: r.t, d: r.d || 1, m: r.m || "main", c: r.c || "", diet: r.diet || [],
    i: r.ings.map(g => g.f ? { f: g.f, q: g.q, u: g.u, ...(g.opt ? { opt: 1 } : {}), ...(g.fry ? { fry: 1 } : {}) } : { name: g.name, q: g.q, u: g.u }),
    st: r.steps.map(s => [s.t[0], s.t[1], s.min || 0])
  };
  if (r.x) o.x = r.x;
  if (from && LIB_BY_ID[from]) o.from = from;
  return o;
}
const b64u = bytes => { let s = ""; for (const b of bytes) s += String.fromCharCode(b); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
const unb64u = s => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
async function pipe(bytes, stream) { return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer()); }
export async function encode(raw) {
  const bytes = new TextEncoder().encode(JSON.stringify(raw));
  try { if (typeof CompressionStream === "function") return "g." + b64u(await pipe(bytes, new CompressionStream("gzip"))); } catch (_) {}
  return "j." + b64u(bytes);
}
export async function decode(code) {
  const [kind, data] = [code.slice(0, 2), code.slice(2)];
  let bytes = unb64u(data);
  if (kind === "g.") bytes = await pipe(bytes, new DecompressionStream("gzip"));
  else if (kind !== "j.") throw new Error("kind");
  return JSON.parse(new TextDecoder().decode(bytes));
}

// A library recipe as the library has it travels as a short link; anything changed travels whole.
async function linkFor(v) {
  const lib = LIB_BY_ID[v.r.id];
  if (!v.r.own && lib && (v.k === "comm" || !lib.comm)) return SITE + "#/r/" + encodeURIComponent(v.r.id);
  return SITE + "#/import/" + await encode(toRaw(v.r));
}

function lines(r, n, pf) {
  const k = n / r.s * (pf?.k || 1), lang = getLang();
  return {
    title: name(r), meta: `${n} ${t("servShort")} · ${fmtTime(r.t)} · ~${nf(r.per.kcal)} kcal/${t("servShort1")}`,
    ings: r.ings.map(g => { const l = ingLine(g, k); return { a: l.amount, l: l.label + (g.opt ? ` (${t("optional")})` : "") }; }),
    steps: r.steps.map(s => stepText(stepOf(r, s, pf?.to?.k), lang, ST.units)), tip: r.x ? L2(r.x) : ""
  };
}
const asText = (r, n) => { const x = lines(r, n);
  return [x.title, x.meta, "", t("ingredients") + ":", ...x.ings.map(g => `• ${g.l} – ${g.a}`), "", t("steps") + ":", ...x.steps.map((s, i) => `${i + 1}. ${s}`),
    ...(x.tip ? ["", `${t("tip")}: ${x.tip}`] : []), "", `${t("sharedFrom")} ${SITE}`].join("\n"); };
const asMd = (r, n) => { const x = lines(r, n);
  return [`# ${x.title}`, "", `*${x.meta}*`, "", `## ${t("ingredients")}`, "", ...x.ings.map(g => `- **${g.a}** ${g.l}`), "", `## ${t("steps")}`, "",
    ...x.steps.map((s, i) => `${i + 1}. ${s}`), ...(x.tip ? ["", `> **${t("tip")}:** ${x.tip}`] : []), "", `${t("sharedFrom")} [Panev](${SITE})`, ""].join("\n"); };
const slug = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 50) || "recept";

async function sendText(text, title, done) {
  try { if (navigator.share) { await navigator.share({ title, text }); return done?.(); } } catch (e) { if (e?.name === "AbortError") return; }
  await copy(text);
}
async function copy(text) {
  try { await navigator.clipboard.writeText(text); toast(t("shCopied")); return true; }
  catch (_) { openSheet(t("share"), `<textarea class="ta" rows="14" readonly>${esc(text)}</textarea>`); return false; }
}
async function sendFile(blob, fname, title) {
  const file = new File([blob], fname, { type: blob.type });
  try { if (navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file], title }); return; } } catch (e) { if (e?.name === "AbortError") return; }
  download(blob, fname); toast(t("shSaved"));
}

/* ---------- picture ---------- */
// A cookbook card: Mouka paper, Litina ink, a Paprika rule, the logo at the bottom. As tall as the recipe needs.
async function asImage(r, n) {
  const x = lines(r, n), W = 1080, PAD = 84, IN = W - PAD * 2, scale = 1;
  try { await Promise.all(["600 italic 80px Fraunces", "400 34px Fraunces", "600 34px Fraunces", "italic 400 30px Fraunces"].map(f => document.fonts.load(f))); } catch (_) {}
  const c = document.createElement("canvas"), g = c.getContext("2d");
  const wrap = (txt, font, w) => { g.font = font; const out = []; let line = "";
    for (const word of txt.split(/\s+/)) { const tr = line ? line + " " + word : word; if (g.measureText(tr).width > w && line) { out.push(line); line = word; } else line = tr; }
    if (line) out.push(line); return out; };
  const F = { h: "italic 600 80px Fraunces, Georgia, serif", meta: "italic 400 30px Fraunces, Georgia, serif", sec: "600 40px Fraunces, Georgia, serif", body: "400 34px Fraunces, Georgia, serif", bold: "600 34px Fraunces, Georgia, serif", num: "italic 600 34px Fraunces, Georgia, serif" };
  // Lay out first, then draw at the height it needs.
  const ops = []; let y = PAD + 20;
  const put = (font, color, txt, px, lh) => { ops.push({ font, color, txt, x: px, y }); y += lh; };
  for (const l of wrap(x.title, F.h, IN)) put(F.h, "#1F1A17", l, PAD, 92);
  y += 8; put(F.meta, "#4F4741", x.meta, PAD, 40);
  y += 26; ops.push({ rule: 1, y }); y += 64;
  put(F.sec, "#B5401C", t("ingredients"), PAD, 62);
  g.font = F.bold; const aw = Math.min(300, Math.max(...x.ings.map(i => g.measureText(i.a).width)) + 28);
  for (const i of x.ings) { const ls = wrap(i.l, F.body, IN - aw); ops.push({ font: F.bold, color: "#1F1A17", txt: i.a, x: PAD, y }); ls.forEach((l, j) => put(F.body, "#1F1A17", l, PAD + aw, j === ls.length - 1 ? 52 : 44)); }
  y += 34; put(F.sec, "#B5401C", t("steps"), PAD, 62);
  x.steps.forEach((s, i) => { const ls = wrap(s, F.body, IN - 64); ops.push({ font: F.num, color: "#E4572E", txt: i + 1 + ".", x: PAD, y }); ls.forEach((l, j) => put(F.body, "#1F1A17", l, PAD + 64, j === ls.length - 1 ? 58 : 46)); });
  if (x.tip) { y += 16; const ls = wrap(t("tip") + ": " + x.tip, F.meta, IN); ls.forEach(l => put(F.meta, "#4F4741", l, PAD, 42)); }
  y += 50; ops.push({ logo: 1, y }); y += 70 + PAD;
  const H = Math.min(15000, Math.ceil(y));
  c.width = W * scale; c.height = H * scale; g.scale(scale, scale);
  g.fillStyle = "#F7F1E8"; g.fillRect(0, 0, W, H); g.fillStyle = "#E4572E"; g.fillRect(0, 0, W, 14);
  g.textBaseline = "top";
  const logo = await new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null);
    im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(INKLOGO().replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="107"')); });
  for (const o of ops) {
    if (o.y > H - 20) break;
    if (o.rule) { g.fillStyle = "#E4572E"; g.fillRect(PAD, o.y, 120, 5); continue; }
    if (o.logo) { if (logo) { const w = 190, h = w * (logo.height / logo.width || 0.27); g.drawImage(logo, PAD, o.y, w, h); } g.font = F.meta; g.fillStyle = "#4F4741"; g.textAlign = "right"; g.fillText("panev.hrot.org", W - PAD, o.y + 14); g.textAlign = "left"; continue; }
    g.font = o.font; g.fillStyle = o.color; g.fillText(o.txt, o.x, o.y);
  }
  return new Promise(res => c.toBlob(res, "image/png"));
}

/* ---------- print / PDF ---------- */
// Anything printed (a recipe, the shopping list, the week's plan) goes through one clean page: ink on white, the logo at the foot.
// The HTML given here is already escaped.
export function printHTML(inner, cls = "") {
  document.getElementById("printout")?.remove();
  const d = document.createElement("div"); d.id = "printout"; if (cls) d.className = cls;
  d.innerHTML = `${inner}<footer>${INKLOGO()}<span>panev.hrot.org</span></footer>`;
  document.body.append(d);
  const done = () => { d.remove(); removeEventListener("afterprint", done); };
  addEventListener("afterprint", done);
  setTimeout(() => window.print(), 60);
}
const photoImg = r => { const p = r.own && feat("photos") ? S.get("ph:" + r.id, null) : null; return p && /^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(p.big) ? `<img class="pph" src="${p.big}" alt="">` : ""; };
function printOut(r, n, pf) {
  const x = lines(r, n, pf);
  printHTML(`${photoImg(r)}<h1>${esc(x.title)}</h1><p class="pm">${esc(x.meta)}</p>${pf?.to ? `<p class="pt">${esc(t("panIn", { pan: (pf.to.shape === "r" ? t("panRound", { d: pf.to.d }) : t("panRect", { w: pf.to.w, h: pf.to.h })) }))}</p>` : ""}<h2>${t("ingredients")}</h2><ul>${x.ings.map(i => `<li><b>${esc(i.a)}</b> ${esc(i.l)}</li>`).join("")}</ul>
    <h2>${t("steps")}</h2><ol>${x.steps.map(s => `<li>${esc(s)}</li>`).join("")}</ol>${x.tip ? `<p class="pt"><b>${t("tip")}:</b> ${esc(x.tip)}</p>` : ""}`);
}
export const printRecipe = (r, n, pf) => printOut(r, n, pf);

/* ---------- the sheet ---------- */
export function openShare(cur, n) {
  const vs = versions(cur);
  let v = vs.find(x => x.r === cur) || vs.find(x => x.r.id === cur.id && x.k !== "orig") || vs[0] || { k: "one", r: cur };
  const FMT = [["link", "fLink"], ["text", "fText"], ["md", "fMd"], ["img", "fImg"], ...(feat("print") ? [["pdf", "fPdf"]] : []), ["file", "fFile"]];
  const sh = openSheet(t("shT"), `${vs.length > 1 ? `<div class="fld"><span>${t("shVer")}</span><div class="pills" id="sv-v">${vs.map((x, i) => `<button class="pill" data-v="${i}" aria-pressed="${x === v}">${esc(x.lab)}</button>`).join("")}</div></div>` : ""}
    <p class="small" id="sv-n"></p>
    <div class="menu shmenu">${FMT.map(([k, l]) => `<div class="shrow"><button class="mrow" data-f="${k}">${FI[k]}<span><b>${t(l)}</b><small>${t(l + "S")}</small></span></button>${["link", "text", "md"].includes(k) ? `<button class="icon" data-c="${k}" aria-label="${t("copyLink")}">${IC.copy}</button>` : ""}</div>`).join("")}</div>`);
  const note = () => { sh.querySelector("#sv-n").textContent = `${name(v.r)} · ${t("shForN", { n })}`; };
  note();
  sh.querySelectorAll("[data-v]").forEach(b => b.onclick = () => { v = vs[+b.dataset.v]; sh.querySelectorAll("[data-v]").forEach(y => y.setAttribute("aria-pressed", y === b)); note(); });
  const fname = ext => `${slug(name(v.r))}.${ext}`;
  const body = async k => k === "link" ? await linkFor(v) : k === "text" ? asText(v.r, n) : asMd(v.r, n);
  sh.querySelectorAll("[data-c]").forEach(b => b.onclick = async () => copy(await body(b.dataset.c)));
  sh.querySelectorAll("[data-f]").forEach(b => b.onclick = async () => {
    const k = b.dataset.f, title = name(v.r);
    if (k === "link") { const url = await linkFor(v); try { if (navigator.share) { await navigator.share({ title, url }); return; } } catch (e) { if (e?.name === "AbortError") return; } return copy(url); }
    if (k === "text") return sendText(asText(v.r, n), title);
    if (k === "md") return sendFile(new Blob([asMd(v.r, n)], { type: "text/markdown" }), fname("md"), title);
    if (k === "img") { b.disabled = true; const blob = await asImage(v.r, n); b.disabled = false; return blob ? sendFile(blob, fname("png"), title) : toast(t("copyFail")); }
    if (k === "pdf") { closeSheet(); return printOut(v.r, n); }
    if (k === "file") return sendFile(new Blob([JSON.stringify({ panev: 1, recipe: toRaw(v.r) }, null, 1)], { type: "application/json" }), fname("panev.json"), title);
  });
}

/* ---------- receiving ---------- */
// Only what a recipe can hold gets through, cut to sane sizes. Unknown foods become plain text.
const UNITS = ["g", "ml", "pc", "tbsp", "tsp", "pinch", "tt"];
const str = (s, m) => String(s ?? "").slice(0, m);
const num = (v, a, b) => { const x = +v; return Number.isFinite(x) ? Math.min(b, Math.max(a, x)) : null; };
export function clean(o) {
  if (!o || !Array.isArray(o.i) || !Array.isArray(o.st) || !o.i.length || !o.st.length) throw new Error("shape");
  const n = Array.isArray(o.n) ? o.n : [o.n, o.n];
  const pair = p => Array.isArray(p) ? [str(p[0], 2000), str(p[1] ?? p[0], 2000)] : [str(p, 2000), str(p, 2000)];
  const raw = {
    n: [str(n[0], 120), str(n[1] ?? n[0], 120)], s: num(o.s, 1, 40) || 2, t: num(o.t, 1, 2880) || 30, d: num(o.d, 1, 3) || 1,
    m: ["breakfast", "soup", "main", "salad", "side", "snack", "dessert", "baking", "drink"].includes(o.m) ? o.m : "main", c: str(o.c, 4).replace(/[^a-z]/g, ""), k: "",
    diet: Array.isArray(o.diet) ? o.diet.filter(d => typeof d === "string").slice(0, 10).map(d => str(d, 10)) : [],
    i: o.i.slice(0, 80).map(g => { const q = g.q == null || g.q === "" ? null : num(g.q, 0, 99999), u = UNITS.includes(g.u) ? g.u : "g";
      return FOODS[g.f] ? { f: g.f, q, u, ...(g.opt ? { opt: 1 } : {}), ...(g.fry ? { fry: 1 } : {}) } : { name: str(g.name || g.f, 80), q, u }; }).filter(g => g.f || g.name),
    st: o.st.slice(0, 60).map(s => { const p = pair(Array.isArray(s) ? s.slice(0, 2) : s); return [p[0], p[1], num(Array.isArray(s) ? s[2] : 0, 0, 1440) || 0]; }).filter(s => s[0])
  };
  if (!raw.n[0] || !raw.i.length || !raw.st.length) throw new Error("empty");
  if (o.x) raw.x = pair(o.x);
  if (typeof o.from === "string" && LIB_BY_ID[o.from]) raw.from = o.from;
  return raw;
}

export async function renderImport(code) {
  let raw = null, r = null;
  try { raw = clean(await decode(code)); r = prep({ ...raw, id: "u-import", own: 1 }, true); } catch (_) {}
  if (!r) {
    app.innerHTML = `<div class="page"><header class="top"><button class="icon" id="back" aria-label="${t("back")}">${IC.back}</button></header><div class="empty">${emptyPan(IC.search, "cloche")}<b>${t("impBad")}</b><a class="btn small" href="#/">${t("browse")}</a></div></div>`;
    $("#back").onclick = () => goBack(""); return;
  }
  const x = lines(r, r.s);
  app.innerHTML = `<div class="page detail imp">
    <header class="top"><button class="icon" id="back" aria-label="${t("back")}">${IC.back}</button><span class="sp"></span></header>
    <p class="k">${t("impT")}</p><h1>${esc(x.title)}</h1><p class="meta"><span>${IC.clock}${fmtTime(r.t)}</span><span>${nf(r.per.kcal)} kcal / ${t("servShort1")}</span></p>
    <div class="acts"><button class="btn pap" id="imp-save">${IC.plus}${t("impSave")}</button></div>
    <section class="ingsec"><h2>${t("ingredients")} · ${r.s} ${t("servShort")}</h2><ul class="ings plain">${x.ings.map(i => `<li><span class="nm">${esc(i.l)}</span><span class="am">${esc(i.a)}</span></li>`).join("")}</ul></section>
    <section><h2>${t("steps")}</h2><ol class="steps">${x.steps.map((s, i) => `<li><span class="n">${i + 1}</span><p>${esc(s)}</p></li>`).join("")}</ol></section>
    ${x.tip ? `<section class="tip"><b>${t("tip")}</b><p>${esc(x.tip)}</p></section>` : ""}
    <p class="small center src">${t("impNote")}</p></div>`;
  $("#back").onclick = () => goBack("");
  $("#imp-save").onclick = () => {
    const own = { id: "u-" + uid(), own: 1, ...raw };
    S.set("own", [own, ...ownRaw()]);
    toast(t("impSaved"));
    go("r/" + own.id, true);
  };
}

// A .panev.json file picked from the phone: shown the same way as a link.
export function pickFile() {
  const inp = document.createElement("input"); inp.type = "file"; inp.accept = ".json,application/json";
  inp.onchange = async () => {
    const f = inp.files?.[0]; if (!f) return;
    try { const o = JSON.parse(await f.text()); const raw = clean(o.recipe || o); go("import/" + await encode(raw)); }
    catch (_) { toast(t("impBad")); }
  };
  inp.click();
}
