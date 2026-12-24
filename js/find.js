// "What can I make with…": free words like "žampiony" or "moučník jablka" become ingredients and a kind
// of dish, and recipes are ranked by how well they use those ingredients. Works in Czech and English,
// with or without accents, in any word form ("jablka", "jablek", "jablečný" all find apples).
import { FOODS, norm } from "./foods.js";
import { matchFood } from "./match.js";
import { grams } from "./recipes.js";

// Kinds of dish, by the start of a word.
const MEALS = [
  [["moucnik", "dezert", "sladk", "dort", "kolac", "buchet", "buchta", "buchty", "susenk", "cukrov", "strudl", "dessert", "sweet", "cake", "pie", "cookie", "pudding", "bake"], ["dessert", "baking"]],
  [["polevk", "polivk", "vyvar", "soup", "broth"], ["soup"]],
  [["salat", "salad"], ["salad"]],
  [["snidan", "breakfast"], ["breakfast"]],
  [["hlavni", "obed", "vecer", "main", "dinner", "lunch", "supper"], ["main"]],
  [["prilohu", "priloha", "side"], ["side"]],
  [["svacin", "pomazank", "dip", "snack", "chutovk"], ["snack"]],
  [["piti", "napoj", "drink", "koktejl", "smoothie", "limonad"], ["drink"]],
];
// Other wishes that aren't ingredients.
const WISH = [
  [["vegan"], r => r.fits.vegan],
  [["vegetarian", "bezmas", "veggie"], r => r.fits.veg],
  [["rychl", "quick", "fast", "narychlo"], r => r.t <= 30],
  [["lehk", "light"], r => r.tags.includes("light")],
];
const STOP = new Set(["a", "i", "s", "se", "z", "ze", "na", "do", "od", "pro", "nebo", "neco", "chci", "bych", "mam", "mame", "recept", "recepty", "jidlo", "jidla", "uvarit", "udelat", "upect", "dnes", "and", "or", "with", "from", "some", "something", "recipe", "recipes", "dish", "make", "cook", "the", "of", "bez", "without"]);
// Words for a whole group of foods.
const GROUPS = [
  [["houb", "mushroom"], f => f.flags.includes("H")],
  [["ryb", "fish"], f => f.kind === "fish"],
  [["maso", "masa", "masem", "meat"], f => ["meat", "poultry"].includes(f.kind)],
  [["ovoce", "fruit"], f => f.kind === "fruit"],
  [["zelenin", "veget"], f => ["veg", "vfruit"].includes(f.kind)],
  [["syr", "syry", "cheese"], f => /syr|cheese|parmaz|mozzar|eidam|cheddar|feta|hermelin|gorgonz|ricott|mascarp|halloum|niva/.test(norm(f.cs + " " + f.en))],
  [["kure", "kuret", "kurec", "chicken"], f => /^chicken/.test(f.id) && !/stock/.test(f.id)],
  [["vepr", "pork"], f => /pork/.test(f.id)],
  [["hovez", "beef"], f => /beef/.test(f.id) && !/stock|bones/.test(f.id)],
  [["testovin", "pasta", "spaget", "nudl"], f => /pasta|spaghetti|noodle|tagliat|penne|lasagn/.test(f.id)],
];
const starts = (w, list) => list.some(x => w.startsWith(x) || (x.length > 4 && x.startsWith(w) && w.length >= 4));
// The stem a Czech word keeps in all its forms, roughly: "jablka", "jablko", "jablek" → "jabl".
const stem = w => w.length > 5 ? w.slice(0, w.length - 2) : w.length > 3 ? w.slice(0, w.length - 1) : w;

// What the words ask for: { meals: Set, wishes: [fn], terms: [{ w, label, ids: Set, stem }] }.
export function parseFind(q) {
  const ws = norm(q).replace(/[^\p{L}\d ]+/gu, " ").split(/\s+/).filter(w => w.length > 1 && !STOP.has(w));
  const meals = new Set(), wishes = [], terms = [];
  for (let i = 0; i < ws.length; i++) {
    const w = ws[i];
    const m = MEALS.find(([l]) => starts(w, l)); if (m) { m[1].forEach(x => meals.add(x)); continue; }
    const h = WISH.find(([l]) => starts(w, l)); if (h) { wishes.push(h[1]); continue; }
    // Two words that make one food ("kokosové mléko", "red lentils") before one.
    const two = i + 1 < ws.length && matchFood(w + " " + ws[i + 1]);
    const useTwo = !!two && !GROUPS.some(([l]) => starts(w, l)) && two.id !== matchFood(w)?.id && two.id !== matchFood(ws[i + 1])?.id;
    const f = useTwo ? two : matchFood(w);
    if (useTwo) i++;
    const g = GROUPS.find(([l]) => starts(w, l));
    const ids = new Set(g ? Object.values(FOODS).filter(g[1]).map(x => x.id) : []);
    if (f) ids.add(f.id);
    terms.push({ w, label: f && !g ? f : null, ids, stem: useTwo ? "\u0000" : stem(w) });
  }
  return { meals, wishes, terms };
}

// How a recipe answers the words: null when it doesn't, else { score, hit: [food ids it uses] }.
function judge(r, P) {
  if (P.meals.size && !P.meals.has(r.m)) return null;
  if (!P.wishes.every(fn => fn(r))) return null;
  let hits = 0, s = 0; const hit = [];
  const total = r.ings.reduce((a, g) => a + grams(g), 0) || 1;
  for (const T of P.terms) {
    const used = r.ings.filter(g => g.f && T.ids.has(g.f) && !g.opt);
    if (used.length) {
      hits++; hit.push(used[0].f);
      // A main ingredient counts for more than a garnish.
      const share = used.reduce((a, g) => a + grams(g), 0) / total;
      s += 10 + Math.min(4, share * 12);
    // A word Panev knows as a food only counts in the name; an unknown one anywhere in the recipe.
    } else if ((T.ids.size ? r.nameHay : r.hay).includes(T.stem)) { hits++; s += 7; }
    else continue;
    if (r.nameHay.includes(T.stem)) s += 4;
  }
  if (P.terms.length && !hits) return null;
  return { s, hits, hit };
}

// Recipes for the words, best first. All words must fit when any recipe manages that; otherwise the
// ones that use the most of them ("partial").
export function findRecipes(list, q, extra = () => 0) {
  const P = parseFind(q);
  if (!P.meals.size && !P.wishes.length && !P.terms.length) return { list: [], P, partial: false };
  const all = list.map(r => [r, judge(r, P)]).filter(([, j]) => j);
  const full = all.filter(([, j]) => j.hits === P.terms.length);
  const use = full.length ? full : all;
  use.sort((a, b) => b[1].s - a[1].s || extra(b[0]) - extra(a[0]));
  return { list: use.map(([r, j]) => ({ r, hit: j.hit })), P, partial: !full.length && use.length > 0 };
}
