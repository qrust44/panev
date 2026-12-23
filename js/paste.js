// A recipe pasted as text (from a web page, a message, a note): Panev finds the name, servings, time,
// the ingredients with their amounts and the steps, and opens it in the editor to check and save.
// Nothing is sent anywhere; ingredients are recognised the same way as when you type them (js/match.js).
import { esc, IC, t, openSheet, closeSheet, go, toast, norm } from "./core.js";
import { setDraft } from "./editor.js";

const H_ING = /^(suroviny|ingredience|ingredients?|potřebujeme|budeme potřebovat|na \S+ (?:těsto|náplň)|you(?:'|’)ll need|what you need)\b/i;
const H_STEP = /^(postup|příprava|způsob přípravy|návod|method|instructions?|directions?|preparation|steps?|how to make( it)?)\b/i;
const H_SKIP = /^(poznámky?|tip|tipy|notes?|nutrition|výživové hodnoty|nutriční hodnoty)\b/i;
const FR = { "½": 0.5, "⅓": 1 / 3, "⅔": 2 / 3, "¼": 0.25, "¾": 0.75, "⅛": 0.125 };
// Units people write, to what a Panev recipe keeps (g, ml, pc, tbsp, tsp, pinch) and how much of it one is.
const U = [
  [/^(kg|kilo\w*)$/, "g", 1000], [/^(g|gr|gramu|gramy|gram|grams?)$/, "g", 1], [/^(dkg|dag)$/, "g", 10], [/^(mg)$/, "g", 0.001],
  [/^(l|litr\w*|liters?|litres?)$/, "ml", 1000], [/^(dl|decilitr\w*)$/, "ml", 100], [/^(cl)$/, "ml", 10], [/^(ml|mililitr\w*|millilit\w*)$/, "ml", 1],
  [/^(hrn\w*|cups?)$/, "ml", 240], [/^(oz|ounces?)$/, "g", 28.35], [/^(lbs?|pounds?)$/, "g", 453.6], [/^(fl\.? ?oz)$/, "ml", 29.6],
  [/^(lzice|lzic|lzici|lzicemi|pl|polevkov\w*|tbsps?|tablespoons?|tbl)$/, "tbsp", 1], [/^(lzick\w*|lzicek|kl|kavov\w*|cajov\w*|tsps?|teaspoons?)$/, "tsp", 1],
  [/^(spet\w*|pinch\w*|dash\w*)$/, "pinch", 1],
  [/^(ks|kus\w*|pcs?|pieces?|strouz\w*|cloves?|platk\w*|slices?|hlavk\w*|heads?|svaz\w*|bunch\w*|konzerv\w*|plechov\w*|cans?|tins?|balic\w*|sack\w*|packets?|bags?)$/, "pc", 1]
];
const TT = /\b(podle chuti|dle chuti|to taste|as needed|na ochucení|na dochucení)\b/i;
const OPT = /\b(nepovinn\w*|volitelně|optional|na ozdobu|to serve|na servírování)\b/i;

const num = s => {
  s = s.trim();
  if (FR[s]) return FR[s];
  let m = s.match(/^(\d+)\s*([½⅓⅔¼¾⅛])$/); if (m) return +m[1] + FR[m[2]];
  m = s.match(/^(\d+)\s+(\d+)\/(\d+)$/); if (m) return +m[1] + m[2] / m[3];
  m = s.match(/^(\d+)\/(\d+)$/); if (m) return m[1] / m[2];
  m = s.match(/^(\d+(?:[.,]\d+)?)\s*[-–]\s*(\d+(?:[.,]\d+)?)$/); if (m) return (+m[1].replace(",", ".") + +m[2].replace(",", ".")) / 2;
  const v = +s.replace(",", "."); return Number.isFinite(v) ? v : null;
};
const AMT = /^((?:\d+\s+\d+\/\d+)|(?:\d+\/\d+)|(?:\d+(?:[.,]\d+)?\s*[-–]\s*\d+(?:[.,]\d+)?)|(?:\d+\s*[½⅓⅔¼¾⅛])|(?:\d+(?:[.,]\d+)?)|[½⅓⅔¼¾⅛])\s*/;

// One ingredient line: "200 g hladké mouky", "1/2 lžičky soli", "2 cups flour", "Sůl podle chuti", "3 vejce".
export function parseIngLine(line) {
  let s = line.replace(/^[-–•*·▪◦○●✓✔☐□\u2022]+\s*/, "").replace(/\s+/g, " ").trim();
  if (!s) return null;
  const opt = OPT.test(s);
  s = s.replace(/\((?:[^()]*\b(?:nepovinn\w*|optional)\b[^()]*)\)/i, "").trim();
  let q = null, u = "g", m;
  // "Mouka hladká – 200 g", "flour: 200 g" (amount at the end)
  const tail = s.match(/^(.*?)\s*[-–:,]\s*(\d[\d.,/ ]*|[½⅓⅔¼¾])\s*([a-zA-Zá-žÁ-Ž.]*)\s*$/);
  if (!AMT.test(s) && tail) s = `${tail[2]} ${tail[3]} ${tail[1]}`.replace(/\s+/g, " ").trim();
  if ((m = s.match(AMT))) {
    q = num(m[1]); s = s.slice(m[0].length);
    const w = s.match(/^([a-zA-Zá-žÁ-Ž.]+)\.?\s*/);
    let hit = null;
    if (w) { const key = norm(w[1].replace(/\.$/, "")); hit = U.find(([re]) => re.test(key)); }
    if (hit) { u = hit[1]; q = q == null ? null : q * hit[2]; s = s.slice(w[0].length); }
    else u = "pc";
    s = s.replace(/^(of|z)\s+/i, "");
  }
  if (TT.test(s) || (q == null && /^(sůl|salt|pepř|pepper)\b/i.test(s))) { s = s.replace(TT, "").replace(/[,;]\s*$/, "").trim(); q = null; u = "tt"; }
  if (opt) s = s.replace(OPT, "").replace(/\(\s*\)/g, "");
  s = s.replace(/\s*[,;(]\s*$/, "").replace(/^[^\p{L}\d]+/u, "").trim();
  if (!s) return null;
  if (q != null) q = Math.round(q * (u === "g" || u === "ml" ? 1 : 100)) / (u === "g" || u === "ml" ? 1 : 100);
  return { f: "", name: s.slice(0, 80), q: q == null ? (u === "tt" ? null : "") : q, u: q == null && u !== "tt" ? "g" : u, ...(opt ? { opt: true } : {}) };
}

const looksIng = l => AMT.test(l.replace(/^[-–•*·\u2022]+\s*/, "")) || /^[-–•*·\u2022]/.test(l) || TT.test(l);
const stepNum = /^(?:(?:krok|step)\s*)?(\d{1,2})[.)\]:]\s+|^(?:krok|step)\s*(\d{1,2})\b\s*[:.-]?\s*/i;

export function parseRecipe(text) {
  const raw = String(text || "").slice(0, 20000).replace(/\r/g, "").split("\n").map(l => l.replace(/\s+/g, " ").trim());
  const lines = raw.filter((l, i) => l || (raw[i - 1] && raw[i + 1]));
  let name = "", s = 0, tm = 0, mode = "", ings = [], steps = [], para = [];
  const flush = () => { if (para.length) { steps.push(para.join(" ")); para = []; } };
  for (const l of lines) {
    if (!l) { if (mode === "step") flush(); continue; }
    const serv = l.match(/(?:pro|na|serves|servings?|makes|porc\w*|yield)\s*:?\s*(\d{1,2})\b|(\d{1,2})\s*(?:porc\w*|servings?|people|osob)/i);
    const time = l.match(/(\d{1,3})\s*(?:min\w*|minutes?)\b|(\d{1,2}(?:[.,]\d)?)\s*(?:h|hod\w*|hours?)\b/i);
    const head = l.replace(/[:：]\s*$/, "");
    if (H_ING.test(head) && head.length < 40) { mode = "ing"; continue; }
    if (H_STEP.test(head) && head.length < 40) { flush(); mode = "step"; continue; }
    if (H_SKIP.test(head) && head.length < 40) { flush(); mode = "skip"; continue; }
    if (mode === "skip") continue;
    if (!name) { name = l.replace(/^#+\s*/, "").slice(0, 90); continue; }
    if (!mode && l.length < 60 && (serv || time) && !looksIng(l)) { if (serv && !s) s = +(serv[1] || serv[2]); if (time && !tm) tm = time[1] ? +time[1] : Math.round(+time[2].replace(",", ".") * 60); continue; }
    if (!mode) mode = looksIng(l) ? "ing" : "step";
    if (mode === "ing") {
      // A long sentence after the ingredients is where the method starts, even without a heading.
      if (stepNum.test(l) || (l.length > 90 && !AMT.test(l))) { mode = "step"; }
      else { const g = parseIngLine(l); if (g) ings.push(g); continue; }
    }
    if (mode === "step") {
      const m = l.match(stepNum);
      if (m) { flush(); para.push(l.slice(m[0].length)); }
      else if (/^[-–•*\u2022]\s*/.test(l)) { flush(); para.push(l.replace(/^[-–•*\u2022]\s*/, "")); }
      else para.push(l);
      if (!/[.!?:)]$/.test(l) && l.length > 60) continue;
      if (/[.!?]$/.test(l) && (m || para.length === 1)) flush();
    }
  }
  flush();
  steps = steps.map(x => x.trim()).filter(Boolean).slice(0, 60);
  // Minutes in a step become its timer: "vař 20 minut", "bake for 25–30 minutes".
  const st = steps.map(x => { const m = x.match(/(\d{1,3})(?:\s*[-–]\s*(\d{1,3}))?\s*(?:min\w*|minutes?)\b/i); return { text: x.slice(0, 600), min: m ? +(m[2] || m[1]) : "" }; });
  return { name, s: s || 0, t: tm || 0, ings: ings.slice(0, 80), steps: st };
}

export function openPaste() {
  const canRead = !!navigator.clipboard?.readText;
  const sh = openSheet(t("pasteT"), `<p class="sub" style="margin:-4px 0 0">${t("pasteS")}</p>
    ${canRead ? `<button class="btn ghost small" id="pa-clip">${IC.paste}${t("pasteClip")}</button>` : ""}
    <textarea id="pa-t" class="ta" rows="12" maxlength="20000" placeholder="${esc(t("pastePh"))}" aria-label="${t("pasteT")}"></textarea>
    <p class="small">${t("pastePriv")}</p>`, `<button class="btn" id="pa-ok">${t("pasteGo")}</button>`);
  const ta = sh.querySelector("#pa-t");
  const clip = sh.querySelector("#pa-clip");
  if (clip) clip.onclick = async () => { try { ta.value = (await navigator.clipboard.readText()).slice(0, 20000); } catch (_) { toast(t("pasteNoClip")); ta.focus(); } };
  sh.querySelector("#pa-ok").onclick = () => {
    const r = parseRecipe(ta.value);
    if (!r.name || (!r.ings.length && !r.steps.length)) { toast(t("pasteNone")); ta.focus(); return; }
    setDraft({ name: r.name, ...(r.s ? { s: Math.min(40, r.s) } : {}), ...(r.t ? { t: Math.min(1440, r.t) } : {}),
      ings: r.ings.length ? r.ings : [{ f: "", name: "", q: "", u: "g" }], steps: r.steps.length ? r.steps : [{ text: "", min: "" }], pasted: true });
    closeSheet(true); go("edit/paste");
  };
}
