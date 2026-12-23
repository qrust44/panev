// Amounts and temperatures for the chosen units: metric, UK (metric, tbsp, °C and gas mark) or US (cups, oz, °F).
import { FOODS } from "./foods.js";

const G_OZ = 28.3495, ML_CUP = 240, ML_FLOZ = 29.5735;
const FR = [[0, ""], [0.25, "¼"], [1 / 3, "⅓"], [0.5, "½"], [2 / 3, "⅔"], [0.75, "¾"], [1, ""]];

const num = (v, lang, d = 1) => new Intl.NumberFormat(lang === "cs" ? "cs-CZ" : "en-GB", { maximumFractionDigits: d }).format(v);
// 1.5 → "1½", 0.33 → "⅓"
export const frac = (v, lang) => fracV(v, lang)[0];
// The text and the number it shows, so the word after it agrees with what you read ("1 cup", not "1 cups").
function fracV(v, lang) {
  if (v >= 10) return [num(Math.round(v), lang), Math.round(v)];
  let w = Math.floor(v), r = v - w, best = FR[0];
  for (const f of FR) if (Math.abs(r - f[0]) < Math.abs(r - best[0])) best = f;
  if (best[0] === 1) { w++; best = FR[0]; }
  if (!w && !best[1]) { const x = Math.round(v * 100) / 100; return [num(x, lang, 2), x]; }
  return [(w ? String(w) : "") + best[1], w + best[0]];
}
// "1½ cups", "2 lžíce": the amount and its word, both from the number shown.
const amountWord = (v, lang, word) => { const [s, x] = fracV(v, lang); return `${s} ${word(x)}`; };
// "1 cup", "1½ cups"; "1 hrnek", "2 hrnky", "5 hrnků", "½ hrnku".
const cupWord = (c, lang) => lang === "cs" ? (Math.ceil(c) !== c ? "hrnku" : plural(c, ["hrnek", "hrnky", "hrnků"], lang)) : c > 1 ? "cups" : "cup";
const plural = (n, forms, lang) => {
  // Czech: a fraction takes the genitive singular ("½ sáčku", "1½ stroužku"), given as an optional 4th form;
  // without one the 2–4 form is used, which is the same word for "½ lžičky", "4½ krajíce".
  if (lang === "cs") { if (Math.ceil(n) !== n) return forms[3] || forms[1]; const r = new Intl.PluralRules("cs").select(n); return forms[r === "one" ? 0 : r === "few" ? 1 : 2]; }
  return n <= 1 ? forms[0] : forms[1] || forms[0];
};
function roundG(v) {
  if (v < 5) return Math.round(v * 2) / 2 || 0.5;
  if (v < 50) return Math.round(v);
  if (v < 200) return Math.round(v / 5) * 5;
  return Math.round(v / 10) * 10;
}

const W = {
  cs: { tbsp: ["lžíce", "lžíce", "lžic"], tsp: ["lžička", "lžičky", "lžiček"], pinch: ["špetka", "špetky", "špetek"], pc: "ks", tt: "podle chuti" },
  en: { tbsp: ["tbsp", "tbsp"], tsp: ["tsp", "tsp"], pinch: ["pinch", "pinches"], pc: "", tt: "to taste" }
};

// One ingredient line: the amount as text, scaled by k (servings now / servings in the recipe).
export function qty(ing, k, lang, sys) {
  const L = W[lang] || W.en, f = FOODS[ing.f] || {};
  if (ing.q == null || ing.u === "tt") return L.tt;
  const v = ing.q * k;
  if (ing.u === "pc") {
    const n = f.id === "egg" || f.id === "egg_yolk" ? Math.max(1, Math.round(v * 2) / 2) : v < 1 ? Math.max(0.25, Math.round(v * 4) / 4) : Math.round(v * 4) / 4;
    if (f.pw) return amountWord(n, lang, x => plural(x, f.pw[lang] || f.pw.en, lang));
    const s = frac(n, lang);
    return L.pc ? `${s} ${L.pc}` : s;
  }
  if (ing.u === "tbsp" || ing.u === "tsp" || ing.u === "pinch") {
    // Lots of spoons read better as grams or cups.
    if (ing.u === "tbsp" && v > 8) return qty({ ...ing, q: v * (f.tb || 15), u: f.unit === "ml" ? "ml" : "g" }, 1, lang, sys);
    const n = Math.max(0.25, Math.round(v * 4) / 4);
    return amountWord(n, lang, x => plural(x, L[ing.u], lang));
  }
  if (ing.u === "ml") {
    if (sys === "us") {
      if (v < 50) return qty({ ...ing, q: v / 15, u: "tbsp" }, 1, lang, sys);
      const c = Math.round(v / ML_CUP * 4) / 4 || 0.25;
      return amountWord(c, lang, x => cupWord(x, lang));
    }
    if (v >= 1000) return `${num(Math.round(v / 50) / 20, lang, 2)} l`;
    return `${num(roundG(v), lang)} ml`;
  }
  // grams
  if (sys === "us") {
    if (f.cup && f.tb) {
      const cups = v / (f.tb * 16);
      const c = Math.round(cups * 12) / 12;
      if (cups >= 0.25) return amountWord(c, lang, x => cupWord(x, lang));
      return qty({ ...ing, q: v / f.tb, u: "tbsp" }, 1, lang, sys);
    }
    const oz = v / G_OZ;
    // A few grams of herbs or yeast are spoons, not "0 oz".
    if (oz < 0.25) return f.tb ? qty({ ...ing, q: v / f.tb, u: "tbsp" }, 1, lang, sys) : `${lang === "cs" ? "méně než" : "under"} ¼ oz`;
    if (oz >= 16) return `${num(Math.round(oz / 16 * 4) / 4, lang, 2)} lb`;
    return `${num(oz < 2 ? Math.round(oz * 4) / 4 : Math.round(oz), lang, 2)} oz`;
  }
  if (v >= 1000) return `${num(Math.round(v / 50) / 20, lang, 2)} kg`;
  return `${num(roundG(v), lang)} g`;
}

// Oven temperatures and sizes written in steps as {180} (°C) and {cm24}.
const GAS = [[140, 1], [150, 2], [165, 3], [180, 4], [190, 5], [200, 6], [220, 7], [230, 8], [240, 9]];
export function stepText(s, lang, sys) {
  return s.replace(/\{(\d+)\}/g, (_, c) => {
    c = +c;
    if (sys === "us") return `${Math.round((c * 9 / 5 + 32) / 25) * 25} °F`;
    if (sys === "uk" && c >= 130) { let g = GAS[0][1]; for (const [t, m] of GAS) if (c >= t - 4) g = m; return `${c} °C (${lang === "cs" ? "plyn" : "gas"} ${g})`; }
    return `${c} °C`;
  }).replace(/\{cm(\d+)\}/g, (_, cm) => sys === "us" ? `${Math.round(cm / 2.54)}${lang === "cs" ? " palců" : "-inch"}` : `${cm} cm`);
}
export { G_OZ, ML_FLOZ };
