// The recipe library and everything worked out from ingredients: nutrition per serving, which diets a
// recipe fits, allergens, the weight of a portion and how much of it is fruit and veg.
import { FOODS, DIET_KINDS, DIET_NOFLAGS, isFV, norm } from "./foods.js";
import { matchFood, anyFood } from "./match.js";
import B from "../data/1-breakfast.js";
import S from "../data/2-soups.js";
import CZ from "../data/3-czech.js";
import IT from "../data/4-italian.js";
import AS from "../data/5-asian.js";
import W from "../data/6-world.js";
import SA from "../data/7-salads-sides.js";
import FI from "../data/8-fish-special.js";
import DE from "../data/9-desserts.js";
import SN from "../data/10-snacks-drinks.js";
import M1 from "../data/11-more-breakfast-soups.js";
import M2 from "../data/12-more-czech-italian.js";
import M3 from "../data/13-more-asian.js";
import M4 from "../data/14-more-world-veg.js";
import M5 from "../data/15-more-sweet-sides-drinks.js";
import N1 from "../data/16-breakfast-soups-3.js";
import N2 from "../data/17-mains-3.js";
import N3 from "../data/18-sides-salads-snacks-3.js";
import N4 from "../data/19-sweet-drinks-3.js";
import P1 from "../data/20-breakfast-soups-4.js";
import P2 from "../data/21-mains-4.js";
import P3 from "../data/22-sides-salads-snacks-4.js";
import P4 from "../data/23-sweet-drinks-4.js";
import P5 from "../data/24-classics-5.js";
import Q1 from "../data/25-soups-breakfast-6.js";
import Q2 from "../data/26-mains-6.js";
import Q3 from "../data/27-salads-sides-snacks-6.js";
import Q4 from "../data/28-sweet-drinks-6.js";
import Q5 from "../data/29-mains-7.js";
import Q6 from "../data/30-asia-7.js";
import Q7 from "../data/31-salads-snacks-drinks-7.js";
import Q8 from "../data/32-sweet-7.js";
import Q9 from "../data/33-mains-sides-8.js";
import Q10 from "../data/34-hungary-2.js";
import R1 from "../data/35-fish-meat-9.js";
import R2 from "../data/36-vegan-sides-9.js";
import R3 from "../data/37-world-sweet-9.js";
import R4 from "../data/38-breakfast-snacks-9.js";
import R5 from "../data/39-soups-korea-drinks-10.js";

// Units an amount can be in. "tt" = to taste (no amount).
export const FRY = 0.15;
export const UNITS = ["g", "ml", "pc", "tbsp", "tsp", "pinch", "tt"];

// "onion 1pc", "salt tt", "milk 250ml", "parsley 1tbsp?" (? = optional), "egg 2" (the food's own unit),
// "oil 300ml~" (~ = oil for frying: you buy it all, but only about FRY of it ends up in the food).
export function parseIng(s) {
  const m = String(s).trim().match(/^([a-z_]+)(?:\s+(?:(tt)|([\d.]+)(g|ml|pc|tbsp|tsp|pinch)?))?(~)?(\?)?$/);
  if (!m || !FOODS[m[1]]) throw new Error("Bad ingredient: " + s);
  const f = FOODS[m[1]];
  return { f: m[1], q: m[2] || m[3] == null ? null : +m[3], u: m[2] ? "tt" : m[4] || f.unit, opt: !!m[6], ...(m[5] ? { fry: true } : {}) };
}

// Grams of one ingredient line (ml count as grams: close enough for food).
// An ingredient written in your own words counts as the food it was recognised as (ing.auto, js/match.js).
export function grams(ing, serv = 1) {
  const f = FOODS[ing.f] || anyFood(ing.auto);
  if (!f) return 0;
  if (ing.q == null) return ing.f === "salt" ? 0.75 * serv : ing.f === "pepper" ? 0.15 * serv : 0;
  const tb = f.tb || 15;
  return ing.q * ({ g: 1, ml: 1, pc: f.pc || 0, tbsp: tb, tsp: tb / 3, pinch: 0.4 }[ing.u] ?? 1);
}

const KEYS = ["kcal", "p", "c", "f", "fib", "sug", "salt"];
const r1 = v => Math.round(v * 10) / 10;

// Everything a recipe card needs, worked out once.
export function prep(r, own = false) {
  // Your own words ("2 cibule", "hrášek") are recognised as a food, so they count too; the name you wrote stays.
  const ings = r.i.map(x => typeof x === "string" ? parseIng(x) : x).map(x => { if (x.f || !x.name) return x; const m = matchFood(x.name); return m ? { ...x, auto: m.id } : x; });
  const sum = Object.fromEntries(KEYS.map(k => [k, 0]));
  let total = 0, fv = 0, fr = 0, known = 0, unknown = 0;
  const guessed = [], uncounted = [];
  const kinds = new Set(), flags = new Set();
  for (const ing of ings) {
    const f = FOODS[ing.f] || anyFood(ing.auto);
    if (!f) { unknown++; if (!ing.opt && ing.u !== "tt") uncounted.push(ing.name); continue; }
    // A recognised name is a good guess, not a promise: it counts for calories, but diets still go by what you ticked.
    if (ing.auto) { unknown++; guessed.push([ing.name, f.id]); }
    if (!ing.opt && !f.sousto) { kinds.add(f.kind); f.flags.forEach(x => flags.add(x)); }
    if (ing.opt) continue;
    known++;
    const g = grams(ing, r.s) * (ing.fry ? FRY : 1);
    for (const k of KEYS) sum[k] += f.n[k] * g / 100;
    if (f.kind !== "water" || r.m === "soup" || r.m === "drink") total += g * f.cook;
    if (f.sousto ? f.fv : isFV(f)) { fv += g; if (f.sousto ? f.fv === "f" : f.kind === "fruit") fr += g; }
  }
  const per = Object.fromEntries(KEYS.map(k => [k, k === "kcal" ? Math.round(sum[k] / r.s) : r1(sum[k] / r.s)]));
  const portion = Math.round(total / r.s);
  const net = per.c - per.fib;
  const fits = {};
  for (const [d, allowed] of Object.entries(DIET_KINDS)) fits[d] = !allowed || ([...kinds].every(k => allowed.includes(k)) && !(DIET_NOFLAGS[d] || []).some(x => flags.has(x)));
  fits.lowcarb = net <= 25 && per.sug <= 12 && per.kcal > 0;
  fits.keto = net <= 10 && per.kcal > 0 && !kinds.has("grain") && !kinds.has("sugar");
  // Free-text ingredients in your own recipes: we can't know, so they never claim a diet they might break.
  if (unknown) for (const d of ["pesc", "veg", "vegan", "paleo", "carni", "fruit"]) fits[d] = fits[d] && !!r.diet?.includes(d);
  const steps = r.st.map(s => ({ t: [s[0], s[1] ?? s[0]], min: s[2] || 0, ings: typeof s[3] === "string" ? s[3].split(" ").filter(Boolean).map(Number) : s[3] || null }));
  // Own recipes don't say which ingredients go in which step: find them by name in the step's text.
  if (own) for (const st of steps) if (!st.ings) st.ings = ings.map((g, i) => [g, i]).filter(([g]) => { const nm = norm(g.f ? FOODS[g.f]?.cs + " " + FOODS[g.f]?.en : g.name).split(/[\s,()]+/).filter(w => w.length > 3).map(w => w.slice(0, Math.max(4, w.length - 2))); return nm.some(w => norm(st.t[0]).includes(w)); }).map(([, i]) => i);
  const tags = new Set((r.k || "").split(" ").filter(Boolean));
  if (r.t <= 30) tags.add("quick");
  if (!flags.has("G") && !unknown) tags.add("gf");
  if (!flags.has("M") && !unknown) tags.add("df");
  if (per.p >= 25 && per.p * 4 >= per.kcal * 0.2) tags.add("hp");
  if (per.kcal <= 450 && ["main", "soup", "salad", "breakfast"].includes(r.m)) tags.add("light");
  const names = r.n;
  return {
    ...r, own, ings, steps, per, guessed, uncounted, portion, fvp: total ? r1(fv / total) : 0, fruitp: total ? r1(fr / total) : 0, vegp: total ? r1(fv / total) - r1(fr / total) : 0, fits, flags: [...flags], kinds: [...kinds], tags: [...tags], net: r1(net),
    hay: norm([names[0], names[1], ...ings.map(g => g.f ? FOODS[g.f].cs + " " + FOODS[g.f].en : g.name + (g.auto ? " " + anyFood(g.auto).cs + " " + anyFood(g.auto).en : ""))].join(" ")),
    nameHay: norm(names[0] + " " + names[1])
  };
}

const RAW = [...B, ...S, ...CZ, ...IT, ...AS, ...W, ...SA, ...FI, ...DE, ...SN, ...M1, ...M2, ...M3, ...M4, ...M5, ...N1, ...N2, ...N3, ...N4, ...P1, ...P2, ...P3, ...P4, ...P5, ...Q1, ...Q2, ...Q3, ...Q4, ...Q5, ...Q6, ...Q7, ...Q8, ...Q9, ...Q10, ...R1, ...R2, ...R3, ...R4, ...R5];
export const LIB = RAW.map((r, i) => ({ ...prep(r), no: i + 1 }));
export const LIB_BY_ID = Object.fromEntries(LIB.map(r => [r.id, r]));
